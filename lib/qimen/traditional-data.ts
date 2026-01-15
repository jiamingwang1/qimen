/**
 * 奇门遁甲传统数据库
 * 可直接查询的传统定义和吉凶数据
 */

// 黄道吉日传统数据
export const HUANGDAO_DATA = {
  '建': { ji: 60, desc: '建日可开业、祈福，忌迁徙、出行' },
  '除': { ji: 70, desc: '除日可除旧、沐浴，宜医疗' },
  '满': { ji: 75, desc: '满日可嫁娶、祈福，忌诉讼' },
  '平': { ji: 50, desc: '平日一般，万事可行' },
  '定': { ji: 80, desc: '定日大吉，宜嫁娶、开市、立券' },
  '执': { ji: 55, desc: '执日可捕捉、建筑' },
  '破': { ji: 30, desc: '破日凶，诸事不宜' },
  '危': { ji: 45, desc: '危日宜谨慎行事' },
  '成': { ji: 85, desc: '成日大吉，万事皆宜' },
  '收': { ji: 65, desc: '收日宜收敛、储蓄' },
  '开': { ji: 90, desc: '开日大吉，宜开业、嫁娶' },
  '闭': { ji: 40, desc: '闭日宜闭藏、修养' },
};

// 二十八宿吉凶
export const ERSHIBA_XIU = {
  '角': { ji: 70, desc: '角宿吉，宜婚嫁、修造' },
  '亢': { ji: 40, desc: '亢宿凶，忌动土、开业' },
  '氐': { ji: 80, desc: '氐宿吉，宜嫁娶、祈福' },
  '房': { ji: 85, desc: '房宿大吉，万事皆宜' },
  '心': { ji: 45, desc: '心宿凶，忌婚嫁、移徙' },
  '尾': { ji: 75, desc: '尾宿吉，宜嫁娶、开市' },
  '箕': { ji: 60, desc: '箕宿平，宜祭祀、修造' },
  '斗': { ji: 90, desc: '斗宿大吉，宜开业、嫁娶' },
  '牛': { ji: 50, desc: '牛宿平，一般事项可行' },
  '女': { ji: 40, desc: '女宿凶，忌嫁娶、移徙' },
  '虚': { ji: 45, desc: '虚宿凶，诸事不宜' },
  '危': { ji: 70, desc: '危宿吉，宜祈福、修造' },
  '室': { ji: 85, desc: '室宿大吉，宜嫁娶、开市' },
  '壁': { ji: 75, desc: '壁宿吉，宜修造、祈福' },
  '奎': { ji: 65, desc: '奎宿吉，宜开业、嫁娶' },
  '娄': { ji: 80, desc: '娄宿大吉，万事皆宜' },
  '胃': { ji: 60, desc: '胃宿吉，宜嫁娶、祈福' },
  '昴': { ji: 40, desc: '昴宿凶，忌婚嫁、出行' },
  '毕': { ji: 85, desc: '毕宿大吉，宜嫁娶、开业' },
  '觜': { ji: 45, desc: '觜宿凶，诸事不宜' },
  '参': { ji: 50, desc: '参宿平，一般事项可行' },
  '井': { ji: 75, desc: '井宿吉，宜修造、祈福' },
  '鬼': { ji: 35, desc: '鬼宿大凶，诸事不宜' },
  '柳': { ji: 40, desc: '柳宿凶，忌嫁娶、移徙' },
  '星': { ji: 45, desc: '星宿凶，忌动土、开业' },
  '张': { ji: 80, desc: '张宿吉，宜嫁娶、祈福' },
  '翼': { ji: 55, desc: '翼宿平，一般事项可行' },
  '轸': { ji: 70, desc: '轸宿吉，宜嫁娶、开市' },
};

