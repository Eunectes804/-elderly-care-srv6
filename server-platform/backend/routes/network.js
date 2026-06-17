const express = require('express');
const router = express.Router();
const networkController = require('../controllers/networkController');

// GET /api/network/topology - 获取全网拓扑
router.get('/topology', networkController.getTopology);

// GET /api/network/state - 获取网络实时状态
router.get('/state', networkController.getNetworkState);

// GET /api/network/links - 获取链路状态
router.get('/links', networkController.getLinkStatus);

// GET /api/network/srv6-policies - 获取SRv6策略列表
router.get('/srv6-policies', networkController.getSrv6Policies);

// POST /api/network/srv6-policies - 创建SRv6策略
router.post('/srv6-policies', networkController.createSrv6Policy);

// DELETE /api/network/srv6-policies/:id - 撤销SRv6策略
router.delete('/srv6-policies/:id', networkController.deleteSrv6Policy);

// GET /api/network/events - 获取网络事件日志
router.get('/events', networkController.getNetworkEvents);

module.exports = router;
