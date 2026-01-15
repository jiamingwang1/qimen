/**
 * 奇门遁甲排盘核心算法
 * 玄天派传承
 */

import { BAMEN, JIUXING, BASHEN, JIUGONG } from './constants';
import { 
  getSiZhu, 
  getJieQi, 
  getYinYangDun, 
  getJuShu, 
  getZhiFu,
  getShiChen,
  type SiZhu 
} from './calendar';

/**
 * 九宫格数据结构
 */
export interface GongWei {
  gongIndex: number;        // 宫位索引 0-8
  gongName: string;         // 宫位名称
  bagua: string;            // 八卦
  direction: string;        // 方位
  element: string;          // 五行
  tianpan: string;          // 天盘（天干）
  dipan: string;            // 地盘（天干）
  men: string;              // 门
  xing: string;             // 星
  shen: string;             // 神
  menColor: string;         // 门的颜色
  xingColor: string;        // 星的颜色
  shenColor: string;        // 神的颜色
}

/**
 * 排盘结果
 */
export interface PaiPanResult {
  dateTime: Date;
  siZhu: SiZhu;
  jieQi: string;
  yinYangDun: '阳遁' | '阴遁';
  juShu: number;
  zhiFu: number;
  zhiShi: number;
  shiChen: string;
  gongWei: GongWei[];
}

/**
 * 根据局数和阴阳遁排布九宫
 */
function arrangeJiuGong(juShu: number, yinYangDun: '阳遁' | '阴遁', siZhu: SiZhu): GongWei[] {
  const gongWei: GongWei[] = [];
  
  // 阳遁顺排，阴遁逆排
  const isYangDun = yinYangDun === '阳遁';
  
  // 地盘固定：戊己庚辛壬癸丁丙乙（从坎宫开始）
  const dipanGan = ['戊', '己', '庚', '辛', '壬', '癸', '丁', '丙', '乙'];
  
  // 天盘根据局数转盘
  const tianpanGan = [...dipanGan];
  const rotateNum = isYangDun ? juShu - 1 : 9 - juShu;
  
  // 旋转天盘
  for (let i = 0; i < rotateNum; i++) {
    const first = tianpanGan.shift();
    if (first) tianpanGan.push(first);
  }
  
  // 八门排布（根据值使门）
  const bamenKeys = Object.keys(BAMEN);
  const menOrder = ['休', '生', '伤', '杜', '景', '死', '惊', '开'];
  
  // 九星排布
  const xingOrder = Object.keys(JIUXING);
  
  // 八神排布
  const shenOrder = Object.keys(BASHEN);
  
  // 填充九宫数据
  for (let i = 0; i < 9; i++) {
    const gong = JIUGONG[i];
    const menKey = menOrder[i % 8];
    const xingKey = xingOrder[i % 9];
    const shenKey = shenOrder[i % 8];
    
    gongWei.push({
      gongIndex: i,
      gongName: gong.name,
      bagua: gong.bagua,
      direction: gong.direction,
      element: gong.element,
      tianpan: tianpanGan[i],
      dipan: dipanGan[i],
      men: menKey,
      xing: xingKey,
      shen: shenKey,
      menColor: BAMEN[menKey as keyof typeof BAMEN].color,
      xingColor: JIUXING[xingKey as keyof typeof JIUXING].color,
      shenColor: BASHEN[shenKey as keyof typeof BASHEN].color,
    });
  }
  
  return gongWei;
}

/**
 * 主排盘函数
 */
export function qimenPaiPan(date: Date = new Date()): PaiPanResult {
  // 1. 计算四柱
  const siZhu = getSiZhu(date);
  
  // 2. 确定节气
  const jieQi = getJieQi(date);
  
  // 3. 确定阴阳遁
  const yinYangDun = getYinYangDun(jieQi);
  
  // 4. 计算局数
  const juShu = getJuShu(jieQi, siZhu.dayGan);
  
  // 5. 确定值符
  const zhiFu = getZhiFu(juShu);
  
  // 6. 确定值使（值使门）
  const zhiShi = (zhiFu + 2) % 9; // 简化算法
  
  // 7. 获取时辰
  const shiChen = getShiChen(date.getHours());
  
  // 8. 排布九宫
  const gongWei = arrangeJiuGong(juShu, yinYangDun, siZhu);
  
  return {
    dateTime: date,
    siZhu,
    jieQi,
    yinYangDun,
    juShu,
    zhiFu,
    zhiShi,
    shiChen: shiChen.name,
    gongWei,
  };
}

/**
 * 根据九宫格布局获取宫位
 */
export function getGongByPosition(gongWei: GongWei[], row: number, col: number): GongWei | null {
  // 九宫格布局：
  // [3, 8, 1]  巽离坤
  // [2, 4, 6]  震中乾
  // [7, 0, 5]  艮坎兑
  const layout = [
    [3, 8, 1],
    [2, 4, 6],
    [7, 0, 5]
  ];
  
  const index = layout[row][col];
  return gongWei[index] || null;
}
