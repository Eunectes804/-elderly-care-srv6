/**
 * 告警数据模型 (Mongoose/Sequelize 抽象层)
 * 实际项目中使用 ORM 框架，此处为演示用数据结构定义
 */

class Alert {
    constructor(data) {
        this.id = data.id || null;
        this.alertId = data.alertId || '';
        this.level = data.level || 'L3';           // L1 | L2 | L3 | L4
        this.type = data.type || '';                // 跌倒检测 | 心率异常 | 呼吸异常 等
        this.elderlyId = data.elderlyId || 0;
        this.elderlyName = data.elderlyName || '';
        this.room = data.room || '';
        this.bed = data.bed || '';
        this.age = data.age || 0;
        this.gender = data.gender || '男';
        this.history = data.history || '';
        this.heartRate = data.heartRate || 0;
        this.bloodOxygen = data.bloodOxygen || 0;
        this.status = data.status || '待处理';      // 待处理 | 处理中 | 已完成 | 已关闭
        this.triggerTime = data.triggerTime || new Date();
        this.confirmTime = data.confirmTime || null;
        this.resolveTime = data.resolveTime || null;
        this.handler = data.handler || null;
        this.description = data.description || '';
        this.aiConfidence = data.aiConfidence || 0;
        this.networkPolicy = data.networkPolicy || '';
        this.dscp = data.dscp || '';
        this.srv6SegmentList = data.srv6SegmentList || [];
        this.latency = data.latency || 0;
        this.isResolved = data.isResolved || false;
        this.createdAt = data.createdAt || new Date();
        this.updatedAt = data.updatedAt || new Date();
    }

    // 判断是否为生命关键告警
    isLifeCritical() {
        return this.level === 'L1';
    }

    // 是否需要SRv6保障
    requiresSrv6() {
        return this.level === 'L1';
    }

    // 获取响应时限（秒）
    getResponseDeadline() {
        const deadlines = { L1: 60, L2: 300, L3: 900, L4: 3600 };
        return deadlines[this.level] || 3600;
    }

    toJSON() {
        return { ...this };
    }
}

module.exports = Alert;
