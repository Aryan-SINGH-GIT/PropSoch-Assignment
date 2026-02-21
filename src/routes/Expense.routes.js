const express = require('express');
const router = express.Router();
const expenseController = require('../controller/Expense.Controller');

router.post('/', expenseController.addExpense);

router.get('/:id', expenseController.getExpenseById);

router.put('/:id', expenseController.updateExpense);

router.delete('/:id', expenseController.deleteExpense);

module.exports = router;