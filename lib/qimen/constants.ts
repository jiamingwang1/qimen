/**
 * 奇门遁甲常量定义
 * 玄天派（九天玄女传承）
 */

// 天干
export const TIANGAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'] as const;

// 地支
export const DIZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;

// 八门
export const BAMEN = {
  '休': { name: '休门', color: '#10b981', desc: '休养生息，宜休息、旅游', position: 0 },
  '生': { name: '生门', color: '#22c55e', desc: '生机勃勃，宜求财、开业', position: 1 },
  '伤': { name: '伤门', color: '#ef4444', desc: '伤害之门，宜讨债、索赔', position: 2 },
  '杜': { name: '杜门', color: '#6366f1', desc: '闭塞之门，宜躲藏、守秘', position: 3 },
  '景': { name: '景门', color: '#f59e0b', desc: '光明之门，宜文书、考试', position: 4 },
  '死': { name: '死门', color: '#000000', desc: '死气沉沉，宜吊唁、狩猎', position: 5 },
  '惊': { name: '惊门', color: '#eab308', desc: '惊恐之门，宜捕捉、搏斗', position: 6 },
  '开': { name: '开门', color: '#06b6d4', desc: '开通之门，宜开业、婚嫁', position: 7 },
} as const;

// 九星
export const JIUXING = {
  '天蓬': { name: '天蓬星', element: '水', color: '#3b82f6', desc: '主盗贼、暗昧之事', position: 0 },
  '天芮': { name: '天芮星', element: '土', color: '#78716c', desc: '主疾病、田土之事', position: 1 },
  '天冲': { name: '天冲星', element: '木', color: '#22c55e', desc: '主冲动、雷电之事', position: 2 },
  '天辅': { name: '天辅星', element: '木', color: '#10b981', desc: '主文化、教育之事', position: 3 },
  '天禽': { name: '天禽星', element: '土', color: '#d97706', desc: '主中正、调和之事', position: 4 },
  '天心': { name: '天心星', element: '金', color: '#eab308', desc: '主医药、高明之事', position: 5 },
  '天柱': { name: '天柱星', element: '金', color: '#f59e0b', desc: '主建筑、支撑之事', position: 6 },
  '天任': { name: '天任星', element: '土', color: '#a16207', desc: '主富贵、财富之事', position: 7 },
  '天英': { name: '天英星', element: '火', color: '#ef4444', desc: '主文书、光明之事', position: 8 },
} as const;

// 八神
export const BASHEN = {
  '值符': { name: '值符', color: '#fbbf24', desc: '主贵人、权威', position: 0 },
  '腾蛇': { name: '腾蛇', color: '#dc2626', desc: '主虚惊、怪异', position: 1 },
  '太阴': { name: '太阴', color: '#a78bfa', desc: '主阴私、暗昧', position: 2 },
  '六合': { name: '六合', color: '#10b981', desc: '主婚姻、合作', position: 3 },
  '白虎': { name: '白虎', color: '#f3f4f6', desc: '主凶伤、血光', position: 4 },
  '玄武': { name: '玄武', color: '#1e293b', desc: '主盗贼、阴谋', position: 5 },
  '九地': { name: '九地', color: '#78716c', desc: '主柔顺、静止', position: 6 },
  '九天': { name: '九天', color: '#60a5fa', desc: '主高远、扬名', position: 7 },
} as const;

// 九宫位置（洛书）
export const JIUGONG = [
  { name: '坎一宫', position: 'bottom', bagua: '坎', element: '水', number: 1, direction: '正北' },
  { name: '坤二宫', position: 'bottom-left', bagua: '坤', element: '土', number: 2, direction: '西南' },
  { name: '震三宫', position: 'left', bagua: '震', element: '木', number: 3, direction: '正东' },
  { name: '巽四宫', position: 'top-left', bagua: '巽', element: '木', number: 4, direction: '东南' },
  { name: '中五宫', position: 'center', bagua: '中', element: '土', number: 5, direction: '中央' },
  { name: '乾六宫', position: 'top-right', bagua: '乾', element: '金', number: 6, direction: '西北' },
  { name: '兑七宫', position: 'right', bagua: '兑', element: '金', number: 7, direction: '正西' },
  { name: '艮八宫', position: 'bottom-right', bagua: '艮', element: '土', number: 8, direction: '东北' },
  { name: '离九宫', position: 'top', bagua: '离', element: '火', number: 9, direction: '正南' },
] as const;

// 二十四节气
export const JIEQI = [
  '立春', '雨水', '惊蛰', '春分', '清明', '谷雨',
  '立夏', '小满', '芒种', '夏至', '小暑', '大暑',
  '立秋', '处暑', '白露', '秋分', '寒露', '霜降',
  '立冬', '小雪', '大雪', '冬至', '小寒', '大寒'
] as const;

// 十二时辰
export const SHICHEN = [
  { name: '子时', hours: [23, 0], dizhi: '子' },
  { name: '丑时', hours: [1, 2], dizhi: '丑' },
  { name: '寅时', hours: [3, 4], dizhi: '寅' },
  { name: '卯时', hours: [5, 6], dizhi: '卯' },
  { name: '辰时', hours: [7, 8], dizhi: '辰' },
  { name: '巳时', hours: [9, 10], dizhi: '巳' },
  { name: '午时', hours: [11, 12], dizhi: '午' },
  { name: '未时', hours: [13, 14], dizhi: '未' },
  { name: '申时', hours: [15, 16], dizhi: '申' },
  { name: '酉时', hours: [17, 18], dizhi: '酉' },
  { name: '戌时', hours: [19, 20], dizhi: '戌' },
  { name: '亥时', hours: [21, 22], dizhi: '亥' },
] as const;

// 九宫格布局（洛书顺序）
export const JIUGONG_LAYOUT = [
  [3, 8, 1], // 震巽离
  [2, 4, 6], // 坤中乾
  [7, 0, 5], // 兑坎艮
] as const;

// 阴阳遁局数
export const YANGDUN = ['冬至', '大寒', '雨水', '春分', '谷雨', '小满', '夏至', '大暑', '处暑'];
export const YINDUN = ['夏至', '大暑', '处暑', '秋分', '霜降', '小雪', '冬至', '大寒', '雨水'];
