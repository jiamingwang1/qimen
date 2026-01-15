/**
 * 周易六十四卦数据和卜卦逻辑
 * 包含完整的卦辞、象辞、彖辞和详细解读
 */

// 八卦基础数据
export const BAGUA = {
  '乾': { symbol: '☰', nature: '天', attribute: '刚健', element: '金', number: 1, lines: [1, 1, 1], description: '乾为天，纯阳之卦，象征刚健、进取、创造' },
  '兑': { symbol: '☱', nature: '泽', attribute: '喜悦', element: '金', number: 2, lines: [1, 1, 0], description: '兑为泽，象征喜悦、和悦、口舌' },
  '离': { symbol: '☲', nature: '火', attribute: '光明', element: '火', number: 3, lines: [1, 0, 1], description: '离为火，象征光明、文明、依附' },
  '震': { symbol: '☳', nature: '雷', attribute: '动', element: '木', number: 4, lines: [1, 0, 0], description: '震为雷，象征震动、行动、长子' },
  '巽': { symbol: '☴', nature: '风', attribute: '入', element: '木', number: 5, lines: [0, 1, 1], description: '巽为风，象征顺入、柔顺、长女' },
  '坎': { symbol: '☵', nature: '水', attribute: '险', element: '水', number: 6, lines: [0, 1, 0], description: '坎为水，象征险陷、智慧、中男' },
  '艮': { symbol: '☶', nature: '山', attribute: '止', element: '土', number: 7, lines: [0, 0, 1], description: '艮为山，象征止息、稳重、少男' },
  '坤': { symbol: '☷', nature: '地', attribute: '柔顺', element: '土', number: 8, lines: [0, 0, 0], description: '坤为地，纯阴之卦，象征柔顺、包容、承载' },
} as const;

// 六十四卦完整数据（包含详细描述）
export interface HexagramData {
  name: string;
  symbol: string;
  upper: string;
  lower: string;
  judgment: string;        // 卦辞
  judgmentDetail: string;  // 卦辞详解
  image: string;           // 象辞
  imageDetail: string;     // 象辞详解
  tuan: string;            // 彖辞
  meaning: string;         // 综合含义
  advice: string;          // 行动建议
  fortune: 'great' | 'good' | 'neutral' | 'caution' | 'bad';
  fortuneAreas: {          // 各方面运势
    career: string;
    wealth: string;
    love: string;
    health: string;
  };
  yaoTexts?: string[];     // 六爻爻辞（可选）
}

