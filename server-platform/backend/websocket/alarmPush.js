/**
 * WebSocket 实时告警推送服务
 * 负责向护理端客户端推送实时告警和网络状态更新
 */

class AlarmPushService {
    constructor(server) {
        this.clients = new Set();
        this.alertQueue = [];
        this.initWebSocket(server);
    }

    initWebSocket(server) {
        // 如果使用 ws 库：
        // const WebSocket = require('ws');
        // this.wss = new WebSocket.Server({ server });
        //
        // this.wss.on('connection', (ws) => {
        //     this.clients.add(ws);
        //     console.log('[WebSocket] 客户端已连接，当前连接数:', this.clients.size);
        //
        //     ws.on('close', () => {
        //         this.clients.delete(ws);
        //         console.log('[WebSocket] 客户端已断开，当前连接数:', this.clients.size);
        //     });
        //
        //     ws.on('message', (msg) => {
        //         this.handleMessage(ws, msg);
        //     });
        //
        //     // 发送当前状态
        //     ws.send(JSON.stringify({
        //         type: 'CONNECTION_ESTABLISHED',
        //         message: '已连接到智慧养老告警推送服务',
        //         timestamp: new Date().toISOString()
        //     }));
        // });

        console.log('[AlarmPush] WebSocket 告警推送服务已初始化（需安装 ws 库启用）');
    }

    handleMessage(ws, rawMsg) {
        try {
            const msg = JSON.parse(rawMsg);
            switch (msg.type) {
                case 'ACK_ALERT':
                    // 客户端确认收到告警
                    console.log('[AlarmPush] 客户端确认告警:', msg.alertId);
                    break;
                case 'SUBSCRIBE':
                    // 订阅特定房间的告警
                    ws.rooms = msg.rooms || [];
                    break;
                default:
                    console.log('[AlarmPush] 未知消息类型:', msg.type);
            }
        } catch (e) {
            console.error('[AlarmPush] 消息解析失败:', e);
        }
    }

    /**
     * 推送新告警到所有连接的客户端
     * @param {Object} alert - 告警对象
     */
    pushAlert(alert) {
        const payload = JSON.stringify({
            type: 'NEW_ALERT',
            data: alert,
            timestamp: new Date().toISOString()
        });

        this.clients.forEach(client => {
            if (client.readyState === 1) { // WebSocket.OPEN
                client.send(payload);
            }
        });

        console.log(`[AlarmPush] 已推送告警 ${alert.id} 到 ${this.clients.size} 个客户端`);
    }

    /**
     * 推送网络状态更新
     * @param {Object} networkState - 网络状态对象
     */
    pushNetworkState(networkState) {
        const payload = JSON.stringify({
            type: 'NETWORK_STATE_UPDATE',
            data: networkState,
            timestamp: new Date().toISOString()
        });

        this.clients.forEach(client => {
            if (client.readyState === 1) {
                client.send(payload);
            }
        });
    }

    /**
     * 推送SRv6路径变更通知
     * @param {Object} srv6Info - SRv6策略信息
     */
    pushSrv6Update(srv6Info) {
        const payload = JSON.stringify({
            type: 'SRV6_PATH_UPDATE',
            data: srv6Info,
            timestamp: new Date().toISOString()
        });

        this.clients.forEach(client => {
            if (client.readyState === 1) {
                client.send(payload);
            }
        });

        console.log(`[AlarmPush] 已推送SRv6策略更新，Segment List: ${srv6Info.segmentList?.join(' → ')}`);
    }

    /**
     * 广播系统通知
     * @param {string} message - 通知内容
     * @param {string} level - 通知级别
     */
    broadcast(message, level = 'INFO') {
        const payload = JSON.stringify({
            type: 'SYSTEM_NOTIFICATION',
            data: { message, level },
            timestamp: new Date().toISOString()
        });

        this.clients.forEach(client => {
            if (client.readyState === 1) {
                client.send(payload);
            }
        });
    }

    getConnectedCount() {
        return this.clients.size;
    }
}

module.exports = AlarmPushService;
