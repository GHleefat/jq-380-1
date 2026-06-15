import type { Station } from '@/types/radio';

export const STATIONS: Station[] = [
  {
    id: 'fm1',
    name: '经典老歌台',
    frequency: 89.1,
    band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    description: '回味经典金曲'
  },
  {
    id: 'fm2',
    name: '轻音乐频道',
    frequency: 92.5,
    band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    description: '舒缓放松音乐'
  },
  {
    id: 'fm3',
    name: '新闻资讯台',
    frequency: 96.8,
    band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    description: '实时新闻播报'
  },
  {
    id: 'fm4',
    name: '流行音乐台',
    frequency: 101.3,
    band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    description: '最新流行金曲'
  },
  {
    id: 'fm5',
    name: '怀旧金曲台',
    frequency: 105.7,
    band: 'FM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    description: '年代怀旧金曲'
  },
  {
    id: 'am1',
    name: '故事广播',
    frequency: 640,
    band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    description: '精彩故事连播'
  },
  {
    id: 'am2',
    name: '评书频道',
    frequency: 820,
    band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    description: '传统评书欣赏'
  },
  {
    id: 'am3',
    name: '戏曲频道',
    frequency: 1050,
    band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    description: '中华戏曲精粹'
  },
  {
    id: 'am4',
    name: '财经资讯',
    frequency: 1280,
    band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    description: '投资理财指南'
  },
  {
    id: 'am5',
    name: '夜间谈心',
    frequency: 1520,
    band: 'AM',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    description: '情感倾诉热线'
  },
];
