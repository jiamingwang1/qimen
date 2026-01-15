/**
 * 时家奇门遁甲排盘算法
 * 与玄天派不同，时家奇门以时辰为主
 */

import { BAMEN, JIUXING, BASHEN, JIUGONG, TIANGAN, DIZHI } from './constants';
import { 
  getSiZhu, 
  getJieQi, 
  getYinYangDun, 
  getJuShu,
  getShiChen,
  type SiZhu 
} from './calendar';

/**
 * 时家奇门遁甲九宫格数据结构
 */
export interface ShijiaGongWei {
  gongIndex: number;
  gongName: string;
  bagua: string;
  direction: string;
  element: string;
  tianpan: string;      // 天盘
  dipan: string;        // 地盘
  renpan: string;       // 人盘
  men: string;          // 八门
  xing: string;         // 九星
  shen: string;         // 八神
  zhifu: boolean;       // 是否值符
  zhishi: boolean;      // 是否值使
  kongwang: boolean;    // 是否空亡
  menColor: string;
  xingColor: string;
  shenColor: string;
}

/**
 * 时家排盘结果
 */
export interface ShijiaPaiPanResult {
  dateTime: Date;
  siZhu: SiZhu;
  jieQi: string;
  yinYangDun: '阳遁' | '阴遁';
  juShu: number;
  zhiFu: number;          // 值符宫位
  zhiShi: number;         // 值使宫位
  shiChen: string;
  xunShou: string;        // 旬首
  kongWang: string[];     // 空亡
  gongWei: ShijiaGongWei[];
  paipaiMethod: '时家奇门';
}

/**
 * 计算旬首和空亡
 */
function getXunShouKongWang(dayGan: string, dayZhi: string): { xunShou: string; kongWang: string[] } {
  const ganIndex = TIANGAN.indexOf(dayGan);
  const zhiIndex = DIZHI.indexOf(dayZhi);
  
  // 计算旬首（甲子、甲戌、甲申、甲午、甲辰、甲寅）
  const xunStartZhi = Math.floor(zhiIndex / 10) * 10;
  const xunShou = '甲' + DIZHI[xunStartZhi % 12];
  
  // 空亡为旬中最后两个地支
  const kongWang = [
    DIZHI[(xunStartZhi + 10) % 12],
    DIZHI[(xunStartZhi + 11) % 12]
  ];
  
  return { xunShou, kongWang };
}

/**
 * 时家奇门排盘 - 以时辰为主
 */
function arrangeShijiaJiuGong(
  juShu: number, 
  yinYangDun: '阳遁' | '阴遁', 
  siZhu: SiZhu,
  hour: number,
  kongWang: string[]
): ShijiaGongWei[] {
  const gongWei: ShijiaGongWei[] = [];
  
  const isYangDun = yinYangDun === '阳遁';
  
  // 时家奇门地盘固定：戊己庚辛壬癸丁丙乙
  const dipanGan = ['戊', '己', '庚', '辛', '壬', '癸', '丁', '丙', '乙'];
  
  // 天盘根据局数和时辰转动
  const tianpanGan = [...dipanGan];
  // 时辰因子
  const hourFactor = Math.floor(hour / 2);
  const rotateNum = isYangDun ? (juShu - 1 + hourFactor) % 9 : (9 - juShu + hourFactor) % 9;
  
  // 旋转天盘
  for (let i = 0; i < rotateNum; i++) {
    const first = tianpanGan.shift();
    if (first) tianpanGan.push(first);
  }
  
  // 人盘（时家特色，根据时辰定人盘）
  const renpanBase = ['壬', '癸', '辛', '庚', '戊', '己', '丁', '丙', '乙'];
  const renpanGan = [...renpanBase];
  for (let i = 0; i < hourFactor; i++) {
    const first = renpanGan.shift();
    if (first) renpanGan.push(first);
  }
  
  // 八门排布（时家以时辰定值使门）
  const menOrder = ['休', '生', '伤', '杜', '景', '死', '惊', '开'];
  const menStartIndex = (juShu - 1 + hourFactor) % 8;
  const menArranged = [];
  for (let i = 0; i < 8; i++) {
    menArranged.push(menOrder[(menStartIndex + i) % 8]);
  }
  menArranged.push(menOrder[0]); // 中宫用休门
  
  // 九星排布（时家根据时辰轮转）
  const xingOrder = Object.keys(JIUXING);
  const xingStartIndex = (juShu - 1 + hourFactor) % 9;
  const xingArranged = [];
  for (let i = 0; i < 9; i++) {
    xingArranged.push(xingOrder[(xingStartIndex + i) % 9]);
  }
  
  // 八神排布
  const shenOrder = Object.keys(BASHEN);
  const shenStartIndex = hourFactor % 8;
  const shenArranged = [];
  for (let i = 0; i < 8; i++) {
    shenArranged.push(shenOrder[(shenStartIndex + i) % 8]);
  }
  shenArranged.push(shenOrder[0]); // 中宫
  
  // 值符值使
  const zhiFuIndex = juShu - 1;
  const zhiShiIndex = (zhiFuIndex + hourFactor) % 9;
  
  // 填充九宫数据
  for (let i = 0; i < 9; i++) {
    const gong = JIUGONG[i];
    const menKey = menArranged[i];
    const xingKey = xingArranged[i];
    const shenKey = shenArranged[i];
    
    // 判断是否空亡
    const isKongWang = kongWang.includes(gong.bagua);
    
    gongWei.push({
      gongIndex: i,
      gongName: gong.name,
      bagua: gong.bagua,
      direction: gong.direction,
      element: gong.element,
      tianpan: tianpanGan[i],
      dipan: dipanGan[i],
      renpan: renpanGan[i],
      men: menKey,
      xing: xingKey,
      shen: shenKey,
      zhifu: i === zhiFuIndex,
      zhishi: i === zhiShiIndex,
      kongwang: isKongWang,
      menColor: BAMEN[menKey as keyof typeof BAMEN].color,
      xingColor: JIUXING[xingKey as keyof typeof JIUXING].color,
      shenColor: BASHEN[shenKey as keyof typeof BASHEN].color,
    });
  }
  
  return gongWei;
}

