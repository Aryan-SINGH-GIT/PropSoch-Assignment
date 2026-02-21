const { Expense, ExpenseMember, User } = require('../models/index.model');
const db = require('../config/database');

exports.addExpense = async (req, res) => {
  const t = await db.transaction();
  try {
    const { name, total_value, currency, members, payer_id, description, date } = req.body;

    const expense = await Expense.create({
      name,
      total_value,
      currency,
      payer_id,
      description: description || name,
      date: date || new Date()
    }, { transaction: t });
   
    if (!members || members.length === 0) {
      throw new Error("Members list cannot be empty");
    }

    const individualShare = total_value / members.length;

    const memberEntries = members.map(uid => ({
      expense_id: expense.id,
      user_id: uid,
      share_amount: individualShare
    }));

    await ExpenseMember.bulkCreate(memberEntries, { transaction: t });

    await t.commit();
    res.status(201).json(expense);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
}

exports.getExpenseById = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findByPk(id, {
      include: [
        { model: User, as: 'payer', attributes: ['id', 'email', 'name'] },
        { model: ExpenseMember, include: [{ model: User, attributes: ['id', 'email', 'name'] }] }
      ]
    });

    if (!expense) return res.status(404).json({ message: "Expense not found" });

    res.json(expense);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateExpense = async (req, res) => {
  const t = await db.transaction();
  try {
    const { id } = req.params;
    const { name, total_value, currency, members, description, date } = req.body;

    const expense = await Expense.findByPk(id);
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    await expense.update({
      name,
      total_value,
      currency,
      description: description || name,
      date
    }, { transaction: t });

    if (members && members.length > 0) {
  
      await ExpenseMember.destroy({ where: { expense_id: id }, transaction: t });

     
      const individualShare = total_value / members.length;

      const memberEntries = members.map(uid => ({
        expense_id: id,
        user_id: uid,
        share_amount: individualShare
      }));

      await ExpenseMember.bulkCreate(memberEntries, { transaction: t });
    } else if (total_value) {
     
      const existingMembers = await ExpenseMember.findAll({ where: { expense_id: id }, transaction: t });
      if (existingMembers.length > 0) {
        const individualShare = total_value / existingMembers.length;
      
        const userIds = existingMembers.map(m => m.user_id);

        await ExpenseMember.destroy({ where: { expense_id: id }, transaction: t });

        const memberEntries = userIds.map(uid => ({
          expense_id: id,
          user_id: uid,
          share_amount: individualShare
        }));
        await ExpenseMember.bulkCreate(memberEntries, { transaction: t });
      }
    }

    await t.commit();
    res.json({ message: "Expense updated successfully", expense });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Expense.destroy({ where: { id } });

    if (!deleted) return res.status(404).json({ message: "Expense not found" });
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};