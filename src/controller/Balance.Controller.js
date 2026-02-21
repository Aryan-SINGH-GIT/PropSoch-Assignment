const { Expense, ExpenseMember, User } = require('../models/index.model');

const EXCHANGE_RATES = {
  Rupees: 1,
  USD: 83.3,   
  EUR: 90.5,   
  GBP: 105.8  
};

const convertCurrency = (amount, fromCurrency, toCurrency) => {
  const fromRate = EXCHANGE_RATES[fromCurrency] || EXCHANGE_RATES['Rupees'];
  const toRate = EXCHANGE_RATES[toCurrency] || EXCHANGE_RATES['Rupees'];

  const amountInRupees = amount * fromRate;
  return amountInRupees / toRate;
};

exports.getUserBalances = async (req, res) => {
  try {
    const userId = req.query.userId || req.body.userId;
    if (!userId) {
      return res.status(400).json({ message: "userId is required in query params" });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const targetCurrency = user.currency || 'Rupees';

    const memberRecords = await ExpenseMember.findAll({
      where: { user_id: userId },
      attributes: ['expense_id']
    });


    const paidExpenses = await Expense.findAll({
      where: { payer_id: userId },
      attributes: ['id']
    });

    const expenseIds = new Set([
      ...memberRecords.map(r => r.expense_id),
      ...paidExpenses.map(r => r.id)
    ]);

    if (expenseIds.size === 0) {
      return res.json({
        total_lent: 0,
        total_borrowed: 0,
        net: 0,
        currency: targetCurrency,
        user_balances: []
      });
    }

    const expenses = await Expense.findAll({
      where: { id: Array.from(expenseIds) },
      include: [
        { model: ExpenseMember },
        { model: User, as: 'payer', attributes: ['id', 'name', 'email'] }
      ]
    });

    let result = {
      total_lent: 0,
      total_borrowed: 0,
      net: 0,
      currency: targetCurrency,
      user_balances: {} 
    };

    const addBalance = (otherUser, amount) => {
      if (!otherUser || otherUser.id == userId) return;

      const otherId = otherUser.id;
      if (!result.user_balances[otherId]) {
        result.user_balances[otherId] = {
          user_id: otherId,
          name: otherUser.name,
          email: otherUser.email,
          balance: 0 
        };
      }
      result.user_balances[otherId].balance += amount;
    };

    for (const expense of expenses) {
      const expenseCurrency = expense.currency || 'Rupees';

      const isPayer = expense.payer_id == userId;

      if (isPayer) {
        for (const member of expense.ExpenseMembers) {
          if (member.user_id != userId) {
            const shareAmountConverted = convertCurrency(parseFloat(member.share_amount), expenseCurrency, targetCurrency);
          }
        }
      } else {
        const myMemberRecord = expense.ExpenseMembers.find(m => m.user_id == userId);
        if (myMemberRecord) {
          const shareAmountConverted = convertCurrency(parseFloat(myMemberRecord.share_amount), expenseCurrency, targetCurrency);
          addBalance(expense.payer, -shareAmountConverted);
        }
      }
    }
    const allUserIds = new Set();
    for (const expense of expenses) {
      if (expense.payer_id == userId) {
        for (const member of expense.ExpenseMembers) {
          if (member.user_id != userId) allUserIds.add(member.user_id);
        }
      }
    }
    const allUsers = await User.findAll({ where: { id: Array.from(allUserIds) } });
    const userMap = {};
    for (const u of allUsers) userMap[u.id] = u;

    for (const expense of expenses) {
      const expenseCurrency = expense.currency || 'Rupees';
      const isPayer = expense.payer_id == userId;

      if (isPayer) { 
        for (const member of expense.ExpenseMembers) {
          if (member.user_id != userId) {
            const shareAmountConverted = convertCurrency(parseFloat(member.share_amount), expenseCurrency, targetCurrency);
            const otherUser = userMap[member.user_id];
            addBalance(otherUser, shareAmountConverted);
          }
        }
      }
    }

    const balancesArray = [];

    for (const key in result.user_balances) {
      const b = result.user_balances[key];
      b.balance = parseFloat(b.balance.toFixed(2));

      if (b.balance > 0) {
        result.total_lent += b.balance;
      } else if (b.balance < 0) {
        result.total_borrowed += Math.abs(b.balance);
      }

      if (b.balance !== 0) {
        balancesArray.push(b);
      }
    }

    result.total_lent = parseFloat(result.total_lent.toFixed(2));
    result.total_borrowed = parseFloat(result.total_borrowed.toFixed(2));
    result.net = parseFloat((result.total_lent - result.total_borrowed).toFixed(2));
    result.user_balances = balancesArray;

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};