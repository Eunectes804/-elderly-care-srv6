-- ============================================
-- 智慧养老算网协同系统 - 网络运行数据库
-- ============================================

USE elderly_care_srv6;

-- 网络拓扑节点表
CREATE TABLE IF NOT EXISTS network_nodes (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    node_id         VARCHAR(64) NOT NULL UNIQUE COMMENT '节点唯一标识',
    node_name       VARCHAR(100) NOT NULL COMMENT '节点名称',
    node_type       ENUM('edge_gateway','router','controller','server','switch') NOT NULL COMMENT '节点类型',
    ip_address      VARCHAR(45) NOT NULL COMMENT 'IPv6地址',
    location        VARCHAR(100) DEFAULT NULL COMMENT '物理位置',
    role            VARCHAR(50) DEFAULT NULL COMMENT '节点角色',
    status          ENUM('online','offline','congested','error') DEFAULT 'online',
    cpu_usage       DECIMAL(5,2) DEFAULT 0.00,
    memory_usage    DECIMAL(5,2) DEFAULT 0.00,
    pos_x           INT DEFAULT 0 COMMENT '拓扑图X坐标',
    pos_y           INT DEFAULT 0 COMMENT '拓扑图Y坐标',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='网络拓扑节点表';

-- 网络链路表
CREATE TABLE IF NOT EXISTS network_links (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    link_id         VARCHAR(64) NOT NULL UNIQUE COMMENT '链路唯一标识',
    source_node     VARCHAR(64) NOT NULL COMMENT '源节点ID',
    target_node     VARCHAR(64) NOT NULL COMMENT '目标节点ID',
    bandwidth_mbps  INT DEFAULT 1000 COMMENT '带宽(Mbps)',
    utilization     DECIMAL(6,2) DEFAULT 0.00 COMMENT '利用率(%)',
    latency_ms      DECIMAL(8,2) DEFAULT 0.00 COMMENT '当前时延(ms)',
    packet_loss     DECIMAL(6,4) DEFAULT 0.0000 COMMENT '丢包率',
    jitter_ms       DECIMAL(8,2) DEFAULT 0.00 COMMENT '抖动(ms)',
    status          ENUM('normal','congested','standby','down') DEFAULT 'normal',
    link_type       ENUM('fiber','control','backup') DEFAULT 'fiber',
    label           VARCHAR(100) DEFAULT NULL COMMENT '链路标签',
    recorded_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_link (source_node, target_node),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='网络链路表';

-- SRv6策略表
CREATE TABLE IF NOT EXISTS srv6_policies (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    policy_id       VARCHAR(64) NOT NULL UNIQUE COMMENT '策略唯一标识',
    headend_node    VARCHAR(64) NOT NULL COMMENT 'Headend节点ID',
    color           INT DEFAULT 100 COMMENT '策略颜色标识',
    endpoint_ip     VARCHAR(45) NOT NULL COMMENT '终点IPv6地址',
    segment_list    TEXT NOT NULL COMMENT '段列表(JSON数组)',
    description     VARCHAR(255) DEFAULT NULL COMMENT '策略描述',
    trigger_alert   VARCHAR(32) DEFAULT NULL COMMENT '触发告警ID',
    status          ENUM('active','inactive','pending') DEFAULT 'active',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_headend (headend_node),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='SRv6策略表';

-- 网络事件日志表
CREATE TABLE IF NOT EXISTS network_event_log (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_type      ENUM('ALERT','NETWORK','CONTROL','ERROR','INFO') NOT NULL COMMENT '事件类型',
    level           ENUM('L1','L2','L3','L4','INFO') DEFAULT 'INFO' COMMENT '事件等级',
    message         TEXT NOT NULL COMMENT '事件消息',
    detail          TEXT COMMENT '详细信息',
    recorded_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_type_time (event_type, recorded_at),
    INDEX idx_level (level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='网络事件日志表';

-- ============================================
-- 预填充数据 - 模拟真实多社区拓扑
-- ============================================

-- 12个网络节点
INSERT INTO network_nodes (node_id, node_name, node_type, ip_address, location, role, status, cpu_usage, memory_usage, pos_x, pos_y) VALUES
('edge-cuixin-a',  '翠苑A区边缘网关', 'edge_gateway', 'FD00:100:A::1',   '翠苑养老院 A区', '接入12位老人', 'online', 45.2, 62.8, 80, 150),
('edge-cuixin-bc', '翠苑BC区边缘网关','edge_gateway', 'FD00:100:BC::1',  '翠苑养老院 B区/C区','接入18位老人','online', 38.7, 55.3, 80, 280),
('edge-yangguang', '阳光社区边缘网关', 'edge_gateway', 'FD00:200:YG::1',  '阳光社区', '接入3位老人', 'online', 25.1, 38.4, 80, 410),
('edge-kangqiao',  '康桥居家边缘网关', 'edge_gateway', 'FD00:300:KQ::1',  '康桥居家养老', '接入2位老人', 'online', 18.3, 32.1, 80, 540),
('edge-jinxiu',    '锦绣家园边缘网关', 'edge_gateway', 'FD00:400:JX::1',  '锦绣家园社区', '接入2位老人', 'online', 20.5, 35.8, 80, 660),
('agg-west',       '西区汇聚PE-West',   'router',       'FD00:FF01::1',    '城西电信机房3F','SRv6 Headend','online', 56.2, 61.5, 320, 340),
('agg-east',       '东区汇聚PE-East',   'router',       'FD00:FF02::1',    '城东电信机房5F','SRv6 Headend','online', 42.8, 55.2, 320, 560),
('core-p1',        'P1核心路由器',      'router',       'FD00:C001::1',    '市中心核心机房A区','OSPF主干·严重拥塞','congested', 94.8, 88.5, 580, 180),
('core-p2',        'P2核心路由器',      'router',       'FD00:C002::1',    '市中心核心机房B区','SRv6绕行·空闲','online', 8.2, 22.5, 580, 480),
('core-p3',        'P3核心路由器',      'router',       'FD00:C003::1',    '市中心核心机房C区','负载均衡','online', 35.6, 48.2, 580, 340),
('sdn-controller', 'SDN智能控制器',     'controller',   'FD00:SDN1::1',    'NOC运维中心2F','全局算路引擎','online', 32.5, 56.8, 820, 340),
('cloud-platform', '业务云平台',         'server',       'FD00:CLD1::100',  '政务云杭州节点','鲲鹏920 4节点','online', 42.3, 65.7, 820, 120);

-- 16条网络链路 (带宽单位Mbps)
INSERT INTO network_links (link_id, source_node, target_node, bandwidth_mbps, utilization, latency_ms, packet_loss, jitter_ms, status, link_type, label) VALUES
('L-001', 'edge-cuixin-a',  'agg-west',  10000, 52.3, 3.5,  0.0001, 0.3,  'normal',    'fiber',   '翠苑A区→西区汇聚'),
('L-002', 'edge-cuixin-bc', 'agg-west',  10000, 41.8, 3.2,  0.0001, 0.2,  'normal',    'fiber',   '翠苑BC区→西区汇聚'),
('L-003', 'edge-kangqiao',  'agg-west',   1000, 28.5, 5.8,  0.0002, 0.5,  'normal',    'fiber',   '康桥居家→西区汇聚'),
('L-004', 'edge-yangguang', 'agg-east',   1000, 35.2, 4.2,  0.0001, 0.4,  'normal',    'fiber',   '阳光社区→东区汇聚'),
('L-005', 'edge-jinxiu',    'agg-east',   1000, 22.1, 6.1,  0.0002, 0.6,  'normal',    'fiber',   '锦绣家园→东区汇聚'),
('L-010', 'agg-west',       'core-p1',   40000, 96.8, 245.3, 0.0450, 28.5, 'congested', 'fiber',   '⚠ OSPF主链路·严重拥塞'),
('L-011', 'agg-west',       'core-p2',   40000, 6.2,  4.8,   0.0000, 0.3,  'standby',   'fiber',   'SRv6备用通道·空闲'),
('L-012', 'agg-west',       'core-p3',   20000, 45.5, 12.3,  0.0005, 2.1,  'normal',    'fiber',   '常规分流链路'),
('L-020', 'agg-east',       'core-p1',   40000, 94.5, 230.1, 0.0420, 25.8, 'congested', 'fiber',   '⚠ OSPF主链路·严重拥塞'),
('L-021', 'agg-east',       'core-p2',   40000, 5.8,  5.2,   0.0000, 0.4,  'standby',   'fiber',   'SRv6备用通道·空闲'),
('L-022', 'agg-east',       'core-p3',   20000, 38.2, 15.1,  0.0003, 2.5,  'normal',    'fiber',   '常规分流链路'),
('L-030', 'core-p1',        'core-p3',  100000, 62.5, 1.2,   0.0000, 0.1,  'normal',    'fiber',   '核心互联P1↔P3'),
('L-031', 'core-p2',        'core-p3',  100000, 8.5,  1.3,   0.0000, 0.1,  'normal',    'fiber',   '核心互联P2↔P3'),
('L-040', 'core-p3',        'sdn-controller', 10000, 18.5, 2.1, 0.0000, 0.2, 'normal', 'control', '南向NETCONF通道'),
('L-041', 'sdn-controller', 'cloud-platform', 10000, 25.3, 1.5, 0.0000, 0.1, 'normal', 'control', '北向REST API'),
('L-042', 'core-p3',        'cloud-platform', 10000, 32.8, 2.5, 0.0001, 0.3, 'normal', 'fiber',   '数据面上云通道');

-- 当前SRv6策略
INSERT INTO srv6_policies (policy_id, headend_node, color, endpoint_ip, segment_list, description, trigger_alert, status) VALUES
('SRv6-POL-001', 'agg-west', 100, 'FD00:CLD1::100',
 '["FD00:FF01::1","FD00:C002::1","FD00:C003::1","FD00:CLD1::100"]',
 'L1生命告警SRv6显式路径：西区汇聚→P2备用→P3核心→云平台，绕开P1拥塞节点',
 'ALT-20260617-001', 'active');

-- 网络事件日志
INSERT INTO network_event_log (event_type, level, message, detail, recorded_at) VALUES
('ALERT',   'L1',   '翠苑B区205室周奶奶跌倒，边缘节点自动触发SRv6路径切换', '心率180bpm,血氧85%,AI置信度99.5%,东区PE-East转发至SRv6隧道', '2026-06-17 15:10:42'),
('ALERT',   'L1',   '阳光社区5栋102户王爷爷跌倒，SRv6专线已建立', '心率155bpm,血氧89%,AI置信度98.7%,西区PE-West触发段路由', '2026-06-17 14:32:18'),
('NETWORK', 'INFO', 'SDN控制器向PE-West下发SRv6策略: Segment List共4跳', '绕开核心P1拥塞节点(利用率96.8%),经P2备用→P3核心→云平台', '2026-06-17 14:32:19'),
('NETWORK', 'INFO', 'SRv6显式路径生效! L1告警端到端时延245ms→3.8ms', '丢包率4.5%→0.00%,抖动28.5ms→0.15ms,确定性保障达成', '2026-06-17 14:32:20'),
('NETWORK', 'INFO', '第二条L1告警流复用SRv6隧道，无需新建策略', '当前隧道承载2条L1保护流,P99时延稳定在3.8ms', '2026-06-17 15:10:43');
