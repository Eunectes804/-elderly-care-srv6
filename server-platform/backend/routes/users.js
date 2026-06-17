const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

// GET /api/users - 获取用户列表
router.get('/', dashboardController.getUsers);

// POST /api/users/login - 用户登录
router.post('/login', dashboardController.login);

// POST /api/users/logout - 用户登出
router.post('/logout', dashboardController.logout);

// GET /api/users/profile - 获取当前用户信息
router.get('/profile', dashboardController.getProfile);

module.exports = router;