// 八门吉凶详解
export const BAMEN_DETAIL = {
  '休': {
    ji: 75,
    desc: '休门为水，为休养生息之门',
    suitable: ['休息', '旅游', '疗养', '祈福', '沐浴', '理发'],
    avoid: ['动土', '婚嫁', '开业'],
    fortune: '平和安稳，宜静不宜动',
  },
  '生': {
    ji: 90,
    desc: '生门为土，为生机勃勃之门',
    suitable: ['求财', '开业', '嫁娶', '移徙', '修造', '种植'],
    avoid: ['丧事', '破土', '狩猎'],
    fortune: '生气旺盛，万事皆宜',
  },
  '伤': {
    ji: 40,
    desc: '伤门为木，为伤害损耗之门',
    suitable: ['讨债', '捕捉', '索赔', '打官司'],
    avoid: ['嫁娶', '开业', '远行', '动土'],
    fortune: '易生口舌是非，宜讨债不宜求财',
  },
  '杜': {
    ji: 50,
    desc: '杜门为木，为闭塞阻隔之门',
    suitable: ['躲藏', '守秘', '修炼', '藏匿'],
    avoid: ['开业', '婚嫁', '远行', '求财'],
    fortune: '闭塞不通，宜守不宜攻',
  },
  '景': {
    ji: 80,
    desc: '景门为火，为光明显达之门',
    suitable: ['考试', '求学', '面试', '文书', '宣传', '表演'],
    avoid: ['动土', '移徙'],
    fortune: '光明显达，利文化事业',
  },
  '死': {
    ji: 30,
    desc: '死门为土，为死气沉沉之门',
    suitable: ['吊唁', '狩猎', '捕鱼', '祭祀先人'],
    avoid: ['嫁娶', '开业', '移徙', '动土'],
    fortune: '死气沉沉，万事不宜',
  },
  '惊': {
    ji: 45,
    desc: '惊门为金，为惊恐不安之门',
    suitable: ['捕捉', '索债', '打官司', '考试'],
    avoid: ['嫁娶', '开业', '动土'],
    fortune: '多惊恐不安，宜官司捕捉',
  },
  '开': {
    ji: 95,
    desc: '开门为金，为开通顺达之门',
    suitable: ['开业', '嫁娶', '出行', '移徙', '求财', '交易'],
    avoid: ['丧事', '破土'],
    fortune: '开通顺达，百事大吉',
  },
};

// 九星吉凶详解
export const JIUXING_DETAIL = {
  '天蓬': {
    ji: 35,
    desc: '天蓬星属水，主盗贼、暗昧',
    suitable: ['捕盗', '渔猎', '隐藏'],
    avoid: ['嫁娶', '开业', '出行'],
    fortune: '阴晦不明，多盗贼暗昧之事',
  },
  '天芮': {
    ji: 40,
    desc: '天芮星属土，主疾病、田产',
    suitable: ['买地', '建房', '医疗'],
    avoid: ['嫁娶', '开业', '远行'],
    fortune: '主疾病困扰，宜医疗养病',
  },
  '天冲': {
    ji: 60,
    desc: '天冲星属木，主冲动、雷电',
    suitable: ['出兵', '搏斗', '竞技'],
    avoid: ['嫁娶', '祈福', '安葬'],
    fortune: '性急冲动，宜速战速决',
  },
  '天辅': {
    ji: 85,
    desc: '天辅星属木，主文化教育',
    suitable: ['考试', '读书', '培训', '教育', '写作'],
    avoid: ['打官司', '争斗'],
    fortune: '文化显达，利学业功名',
  },
  '天禽': {
    ji: 75,
    desc: '天禽星属土，主中正调和',
    suitable: ['嫁娶', '祈福', '调解', '中介'],
    avoid: ['打官司', '争斗'],
    fortune: '中正调和，利和解调停',
  },
  '天心': {
    ji: 90,
    desc: '天心星属金，主医药高明',
    suitable: ['医疗', '祈福', '求学', '拜师', '修行'],
    avoid: ['动土', '争斗'],
    fortune: '高明清正，利医药修行',
  },
  '天柱': {
    ji: 50,
    desc: '天柱星属金，主建筑支撑',
    suitable: ['建筑', '修造', '立柱'],
    avoid: ['嫁娶', '开业'],
    fortune: '如柱支撑，宜建筑修造',
  },
  '天任': {
    ji: 85,
    desc: '天任星属土，主富贵财富',
    suitable: ['求财', '开业', '交易', '种植', '嫁娶'],
    avoid: ['打官司', '争斗'],
    fortune: '富贵吉祥，大利求财',
  },
  '天英': {
    ji: 80,
    desc: '天英星属火，主文书光明',
    suitable: ['考试', '面试', '文书', '宣传', '表演'],
    avoid: ['动土', '迁移'],
    fortune: '光明显达，利文书功名',
  },
};

