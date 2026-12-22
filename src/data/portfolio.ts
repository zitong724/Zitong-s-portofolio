const roleLines = ['Client Solutions', 'Product Marketing and Operations'];

export const profile = {
  name: 'Zitong Wang',
  role: roleLines.join(' · '),
  roleLines,
  intro:
    'I am an advertising and product professional with 10+ years of experience across Starcom, Mindshare, and ByteDance, including TikTok Ads in Europe and APAC. I work closely with advertisers to understand their businesses and turn those insights into campaign strategies, product marketing, and operating solutions.',
  aboutStatement: [
    'My work **starts with the advertiser’s business**, using client conversations and industry research to understand business models, product mix, and operating constraints; **connects strategy with execution**, translating insights into **campaign strategy and optimization**, **budget planning and forecasting**, **product positioning**, **go-to-market planning**, and education that teams can actually use; and **builds practices that scale**, turning effective solutions into shared tools and reusable processes through cross-functional collaboration.',
    'My experience spans **advertiser research and account management**, **product marketing**, **client education and merchant enablement**, and **product operations and process design**, from performance advertising in Europe to go-to-market planning in APAC, and more recently merchant outreach, education, and customer service tools in e-commerce and local services.',
  ],
  about: [
    'My experience spans campaign strategy and optimization, budget planning, client education, product marketing, and product operations. I enjoy connecting client conversations and industry research with practical decisions about campaigns, products, and growth.',
    'At TikTok, my work has ranged from account management and performance advertising in Europe to APAC advertiser research and go-to-market planning. More recently, I have focused on merchant outreach, education, and customer service tools in e-commerce and local services.',
    'Before ByteDance, I planned cross-channel media campaigns at Starcom and Mindshare for local and global brands, using audience insights and performance data to inform media investments and support successful pitches.',
  ],
};

export interface Experience {
  period: string;
  group?: string;
  company: string;
  role: string;
  location: string;
  description: string;
  highlights: string[];
  clients: string[];
  projectSlugs: string[];
}

