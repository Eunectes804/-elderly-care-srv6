-- ============================================
-- 智慧养老算网协同系统 - 设备数据库
-- ============================================

USE elderly_care_srv6;

-- 设备信息表
CREATE TABLE IF NOT EXISTS devices (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    device_id       VARCHAR(64) NOT NULL UNIQUE COMMENT '设备唯一标识',
    device_name     VARCHAR(100) NOT NULL COMMENT '设备名称',
    device_type     ENUM('camera','wearable','gateway','router','sdn_controller','server') NOT NULL COMMENT '设备类型',
    ip_address      VARCHAR(45) DEFAULT NULL COMMENT 'IP地址(IPv4/IPv6)',
    mac_address     VARCHAR(17) DEFAULT NULL COMMENT 'MAC地址',
    location        VARCHAR(100) DEFAULT NULL COMMENT '部署位置',
    room_id         VARCHAR(20) DEFAULT NULL COMMENT '关联房间号',
    elderly_id      INT DEFAULT NULL COMMENT '关联老人ID(可穿戴设备)',
    status          ENUM('online','offline','maintenance','error') DEFAULT 'online' COMMENT '设备状态',
    cpu_usage       DECIMAL(5,2) DEFAULT 0.00 COMMENT 'CPU使用率(%)',
    memory_usage    DECIMAL(5,2) DEFAULT 0.00 COMMENT '内存使用率(%)',
    firmware_ver    VARCHAR(20) DEFAULT NULL COMMENT '固件版本',
    last_heartbeat  DATETIME DEFAULT NULL COMMENT '最后心跳时间',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_type (device_type),
    INDEX idx_status (status),
    INDEX idx_location (location),
    INDEX idx_elderly (elderly_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='设备信息表';

-- 设备心跳日志
CREATE TABLE IF NOT EXISTS device_heartbeat_log (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    device_id       VARCHAR(64) NOT NULL COMMENT '设备ID',
    status          ENUM('online','offline','error') NOT NULL COMMENT '心跳状态',
    cpu_usage       DECIMAL(5,2) DEFAULT 0.00,
    memory_usage    DECIMAL(5,2) DEFAULT 0.00,
    message         VARCHAR(255) DEFAULT NULL COMMENT '附加信息',
    recorded_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_time (device_id, recorded_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='设备心跳日志';
