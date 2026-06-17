/**
 * 网络运行日志模型
 */
class NetworkLog {
    constructor(data) {
        this.id = data.id || null;
        this.eventType = data.eventType || 'INFO';   // ALERT | NETWORK | CONTROL | ERROR
        this.level = data.level || 'INFO';            // L1 | L2 | INFO
        this.message = data.message || '';
        this.detail = data.detail || '';
        this.recordedAt = data.recordedAt || new Date();
    }

    static EVENT_TYPES = ['ALERT', 'NETWORK', 'CONTROL', 'ERROR', 'INFO'];
    static LEVELS = ['L1', 'L2', 'L3', 'L4', 'INFO'];

    toJSON() {
        return {
            id: this.id,
            eventType: this.eventType,
            level: this.level,
            message: this.message,
            detail: this.detail,
            recordedAt: this.recordedAt
        };
    }
}

module.exports = NetworkLog;
