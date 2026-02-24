const express = require('express');
const { register, login } = require('../services/user.service');
const { authMiddleware } = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', authMiddleware, (req, res) => res.json({ success: true, user: req.user }));

module.exports = router;