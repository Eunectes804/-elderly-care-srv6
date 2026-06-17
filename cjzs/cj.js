const btnTrigger = document.getElementById('btn-trigger');
const btnReset = document.getElementById('btn-reset');
const world = document.getElementById('world');
const grandma = document.getElementById('grandma');
const edgeSensor = document.getElementById('edge-sensor');
const computePanel = document.getElementById('compute-panel');
const wristband = document.getElementById('wristband');
const packet = document.getElementById('packet');
const centerScreen = document.getElementById('center-screen');
const screenDisplay = document.getElementById('screen-display');
const operator = document.getElementById('operator');
const sirenLight = document.getElementById('siren-light');

const popups = [
    document.getElementById('pop-neighbor'),
    document.getElementById('pop-family'),
    document.getElementById('pop-hospital')
];

let timeoutIds = [];

// 清除所有定时器
function clearSequence() {
    timeoutIds.forEach(id => clearTimeout(id));
    timeoutIds = [];
}

// 模拟危机场景触发（增加跌倒持续时间对应的延迟）
btnTrigger.addEventListener('click', () => {
    btnTrigger.disabled = true;
    btnTrigger.innerText = "🚨 危机响应中...";
    clearSequence();

    // 1. 老人完全失去平衡，意外跌倒 (1.8秒的多段带触地回弹动画)
    grandma.classList.add('critical-fall');

    // 2. 1.6秒时老人触地，手环率先感应红光闪烁
    timeoutIds.push(setTimeout(() => {
        wristband.classList.add('wristband-alert');
    }, 1600));

    // 3. 1.8秒 墙壁上的边缘AI摄像头/路由器捕获异常，开启本地计算面板
    timeoutIds.push(setTimeout(() => {
        edgeSensor.classList.add('sensor-alert');
        computePanel.classList.add('show-compute');
    }, 1800));

    // 4. 3.0秒 边缘计算分析完毕(花了1.2s)，提取出特征后仅生成 SRv6 信令并发送
    timeoutIds.push(setTimeout(() => {
        computePanel.classList.remove('show-compute'); // 隐藏计算UI
        packet.style.opacity = '1';
        packet.style.transition = 'left 4s cubic-bezier(0.4, 0, 0.2, 1)';
        packet.style.left = '165vw'; // 穿梭到右侧大屏位置
    }, 3000));

    // 5. 3.0秒 镜头同步跟随推移
    timeoutIds.push(setTimeout(() => {
        world.style.transform = 'translateX(-50%)';
    }, 3000)); 

    // 6. 7.0秒（信令抵达监控室）
    timeoutIds.push(setTimeout(() => {
        packet.style.opacity = '0'; // 隐去光子
        
        centerScreen.classList.add('screen-alert-red');
        screenDisplay.innerHTML = "!! 突发跌倒告警 !!<br><span style='font-size:1.5vw;'>北区3栋502 独居老人倒地！</span>";
        
        operator.classList.add('op-stand-up');
        sirenLight.classList.add('siren-on');
    }, 7000));

    // 7. 7.8秒起 连续弹出多弹窗联动
    timeoutIds.push(setTimeout(() => {
        popups[0].classList.add('pop-active');
    }, 7800));
    timeoutIds.push(setTimeout(() => {
        popups[1].classList.add('pop-active');
    }, 8200));
    timeoutIds.push(setTimeout(() => {
        popups[2].classList.add('pop-active');
    }, 8600));
    
    timeoutIds.push(setTimeout(() => {
        btnTrigger.innerText = "🚨 救援已出动";
    }, 8600));
});

