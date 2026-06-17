const fs = require('fs');
const path = require('path');

const mockDataPath = path.join(__dirname, '../../mock_data/alert.json');

// GET /api/users
exports.getUsers = (req, res) => {
    const users = [
        { id: 1, username: 'demo_admin', role: 'admin', name: '系统管理员' },
        { id: 2, username: 'nurse_zhang', role: 'nurse', name: '张护士' },
        { id: 3, username: 'nurse_li', role: 'nurse', name: '李护士' },
        { id: 4, username: 'network_op', role: 'network', name: '网络运维员' },
    ];
    res.json({ success: true, data: users });
};

// POST /api/users/login
exports.login = (req, res) => {
    const { username, password, role } = req.body;
    // 演示环境简化认证
    if (username && password) {
        res.json({
            success: true,
            data: {
                token: 'jwt_demo_token_' + Date.now(),
                user: { username, role: role || 'nurse' },
                redirect: role === 'network' ? '/network.html' : '/frontend/caregiver/dashboard.html'
            },
            message: '登录成功，正在建立安全连接...'
        });
    } else {
        res.status(401).json({ success: false, message: '用户名或密码错误' });
    }
};

// POST /api/users/logout
exports.logout = (req, res) => {
    res.json({ success: true, message: '已安全退出' });
};

// GET /api/users/profile
exports.getProfile = (req, res) => {
    res.json({
        success: true,
        data: {
            username: 'demo_admin',
            role: 'nurse',
            name: '张护士',
            department: 'A1栋护理部',
            permissions: ['alarm.view', 'alarm.confirm', 'alarm.resolve', 'network.view']
        }
    });
};

// GET /api/dashboard (仪表板聚合数据)
exports.getDashboard = (req, res) => {
    try {
        const alertData = JSON.parse(fs.readFileSync(mockDataPath, 'utf-8'));
        const totalAlerts = alertData.alerts.length;
        const l1Count = alertData.alerts.filter(a => a.level === 'L1').length;
        const l2Count = alertData.alerts.filter(a => a.level === 'L2').length;
        const pendingCount = alertData.alerts.filter(a => a.status === '待处理' || a.status === '处理中').length;

        res.json({
            success: true,
            data: {
                elderlyTotal: 32,
                normalCount: 28,
                warningCount: 2,
                dangerCount: 2,
                alertsToday: 5,
                l1Alerts: l1Count,
                l2Alerts: l2Count,
                pendingAlerts: pendingCount,
                srv6ActiveTunnels: 1,
                backboneUtilization: '96.8%',
                avgResponseTime: '42.5s'
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
