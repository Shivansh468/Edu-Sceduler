const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/login', authController.login.bind(authController));
// We also create a register route to set up initial data
router.post('/register', authController.register.bind(authController));

module.exports = router;