// 八神吉凶详解
export const BASHEN_DETAIL = {
  '值符': {
    ji: 90,
    desc: '值符为贵人之神，主权威贵人',
    suitable: ['求官', '见贵', '婚嫁', '开业', '出行'],
    avoid: ['争斗', '打官司'],
    fortune: '贵人相助，百事吉利',
  },
  '腾蛇': {
    ji: 35,
    desc: '腾蛇主虚惊怪异',
    suitable: ['捕蛇', '除害'],
    avoid: ['嫁娶', '出行', '移徙'],
    fortune: '多虚惊怪异，不利常事',
  },
  '太阴': {
    ji: 70,
    desc: '太阴主阴私隐秘',
    suitable: ['密谋', '隐藏', '私事', '阴事'],
    avoid: ['公开', '宣扬'],
    fortune: '宜阴私之事，不宜公开',
  },
  '六合': {
    ji: 95,
    desc: '六合主和合婚姻',
    suitable: ['嫁娶', '合伙', '签约', '和解', '调解'],
    avoid: ['争斗', '分离'],
    fortune: '和合吉祥，大利婚姻合作',
  },
  '白虎': {
    ji: 30,
    desc: '白虎主凶伤血光',
    suitable: ['狩猎', '捕捉', '武事'],
    avoid: ['嫁娶', '出行', '动土', '移徙'],
    fortune: '凶险血光，诸事不宜',
  },
  '玄武': {
    ji: 35,
    desc: '玄武主盗贼阴谋',
    suitable: ['捕盗', '防贼'],
    avoid: ['出行', '开业', '嫁娶'],
    fortune: '多盗贼阴谋，宜防范',
  },
  '九地': {
    ji: 65,
    desc: '九地主柔顺守静',
    suitable: ['守成', '防守', '储蓄', '修养'],
    avoid: ['进攻', '开拓'],
    fortune: '宜守不宜攻，利防守',
  },
  '九天': {
    ji: 85,
    desc: '九天主高远扬名',
    suitable: ['出行', '远行', '升迁', '扬名', '考试'],
    avoid: ['守成', '闭藏'],
    fortune: '高远显达，利扬名远行',
  },
};

// 时辰吉凶传统数据
export const SHICHEN_JIXIONG = {
  '子': { ji: 70, desc: '子时为阴阳交替，宜祈福、祭祀' },
  '丑': { ji: 55, desc: '丑时宜安静休息，不宜远行' },
  '寅': { ji: 80, desc: '寅时为阳气初生，万事开始吉利' },
  '卯': { ji: 85, desc: '卯时为日出之时，大吉' },
  '辰': { ji: 75, desc: '辰时为食时，宜会友、饮食' },
  '巳': { ji: 70, desc: '巳时宜办公、谋事' },
  '午': { ji: 90, desc: '午时阳气最盛，大吉' },
  '未': { ji: 65, desc: '未时宜休息、饮食' },
  '申': { ji: 75, desc: '申时宜谋事、商议' },
  '酉': { ji: 70, desc: '酉时为日落，宜休息' },
  '戌': { ji: 60, desc: '戌时宜归家、安息' },
  '亥': { ji: 55, desc: '亥时宜安静、休养' },
};

// 方位五行对应
export const FANGWEI_WUXING = {
  '正东': { wuxing: '木', color: '#22c55e', suitable: ['求学', '升职', '成长'] },
  '东南': { wuxing: '木', color: '#10b981', suitable: ['文化', '旅游', '婚姻'] },
  '正南': { wuxing: '火', color: '#ef4444', suitable: ['名声', '表演', '光明'] },
  '西南': { wuxing: '土', color: '#d97706', suitable: ['婚姻', '田产', '母亲'] },
  '正西': { wuxing: '金', color: '#f59e0b', suitable: ['收获', '财富', '果断'] },
  '西北': { wuxing: '金', color: '#fbbf24', suitable: ['权威', '贵人', '父亲'] },
  '正北': { wuxing: '水', color: '#3b82f6', suitable: ['智慧', '流动', '秘密'] },
  '东北': { wuxing: '土', color: '#78716c', suitable: ['储蓄', '子孙', '变化'] },
  '中央': { wuxing: '土', color: '#a16207', suitable: ['稳定', '中正', '调和'] },
};

// 事项分类对应的最佳门星神组合
export const SHIXIANG_ZUHE = {
  '婚嫁': {
    bestMen: ['开', '生'],
    bestXing: ['天辅', '天心', '天任'],
    bestShen: ['六合', '值符', '太阴'],
    avoid: ['白虎', '玄武', '腾蛇'],
  },
  '开业': {
    bestMen: ['开', '生', '景'],
    bestXing: ['天任', '天心', '天英'],
    bestShen: ['值符', '九天', '六合'],
    avoid: ['白虎', '玄武', '死门'],
  },
  '搬家': {
    bestMen: ['开', '生', '休'],
    bestXing: ['天任', '天辅', '天心'],
    bestShen: ['值符', '六合', '太阴'],
    avoid: ['白虎', '死门', '伤门'],
  },
  '出行': {
    bestMen: ['开', '休', '生'],
    bestXing: ['天心', '九天', '天辅'],
    bestShen: ['九天', '值符', '六合'],
    avoid: ['白虎', '玄武', '惊门'],
  },
  '求财': {
    bestMen: ['生', '开', '景'],
    bestXing: ['天任', '天心', '天英'],
    bestShen: ['值符', '六合'],
    avoid: ['死门', '白虎', '玄武'],
  },
  '求学': {
    bestMen: ['景', '开', '休'],
    bestXing: ['天辅', '天英', '天心'],
    bestShen: ['值符', '九天', '六合'],
    avoid: ['死门', '白虎'],
  },
};

