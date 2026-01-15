/**
 * 奇门遁甲历法计算
 * 包括干支、节气、时辰等计算
 */

import { TIANGAN, DIZHI, SHICHEN, JIEQI } from './constants';

/**
 * 获取天干地支
 */
export function getGanZhi(num: number, type: 'tian' | 'di'): string {
  if (type === 'tian') {
    return TIANGAN[num % 10];
  }
  return DIZHI[num % 12];
}

/**
 * 计算年干支
 */
export function getYearGanZhi(year: number): string {
  // 1984年是甲子年（开始新一轮60甲子）
  const baseYear = 1984;
  const offset = year - baseYear;
  const ganIndex = (offset + 0) % 10;
  const zhiIndex = (offset + 0) % 12;
  return TIANGAN[ganIndex >= 0 ? ganIndex : ganIndex + 10] + 
         DIZHI[zhiIndex >= 0 ? zhiIndex : zhiIndex + 12];
}

/**
 * 计算月干支
 */
export function getMonthGanZhi(year: number, month: number): string {
  // 年上起月法
  const yearGanIndex = TIANGAN.indexOf(getYearGanZhi(year)[0]);
  const monthGanBase = (yearGanIndex % 5) * 2;
  const monthGanIndex = (monthGanBase + month - 1) % 10;
  const monthZhiIndex = (month + 1) % 12; // 寅月开始
  
  return TIANGAN[monthGanIndex] + DIZHI[monthZhiIndex];
}

/**
 * 计算日干支
 */
export function getDayGanZhi(date: Date): string {
  // 使用基准日期计算（2000-01-01是戊辰日）
  const baseDate = new Date(2000, 0, 1);
  const baseDayNum = 4; // 戊辰，戊=4，辰=4
  
  const daysDiff = Math.floor((date.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));
  
  const ganIndex = (4 + daysDiff) % 10;
  const zhiIndex = (4 + daysDiff) % 12;
  
  return TIANGAN[ganIndex >= 0 ? ganIndex : ganIndex + 10] + 
         DIZHI[zhiIndex >= 0 ? zhiIndex : zhiIndex + 12];
}

/**
 * 计算时辰
 */
export function getShiChen(hour: number): typeof SHICHEN[number] {
  if (hour === 23) {
    return SHICHEN[0]; // 子时
  }
  
  for (const shi of SHICHEN) {
    if (shi.hours.includes(hour)) {
      return shi;
    }
  }
  
  return SHICHEN[0];
}

/**
 * 计算时干支
 */
export function getHourGanZhi(date: Date): string {
  const dayGan = getDayGanZhi(date)[0];
  const dayGanIndex = TIANGAN.indexOf(dayGan);
  const hour = date.getHours();
  const shiChen = getShiChen(hour);
  const zhiIndex = DIZHI.indexOf(shiChen.dizhi);
  
  // 日上起时法
  const hourGanBase = (dayGanIndex % 5) * 2;
  const hourGanIndex = (hourGanBase + zhiIndex) % 10;
  
  return TIANGAN[hourGanIndex] + shiChen.dizhi;
}

/**
 * 简化节气计算（基于公历月份的近似）
 */
export function getJieQi(date: Date): string {
  const month = date.getMonth();
  const day = date.getDate();
  
  // 简化的节气日期（实际应使用精确算法）
  const jieqiDates = [
    [4, 19], [18, 3],   // 立春、雨水
    [5, 20], [20, 4],   // 惊蛰、春分
    [4, 20], [20, 5],   // 清明、谷雨
    [5, 21], [21, 6],   // 立夏、小满
    [5, 21], [21, 7],   // 芒种、夏至
    [7, 22], [22, 8],   // 小暑、大暑
    [7, 23], [22, 8],   // 立秋、处暑
    [7, 23], [23, 9],   // 白露、秋分
    [8, 23], [23, 10],  // 寒露、霜降
    [7, 22], [22, 11],  // 立冬、小雪
    [7, 21], [21, 0],   // 大雪、冬至
    [5, 20], [20, 1],   // 小寒、大寒
  ];
  
  let jieqiIndex = month * 2;
  
  // 判断是在节还是气
  const [jieDay, qiMonth] = jieqiDates[jieqiIndex];
  if (day >= jieDay) {
    return JIEQI[jieqiIndex];
  } else if (jieqiIndex > 0) {
    return JIEQI[jieqiIndex - 1];
  }
  
  return JIEQI[0];
}

/**
 * 判断阴遁还是阳遁
 */
export function getYinYangDun(jieqi: string): '阳遁' | '阴遁' {
  const yangdunJieqi = ['冬至', '小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种'];
  
  if (yangdunJieqi.includes(jieqi)) {
    return '阳遁';
  }
  return '阴遁';
}

/**
 * 计算局数（简化版）
 */
export function getJuShu(jieqi: string, dayGan: string): number {
  // 根据节气和日干计算局数（1-9局）
  // 这是简化算法，实际应使用完整的置闰法
  const jieqiIndex = JIEQI.indexOf(jieqi);
  const ganIndex = TIANGAN.indexOf(dayGan);
  
  // 简化计算：根据节气分配局数
  const juShuMap = [
    7, 8, 9, 1, 2, 3, // 冬至到清明
    4, 5, 6, 7, 8, 9, // 谷雨到芒种
    1, 2, 3, 4, 5, 6, // 夏至到霜降
    7, 8, 9, 1, 2, 3  // 立冬到大寒
  ];
  
  return juShuMap[jieqiIndex % 24];
}

/**
 * 获取值符（直符）
 */
export function getZhiFu(juShu: number): number {
  // 值符就是局数对应的宫位
  return juShu;
}

/**
 * 计算完整的四柱信息
 */
export interface SiZhu {
  year: string;
  month: string;
  day: string;
  hour: string;
  yearGan: string;
  yearZhi: string;
  monthGan: string;
  monthZhi: string;
  dayGan: string;
  dayZhi: string;
  hourGan: string;
  hourZhi: string;
}

export function getSiZhu(date: Date): SiZhu {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  
  const yearGanZhi = getYearGanZhi(year);
  const monthGanZhi = getMonthGanZhi(year, month);
  const dayGanZhi = getDayGanZhi(date);
  const hourGanZhi = getHourGanZhi(date);
  
  return {
    year: yearGanZhi,
    month: monthGanZhi,
    day: dayGanZhi,
    hour: hourGanZhi,
    yearGan: yearGanZhi[0],
    yearZhi: yearGanZhi[1],
    monthGan: monthGanZhi[0],
    monthZhi: monthGanZhi[1],
    dayGan: dayGanZhi[0],
    dayZhi: dayGanZhi[1],
    hourGan: hourGanZhi[0],
    hourZhi: hourGanZhi[1],
  };
}
