const fs = require('fs');
const path = require('path');

// 读取本地mock数据
const mockDataPath = path.join(__dirname, '../../mock_data/alert.json');
let mockAlerts = null;

function loadMockAlerts() {
    if (!mockAlerts) {
        const raw = fs.readFileSync(mockDataPath, 'utf-8');
        mockAlerts = JSON.parse(raw);
    }
    return mockAlerts;
}

// GET /api/alerts
exports.getAlerts = (req, res) => {
    try {
        const data = loadMockAlerts();
        let alerts = [...data.alerts];

        // 筛选
        const { level, status, type, elderlyName, startDate, endDate } = req.query;
        if (level) alerts = alerts.filter(a => a.level === level);
        if (status) alerts = alerts.filter(a => a.status === status);
        if (type) alerts = alerts.filter(a => a.type === type);
        if (elderlyName) alerts = alerts.filter(a => a.elderlyName.includes(elderlyName));
        if (startDate) alerts = alerts.filter(a => new Date(a.triggerTime) >= new Date(startDate));
        if (endDate) alerts = alerts.filter(a => new Date(a.triggerTime) <= new Date(endDate));

        // 分页
        const page = parseInt(req.query.page) || 1;
        const pageSize = parseInt(req.query.pageSize) || 20;
        const total = alerts.length;
        const start = (page - 1) * pageSize;
        const pagedAlerts = alerts.slice(start, start + pageSize);

        res.json({
            success: true,
            data: {
                alerts: pagedAlerts,
                pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) }
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// GET /api/alerts/stats
exports.getAlertStats = (req, res) => {
    try {
        const data = loadMockAlerts();
        res.json({ success: true, data: data.statistics });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// GET /api/alerts/:id
exports.getAlertById = (req, res) => {
    try {
        const data = loadMockAlerts();
        const alert = data.alerts.find(a => a.id === req.params.id);
        if (!alert) return res.status(404).json({ success: false, message: '告警不存在' });
        res.json({ success: true, data: alert });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// POST /api/alerts
exports.createAlert = (req, res) => {
    try {
        const { level, type, elderlyId, elderlyName, room, heartRate, bloodOxygen, description } = req.body;
        const newAlert = {
            id: 'ALT-' + new Date().toISOString().replace(/[-:T]/g, '').substring(0, 12),
            level: level || 'L3',
            levelName: level === 'L1' ? '紧急告警' : (level === 'L2' ? '严重告警' : '一般告警'),
            type: type || '未知',
            elderlyId, elderlyName, room,
            heartRate, bloodOxygen,
            status: '待处理',
            triggerTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
            description,
            aiConfidence: 0.85,
            networkPolicy: level === 'L1' ? 'SRv6显式路径+算网切片' : '轻量级QoS(EF队列)',
            latency: level === 'L1' ? 3.0 : 15.0,
            resolved: false
        };
        // 在实际项目中会写入数据库
        res.status(201).json({ success: true, data: newAlert, message: '告警已创建，网络保障策略已自动触发' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// PUT /api/alerts/:id/confirm
exports.confirmAlert = (req, res) => {
    res.json({
        success: true,
        data: { status: '处理中', confirmTime: new Date().toISOString().replace('T', ' ').substring(0, 19) },
        message: '告警已确认，请立即前往处理'
    });
};

// PUT /api/alerts/:id/resolve
exports.resolveAlert = (req, res) => {
    res.json({
        success: true,
        data: { status: '已完成', resolveTime: new Date().toISOString().replace('T', ' ').substring(0, 19) },
        message: '告警已标记为完成'
    });
};

// PUT /api/alerts/:id/close
exports.closeAlert = (req, res) => {
    res.json({ success: true, data: { status: '已关闭' }, message: '告警已关闭' });
};