export const experiences: Experience[] = [
  {
    period: '2025.06 — Present',
    group: 'bytedance',
    company: 'TikTok Local Services',
    role: 'Product Operations',
    location: 'Beijing',
    description:
      'Improving customer experience through merchant enablement, customer service, and product operations, building practical tools and scalable education.',
    highlights: [
      'Improved overall fulfillment performance through key account guidance and scalable education, including AI-assisted content and webinars; contributed to a 40% increase in tool adoption and a 20% reduction in the merchant-fault refund rate.',
      'Built Customer Service IM and Chatbot from 0 to 1, improving feedback volume while reducing manpower requirements; delivered CSAT +20 ppt, handling time −50%, and chatbot containment rate: 50 ppt.',
    ],
    clients: [] as string[],
    projectSlugs: ['customer-service-im-chatbot', 'merchant-education-enablement'],
  },
  {
    period: '2023.10 — 2025.06',
    group: 'bytedance',
    company: 'TikTok Ads APAC',
    role: 'APAC Product Marketing Lead',
    location: 'Beijing',
    description:
      'Connecting advertiser research, campaign strategy, product marketing, and go-to-market planning across APAC.',
    highlights: [
      'Partnered with Sales on advertiser interviews across several industries, using business insights to identify relevant advertising solutions.',
      'Tailored campaign and creative strategies to advertisers’ product mix, promotional calendars, and operating constraints.',
      'Developed go-to-market and customer feedback practices, working across functions to inform product improvements.',
    ],
    clients: [] as string[],
    projectSlugs: ['apac-inbound-voc', 'voc-system'],
  },
  {
    period: '2022.04 — 2023.10',
    group: 'bytedance',
    company: 'TikTok Global E-commerce',
    role: 'Merchant Tool Product Operations Lead',
    location: 'Shanghai',
    description:
      'Improving merchant outreach tools and seller education platforms across global markets.',
    highlights: [
      'Improved merchant outreach preparation and helped teams adopt consistent working practices across markets.',
      'Launched and optimized Seller Academy platforms to improve the education experience and reach more merchants.',
    ],
    clients: [] as string[],
    projectSlugs: ['seller-academy-platforms', 'seller-outreach-system'],
  },
  {
    period: '2018.06 — 2022.03',
    group: 'bytedance',
    company: 'TikTok Ads Europe',
    role: 'Client Solutions Manager → Product Marketing Manager',
    location: 'London',
    description:
      'Expatriated to Europe to build local teams and businesses, supporting advertisers across European markets through client solutions, campaign optimization, product marketing, and education.',
    highlights: [
      'Worked with advertisers across a range of industries on media planning, pitches, and campaign execution.',
      'Partnered with Sales on the performance advertising launch in Germany through advertiser pitches, campaign optimization, and education.',
      'Developed educational resources and training to support product understanding and adoption.',
      'Helped establish business operations and cross-functional collaboration. Built Excel planning and reporting MVPs, then partnered with engineers on scalable tools.',
    ],
    clients: [] as string[],
    projectSlugs: ['eu-business-zero-to-one', 'product-marketing-eu', 'budget-planning-tools'],
  },
  {
    period: '2017.06 — 2018.06',
    company: 'Starcom',
    role: 'Media Strategy Manager',
    location: 'Beijing',
    description:
      'Led media strategy and cross-channel campaign planning for local and global brands, using audience insights and performance data to guide media investments and commercial goals.',
    highlights: [],
    clients: ['BMW China'],
    projectSlugs: [],
  },
  {
    period: '2015.06 — 2017.06',
    company: 'Mindshare',
    role: 'Media Strategy Specialist',
    location: 'Beijing',
    description:
      'Led media planning and cross-channel campaign execution, connecting audience research and performance analysis with advertisers’ business objectives.',
    highlights: [],
    clients: ['Happy Valley', 'Caterpillar', 'BP', 'Amex'],
    projectSlugs: [],
  },
];

export const education = [
  {
    institution: 'University of York',
    degree: 'Master of Science · Social Media & Management',
    period: '2013.09 — 2015.01',
  },
  {
    institution: 'University of Leicester',
    degree: 'Bachelor of Science · Communications, Media & Society',
    period: '2010.09 — 2013.06',
  },
];

export const competencies = [
  'Campaign strategy & optimization',
  'Budget planning & forecasting',
  'Advertiser research & account management',
  'Product marketing & go-to-market planning',
  'Client education & merchant enablement',
  'Product operations & process design',
];

export interface Project {
  slug: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  tags: string[];
  context: string;
  responsibility: string;
  actions: { title: string; description: string }[];
  outcome: string;
  takeaway: string;
  metrics?: { label: string; value: string }[];
  parentSlug?: string;
  projectSlugs?: string[];
}

