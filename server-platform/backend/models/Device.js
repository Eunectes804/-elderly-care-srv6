/**
 * 设备数据模型
 */
class Device {
    constructor(data) {
        this.id = data.id || null;
        this.deviceId = data.deviceId || '';
        this.deviceName = data.deviceName || '';
        this.deviceType = data.deviceType || '';      // camera | wearable | gateway | router | sdn_controller
        this.ipAddress = data.ipAddress || '';
        this.macAddress = data.macAddress || '';
        this.location = data.location || '';
        this.roomId = data.roomId || '';
        this.elderlyId = data.elderlyId || null;
        this.status = data.status || 'online';         // online | offline | maintenance | error
        this.cpuUsage = data.cpuUsage || 0;
        this.memoryUsage = data.memoryUsage || 0;
        this.firmwareVer = data.firmwareVer || '';
        this.lastHeartbeat = data.lastHeartbeat || new Date();
    }

    isOnline() {
        return this.status === 'online';
    }

    isEdgeDevice() {
        return ['camera', 'wearable', 'gateway'].includes(this.deviceType);
    }

    isNetworkDevice() {
        return ['router', 'sdn_controller'].includes(this.deviceType);
    }

    toJSON() {
        return { ...this };
    }
}

module.exports = Device;
