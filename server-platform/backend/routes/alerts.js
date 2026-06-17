const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');

// GET /api/alerts - 获取告警列表（支持筛选）
router.get('/', alertController.getAlerts);

// GET /api/alerts/stats - 获取告警统计
router.get('/stats', alertController.getAlertStats);

// GET /api/alerts/:id - 获取单个告警详情
router.get('/:id', alertController.getAlertById);

// POST /api/alerts - 创建告警（边缘AI上报）
router.post('/', alertController.createAlert);

// PUT /api/alerts/:id/confirm - 确认告警
router.put('/:id/confirm', alertController.confirmAlert);

// PUT /api/alerts/:id/resolve - 标记告警已完成
router.put('/:id/resolve', alertController.resolveAlert);

// PUT /api/alerts/:id/close - 关闭告警
router.put('/:id/close', alertController.closeAlert);

module.exports = router;