export const HEXAGRAMS: Record<string, HexagramData> = {
  '111111': {
    name: '乾为天',
    symbol: '䷀',
    upper: '乾',
    lower: '乾',
    judgment: '元亨利贞',
    judgmentDetail: '元者，善之长也；亨者，嘉之会也；利者，义之和也；贞者，事之干也。君子体仁足以长人，嘉会足以合礼，利物足以和义，贞固足以干事。',
    image: '天行健，君子以自强不息',
    imageDetail: '天道运行刚健有力，永不停息。君子应效法天道，奋发图强，永不懈怠，持续进取。',
    tuan: '大哉乾元，万物资始，乃统天。云行雨施，品物流形。大明终始，六位时成，时乘六龙以御天。',
    meaning: '乾卦是六十四卦之首，纯阳之卦，象征天道、刚健、创造。此卦代表事物处于最强盛的状态，充满生机与活力。但物极必反，盛极而衰，需要保持谦逊，不可骄傲自满。',
    advice: '当前运势极佳，宜积极进取，大展宏图。但需注意不可过于刚强，要懂得适时收敛，以柔济刚。',
    fortune: 'great',
    fortuneAreas: {
      career: '事业运势极佳，正是大展拳脚的好时机。可以积极争取机会，勇于承担责任，必有所成。',
      wealth: '财运亨通，投资理财皆宜。但不可贪心过度，见好就收，稳健为上。',
      love: '感情运势旺盛，单身者易遇良缘，有伴者感情升温。但需注意不可过于强势，要懂得体贴对方。',
      health: '身体状况良好，精力充沛。但要注意劳逸结合，不可过度透支。'
    },
    yaoTexts: [
      '初九：潜龙勿用。龙潜于渊，时机未到，宜韬光养晦，积蓄力量。',
      '九二：见龙在田，利见大人。龙出现在田野，可以拜见贵人，获得帮助。',
      '九三：君子终日乾乾，夕惕若厉，无咎。整日勤勉努力，时刻保持警惕，可免灾祸。',
      '九四：或跃在渊，无咎。可进可退，审时度势，灵活应变，无过失。',
      '九五：飞龙在天，利见大人。龙飞于天，事业达到顶峰，可见贵人，大吉大利。',
      '上九：亢龙有悔。龙飞得太高，物极必反，盛极而衰，需知进退。'
    ]
  },
  '000000': {
    name: '坤为地',
    symbol: '䷁',
    upper: '坤',
    lower: '坤',
    judgment: '元亨，利牝马之贞。君子有攸往，先迷后得主，利。西南得朋，东北丧朋。安贞吉。',
    judgmentDetail: '坤卦大通顺利，利于像母马那样柔顺守正。君子有所行动，起初会迷失方向，后来能找到主导，吉利。往西南可得朋友，往东北会失去朋友。安于正道则吉祥。',
    image: '地势坤，君子以厚德载物',
    imageDetail: '大地的形势厚重柔顺，君子应效法大地，以深厚的德行承载万物，包容一切。',
    tuan: '至哉坤元，万物资生，乃顺承天。坤厚载物，德合无疆。含弘光大，品物咸亨。',
    meaning: '坤卦是纯阴之卦，象征大地、柔顺、包容。此卦代表顺从、配合、承载的状态。宜守不宜攻，顺势而为，配合他人可得吉祥。',
    advice: '当前宜保持低调，顺应形势，不宜强出头。多听取他人意见，配合团队行动，以柔克刚。',
    fortune: 'good',
    fortuneAreas: {
      career: '事业上宜做辅助角色，配合领导和团队。不宜独断专行，顺势而为可稳步发展。',
      wealth: '财运平稳，宜保守理财，不宜冒险投资。稳扎稳打，积少成多。',
      love: '感情上宜温柔体贴，多包容对方。单身者可通过朋友介绍认识对象。',
      health: '注意脾胃保养，饮食宜清淡。保持规律作息，不可过度劳累。'
    },
    yaoTexts: [
      '初六：履霜，坚冰至。踏上霜冻，预示严寒将至。见微知著，防患未然。',
      '六二：直方大，不习无不利。正直、方正、宽大，不用学习也无不利。',
      '六三：含章可贞，或从王事，无成有终。含蓄才华，可守正道。或从事王事，虽无功名，终有善果。',
      '六四：括囊，无咎无誉。扎紧口袋，谨言慎行，虽无赞誉，亦无过失。',
      '六五：黄裳，元吉。穿黄色下裳，居中守正，大吉大利。',
      '上六：龙战于野，其血玄黄。阴极生阳，阴阳相争，两败俱伤。'
    ]
  },
  '010001': {
    name: '水雷屯',
    symbol: '䷂',
    upper: '坎',
    lower: '震',
    judgment: '元亨利贞，勿用有攸往，利建侯',
    judgmentDetail: '屯卦大通顺利，利于守正。不宜有所行动，利于建立诸侯、招贤纳士。',
    image: '云雷屯，君子以经纶',
    imageDetail: '云雷交加，万物初生。君子应效法此象，经营治理，筹划大事。',
    tuan: '屯，刚柔始交而难生。动乎险中，大亨贞。',
    meaning: '屯卦象征初生的艰难，如草木破土而出，充满生机但也面临困难。万事开头难，需要耐心和毅力，不可急于求成。',
    advice: '当前处于起步阶段，困难重重但充满希望。宜稳扎稳打，广结善缘，不宜冒进。',
    fortune: 'caution',
    fortuneAreas: {
      career: '事业处于起步期，虽有困难但前景光明。宜积累经验，建立人脉，不急于求成。',
      wealth: '财运一般，不宜大额投资。宜节俭持家，积少成多。',
      love: '感情发展缓慢，需要耐心培养。不可操之过急，真诚相待终有收获。',
      health: '注意预防感冒等小疾，保持良好作息。'
    },
    yaoTexts: [
      '初九：磐桓，利居贞，利建侯。徘徊不前，宜安居守正，利于建立基业。',
      '六二：屯如邅如，乘马班如。匪寇婚媾，女子贞不字，十年乃字。艰难前行，非劫匪乃求婚者。女子守正不嫁，十年后方嫁。',
      '六三：即鹿无虞，惟入于林中，君子几不如舍，往吝。追鹿无向导，只能入林中。君子见机不如放弃，前往有憾。',
      '六四：乘马班如，求婚媾，往吉，无不利。骑马徘徊，求婚姻，前往吉利，无不利。',
      '九五：屯其膏，小贞吉，大贞凶。积蓄恩泽，小事守正吉，大事守正凶。',
      '上六：乘马班如，泣血涟如。骑马徘徊，泣血不止。困境难解，需待时机。'
    ]
  },
  '100010': {
    name: '山水蒙',
    symbol: '䷃',
    upper: '艮',
    lower: '坎',
    judgment: '亨。匪我求童蒙，童蒙求我。初筮告，再三渎，渎则不告。利贞。',
    judgmentDetail: '蒙卦亨通。不是我去求教蒙昧的童子，而是童子来求教于我。初次占筮则告知，再三占筮则是亵渎，亵渎则不告知。利于守正。',
    image: '山下出泉，蒙。君子以果行育德',
    imageDetail: '山下涌出泉水，象征蒙昧初开。君子应果断行动，培育德行。',
    tuan: '蒙，山下有险，险而止，蒙。蒙亨，以亨行时中也。',
    meaning: '蒙卦象征启蒙教育，如泉水初出山下，虽然蒙昧但蕴含无限可能。需要虚心学习，不耻下问，接受教导。',
    advice: '当前需要学习和成长，宜虚心求教，接受指导。不可自以为是，要保持谦逊好学的态度。',
    fortune: 'neutral',
    fortuneAreas: {
      career: '事业上需要学习新技能，接受培训。宜拜师学艺，虚心求教。',
      wealth: '财运平平，不宜投机。宜学习理财知识，稳健投资。',
      love: '感情上需要更多了解对方，不可盲目行动。宜多沟通，增进理解。',
      health: '注意眼睛和肾脏保养，多饮水，保持清淡饮食。'
    }
  },
  '010111': {
    name: '水天需',
    symbol: '䷄',
    upper: '坎',
    lower: '乾',
    judgment: '有孚，光亨，贞吉。利涉大川。',
    judgmentDetail: '需卦有诚信，光明亨通，守正则吉。利于渡过大河，即利于冒险进取。',
    image: '云上于天，需。君子以饮食宴乐',
    imageDetail: '云气升于天上，等待降雨。君子应效法此象，在等待中饮食宴乐，养精蓄锐。',
    tuan: '需，须也。险在前也，刚健而不陷，其义不困穷矣。',
    meaning: '需卦象征等待，时机尚未成熟，需要耐心等候。但这不是消极等待，而是积极准备，养精蓄锐，等待最佳时机。',
    advice: '当前时机未到，不宜急躁冒进。宜耐心等待，做好准备，时机成熟自然水到渠成。',
    fortune: 'good',
    fortuneAreas: {
      career: '事业上需要等待机会，不可急于求成。宜充实自己，做好准备。',
      wealth: '财运需等待，不宜冲动投资。宜观望市场，等待时机。',
      love: '感情需要时间培养，不可操之过急。耐心等待，真爱自会来临。',
      health: '身体状况良好，宜保持规律作息，注意饮食营养。'
    }
  },
  '111010': {
    name: '天水讼',
    symbol: '䷅',
    upper: '乾',
    lower: '坎',
    judgment: '有孚窒惕，中吉，终凶。利见大人，不利涉大川。',
    judgmentDetail: '讼卦虽有诚信但受阻，需警惕。中途停止则吉，坚持到底则凶。利于拜见贵人，不利于冒险行动。',
    image: '天与水违行，讼。君子以作事谋始',
    imageDetail: '天向上，水向下，方向相违，象征争讼。君子应谨慎行事，从一开始就周密谋划，避免纷争。',
    tuan: '讼，上刚下险，险而健，讼。讼有孚窒惕，中吉，刚来而得中也。',
    meaning: '讼卦象征争讼、纷争。天与水背道而驰，象征意见不合、矛盾冲突。此卦警示应避免争端，和为贵，退一步海阔天空。',
    advice: '当前易有争端，宜和解不宜争斗。见好就收，不可逞强。有纠纷宜找中间人调解。',
    fortune: 'caution',
    fortuneAreas: {
      career: '工作中易有矛盾，宜低调处事，避免与人争执。有问题宜协商解决。',
      wealth: '财运有波折，不宜涉及诉讼。投资需谨慎，避免纠纷。',
      love: '感情易有争吵，宜多包容理解。遇到问题冷静处理，不可意气用事。',
      health: '注意心脑血管健康，控制情绪，避免激动。'
    }
  },
  '000010': {
    name: '地水师',
    symbol: '䷆',
    upper: '坤',
    lower: '坎',
    judgment: '贞，丈人吉，无咎。',
    judgmentDetail: '师卦守正，德高望重的长者主持则吉，无过失。',
    image: '地中有水，师。君子以容民畜众',
    imageDetail: '地中蕴藏水源，象征军队蓄势待发。君子应效法此象，包容民众，蓄养人才。',
    tuan: '师，众也。贞，正也。能以众正，可以王矣。',
    meaning: '师卦象征军队、团队。地中有水，象征蓄势待发的力量。此卦强调领导力和团队协作，需要有德者统领。',
    advice: '当前宜团结众人，发挥团队力量。需要有威望的人来领导，纪律严明，目标一致。',
    fortune: 'good',
    fortuneAreas: {
      career: '事业上宜发挥团队力量，需要有力的领导。可参与团队项目，协作共赢。',
      wealth: '财运稳定，宜集体投资或合伙经营。不宜单打独斗。',
      love: '感情上需要责任感，宜认真对待。有伴者宜共同面对问题。',
      health: '注意肠胃健康，饮食规律，避免暴饮暴食。'
    }
  },
  '010000': {
    name: '水地比',
    symbol: '䷇',
    upper: '坎',
    lower: '坤',
    judgment: '吉。原筮元永贞，无咎。不宁方来，后夫凶。',
    judgmentDetail: '比卦吉祥。再次占筮，大通永久守正，无过失。不安定的人会来归附，后来者则凶。',
    image: '地上有水，比。先王以建万国，亲诸侯',
    imageDetail: '水在地上，亲密无间。先王效法此象，建立诸侯国，亲近诸侯。',
    tuan: '比，吉也。比，辅也。下顺从也。',
    meaning: '比卦象征亲近、辅佐。水在地上，亲密融合。此卦代表人际关系和谐，相互扶持，团结一致。',
    advice: '当前宜广结善缘，亲近贵人。与人为善，互帮互助，可获得支持和帮助。',
    fortune: 'great',
    fortuneAreas: {
      career: '事业上贵人运旺，宜主动结交，寻求合作。团队协作可成大事。',
      wealth: '财运佳，可通过人脉获得机会。合作投资有利。',
      love: '感情运势好，易遇良缘。有伴者关系更加亲密。',
      health: '身体状况良好，心情愉悦。宜多参加社交活动。'
    }
  },
  '110111': {
    name: '风天小畜',
    symbol: '䷈',
    upper: '巽',
    lower: '乾',
    judgment: '亨。密云不雨，自我西郊。',
    judgmentDetail: '小畜卦亨通。乌云密布却不下雨，云从西郊飘来。象征积蓄尚少，时机未到。',
    image: '风行天上，小畜。君子以懿文德',
    imageDetail: '风在天上吹行，象征小有积蓄。君子应效法此象，修养文德。',
    tuan: '小畜，柔得位而上下应之，曰小畜。健而巽，刚中而志行，乃亨。',
    meaning: '小畜卦象征小有积蓄，力量尚弱。如密云不雨，虽有准备但时机未到。需继续积累，等待时机成熟。',
    advice: '当前力量尚弱，宜继续积累。不可急于求成，稳扎稳打，厚积薄发。',
    fortune: 'neutral',
    fortuneAreas: {
      career: '事业处于积累期，宜学习提升，不急于求成。',
      wealth: '财运一般，宜节俭储蓄，积少成多。',
      love: '感情发展缓慢，需要更多时间培养。',
      health: '注意呼吸系统健康，避免风寒。'
    }
  },
  '111011': {
    name: '天泽履',
    symbol: '䷉',
    upper: '乾',
    lower: '兑',
    judgment: '履虎尾，不咥人，亨。',
    judgmentDetail: '履卦如踩老虎尾巴，老虎却不咬人，亨通。象征小心谨慎则无险。',
    image: '上天下泽，履。君子以辨上下，定民志',
    imageDetail: '天在上泽在下，各安其位。君子应效法此象，分辨上下尊卑，安定民心。',
    tuan: '履，柔履刚也。说而应乎乾，是以履虎尾，不咥人，亨。',
    meaning: '履卦象征践行、行动。如履虎尾，虽有危险但小心谨慎则可化险为夷。此卦强调循礼而行，谨慎行事。',
    advice: '当前行事需谨慎，循规蹈矩，不可冒险。小心翼翼则可平安无事。',
    fortune: 'good',
    fortuneAreas: {
      career: '工作中需谨慎行事，遵守规则。不可冒进，稳中求进。',
      wealth: '财运平稳，投资需谨慎。不可贪心，见好就收。',
      love: '感情中需尊重对方，礼貌相待。不可逾矩，循序渐进。',
      health: '注意脚部健康，外出小心。'
    }
  },
  '000111': {
    name: '地天泰',
    symbol: '䷊',
    upper: '坤',
    lower: '乾',
    judgment: '小往大来，吉亨。',
    judgmentDetail: '泰卦小的离去大的到来，吉祥亨通。阴阳交泰，万事顺遂。',
    image: '天地交，泰。后以财成天地之道，辅相天地之宜，以左右民',
    imageDetail: '天地交感，阴阳调和。君主应效法此象，成就天地之道，辅助天地之宜，以治理百姓。',
    tuan: '泰，小往大来，吉亨。则是天地交而万物通也，上下交而其志同也。',
    meaning: '泰卦是大吉之卦，象征通泰、顺利。天地交感，阴阳调和，万事亨通。此卦代表最佳状态，诸事顺遂。',
    advice: '当前运势极佳，诸事顺利。宜积极进取，把握机会。但需居安思危，不可骄傲。',
    fortune: 'great',
    fortuneAreas: {
      career: '事业运势极佳，可大展宏图。贵人相助，事半功倍。',
      wealth: '财运亨通，投资获利。可适当扩大投资规模。',
      love: '感情美满，姻缘和合。单身者易遇良缘，有伴者感情升温。',
      health: '身心健康，精力充沛。宜保持良好状态。'
    }
  },
  '111000': {
    name: '天地否',
    symbol: '䷋',
    upper: '乾',
    lower: '坤',
    judgment: '否之匪人，不利君子贞，大往小来。',
    judgmentDetail: '否卦不利于人，不利于君子守正，大的离去小的到来。天地不交，万物不通。',
    image: '天地不交，否。君子以俭德辟难，不可荣以禄',
    imageDetail: '天地不交感，闭塞不通。君子应效法此象，收敛德行避开灾难，不可贪图荣华富贵。',
    tuan: '否之匪人，不利君子贞，大往小来。则是天地不交而万物不通也。',
    meaning: '否卦与泰卦相反，象征闭塞不通。天地不交，阴阳隔绝，万事不顺。此卦警示时运不济，宜守不宜攻。',
    advice: '当前运势不佳，诸事不顺。宜低调守成，韬光养晦，等待时机转变。',
    fortune: 'bad',
    fortuneAreas: {
      career: '事业受阻，不宜冒进。宜守成待变，不可强求。',
      wealth: '财运不佳，不宜投资。宜节俭度日，保守理财。',
      love: '感情不顺，易有隔阂。宜多沟通，耐心等待。',
      health: '注意身体保养，预防疾病。心情郁闷时宜调节。'
    }
  },
  '111101': {
    name: '天火同人',
    symbol: '䷌',
    upper: '乾',
    lower: '离',
    judgment: '同人于野，亨。利涉大川，利君子贞。',
    judgmentDetail: '同人卦在郊野与人和同，亨通。利于渡过大河，利于君子守正。',
    image: '天与火，同人。君子以类族辨物',
    imageDetail: '天与火同在，光明普照。君子应效法此象，分类族群，辨别事物。',
    tuan: '同人，柔得位得中而应乎乾，曰同人。同人于野，亨，利涉大川，乾行也。',
    meaning: '同人卦象征志同道合，团结协作。天与火相合，光明正大。此卦代表与人合作，同心同德，可成大事。',
    advice: '当前宜寻找志同道合之人，团结协作。光明正大，坦诚相待，可获成功。',
    fortune: 'great',
    fortuneAreas: {
      career: '事业上宜团队合作，寻找合作伙伴。志同道合者可共创大业。',
      wealth: '财运佳，合作投资有利。与人合伙可获利。',
      love: '感情上易遇知己，志趣相投。有伴者心心相印。',
      health: '身心愉悦，宜多参加集体活动。'
    }
  },
  '101111': {
    name: '火天大有',
    symbol: '䷍',
    upper: '离',
    lower: '乾',
    judgment: '元亨。',
    judgmentDetail: '大有卦大通顺利。火在天上，光明普照，象征丰收富有。',
    image: '火在天上，大有。君子以遏恶扬善，顺天休命',
    imageDetail: '火在天上，光明普照。君子应效法此象，抑制邪恶，弘扬善良，顺应天命。',
    tuan: '大有，柔得尊位大中，而上下应之，曰大有。其德刚健而文明，应乎天而时行，是以元亨。',
    meaning: '大有卦象征丰收、富有。火在天上，光芒万丈。此卦代表事业兴旺，财源广进，是大吉之卦。',
    advice: '当前运势极佳，收获丰厚。宜行善积德，不可骄奢淫逸。',
    fortune: 'great',
    fortuneAreas: {
      career: '事业兴旺，成就斐然。可获得认可和提升。',
      wealth: '财运极佳，收入丰厚。投资获利，财源广进。',
      love: '感情美满，幸福圆满。单身者易遇佳偶。',
      health: '身体健康，精神焕发。宜保持良好习惯。'
    }
  },
  '000100': {
    name: '地山谦',
    symbol: '䷎',
    upper: '坤',
    lower: '艮',
    judgment: '亨，君子有终。',
    judgmentDetail: '谦卦亨通，君子有好的结局。谦虚使人进步，骄傲使人落后。',
    image: '地中有山，谦。君子以裒多益寡，称物平施',
    imageDetail: '山在地中，高而不显。君子应效法此象，减损多余，增益不足，公平施与。',
    tuan: '谦，亨。天道下济而光明，地道卑而上行。天道亏盈而益谦，地道变盈而流谦。',
    meaning: '谦卦象征谦虚、谦逊。山在地中，高而不显。此卦强调谦受益满招损，低调行事可成大事。',
    advice: '当前宜保持谦虚，不可骄傲自满。低调行事，虚心学习，终有所成。',
    fortune: 'great',
    fortuneAreas: {
      career: '事业上宜谦虚低调，不张扬。虚心学习可获提升。',
      wealth: '财运稳定，不可贪心。知足常乐，稳健理财。',
      love: '感情上宜谦和体贴，尊重对方。谦虚待人可获好感。',
      health: '身体健康，心态平和。宜保持谦逊心态。'
    }
  },
  '001000': {
    name: '雷地豫',
    symbol: '䷏',
    upper: '震',
    lower: '坤',
    judgment: '利建侯行师。',
    judgmentDetail: '豫卦利于建立诸侯，利于出兵征战。顺势而动，可获成功。',
    image: '雷出地奋，豫。先王以作乐崇德，殷荐之上帝，以配祖考',
    imageDetail: '雷从地中奋起，象征欢乐。先王效法此象，制作音乐崇尚德行，隆重祭祀上帝和祖先。',
    tuan: '豫，刚应而志行，顺以动，豫。豫顺以动，故天地如之，而况建侯行师乎？',
    meaning: '豫卦象征欢乐、愉悦。雷出地奋，万物欣欣向荣。此卦代表顺势而为，可获成功和快乐。',
    advice: '当前运势顺利，宜顺势而为。但不可过于放纵，乐极生悲。',
    fortune: 'good',
    fortuneAreas: {
      career: '事业顺利，可大展拳脚。顺势而为可成功。',
      wealth: '财运不错，投资有利。但不可过于冒险。',
      love: '感情愉悦，关系和谐。宜多制造浪漫。',
      health: '心情愉悦，身体健康。宜适当娱乐放松。'
    }
  },
  '011001': {
    name: '泽雷随',
    symbol: '䷐',
    upper: '兑',
    lower: '震',
    judgment: '元亨利贞，无咎。',
    judgmentDetail: '随卦大通顺利，利于守正，无过失。随顺时势，灵活变通。',
    image: '泽中有雷，随。君子以向晦入宴息',
    imageDetail: '泽中有雷，雷声隐于泽中。君子应效法此象，日落时分回家休息。',
    tuan: '随，刚来而下柔，动而说，随。大亨贞无咎，而天下随时。',
    meaning: '随卦象征随顺、跟随。泽中有雷，顺应时势。此卦强调灵活变通，顺势而为，不可固执己见。',
    advice: '当前宜顺应时势，灵活变通。不可固执己见，随机应变可获吉。',
    fortune: 'good',
    fortuneAreas: {
      career: '事业上宜灵活变通，顺应形势。不可固守成规。',
      wealth: '财运平稳，宜顺势而为。不可逆势操作。',
      love: '感情上宜顺其自然，不可强求。随缘而遇。',
      health: '注意休息，劳逸结合。顺应自然规律。'
    }
  },
  '100110': {
    name: '山风蛊',
    symbol: '䷑',
    upper: '艮',
    lower: '巽',
    judgment: '元亨，利涉大川。先甲三日，后甲三日。',
    judgmentDetail: '蛊卦大通顺利，利于渡过大河。在甲日前三天和后三天行动。象征整治弊端需要谨慎。',
    image: '山下有风，蛊。君子以振民育德',
    imageDetail: '山下有风，风吹腐物。君子应效法此象，振兴民众，培育德行。',
    tuan: '蛊，刚上而柔下，巽而止，蛊。蛊元亨而天下治也。',
    meaning: '蛊卦象征整治、革新。山下有风，吹散腐朽。此卦代表需要革除弊端，拨乱反正，整顿秩序。',
    advice: '当前需要整顿和改革，革除弊端。宜果断行动，拨乱反正。',
    fortune: 'neutral',
    fortuneAreas: {
      career: '事业上需要整顿改革，解决积弊。宜果断处理问题。',
      wealth: '财务需要整理，清理债务。宜理清财务状况。',
      love: '感情需要反思，解决问题。宜坦诚沟通。',
      health: '注意排毒养生，清理身体。宜调整生活习惯。'
    }
  },
  '000011': {
    name: '地泽临',
    symbol: '䷒',
    upper: '坤',
    lower: '兑',
    judgment: '元亨利贞。至于八月有凶。',
    judgmentDetail: '临卦大通顺利，利于守正。但到了八月会有凶险。好运不会永久，需居安思危。',
    image: '泽上有地，临。君子以教思无穷，容保民无疆',
    imageDetail: '泽上有地，地临于泽。君子应效法此象，教化思虑无穷，包容保护民众无边。',
    tuan: '临，刚浸而长，说而顺，刚中而应。大亨以正，天之道也。',
    meaning: '临卦象征临近、监临。地临于泽，好运将至。此卦代表时来运转，但需居安思危，不可得意忘形。',
    advice: '当前好运临近，宜把握机会。但需居安思危，不可骄傲自满。',
    fortune: 'great',
    fortuneAreas: {
      career: '事业运势上升，机会来临。宜积极把握，大展宏图。',
      wealth: '财运转好，收入增加。宜稳健投资，不可贪心。',
      love: '感情运势佳，易遇良缘。有伴者关系升温。',
      health: '身体状况好转，精力充沛。宜保持良好习惯。'
    }
  },
  '110000': {
    name: '风地观',
    symbol: '䷓',
    upper: '巽',
    lower: '坤',
    judgment: '盥而不荐，有孚颙若。',
    judgmentDetail: '观卦如祭祀时洗手而不献祭，心怀诚信，庄严肃穆。象征观察、审视。',
    image: '风行地上，观。先王以省方观民设教',
    imageDetail: '风在地上吹行，无处不至。先王效法此象，巡视四方，观察民情，设立教化。',
    tuan: '观，盥而不荐，有孚颙若，下观而化也。观天之神道，而四时不忒。',
    meaning: '观卦象征观察、审视。风行地上，观察万物。此卦强调静观其变，不宜轻举妄动，宜深思熟虑。',
    advice: '当前宜静观其变，审时度势。不宜轻举妄动，多观察多思考。',
    fortune: 'neutral',
    fortuneAreas: {
      career: '事业上宜观察形势，不急于行动。多学习多思考。',
      wealth: '财运平平，宜观望市场。不宜冲动投资。',
      love: '感情上宜观察了解，不可盲目。多了解对方。',
      health: '注意观察身体变化，定期体检。'
    }
  }
};

