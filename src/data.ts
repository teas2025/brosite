import { Project, ServiceItem } from './types';

export const CORE_PHILOSOPHY = [
  {
    prefix: "与其模仿",
    suffix: "不若原创",
    english: "Don't imitate. Originate.",
    description: "我们坚信，平庸的跟风是对眼界的浪费。每一条创意、每一次按下快门，都是在白纸上重塑世界."
  },
  {
    prefix: "与其盲从",
    suffix: "不若颠覆",
    english: "Don't follow. Disrupt.",
    description: "数据和算法只是工具，真正触动人心的是未曾听闻的视听叙事。我们不讲陈词滥调，只做惊喜和变革。"
  },
  {
    prefix: "与其妥协",
    suffix: "不若独树一帜",
    english: "Don't compromise. Stand out.",
    description: "每个品牌都有其独特的灵魂，拒绝套版式的工业化生产。做不可替代的那个，才是传媒的最高表达。"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'video',
    title: '影视与视频制作',
    englishTitle: 'Film & Video Production',
    description: '从剧本编排、导演执导、灯光拍摄到后期剪辑与影视特效，我们以院线级的高标准，为品牌雕琢每一帧画面。',
    deliverables: ['品牌年度微电影 / 形象片', '创意商业广告 (TVC)', '产品故事与叙事短视频', '纪录片与高品质视听影像'],
    iconName: 'Film'
  },
  {
    id: 'account',
    title: '账号代运营',
    englishTitle: 'Social Media Account Operations',
    description: '深谙各大主流社交平台（小红书、抖音、视频号等）的流量规律与爆款推荐算法，提供从人设立体化、脚本策划到交互运营的全案服务。',
    deliverables: ['小红书 / 抖音 / 视频号代运营', '爆款选题策划与创意文案撰写', '精细化粉丝运营与社群搭建', '数据监控、复盘与流量精准投放'],
    iconName: 'TrendingUp'
  },
  {
    id: 'creator',
    title: '红人孵化与创作者运营',
    englishTitle: 'Creator & Influencer Management',
    description: '独家签约并深度孵化兼具独特审美、故事张力与高度粉丝粘性的美学创作者，用真诚内容打通品牌与新一代消费者的链接。',
    deliverables: ['高质感美学博主深度孵化与定位', '高溢价品牌深度原生植入 (Native Ads)', '创作者IP跨界联名开发与分发', '全网达人矩阵整合精准投放'],
    iconName: 'Sparkles'
  },
  {
    id: 'ai-photo',
    title: 'AI制作与产品拍摄',
    englishTitle: 'AI Production & Product Shooting',
    description: '将前沿 AI 视觉生成与实物产品拍摄深度融合，打破传统棚拍的场景与预算限制，极速创作兼具科幻与高级质感的商业大片。',
    deliverables: ['AI 驱动多维产品创意视觉生成', '高端实物产品静物微距拍摄', '虚拟未来场景融合商业海报', '高效率、多风格电商主图与海报'],
    iconName: 'Cpu'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: '《不若破晓》品牌年度电影级质感短片',
    client: '极光户外 ARCTIC WILD',
    category: 'video',
    categoryLabel: '影视与视频制作',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
    description: '以电影级的叙事语言和冰岛实景航拍，呈现户外探险者追寻生命原力的极致震撼，诠释品牌的核心精神。',
    details: {
      challenge: '如何在2分钟的商业宣传片中，打破传统的硬核产品卖点解说，触达大众消费者的深层精神共鸣？',
      strategy: '我们将产品悄无声息地融入极寒环境下的求生旅程，着重刻画主角内心的独白、风雪的呼啸与破晓那一瞬的绝美色彩，通过院线级的调色和拟真音效拉满情感张力。',
      result: '全网播放量突破3000万，品牌知名度显著提升，被多位电影人自发推荐，荣获多项商业创意奖项提名。',
      tags: ['品牌电影', '高水准视听', '实景制片', '影视级调色'],
      year: '2025'
    }
  },
  {
    id: 'proj-2',
    title: 'MOMO SODA 小红书全案代运营与爆款打造',
    client: '摩摩饮品 MOMO Beverages',
    category: 'account',
    categoryLabel: '账号代运营',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80',
    description: '从零开始建立品牌官方社交阵地，通过定制的“日常浪漫瞬间”美学视觉，快速沉淀百万级高粘性年轻拥趸。',
    details: {
      challenge: '作为新式气泡饮品，品牌缺乏自有阵地的持续内容输出和社群互动，难以形成长期的用户心智壁垒。',
      strategy: '我们定制了“日常的浪漫瞬间”视觉企划，配合精细化的爆款选题和视频脚本，全流程代运营其小红书官方号，打造多篇万赞爆款内容，并利用博主矩阵互动引流。',
      result: '账号在半年内实现从0到50万高净值粉丝的突破，产生数十个自发拍照打卡的现象级话题，线上店面转化率提升180%。',
      tags: ['小红书代运营', '社交爆款策划', '品牌人设立体化', '粉丝社群运营'],
      year: '2025'
    }
  },
  {
    id: 'proj-3',
    title: 'FUTURE CITY AI概念产品海报与太空舱视觉拍摄',
    client: '蔚蓝数字中心 Azure Digital',
    category: 'ai-photo',
    categoryLabel: 'AI制作与产品拍摄',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    description: '利用前沿 AI 扩散模型与实物微距产品摄影结合，为智能新品极速创作极富未来主义和科幻张力的视觉商业大片。',
    details: {
      challenge: '新品发布时间极度紧迫，且实体布景、搭建科幻太空舱的传统产品拍摄周期长、成本高、难以实现极致的科幻感。',
      strategy: '我们将实物产品在多角度影棚进行基础无影光高精度拍摄，并使用定制训练的 AI 渲染模型合成出极具真实光影与反射细节的未来太空舱场景，实现物理产品与虚拟太空的完美融合。',
      result: '仅用3天时间便高质量完成了原本需要两周的太空舱实景大片，视觉表现极具冲击力，帮助新品众筹期瞬间突破千万元大关。',
      tags: ['AI 视觉合成', '高端产品静物拍摄', '未来主义设计', '高效创意制片'],
      year: '2026'
    }
  },
  {
    id: 'proj-4',
    title: '「野生艺术家」美学博主IP定制与商业孵化',
    client: '不若红人孵化器 brooo Creators',
    category: 'creator',
    categoryLabel: '红人孵化与创作者运营',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    description: '通过个性化的故事摄影与美学叙事路线，将极具个性的小众创作者打造为受高端品牌青睐的百万垂直红人。',
    details: {
      challenge: '创作者内容质感极高，但由于定位模糊、不熟悉商业生态，难以吸引核心的高调性品牌，粉丝增长面临瓶颈。',
      strategy: '我们协助其梳理人设，确立了“用相片记录被遗忘的日常”的独特诗意路线，搭建并优化了从图文、Vlog到艺术衍生周边的内容系统，并代其运营商业洽谈。',
      result: '在6个月内，该博主粉丝从8万增长至180万，商业合作涵盖莱卡相机、始祖鸟、大疆等高端品牌，成为生活美学赛道的标志性博主。',
      tags: ['红人孵化', 'IP定位', '美学KOL', '高端商业化'],
      year: '2025'
    }
  }
];

export const OFFICE_PHOTOS = [
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80'
];
