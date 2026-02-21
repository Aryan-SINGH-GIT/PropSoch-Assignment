const User=require('./User.model')
const Expense=require('./Expense.model')
const ExpenseMember=require('./ExpenseMember.model')

// One-to-Many
User.hasMany(Expense, { foreignKey: 'payer_id', as: 'paidExpenses' });
Expense.belongsTo(User, { foreignKey: 'payer_id', as: 'payer' });

// Many-to-Many
User.belongsToMany(Expense, { through: ExpenseMember, foreignKey: 'user_id' });
Expense.belongsToMany(User, { through: ExpenseMember, foreignKey: 'expense_id' });

// Junction Table 
Expense.hasMany(ExpenseMember, { foreignKey: 'expense_id' });
ExpenseMember.belongsTo(Expense, { foreignKey: 'expense_id' });
User.hasMany(ExpenseMember, { foreignKey: 'user_id' });
ExpenseMember.belongsTo(User, { foreignKey: 'user_id' });


module.exports={User,Expense,ExpenseMember}