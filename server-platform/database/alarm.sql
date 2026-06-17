-- ============================================
-- 智慧养老算网协同系统 - 告警数据库
-- ============================================

CREATE DATABASE IF NOT EXISTS elderly_care_srv6
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE elderly_care_srv6;

-- 告警记录表
CREATE TABLE IF NOT EXISTS alerts (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    alert_id        VARCHAR(32) NOT NULL UNIQUE COMMENT '告警编号，如 ALT-20260617-001',
    level           ENUM('L1','L2','L3','L4') NOT NULL COMMENT '告警等级',
    type            VARCHAR(50) NOT NULL COMMENT '告警类型：跌倒检测/心率异常/呼吸异常/离床超时等',
    elderly_id      INT NOT NULL COMMENT '老人ID',
    elderly_name    VARCHAR(32) NOT NULL COMMENT '老人姓名',
    room            VARCHAR(20) NOT NULL COMMENT '房间号',
    bed             VARCHAR(20) NOT NULL COMMENT '床位号',
    age             TINYINT UNSIGNED DEFAULT 0 COMMENT '年龄',
    gender          ENUM('男','女') DEFAULT '男' COMMENT '性别',
    history         TEXT COMMENT '既往病史',
    heart_rate      INT DEFAULT 0 COMMENT '心率(bpm)',
    blood_oxygen    DECIMAL(5,1) DEFAULT 0.0 COMMENT '血氧饱和度(%)',
    status          ENUM('待处理','处理中','已完成','已关闭') DEFAULT '待处理' COMMENT '处理状态',
    trigger_time    DATETIME NOT NULL COMMENT '触发时间',
    confirm_time    DATETIME DEFAULT NULL COMMENT '确认时间',
    resolve_time    DATETIME DEFAULT NULL COMMENT '完成时间',
    handler         VARCHAR(32) DEFAULT NULL COMMENT '处理人',
    handler_phone   VARCHAR(20) DEFAULT NULL COMMENT '处理人电话',
    description     TEXT COMMENT '事件描述',
    ai_confidence   DECIMAL(5,4) DEFAULT 0.0000 COMMENT 'AI判定置信度',
    network_policy  VARCHAR(100) DEFAULT NULL COMMENT '网络保障策略',
    dscp            VARCHAR(10) DEFAULT NULL COMMENT 'DSCP标记',
    srv6_segment_list TEXT COMMENT 'SRv6段列表(JSON数组)',
    latency_ms      DECIMAL(8,2) DEFAULT 0.00 COMMENT '告警送达时延(ms)',
    is_resolved     TINYINT(1) DEFAULT 0 COMMENT '是否已解决',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_level (level),
    INDEX idx_status (status),
    INDEX idx_elderly (elderly_id),
    INDEX idx_trigger_time (trigger_time),
    INDEX idx_alert_id (alert_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='告警记录表';