// 重置场景
btnReset.addEventListener('click', () => {
    clearSequence();
    
    // 恢复按钮状态
    btnTrigger.disabled = false;
    btnTrigger.innerText = "🚨 模拟老人跌倒危机";
    
    // 恢复老人、手环状态
    grandma.classList.remove('critical-fall');
    wristband.classList.remove('wristband-alert');
    
    // 恢复边缘节点与计算UI
    edgeSensor.classList.remove('sensor-alert');
    computePanel.classList.remove('show-compute');
    
    // 恢复传输层
    packet.style.transition = 'none';
    packet.style.opacity = '0';
    packet.style.left = '0';
    
    // 恢复镜头
    world.style.transform = 'translateX(0)';
    
    // 恢复监控端
    centerScreen.classList.remove('screen-alert-red');
    screenDisplay.innerHTML = "一切正常";
    operator.classList.remove('op-stand-up');
    sirenLight.classList.remove('siren-on');
    
    popups.forEach(p => p.classList.remove('pop-active'));
});document.addEventListener('DOMContentLoaded', () => {

    // === DOM 元素获取 ==================
    const els = {
        btnTrigger: document.getElementById('btn-trigger'),
        btnReset: document.getElementById('btn-reset'),
        
        world: document.getElementById('world'),          // 整个场景容器，用于推轨镜头
        
        grandma: document.getElementById('grandma'),      // 老人角色
        sensor: document.getElementById('edge-sensor'),   // 边缘节点监控
        
        packet: document.getElementById('packet'),        // 信令/数据流
        
        centerScreen: document.getElementById('center-screen'),   // 大屏
        screenDisplay: document.getElementById('screen-display'), // 大屏文字
        operator: document.getElementById('operator'),            // 操作员角色
        sirenLight: document.getElementById('siren-light'),       // 背景闪红光
        
        popNeighbor: document.getElementById('pop-neighbor'),     // 派单联动1
        popFamily: document.getElementById('pop-family'),         // 派单联动2
        popHospital: document.getElementById('pop-hospital')      // 派单联动3
    };

    let timeline = [];

    // === 核心：连贯流畅的故事剧本 ==================
    const runStory = () => {
        resetStory(); // 执行前确保清空之前的状态
        els.btnTrigger.disabled = true; 
        els.btnTrigger.style.opacity = '0.6';

        // 剧情时刻 [0ms]: 老人家里突发严重跌倒
        els.grandma.classList.add('critical-fall');

        // 剧情时刻 [600ms]: 边缘环境传感器与雷达瞬间被触发
        timeline.push(setTimeout(() => {
            els.sensor.classList.add('sensor-alert');
        }, 600));

        // 剧情时刻 [1500ms]: AI算出最高告警，生成急救信令并驶向网络层
        // 同时：开启摄像机横移，实现「顺着传输切换场景」的圆滑效果
        timeline.push(setTimeout(() => {
            // 包呈现并发射
            els.packet.style.opacity = 1;
            els.packet.style.transition = 'left 2.4s cubic-bezier(0.42, 0, 0.2, 1)';
            els.packet.style.left = '1650px'; 
            
            // 视口长图“推轨镜头”：世界反向滑动 (宽向左移动一屏 1200px)
            els.world.style.transform = 'translateX(-1200px)';
        }, 1500));

        // 剧情时刻 [3900ms]: 这个确定的SRv6信令准时抵达云端监控中心
        timeline.push(setTimeout(() => {
            // 大屏瞬间变红并警报警报字样
            els.centerScreen.classList.add('screen-alert-red');
            els.screenDisplay.innerHTML = '🚨 三级重灾警报 🚨<br><span style="font-size:16px; margin-top:10px;">南环小区3栋201室发生跌倒心停！</span>';
            
            // 重灾红色背景光照亮监控室
            els.sirenLight.classList.add('siren-on');
        }, 3900));

        // 剧情时刻 [4300ms]: 操作员(护工)从工位椅子上非常应激地惊坐起来
        timeline.push(setTimeout(() => {
            els.operator.classList.add('op-stand-up');
        }, 4300));

        // 剧情时刻 [5200ms]: 智能联动，派单模块 1 弹出
        timeline.push(setTimeout(() => {
            els.popNeighbor.classList.add('pop-active');
        }, 5200));

        // 剧情时刻 [6000ms]: 智能联动，派单模块 2 弹出
        timeline.push(setTimeout(() => {
            els.popFamily.classList.add('pop-active');
        }, 6000));

        // 剧情时刻 [6800ms]: 智能联动，派单模块 3 弹出
        timeline.push(setTimeout(() => {
            els.popHospital.classList.add('pop-active');
            
            // 剧情终点，解放大按钮
            els.btnTrigger.disabled = false;
            els.btnTrigger.style.opacity = '1';
        }, 6800));
    };

    // === 重置场景机制 ==================
    const resetStory = () => {
        // 清理剧本时间轴
        timeline.forEach(clearTimeout);
        timeline = [];

        els.btnTrigger.disabled = false;
        els.btnTrigger.style.opacity = '1';

        // 1. 恢复镜头，推回居家场景
        els.world.style.transform = 'translateX(0)';

        // 2. 老人站立
        els.grandma.classList.remove('critical-fall');

        // 3. 边缘网关恢复安静
        els.sensor.classList.remove('sensor-alert');

        // 4. 发射包强制消隐，关闭过渡以实现瞬移复位
        els.packet.style.transition = 'none';
        els.packet.style.left = '400px'; 
        els.packet.style.opacity = 0;
        void els.packet.offsetWidth; // 触发CSS回流刷新

        // 5. 监控中心设备与人员恢复
        els.centerScreen.classList.remove('screen-alert-red');
        els.screenDisplay.innerHTML = '一切正常';
        els.sirenLight.classList.remove('siren-on');
        els.operator.classList.remove('op-stand-up');

        // 6. 隐退所有弹窗
        els.popNeighbor.classList.remove('pop-active');
        els.popFamily.classList.remove('pop-active');
        els.popHospital.classList.remove('pop-active');
    };

    // === 事件绑定 ==================
    els.btnTrigger.addEventListener('click', runStory);
    els.btnReset.addEventListener('click', resetStory);

});document.addEventListener('DOMContentLoaded', () => {
    // === DOM 元素获取 ===
    // 按钮
    const btnTrigger = document.getElementById('btn-trigger');
    const btnReset = document.getElementById('btn-reset');
    
    // 全世界视图
    const world = document.getElementById('world');

    // 场景一：居家对象
    const elderly = document.getElementById('elderly');
    const radarWave = document.getElementById('radar-wave');
    const edgeGateway = document.getElementById('edge-gateway');

    // 传输层
    const alertPacket = document.getElementById('alert-packet');

    // 场景二：云端对象
    const mainScreen = document.getElementById('main-screen');
    const screenContent = document.getElementById('screen-content');
    const pcMonitors = document.querySelectorAll('.pc-monitor');
    const caregiver = document.getElementById('caregiver');

    // 弹窗UI
    const popNeighbor = document.getElementById('pop-neighbor');
    const popFamily = document.getElementById('pop-family');
    const popHospital = document.getElementById('pop-hospital');

    let timeline = [];

    // === 核心剧本逻辑 ===
    const triggerStory = () => {
        resetStory(); // 每当点击重新开始时先把之前的清空
        
        btnTrigger.disabled = true; 
        btnTrigger.style.opacity = '0.6';

        // [0秒] 1. 老人家里发生跌倒
        elderly.classList.add('fall-down');
        
        // [0.8秒] 2. 毫米波雷达立刻捕获剧烈运动
        timeline.push(setTimeout(() => {
            radarWave.classList.add('radar-anim');
        }, 800));

        // [1.5秒] 3. 边缘 AI 网关算力得出“L1严重警报”
        timeline.push(setTimeout(() => {
            edgeGateway.classList.add('red-alert-node');
        }, 1500));

        // [2.2秒] 4. 生成高优数据包，并开始通过 SRv6 通道移动
        timeline.push(setTimeout(() => {
            alertPacket.style.opacity = 1;
            // 包向右滑动 (超出居家页面范围，走向云端)
            alertPacket.style.left = '1600px'; 
            
            // 重要：此时模拟“镜头切换”，将全世界向左平移 1000px，展示出右半部分的调度中心
            world.style.transform = 'translateX(-1000px)';
        }, 2200));

        // [4.8秒] 5. 跨越千里的数据包以毫秒级抵达抢救中心，屏幕爆红
        timeline.push(setTimeout(() => {
            // 中心警报
            mainScreen.classList.add('screen-alert');
            screenContent.style.color = '#ffcdd2';
            screenContent.innerHTML = '🚨 警报：南环小区3栋201老人跌倒伴有心停！<br><span style="font-size:16px;">(确定性报文时延: 4.8ms)</span>';
            
            // PC 屏幕爆红
            pcMonitors.forEach(m => m.classList.add('pc-alert'));
        }, 4800));

        // [5.2秒] 6. 监护员大惊，从椅子上跳起来
        timeline.push(setTimeout(() => {
            caregiver.classList.add('cg-jump');
        }, 5200));

        // [6.0秒] 7. 自动联动：通知邻居
        timeline.push(setTimeout(() => {
            popNeighbor.classList.add('pop-show');
        }, 6000));

        // [6.8秒] 8. 自动联动：发送高优短信给子女
        timeline.push(setTimeout(() => {
            popFamily.classList.add('pop-show');
        }, 6800));

        // [7.6秒] 9. 自动联动：120系统接收定位，完成派单指引
        timeline.push(setTimeout(() => {
            popHospital.classList.add('pop-show');
            btnTrigger.disabled = false; // 剧本执行完毕释放按钮
            btnTrigger.style.opacity = '1';
        }, 7600));
    };

    // === 复位场景逻辑 ===
    const resetStory = () => {
        // 清除剧中时间抽
        timeline.forEach(clearTimeout);
        timeline = [];

        // 功能键恢复
        btnTrigger.disabled = false;
        btnTrigger.style.opacity = '1';

        // 1. 恢复镜头
        world.style.transform = 'translateX(0)';
        
        // 2. 老人恢复
        elderly.classList.remove('fall-down');
        
        // 3. 边端恢复
        radarWave.classList.remove('radar-anim');
        edgeGateway.classList.remove('red-alert-node');
        
        // 4. 数据包重置 (去掉transition瞬间归零)
        alertPacket.style.transition = 'none';
        alertPacket.style.left = '100px';
        alertPacket.style.opacity = 0;
        // 强制回流重绘
        void alertPacket.offsetWidth; 
        alertPacket.style.transition = 'left 2.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        // 5. 抢救监控恢复
        mainScreen.classList.remove('screen-alert');
        screenContent.style.color = '#81c784';
        screenContent.innerHTML = '状态：全区安好';
        pcMonitors.forEach(m => m.classList.remove('pc-alert'));
        
        caregiver.classList.remove('cg-jump');

        // 6. 去除联动UI弹窗
        popNeighbor.classList.remove('pop-show');
        popFamily.classList.remove('pop-show');
        popHospital.classList.remove('pop-show');
    };

    // === 绑定点击事件 ===
    btnTrigger.addEventListener('click', triggerStory);
    btnReset.addEventListener('click', resetStory);
});document.addEventListener('DOMContentLoaded', () => {
    // 缓存 DOM 节点，避免重复查询
    const els = {
        btnStart: document.getElementById('start-btn'),
        btnReset: document.getElementById('reset-btn'),
        person: document.getElementById('person'),
        camBeam: document.getElementById('cam-beam'),
        watchStatus: document.getElementById('watch-status'),
        hrValue: document.getElementById('hr-value'),
        hrLabel: document.getElementById('hr-label'),
        edgeNode: document.getElementById('edge-node'),
        edgeStatus: document.getElementById('edge-status'),
        packet: document.getElementById('packet'),
        alertScreen: document.getElementById('alert-screen'),
        screenMsg: document.getElementById('screen-msg'),
        ambulance: document.getElementById('ambulance')
    };

    let animationTimeouts = []; // 存储所有定时器，方便后续重置

    // 触发跌倒突发事件流程
    const triggerEvent = () => {
        resetScene(); // 防止重复点击，先重置

        // 1. 模拟老人跌倒 (CSS 旋转动画)
        els.person.classList.add('falling');

        // 2. 环境感知层: 摄像头变红扫到跌倒，手环报警 (800ms)
        animationTimeouts.push(setTimeout(() => {
            els.camBeam.classList.add('alert-beam');
            
            els.watchStatus.classList.add('text-danger');
            els.hrValue.innerHTML = '10 BPM ⬇';
            els.hrLabel.innerHTML = '心博骤停警报!';
        }, 800));

        // 3. 边缘网关处理层: 本地推理确认 L1 极速事件，开放隐私并提权 (1500ms)
        animationTimeouts.push(setTimeout(() => {
            els.edgeNode.classList.add('node-danger');
            els.edgeStatus.innerHTML = '⚠️ L1 紧急事件<br>截取关键帧 | 触发 SRv6';
        }, 1500));

        // 4. SDN 调度与发包层: 生成带有 [EF] 标识的告警报文，进入底层绿色通道 (2000ms)
        animationTimeouts.push(setTimeout(() => {
            els.packet.style.opacity = 1;
            els.packet.style.transition = 'left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            els.packet.style.left = '330px'; // 横跨整个网络区域达到云端
        }, 2200));

        // 5. 云端统筹层: 光速收到信令，大屏示警并自动派单 (3000ms)
        animationTimeouts.push(setTimeout(() => {
            els.alertScreen.classList.add('screen-danger');
            els.screenMsg.innerHTML = `
                <div style="color:#ffebee; font-size:20px; font-weight:bold; margin-bottom:8px">🚨 核心生命预警 🚨</div>
                <div style="font-size:12px; color:white">3号床发生跌倒并伴随心停</div>
                <div style="font-size:12px; color:#ffcdd2; margin-top:5px">[SRv6绕路成功: 5ms]</div>
            `;
            
            // 联动急救车弹出
            els.ambulance.classList.add('ambulance-show');
        }, 3000));
    };

    // 重置所有状态与动画
    const resetScene = () => {
        // 清除之前的定时器
        animationTimeouts.forEach(clearTimeout);
        animationTimeouts = [];

        // 重置老人模型
        els.person.classList.remove('falling');
        
        // 重置摄像头
        els.camBeam.classList.remove('alert-beam');
        
        // 重置手环
        els.watchStatus.classList.remove('text-danger');
        els.hrValue.innerHTML = '75 BPM';
        els.hrLabel.innerHTML = '正常平稳';

        // 重置边缘网关
        els.edgeNode.classList.remove('node-danger');
        els.edgeStatus.innerHTML = '运行状态：正常<br>脱敏处理视频';

        // 重置数据报文
        els.packet.style.transition = 'none'; // 瞬间归位，取消缓动
        els.packet.style.left = '-40px';
        els.packet.style.opacity = 0;

        // 重置监控中心
        els.alertScreen.classList.remove('screen-danger');
        els.screenMsg.innerHTML = `
            <div class="status-ok" style="color: #a5d6a7;">✔ 监控无异常</div>
            <div class="sub-msg" style="color: #b0bec5; font-size:13px">隐私保护隔离中...</div>
        `;
        
        // 重置急救车辆
        els.ambulance.classList.remove('ambulance-show');
    };

    // 绑定事件到按钮
    els.btnStart.addEventListener('click', triggerEvent);
    els.btnReset.addEventListener('click', resetScene);
});