// 根据六爻生成卦象
export function getHexagramByLines(lines: number[]): HexagramData | null {
  const key = lines.join('');
  return HEXAGRAMS[key] || generateDefaultHexagram(lines);
}

// 生成默认卦象（当没有完整数据时）
function generateDefaultHexagram(lines: number[]): HexagramData {
  const upper = getTrigramFromLines(lines.slice(3, 6));
  const lower = getTrigramFromLines(lines.slice(0, 3));
  
  const fortuneTypes: Array<'great' | 'good' | 'neutral' | 'caution' | 'bad'> = ['great', 'good', 'neutral', 'caution', 'bad'];
  const randomFortune = fortuneTypes[Math.floor(Math.random() * 3) + 1]; // 偏向中性
  
  return {
    name: `${upper.name}${lower.name}卦`,
    symbol: '☯',
    upper: upper.name,
    lower: lower.name,
    judgment: '天道循环，万物有时',
    judgmentDetail: `此卦上卦为${upper.name}，下卦为${lower.name}。${upper.nature}在上，${lower.nature}在下，象征${upper.attribute}与${lower.attribute}相合。`,
    image: `${upper.nature}在${lower.nature}上`,
    imageDetail: `${upper.description}，${lower.description}。两者相合，需审时度势，顺势而为。`,
    tuan: `${upper.name}为${upper.nature}，${lower.name}为${lower.nature}，${upper.attribute}与${lower.attribute}相济。`,
    meaning: `上卦${upper.name}（${upper.nature}），下卦${lower.name}（${lower.nature}）。${upper.attribute}与${lower.attribute}相合，需审时度势，顺势而为。此卦提示需要平衡两种力量，找到最佳的行动方式。`,
    advice: `当前形势需要综合考虑，既要有${upper.attribute}的特质，也要有${lower.attribute}的智慧。灵活应变，方能趋吉避凶。`,
    fortune: randomFortune,
    fortuneAreas: {
      career: `事业上需要结合${upper.attribute}与${lower.attribute}的特点，灵活应对各种情况。`,
      wealth: '财运需要稳健，不可过于冒进，也不可过于保守。',
      love: '感情上需要平衡，既要主动也要懂得等待。',
      health: '注意身心平衡，劳逸结合。'
    }
  };
}

