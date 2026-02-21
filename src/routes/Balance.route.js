const express = require('express');
const router = express.Router();
const balanceController = require('../controller/Balance.Controller');

// View balances with all users [Requirement: Balances 1]
// Usage: GET /api/balances?userId=1
router.get('/', balanceController.getUserBalances);

module.exports = router;