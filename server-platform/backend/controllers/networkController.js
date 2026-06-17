const fs = require('fs');
const path = require('path');

const topoPath = path.join(__dirname, '../../mock_data/topology.json');
const statePath = path.join(__dirname, '../../mock_data/network_state.json');

function loadJSON(filePath) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

// GET /api/network/topology
exports.getTopology = (req, res) => {
    try {
        const topo = loadJSON(topoPath);
        res.json({ success: true, data: topo });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// GET /api/network/state
exports.getNetworkState = (req, res) => {
    try {
        const state = loadJSON(statePath);
        // 在真实环境中实时更新时延
        state.timestamp = new Date().toISOString();
        res.json({ success: true, data: state });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// GET /api/network/links
exports.getLinkStatus = (req, res) => {
    try {
        const topo = loadJSON(topoPath);
        const state = loadJSON(statePath);
        // 合并链路实时指标
        const links = topo.links.map(link => {
            const metric = state.linkMetrics.find(m => m.linkId === link.id);
            return { ...link, realtime: metric || null };
        });
        res.json({ success: true, data: links });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// GET /api/network/srv6-policies
exports.getSrv6Policies = (req, res) => {
    try {
        const topo = loadJSON(topoPath);
        const state = loadJSON(statePath);
        res.json({
            success: true,
            data: {
                activePolicy: topo.srv6Policy,
                tunnelStatus: state.srv6TunnelStatus
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// POST /api/network/srv6-policies
exports.createSrv6Policy = (req, res) => {
    const { headend, segmentList, color, description } = req.body;
    const newPolicy = {
        policyId: 'SRv6-POL-' + Date.now(),
        headend: headend || 'pe1',
        segmentList: segmentList || ['FD00:1::1', 'FD00:3::2', 'FD00:4::1'],
        color: color || 100,
        description: description || 'L1生命告警专用SRv6显式路径',
        status: 'active',
        createdAt: new Date().toISOString()
    };
    res.status(201).json({
        success: true,
        data: newPolicy,
        message: 'SRv6策略已下发，显式路径已生效。P99时延预计降至<5ms。'
    });
};

// DELETE /api/network/srv6-policies/:id
exports.deleteSrv6Policy = (req, res) => {
    res.json({
        success: true,
        message: `SRv6策略 ${req.params.id} 已撤销，网络回退至OSPF Best Effort模式。`
    });
};

// GET /api/network/events
exports.getNetworkEvents = (req, res) => {
    try {
        const state = loadJSON(statePath);
        let events = state.eventLog || [];
        const { level, type, limit } = req.query;
        if (level) events = events.filter(e => e.level === level);
        if (type) events = events.filter(e => e.type === type);
        if (limit) events = events.slice(0, parseInt(limit));
        res.json({ success: true, data: events });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
