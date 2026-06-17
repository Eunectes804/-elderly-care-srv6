# 确定性的守护：基于 SRv6 算网协同与边缘 AI 的智慧养老生命告警系统

面向智慧养老场景的"云—网—边—端"四层算网协同平台。通过边缘AI实现本地化跌倒检测与体征分析，利用SRv6确定性网络技术保障生命告警数据的毫秒级可靠传输。

## 项目结构

```
SRv6/
├── frontend/                       # 前端页面
│   ├── login.html                  # 登录入口（角色路由）
│   ├── network.html                # 算网云脑 · NOC运维大屏
│   ├── nurse.html                  # 护理看护端控台
│   ├── caregiver/                  # 护理端核心页面
│   │   ├── dashboard.html          # 仪表板 · 全域状态总览
│   │   ├── alarm.html              # 告警中心 · 事件管理
│   │   └── history.html            # 历史记录 · 数据分析
│   └── demo/                       # 动画演示
├── server-platform/                # 后端平台
│   ├── backend/
│   │   ├── app.js                  # Express 主入口
│   │   ├── routes/                 # API 路由
│   │   ├── controllers/            # 业务逻辑
│   │   ├── models/                 # 数据模型
│   │   └── websocket/              # WebSocket 推送
│   ├── database/                   # SQL 建表 + 预填充数据
│   └── mock_data/                  # 前端演示数据
│       ├── topology.json           # 12节点16链路拓扑
│       ├── network_history.json    # 24h 时延回放数据
│       └── alert.json              # 告警模拟数据
└── cjzs/                           # 辅助工具
```

## 快速启动

```bash
# 1. 克隆仓库
git clone <repo-url>
cd SRv6/server-platform

# 2. 安装依赖
npm install

# 3. 启动服务
npm start

# 4. 浏览器访问
# http://localhost:3000
```

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | HTML5 · CSS3 · Bootstrap 5 · ECharts 5 · Mustache |
| 后端 | Node.js · Express |
| 数据库 | MySQL 8.0 |
| 网络 | SRv6 · Linux Native SRv6 · FRRouting · Mininet |
| AI | YOLOv8-Pose 姿态检测 |

## 核心特性

- **边缘AI隐私保护**：视频本地分析，仅上传结构化告警，原始数据不出房间
- **SRv6确定性传输**：仅L1生命危急事件触发显式路径绕行拥塞节点，P99时延 < 5ms
- **多社区覆盖**：翠苑养老院 · 阳光社区 · 康桥居家 · 锦绣家园 全域接入
- **SDN云脑回放**：24小时遥测历史数据循环播放，12节点16链路实时着色

## 登录演示

| 角色 | 入口 | 功能 |
|------|------|------|
| 护理看护端 | 登录选择"护理看护端" | 仪表板 · 告警中心 · 历史记录 · 通知家属 |
| 网络运维端 | 登录选择"网络运维端" | 全网拓扑 · SRv6仿真 · 时延回放 · 运营报表 |