// 节气对应的吉凶
export const JIEQI_JIXIONG = {
  '立春': { ji: 95, desc: '万物复苏，大吉之日' },
  '雨水': { ji: 70, desc: '雨水润泽，宜种植求财' },
  '惊蛰': { ji: 75, desc: '春雷惊蛰，宜动不宜静' },
  '春分': { ji: 90, desc: '阴阳平衡，万事皆宜' },
  '清明': { ji: 65, desc: '清明祭祖，宜扫墓祭祀' },
  '谷雨': { ji: 80, desc: '雨生百谷，宜种植求财' },
  '立夏': { ji: 85, desc: '夏季开始，宜开业发展' },
  '小满': { ji: 75, desc: '物至于此小得盈满' },
  '芒种': { ji: 70, desc: '农忙时节，宜劳作' },
  '夏至': { ji: 80, desc: '阳气最盛，宜祈福' },
  '小暑': { ji: 65, desc: '天气炎热，宜避暑' },
  '大暑': { ji: 60, desc: '最热时节，宜休养' },
  '立秋': { ji: 85, desc: '秋季开始，宜收获' },
  '处暑': { ji: 75, desc: '暑气将止，宜整理' },
  '白露': { ji: 70, desc: '秋凉露重，宜收敛' },
  '秋分': { ji: 90, desc: '阴阳平衡，万事皆宜' },
  '寒露': { ji: 65, desc: '天气转寒，宜添衣' },
  '霜降': { ji: 60, desc: '霜降天寒，宜储藏' },
  '立冬': { ji: 70, desc: '冬季开始，宜休养' },
  '小雪': { ji: 65, desc: '初雪飘落，宜闭藏' },
  '大雪': { ji: 60, desc: '雪大天寒，宜静养' },
  '冬至': { ji: 85, desc: '阴极阳生，转机之日' },
  '小寒': { ji: 55, desc: '天气寒冷，宜守静' },
  '大寒': { ji: 50, desc: '最寒时节，宜闭藏' },
};

// 根据门星神组合计算综合吉凶
export function calculateJiXiong(men: string, xing: string, shen: string): number {
  const menJi = BAMEN_DETAIL[men as keyof typeof BAMEN_DETAIL]?.ji || 50;
  const xingJi = JIUXING_DETAIL[xing as keyof typeof JIUXING_DETAIL]?.ji || 50;
  const shenJi = BASHEN_DETAIL[shen as keyof typeof BASHEN_DETAIL]?.ji || 50;
  
  // 加权平均：门40%，星30%，神30%
  return Math.round(menJi * 0.4 + xingJi * 0.3 + shenJi * 0.3);
}

// 获取综合建议
export function getComprehensiveAdvice(
  men: string,
  xing: string,
  shen: string,
  shixiang: string
): string[] {
  const advice: string[] = [];
  
  const menDetail = BAMEN_DETAIL[men as keyof typeof BAMEN_DETAIL];
  const xingDetail = JIUXING_DETAIL[xing as keyof typeof JIUXING_DETAIL];
  const shenDetail = BASHEN_DETAIL[shen as keyof typeof BASHEN_DETAIL];
  
  if (menDetail) {
    advice.push(`${men}门：${menDetail.fortune}`);
  }
  
  if (xingDetail) {
    advice.push(`${xing}：${xingDetail.fortune}`);
  }
  
  if (shenDetail) {
    advice.push(`${shen}：${shenDetail.fortune}`);
  }
  
  // 检查是否符合事项要求
  const shixiangData = SHIXIANG_ZUHE[shixiang as keyof typeof SHIXIANG_ZUHE];
  if (shixiangData) {
    if (shixiangData.bestMen.includes(men)) {
      advice.push(`${men}门适合${shixiang}，吉利`);
    }
    if (shixiangData.avoid.includes(men) || shixiangData.avoid.includes(xing) || shixiangData.avoid.includes(shen)) {
      advice.push(`需注意：此组合对${shixiang}有不利因素`);
    }
  }
  
  return advice;
}
