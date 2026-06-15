## 1. 架构设计

```mermaid
graph TD
    A["用户交互层 (React UI)"] --> B["状态管理层 (RadioStore)"]
    B --> C["音频引擎层 (Web Audio API)"]
    C --> D["输出设备 (扬声器)"]
    
    A1["调谐旋钮组件"] --> A
    A2["电源开关组件"] --> A
    A3["音量旋钮组件"] --> A
    A4["AM/FM切换组件"] --> A
    A5["频率刻度盘组件"] --> A
    
    C1["白噪音生成器"] --> C
    C2["电台音频播放器"] --> C
    C3["信号混合器"] --> C
    C4["滤波器"] --> C
    C5["主音量控制"] --> C
```

## 2. 技术描述

- **前端框架**: React@18 + TypeScript + Vite@5
- **样式方案**: TailwindCSS@3 + 自定义CSS变量
- **音频处理**: 原生 Web Audio API (无第三方音频库)
- **状态管理**: React useState/useReducer (轻量级场景，无需Redux)
- **图标方案**: 纯CSS绘制 + SVG图标

### 核心技术选型说明

1. **Web Audio API**：用于生成白噪音、创建滤波器、混合音频、控制音量。核心API包括：
   - `AudioContext` - 音频上下文
   - `ScriptProcessorNode` / `AudioWorklet` - 生成白噪音
   - `BiquadFilterNode` - 模拟收音机滤波效果
   - `GainNode` - 音量控制和信号混合
   - `HTMLAudioElement` - 播放预置电台音频

2. **旋钮交互实现**：
   - 使用鼠标事件 `mousedown/mousemove/mouseup` 实现拖拽旋转
   - 通过计算鼠标位置与旋钮中心的夹角来确定旋转角度
   - 使用 `requestAnimationFrame` 实现平滑的旋钮动画

3. **电台匹配算法**：
   - 预置电台数据包含频率、名称、音频URL、模式(AM/FM)
   - 实时计算当前频率与各电台的差值
   - 使用高斯函数或线性衰减计算信号强度
   - 根据信号强度交叉淡入淡出噪音和音乐

## 3. 目录结构

```
src/
├── components/
│   ├── RadioBody.tsx        # 收音机主体外壳
│   ├── TuningKnob.tsx       # 调谐旋钮组件
│   ├── VolumeKnob.tsx       # 音量旋钮组件
│   ├── FrequencyDial.tsx    # 频率刻度盘组件
│   ├── PowerSwitch.tsx      # 电源开关组件
│   ├── BandSwitch.tsx       # AM/FM切换组件
│   ├── SignalIndicator.tsx  # 信号强度指示器
│   └── StationLabel.tsx     # 电台名称标签
├── hooks/
│   ├── useRadioEngine.ts    # 收音机核心引擎Hook
│   ├── useKnobDrag.ts       # 旋钮拖拽Hook
│   └── useAudioGenerator.ts # 音频生成Hook
├── data/
│   └── stations.ts          # 预置电台数据
├── types/
│   └── radio.ts             # TypeScript类型定义
├── utils/
│   └── audio.ts             # 音频工具函数
├── App.tsx                  # 主应用组件
├── main.tsx                 # 入口文件
└── index.css                # 全局样式和主题变量
```

## 4. 类型定义

```typescript
// types/radio.ts
export interface Station {
  id: string;
  name: string;
  frequency: number;      // 频率，单位MHz
  band: 'AM' | 'FM';
  audioUrl: string;       // 音频片段URL
  description?: string;
}

export interface RadioState {
  isPowered: boolean;
  currentFrequency: number;
  volume: number;         // 0-100
  band: 'AM' | 'FM';
  signalStrength: number; // 0-1，当前信号强度
  currentStation: Station | null;
}

export interface FrequencyRange {
  min: number;
  max: number;
  step: number;
}

export const AM_RANGE: FrequencyRange = { min: 530, max: 1710, step: 10 };
export const FM_RANGE: FrequencyRange = { min: 87.5, max: 108, step: 0.1 };
```

## 5. 预置电台数据

```typescript
// data/stations.ts
export const STATIONS: Station[] = [
  // FM 电台
  { id: 'fm1', name: '经典老歌台', frequency: 89.1, band: 'FM', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    description: '回味经典金曲' },
  { id: 'fm2', name: '轻音乐频道', frequency: 92.5, band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    description: '舒缓放松音乐' },
  { id: 'fm3', name: '新闻资讯台', frequency: 96.8, band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    description: '实时新闻播报' },
  { id: 'fm4', name: '流行音乐台', frequency: 101.3, band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    description: '最新流行金曲' },
  { id: 'fm5', name: '怀旧金曲台', frequency: 105.7, band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    description: '年代怀旧金曲' },
  // AM 电台
  { id: 'am1', name: '故事广播', frequency: 640, band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    description: '精彩故事连播' },
  { id: 'am2', name: '评书频道', frequency: 820, band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    description: '传统评书欣赏' },
  { id: 'am3', name: '戏曲频道', frequency: 1050, band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    description: '中华戏曲精粹' },
  { id: 'am4', name: '财经资讯', frequency: 1280, band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    description: '投资理财指南' },
  { id: 'am5', name: '夜间谈心', frequency: 1520, band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    description: '情感倾诉热线' },
];
```

## 6. 音频引擎核心逻辑

### 白噪音生成
使用 `AudioWorklet` 或 `ScriptProcessorNode` 生成实时白噪音，模拟收音机静态噪音。

### 信号混合算法
```typescript
// 计算信号强度 (0-1)
function calculateSignalStrength(
  currentFreq: number, 
  stationFreq: number, 
  bandwidth: number
): number {
  const diff = Math.abs(currentFreq - stationFreq);
  // 高斯衰减，bandwidth控制电台宽度
  return Math.exp(-(diff * diff) / (2 * bandwidth * bandwidth));
}

// 混合音频：噪音音量 = 1 - 信号强度，音乐音量 = 信号强度
noiseGain.gain.value = (1 - signalStrength) * masterVolume;
musicGain.gain.value = signalStrength * masterVolume;
```

### AM/FM模式差异
- AM模式：带宽较窄 (±5kHz)，音质较差，噪音更多
- FM模式：带宽较宽 (±100kHz)，音质较好，噪音更少

