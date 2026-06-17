/**
 * 智慧养老算网协同系统 - 主应用入口
 * 
 * 项目结构:
 *   server-platform/
 *   ├── backend/
 *   │   ├── routes/        # 路由定义
 *   │   ├── controllers/   # 控制器逻辑
 *   │   ├── models/        # 数据模型
 *   │   ├── websocket/     # WebSocket推送
 *   │   └── app.js         # 主入口
 *   ├── database/          # SQL建表脚本
 *   └── mock_data/         # 前端演示用Mock数据
 *
 * 启动方式:
 *   npm install express cors
 *   node app.js
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const http = require('http');

// 路由模块
const alertsRouter = require('./routes/alerts');
const networkRouter = require('./routes/network');
const usersRouter = require('./routes/users');

// 控制器
const dashboardController = require('./controllers/dashboardController');

// WebSocket 推送服务 (可选)
let alarmPushService = null;
try {
    const AlarmPushService = require('./websocket/alarmPush');
    // alarmPushService 将在服务器启动后初始化
} catch (e) {
    console.log('[App] WebSocket 推送服务未加载（可选模块）');
}

const app = express();
const PORT = process.env.PORT || 3000;

// 项目根目录（SRv6/）- Express 5 静态文件需用绝对路径
const ROOT_DIR = path.resolve(__dirname, '../../');

// ==================== 中间件 ====================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务 - 前端页面
app.use(express.static(ROOT_DIR));

// 请求日志中间件
app.use((req, res, next) => {
    const timestamp = new Date().toISOString().substring(11, 23);
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});

// ==================== API 路由 ====================
app.use('/api/alerts', alertsRouter);
app.use('/api/network', networkRouter);
app.use('/api/users', usersRouter);

// 仪表板聚合数据接口
app.get('/api/dashboard', dashboardController.getDashboard);

// Mock数据API - 供前端历史回放使用
app.get('/api/mock/topology', (req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'server-platform/mock_data/topology.json'));
});
app.get('/api/mock/network-history', (req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'server-platform/mock_data/network_history.json'));
});
app.get('/api/mock/alerts', (req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'server-platform/mock_data/alert.json'));
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        service: '智慧养老算网协同系统',
        version: '1.0.0',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// ==================== 页面路由 ====================
// 根路径重定向到登录页（确保浏览器URL正确，相对链接不出错）
app.get('/', (req, res) => res.redirect(301, '/frontend/login.html'));

// 兼容旧URL - 301永久重定向
app.get('/login.html', (req, res) => res.redirect(301, '/frontend/login.html'));
app.get('/nurse.html', (req, res) => res.redirect(301, '/frontend/nurse.html'));
app.get('/network.html', (req, res) => res.redirect(301, '/frontend/network.html'));
app.get('/donghua.html', (req, res) => res.redirect(301, '/frontend/demo/donghua.html'));
app.get('/donghua_pro.html', (req, res) => res.redirect(301, '/frontend/demo/donghua_pro.html'));
app.get('/donghua_story.html', (req, res) => res.redirect(301, '/frontend/demo/donghua_story.html'));

// ==================== 404 处理 ====================
app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
        res.status(404).json({ success: false, message: `接口 ${req.path} 不存在` });
    } else {
        res.sendFile(path.join(ROOT_DIR, 'frontend/login.html'), (err) => {
            if (err) res.status(404).send('<h2>页面未找到</h2><a href="/">返回首页</a>');
        });
    }
});

// ==================== 全局错误处理 ====================
app.use((err, req, res, next) => {
    console.error('[Error]', err.stack);
    res.status(500).json({
        success: false,
        message: '服务器内部错误',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// ==================== 启动服务器 ====================
const server = http.createServer(app);

server.listen(PORT, () => {
    console.log('╔══════════════════════════════════════════════╗');
    console.log('║  智慧养老算网协同系统 - 业务后端平台       ║');
    console.log('║  SRv6 + Edge AI + SDN 确定性网络保障       ║');
    console.log('╚══════════════════════════════════════════════╝');
    console.log(`  服务地址: http://localhost:${PORT}`);
    console.log(`  登录页面: http://localhost:${PORT}/frontend/login.html`);
    console.log(`  护理仪表板: http://localhost:${PORT}/frontend/caregiver/dashboard.html`);
    console.log(`  告警中心: http://localhost:${PORT}/frontend/caregiver/alarm.html`);
    console.log(`  历史记录: http://localhost:${PORT}/frontend/caregiver/history.html`);
    console.log(`  网络运维: http://localhost:${PORT}/frontend/network.html`);
    console.log(`  API基础路径: http://localhost:${PORT}/api/`);
    console.log('──────────────────────────────────────────────');

    // 初始化 WebSocket 推送
    if (alarmPushService) {
        // alarmPushService = new AlarmPushService(server);
        console.log('  [WebSocket] 告警推送服务已就绪');
    }
});

module.exports = app;