export const projects: Project[] = [
  {
    slug: 'eu-business-zero-to-one',
    title: 'Building the EU Ads Business from 0 to 1',
    category: 'Business Building · Product Marketing · Key Accounts',
    period: '2018.06 — 2022.03',
    summary:
      'Helped build the European ads business through establishing business operating foundations, in-depth analysis of business data, driving product localization and market promotion, and partnering with Sales on key account pitches and performance optimization.',
    tags: [
      'Business Operations',
      'Business Analysis',
      'Product Marketing',
      'Key Account Management',
    ],
    context:
      'The early European ads business needed operating foundations, a clear view of its commercial position, and coordinated product and advertiser-facing work.',
    responsibility:
      'Partnered with sales leadership on business building and analysis, moved into regional Product Marketing in June 2019, and worked directly with advertisers on strategy and campaign delivery.',
    actions: [
      {
        title: 'Build the business and its operating foundations',
        description:
          'Onboarded key cross-functional contacts, established collaboration SOPs and meeting rhythms, and analyzed products, sales contribution, and market opportunity. Translated revenue targets into goals and built business metrics, reviews, and dashboards.',
      },
      {
        title: 'Shape product strategy and drive market adoption',
        description:
          'Connected regional requirements with localization and European launches. Built a knowledge hub, sales enablement, reusable growth playbooks, and self-service planning tools to support product adoption and commercial execution.',
      },
      {
        title: 'Manage key accounts from pitch to execution',
        description:
          'Developed advertiser media plans and proposals, partnered with Sales on pitches, supported campaign execution and optimization, and conducted account reviews to identify growth opportunities.',
      },
    ],
    outcome:
      'Established operating foundations and a clearer basis for business planning, supported regional product launches and adoption, and connected advertiser strategy with campaign delivery.',
    takeaway:
      'Business building, product marketing, and account management informed one another: analysis clarified priorities, product work supported regional adoption, and advertiser delivery kept both grounded in practical needs.',
  },
  {
    slug: 'product-marketing-eu',
    title: 'Launching Performance Ads in Germany',
    category: 'Product Marketing · Germany Launch',
    period: '2020.01 — 2020.08',
    summary:
      'Led the go-to-market launch of performance ads in Germany, from compliance alignment and resource planning to alpha onboarding and daily optimization.',
    tags: [
      'Go-to-Market',
      'Compliance',
      'Cross-functional Leadership',
      'Advertiser Onboarding',
      'Performance Optimization',
    ],
    context:
      'Launching performance ads in Germany required meeting local compliance requirements, securing development resources, and preparing selected advertisers ahead of launch.',
    responsibility:
      'Led the Germany launch end to end: coordinated compliance and resource alignment, built the launch plan with the DE sales head, and ran the alpha launch with daily monitoring and optimization.',
    actions: [
      {
        title: 'Align compliance and secure development resources',
        description:
          'Worked with EU compliance and legal teams and HQ product teams over six months to make performance ads compliant with German requirements. Partnered with EU and other regional sales teams to collect advertisers’ estimated spend in Germany, strengthening the case for a higher launch priority and more development resources.',
      },
      {
        title: 'Prepare the launch and alpha advertisers',
        description:
          'While the product was being built, led the launch plan with the DE sales head and his team, preparing selected alpha advertisers. Coordinated cross-functional launch preparations, advertiser onboarding, localized product materials, and commercial team training.',
      },
      {
        title: 'Run and optimize the alpha launch',
        description:
          'Ran a one-month launch plan with daily monitoring and optimization, onboarding and setting up 56 alpha advertiser accounts in the first week. Translated market- and account-level insights into actionable guidance on campaign objectives, bidding, budgets, creative quality, and measurement. Worked with Sales, Client Solutions, and Product teams to resolve activation blockers and turn advertiser feedback into reusable best practices.',
      },
    ],
    metrics: [
      { label: 'Alpha advertiser accounts onboarded (week 1)', value: '56' },
      { label: 'Market CPM increase', value: '~30%' },
      { label: 'Daily auction revenue (mid-Aug)', value: '~$45K' },
      { label: 'Rank among 5 major EU markets', value: '#2' },
    ],
    outcome:
      'Market CPM increased by about 30%, and daily auction revenue reached approximately $45,000 by mid-August — making Germany the second-largest auction advertising market among the five major European markets within a month.',
    takeaway:
      'A successful launch depends on aligning compliance, commercial priorities, and cross-functional execution, then turning daily performance insights into practical guidance that helps advertisers and teams improve.',
  },
  {
    slug: 'budget-planning-tools',
    title: 'Turning Excel MVPs into Scalable Planning Tools',
    category: 'Business Tools · Productization',
    period: '2018.06 — 2022.03',
    summary:
      'Built Excel-based planning and reporting MVPs, then partnered with engineers to develop more scalable tools.',
    tags: ['Budget Planning', 'Forecasting', 'Productization'],
    context:
      'Budget planning, forecasting, and reporting were recurring needs in advertiser-facing work.',
    responsibility:
      'Independently built practical Excel MVPs and collaborated with engineers on their further development.',
    actions: [
      {
        title: 'Build practical planning MVPs',
        description:
          'Created budget planning, forecasting, and reporting tools in Excel to handle recurring needs in advertiser-facing work.',
      },
      {
        title: 'Collaborate on productization',
        description:
          'Partnered with engineers to develop the MVPs into more scalable planning tools.',
      },
    ],
    outcome:
      'Developed practical planning tools and supported their transition toward more scalable products.',
    takeaway:
      'A practical MVP can address a recurring business need and provide a foundation for further product development.',
  },
  {
    slug: 'seller-academy-platforms',
    title: 'Scaling Seller Education Across Markets',
    category: 'Seller Education · Platform Operations',
    period: '2022.04 — 2023.10',
    summary:
      'Launched and optimized seller education platforms to improve the learning experience and content reach across markets.',
    tags: ['Seller Education', 'Merchant Enablement', 'Platform Operations'],
    context:
      'Education platforms helped merchants access guidance and learn how to use products in their everyday work.',
    responsibility:
      'Led the launch and optimization of seller education platforms as part of the merchant tool product operations role.',
    actions: [
      {
        title: 'Launch education platforms across markets',
        description:
          'Supported the launch of seller education websites across markets.',
      },
      {
        title: 'Improve the learning experience and content reach',
        description:
          'Optimized the platform experience so merchants could more easily find and use practical educational content.',
      },
    ],
    outcome:
      'Improved the seller education experience and supported wider access to practical content.',
    takeaway:
      'Education delivery and platform operations worked together to support merchant learning.',
  },
  {
    slug: 'seller-outreach-system',
    title: 'Rebuilding the Seller Outreach System',
    category: 'Outreach Tools · Global Operations',
    period: '2022.04 — 2023.10',
    summary:
      'Improved merchant outreach tools and content preparation, helping teams work more consistently across markets.',
    tags: ['Outreach Tools', 'Workflow Design', 'Global Operations'],
    context:
      'Merchant outreach required efficient content preparation and clear working practices across markets.',
    responsibility:
      'Led improvements to outreach tools and supported the way teams prepared and coordinated merchant communications.',
    actions: [
      {
        title: 'Improve content preparation',
        description:
          'Helped simplify the preparation of outreach content and reduce repetitive editing work.',
      },
      {
        title: 'Support consistent working practices',
        description:
          'Developed practical guidance to help teams coordinate outreach across markets.',
      },
      {
        title: 'Connect tools with everyday operations',
        description:
          'Supported the adoption of improved tools in merchant communication workflows.',
      },
    ],
    outcome:
      'Improved outreach preparation and supported more consistent coordination across teams.',
    takeaway:
      'Tool improvements and clear working practices addressed different parts of the same operating challenge.',
  },
  {
    slug: 'apac-inbound-voc',
    title: 'Turning Customer Insights into Product Marketing in APAC',
    category: 'Advertiser Research · Product Marketing',
    period: '2023.10 — 2025.06',
    summary:
      'Connected advertiser research with tailored campaign strategies, go-to-market planning, and product feedback across APAC.',
    tags: ['Advertiser Research', 'GTM', 'Voice of Customer'],
    context:
      'Advertisers across industries had different business models and advertising needs. Regional product marketing required an understanding of those differences.',
    responsibility:
      'Led regional product marketing, partnered with Sales on advertiser research, and worked across functions to connect customer insights with campaigns and products.',
    actions: [
      {
        title: 'Understand advertiser businesses',
        description:
          'Conducted advertiser research with Sales to understand business models and identify relevant advertising solutions.',
      },
      {
        title: 'Tailor campaign and creative strategy',
        description:
          'Aligned campaign approaches with advertisers’ product mix, promotional calendars, and operating constraints.',
      },
      {
        title: 'Connect feedback with product planning',
        description:
          'Developed go-to-market and feedback practices to inform product improvements and support regional adoption.',
      },
    ],
    outcome:
      'Helped translate customer insights into campaign recommendations, product feedback, and regional go-to-market plans.',
    takeaway:
      'Advertiser research informed both client campaign decisions and product marketing priorities.',
  },
  {
    slug: 'voc-system',
    title: 'Building the VoC System',
    category: 'Customer Insights · Voice of Customer',
    period: 'To be added',
    summary: 'Placeholder case study — details and hero image to be added.',
    tags: [],
    context: 'Placeholder — details to be added.',
    responsibility: 'Placeholder — details to be added.',
    actions: [
      { title: 'Placeholder', description: 'Details to be added.' },
    ],
    outcome: 'Placeholder — details to be added.',
    takeaway: 'Placeholder — details to be added.',
  },
  {
    "slug": "customer-service-im-chatbot",
    "title": "Building the Customer Service IM & Chatbot from 0 to 1",
    "category": "Local Services · Customer Service",
    "period": "2025.06 — Present",
    "summary": "Built Customer Service IM and Chatbot from 0 to 1, increasing feedback volume while reducing manpower needs and improving customer satisfaction and handling efficiency.",
    "tags": [
      "Customer Service IM",
      "Chatbot",
      "Service Operations"
    ],
    "context": "Merchant support needed service capabilities that could improve feedback volume while reducing manpower requirements.",
    "responsibility": "Led the 0-to-1 build of Customer Service IM and Chatbot to improve the merchant support experience and service efficiency.",
    "actions": [
      {
        "title": "Build Customer Service IM from 0 to 1",
        "description": "Built instant messaging capabilities for customer service to support merchant feedback and service delivery."
      },
      {
        "title": "Build Chatbot capabilities from 0 to 1",
        "description": "Built Chatbot capabilities to support self-service resolution and reduce manpower requirements."
      },
      {
        "title": "Improve service quality and efficiency",
        "description": "Connected the new service capabilities with improvements in customer satisfaction, handling time, and feedback volume."
      }
    ],
    "metrics": [
      {
        "label": "CSAT",
        "value": "+20 ppt"
      },
      {
        "label": "Handling time",
        "value": "−50%"
      },
      {
        "label": "Chatbot containment rate",
        "value": "50 ppt"
      }
    ],
    "outcome": "Improved feedback volume while reducing manpower requirements. Delivered a 20-percentage-point increase in CSAT and a 50% reduction in handling time; chatbot containment rate: 50 ppt.",
    "takeaway": "Customer Service IM and Chatbot combined human support and self-service capabilities to improve service quality and efficiency."
  },
  {
    "slug": "merchant-education-enablement",
    "title": "Scaling Seller Fulfillment Education in Indonesia",
    "category": "Local Services · Merchant Education",
    "period": "2025.06 — Present",
    "summary": "Improved overall merchant fulfillment performance through key account guidance and scalable education, including AI-assisted content and webinars.",
    "tags": [
      "Merchant Enablement",
      "AI-assisted Content",
      "Webinars"
    ],
    "context": "Merchants needed practical guidance and education to adopt tools and improve fulfillment performance.",
    "responsibility": "Supported key accounts directly and extended education to more merchants through AI-assisted content and webinars.",
    "actions": [
      {
        "title": "Guide key accounts",
        "description": "Provided key account guidance to support tool adoption and improve merchant fulfillment performance."
      },
      {
        "title": "Improve educational content with AI",
        "description": "Used AI to significantly improve content quality and make practical merchant guidance available at scale."
      },
      {
        "title": "Reach more merchants through webinars",
        "description": "Delivered webinars as part of scalable education, extending guidance beyond individual accounts."
      }
    ],
    "metrics": [
      {
        "label": "Tool adoption",
        "value": "+40%"
      },
      {
        "label": "Merchant-fault refund rate",
        "value": "−20%"
      }
    ],
    "outcome": "Improved overall fulfillment performance and contributed to a 40% increase in tool adoption and a 20% reduction in the merchant-fault refund rate.",
    "takeaway": "Direct key account guidance and scalable education supported tool adoption and better fulfillment performance together."
  },
  {
    slug: 'ai-ops-workflow-migration',
    title: 'Migrating Operations Workflows to AI',
    category: 'AI Product Operations · Workflow Design',
    period: 'To be added',
    summary:
      'Identified efficiency opportunities in real operations workflows and designed the product operations plan to migrate the team to AI-powered workflows, from requirements and standards to rollout and continuous optimization.',
    tags: [
      'AI Product Operations',
      'Workflow Migration',
      'User Enablement',
      'Continuous Optimization',
    ],
    context:
      'As task volume and scenario complexity grew, an operations team faced manual case-by-case judgment, waiting time, reliance on individual experience, fragmented information across tools, and uneven use of available capabilities. Product and engineering teams were building model management, evaluation tools, and Agents; the need was to connect those capabilities to real operational tasks.',
    responsibility:
      'Led workflow discovery and translated business needs into product operations requirements — scenario prioritization, inputs and outputs, acceptance criteria, module connections, and human–AI division of labour. My contribution focused on requirements understanding, operations design, and adoption; product and engineering teams built the underlying capabilities.',
    actions: [
      {
        title: 'Discover workflows and prioritize opportunities',
        description:
          'Combined interviews, existing tool usage, and end-to-end task mapping across risk discovery, case labeling and review, similar-case rescanning, missed-case root-cause analysis, rule maintenance, and model evaluation. Separated standardized tasks suited to AI from steps that first needed more complete information, stability, or clearer business standards, then ordered candidate scenarios by frequency, repeatability, and verifiability.',
      },
      {
        title: 'Turn requirements into product and operating standards',
        description:
          'Translated user needs into scenario definitions, inputs and outputs, acceptance criteria, module connections, and role responsibilities. For example, brought case-library entry and maintenance requirements forward into product design so they became upload fields, page information, and platform validation. Aligned information granularity across sample libraries, knowledge bases, model management, Agents, and evaluation tools, and built a pilot workflow card documenting each scenario’s steps, roles, AI-owned actions, and human checkpoints.',
      },
      {
        title: 'Design migration, enablement, and continuous optimization',
        description:
          'Defined how existing tasks would change, kept familiar input templates, and explained single-tool and multi-tool usage. Designed task-based training, pilot support, and SOPs, plus ongoing mechanisms for usage, quality, and efficiency tracking: dashboards, good- and bad-case reviews, template reuse, and regular user interviews. Good cases feed reusable templates; bad cases feed root-cause analysis and evaluation sets.',
      },
    ],
    outcome:
      'Completed workflow discovery and opportunity identification, and produced an AI product operations and workflow migration plan aimed at improving operational efficiency and output capacity while retaining human review and case feedback. Quantified gains are to be added once validated against real task baselines.',
    takeaway:
      'AI workflow migration is as much an operations design challenge as a technology one: value comes from connecting real tasks, clear standards, human checkpoints, and a feedback loop that keeps improving the workflow.',
  },

];

export const approach = [
  {
    title: 'Start with the advertiser’s business',
    text: 'Use client conversations and industry research to understand business models, product mix, promotional calendars, and operating constraints.',
  },
  {
    title: 'Connect strategy with execution',
    text: 'Translate insights into campaign optimization, budget decisions, product positioning, launch plans, and education that teams can use.',
  },
  {
    title: 'Build practices that can scale',
    text: 'Turn working solutions into shared tools, educational resources, and reusable working practices through collaboration across teams.',
  },
];