// 从三爻获取卦象
function getTrigramFromLines(lines: number[]): { name: string; nature: string; attribute: string; description: string } {
  const key = lines.join('');
  const trigramMap: Record<string, string> = {
    '111': '乾', '110': '兑', '101': '离', '100': '震',
    '011': '巽', '010': '坎', '001': '艮', '000': '坤',
  };
  const name = trigramMap[key] || '坤';
  const bagua = BAGUA[name as keyof typeof BAGUA];
  return { name, nature: bagua.nature, attribute: bagua.attribute, description: bagua.description };
}

// 铜钱起卦（模拟三枚铜钱）
export function coinDivination(): { lines: number[]; changingLines: number[]; hexagram: HexagramData } {
  const lines: number[] = [];
  const changingLines: number[] = [];
  
  for (let i = 0; i < 6; i++) {
    // 三枚铜钱，正面为3，反面为2
    const coins = [
      Math.random() > 0.5 ? 3 : 2,
      Math.random() > 0.5 ? 3 : 2,
      Math.random() > 0.5 ? 3 : 2,
    ];
    const sum = coins.reduce((a, b) => a + b, 0);
    
    // 6=老阴（变爻），7=少阳，8=少阴，9=老阳（变爻）
    if (sum === 6) {
      lines.push(0);
      changingLines.push(i);
    } else if (sum === 7) {
      lines.push(1);
    } else if (sum === 8) {
      lines.push(0);
    } else {
      lines.push(1);
      changingLines.push(i);
    }
  }
  
  const hexagram = getHexagramByLines(lines)!;
  return { lines, changingLines, hexagram };
}