/**
 * 时家奇门遁甲主排盘函数
 */
export function shijiaPaiPan(date: Date = new Date()): ShijiaPaiPanResult {
  // 1. 计算四柱
  const siZhu = getSiZhu(date);
  
  // 2. 确定节气
  const jieQi = getJieQi(date);
  
  // 3. 确定阴阳遁
  const yinYangDun = getYinYangDun(jieQi);
  
  // 4. 计算局数
  const juShu = getJuShu(jieQi, siZhu.dayGan);
  
  // 5. 计算旬首和空亡
  const { xunShou, kongWang } = getXunShouKongWang(siZhu.dayGan, siZhu.dayZhi);
  
  // 6. 获取时辰
  const shiChen = getShiChen(date.getHours());
  
  // 7. 确定值符值使
  const zhiFu = juShu - 1;
  const zhiShi = (zhiFu + Math.floor(date.getHours() / 2)) % 9;
  
  // 8. 排布九宫（时家方法）
  const gongWei = arrangeShijiaJiuGong(juShu, yinYangDun, siZhu, date.getHours(), kongWang);
  
  return {
    dateTime: date,
    siZhu,
    jieQi,
    yinYangDun,
    juShu,
    zhiFu,
    zhiShi,
    shiChen: shiChen.name,
    xunShou,
    kongWang,
    gongWei,
    paipaiMethod: '时家奇门',
  };
}

/**
 * 时家奇门用神分析（基于生辰八字）
 */
export function analyzeYongShen(siZhu: SiZhu): {
  yongShen: string;
  xiShen: string;
  jiShen: string;
  chouShen: string;
  description: string;
} {
  const dayGan = siZhu.dayGan;
  
  // 简化的用神分析（实际应根据完整八字五行强弱判断）
  const yongShenMap: Record<string, any> = {
    '甲': { yongShen: '水', xiShen: '木', jiShen: '金', chouShen: '土', desc: '甲木需水生扶' },
    '乙': { yongShen: '水', xiShen: '木', jiShen: '金', chouShen: '火', desc: '乙木柔弱需水润' },
    '丙': { yongShen: '木', xiShen: '火', jiShen: '水', chouShen: '土', desc: '丙火需木生旺' },
    '丁': { yongShen: '木', xiShen: '金', jiShen: '水', chouShen: '土', desc: '丁火需木助力' },
    '戊': { yongShen: '火', xiShen: '土', jiShen: '木', chouShen: '金', desc: '戊土需火温暖' },
    '己': { yongShen: '火', xiShen: '土', jiShen: '木', chouShen: '水', desc: '己土需火生养' },
    '庚': { yongShen: '土', xiShen: '金', jiShen: '火', chouShen: '木', desc: '庚金需土生扶' },
    '辛': { yongShen: '土', xiShen: '水', jiShen: '火', chouShen: '木', desc: '辛金需土滋养' },
    '壬': { yongShen: '金', xiShen: '水', jiShen: '土', chouShen: '火', desc: '壬水需金相生' },
    '癸': { yongShen: '金', xiShen: '水', jiShen: '土', chouShen: '木', desc: '癸水需金源泉' },
  };
  
  const result = yongShenMap[dayGan];
  
  return {
    yongShen: result.yongShen,
    xiShen: result.xiShen,
    jiShen: result.jiShen,
    chouShen: result.chouShen,
    description: result.desc,
  };
}
