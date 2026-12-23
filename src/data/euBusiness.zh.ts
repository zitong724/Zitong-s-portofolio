import * as english from './euBusiness';

type SectionTranslation = Omit<(typeof english.euSections)[number], 'id'>;
const sectionTranslations: Record<string, SectionTranslation> = {
  'business-foundations': {
    label: '业务搭建与核心流程',
    title: '搭建业务及其核心流程',
    intro: '与销售负责人一起，把跨团队的工作方式、运营流程与业绩管理搭起来。',
    parts: [
      {
        title: '运营搭建与跨团队协作',
        workstreams: [
          { title: '带人与建立协作机制', text: '帮新成员和法务、财务、销售运营等关键联系人理解业务；明确分工与服务时效，沉淀共享标准作业流程，固定周会与欧洲—总部复盘。' },
        ],
      },
      {
        title: '业务规划与业绩管理',
        analysis: [
          {
            title: '销售贡献与市场机会',
            text: '把销售、客户与各市场的营收贡献和各市场可触达的需求放在一起看：收入集中在少数销售，部分市场表现远低于潜力，这成为定区域优先级与目标的依据。',
          },
        ],
        workstreams: [
          { title: '把目标拆成目标、指标与看板', text: '按市场与销售个人拆分营收目标，定义关键指标，建立定期复盘与业绩看板。' },
        ],
      },
    ],
  },
  'product-marketing-operation': {
    label: '产品营销与运营',
    title: '制定产品策略，推动产品采用',
    intro: '2019 年 6 月转任产品营销，把区域和广告主的需求接到产品团队。',
    parts: [
      {
        title: '产品调研与本地化',
        workstreams: [
          { title: '把区域需求转化为产品输入', text: '对比欧洲竞品找出能力差距，并把广告主需求、合规要求与本地用户预期带进本地化。' },
        ],
      },
      {
        title: '产品与市场上线',
        workstreams: [
          { title: '支持各市场上线与产品推广', text: '参与德国、法国、西班牙、意大利与北欧市场上线，包括德语区竞价广告、合规与定向；用 March Madness 整合启动会、材料、培训与客户研讨会推动应用安装。' },
        ],
        relatedCase: true,
      },
      {
        title: '产品营销与定位',
        workstreams: [
          { title: '诊断采用受阻，做测试与激励', text: '从投放消耗、目标选择、素材与追踪健康里找反复出现的问题，转成培训重点；把客户反复问的问题做成测试计划与广告金激励。' },
        ],
      },
      {
        title: '销售与广告主赋能',
        workstreams: [
          { title: '建知识中心与 Optimization School', text: '搭从竞价基础到排查放量的学习路径，配套账户复盘指南；触达 1,000+ 独立读者、7,000+ 次文档访问，后被全球团队采用。' },
          { title: '把复盘沉淀成手册与工具', text: '把单个客户复盘变成可复用的增长手册与测试框架，并把预算规划原型与研发一起产品化。', relatedProject: { slug: 'budget-planning-tools', label: '查看规划工具项目' } },
        ],
      },
    ],
  },
  'key-account-management': {
    label: '重点客户管理',
    title: '从客户提案到执行管理重点客户',
    intro: '我也直接服务游戏与电商广告主，参与方案、提案与投放交付。',
    parts: [
      {
        title: '面向客户的工作',
        workstreams: [
          { title: '制定媒体方案，与销售一起提案', text: '把广告主的业务需求转化为媒体规划，与销售共同参与客户沟通。' },
          { title: '排查游戏投放下滑，做客户复盘', text: '对比投放趋势、玩家画像与可触达人数，解释曝光为何下滑，推动工程团队验证并调整算法；再通过一对一复盘发现增长机会。' },
        ],
      },
    ],
  },
};
export const euSections = english.euSections.map(item => ({ ...item, ...sectionTranslations[item.id] }));


export const euOverview = {
  challenge:
    '2018 年外派伦敦时，欧洲团队只有几个人：客户基本盘、职能配置、协作流程与产品组合都还没成形。',
  role:
    '参与业务从 0 到 1：先做客户解决方案，与销售负责人搭团队、机制与业务分析；2019 年 6 月转任区域产品营销，直接带广告主投放。',
  findings: [
    {
      category: '协作机制',
      title: '协作与沟通没有统一机制',
      text: '销售、客户解决方案与法务、财务、销售运营分工混乱，欧洲团队和总部产品团队之间也缺少稳定渠道。',
    },
    {
      category: '团队扩张',
      title: '招聘快，培训靠人肉',
      text: '没有系统入职与培训内容，产品问题靠一两个人反复讲，新人拿到的信息参差不齐。',
    },
    {
      category: '营收结构',
      title: '收入集中在少数销售与客户',
      text: '更广泛团队的贡献低于预期；把自然需求与销售影响分开后，业绩评估方式随之改变。',
    },
    {
      category: '市场机会',
      title: '市场表现低于可争取的空间',
      text: '把各市场营收与可触达需求对比，差距图成为确定区域优先级与目标的依据。',
    },
    {
      category: '产品组合',
      title: '组合缺少清晰差异化',
      text: '与欧洲竞品存在能力差距，提案也没有聚焦真正表现最好的产品。',
    },
    {
      category: '投放效果',
      title: '投放未触达受众就停滞',
      text: '游戏客户曝光骤降，对比投放趋势、玩家画像与可触达人数后，工程团队验证并优化了算法。',
    },
  ],
  impact:
    '建立协作模式、标准作业流程与运营节奏；把目标拆到市场与销售个人；支持德法西意与北欧上线；知识中心触达 1,000+ 读者、7,000+ 访问并被全球采用；推动游戏投放算法改进。',
  reflection:
    '业务建设、产品营销与客户管理相互支撑：分析明确优先级，产品工作支持区域采用，广告主交付让两者始终贴近实际需求。',
};