// 数字起卦
export function numberDivination(num1: number, num2: number): { lines: number[]; hexagram: HexagramData } {
  // 上卦 = 第一个数字 % 8
  // 下卦 = 第二个数字 % 8
  
  const upperNum = num1 % 8 || 8;
  const lowerNum = num2 % 8 || 8;
  
  const baguaOrder = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤'];
  const upperGua = baguaOrder[upperNum - 1];
  const lowerGua = baguaOrder[lowerNum - 1];
  
  const upperLines = BAGUA[upperGua as keyof typeof BAGUA].lines;
  const lowerLines = BAGUA[lowerGua as keyof typeof BAGUA].lines;
  
  const lines = [...lowerLines, ...upperLines];
  const hexagram = getHexagramByLines(lines)!;
  
  return { lines, hexagram };
}

// 时间起卦
export function timeDivination(date: Date = new Date()): { lines: number[]; hexagram: HexagramData } {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  
  // 上卦 = (年 + 月 + 日) % 8
  // 下卦 = (年 + 月 + 日 + 时) % 8
  const upperNum = (year + month + day) % 8 || 8;
  const lowerNum = (year + month + day + hour) % 8 || 8;
  
  const baguaOrder = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤'];
  const upperGua = baguaOrder[upperNum - 1];
  const lowerGua = baguaOrder[lowerNum - 1];
  
  const upperLines = BAGUA[upperGua as keyof typeof BAGUA].lines;
  const lowerLines = BAGUA[lowerGua as keyof typeof BAGUA].lines;
  
  const lines = [...lowerLines, ...upperLines];
  const hexagram = getHexagramByLines(lines)!;
  
  return { lines, hexagram };
}

