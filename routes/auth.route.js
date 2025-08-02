const express = require('express');
const router = express.Router();
const { register, login, logout, getMe } = require('../controller/auth.controller');
const { verifyToken } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', verifyToken, getMe);

module.exports = router;