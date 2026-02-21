const express = require('express');
const router = express.Router();
const userController = require('../controller/User.Controller');


router.put('/profile', userController.updateProfile);

router.delete('/', userController.deleteAccount);

module.exports = router;