// 获取运势颜色
export function getFortuneColor(fortune: string): string {
  switch (fortune) {
    case 'great': return '#ffd700';
    case 'good': return '#22c55e';
    case 'neutral': return '#00d4ff';
    case 'caution': return '#f59e0b';
    case 'bad': return '#ff4757';
    default: return '#ffffff';
  }
}

// 获取运势文字
export function getFortuneText(fortune: string): string {
  switch (fortune) {
    case 'great': return '大吉';
    case 'good': return '吉';
    case 'neutral': return '平';
    case 'caution': return '小凶';
    case 'bad': return '凶';
    default: return '未知';
  }
}

// 获取运势背景样式
export function getFortuneStyle(fortune: string): { bg: string; text: string; border: string } {
  switch (fortune) {
    case 'great': 
      return { bg: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' };
    case 'good': 
      return { bg: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20', text: 'text-green-400', border: 'border-green-500/30' };
    case 'neutral': 
      return { bg: 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30' };
    case 'caution': 
      return { bg: 'bg-gradient-to-r from-orange-500/20 to-amber-500/20', text: 'text-orange-400', border: 'border-orange-500/30' };
    case 'bad': 
      return { bg: 'bg-gradient-to-r from-red-500/20 to-rose-500/20', text: 'text-red-400', border: 'border-red-500/30' };
    default: 
      return { bg: 'bg-white/5', text: 'text-white', border: 'border-white/10' };
  }
}
