const roleLines = ['Product Marketing & Strategy', 'Client Solutions & Operations'];

export const profile = {
  name: 'Zitong Wang',
  role: roleLines.join(' · '),
  roleLines,
  intro:
    'I’ve spent more than a decade working in advertising, e-commerce and local services at Mindshare, Starcom and ByteDance. At TikTok, I worked with advertisers across Europe and Asia Pacific.',
  about: [
    'I’ve spent more than a decade working in advertising, e-commerce and local services at Mindshare, Starcom and ByteDance. At TikTok, I worked with advertisers across Europe and Asia Pacific.',
    'I like to understand how a business runs before recommending a campaign or a product. In Indonesia, for example, where a seller held stock could change where it made sense to advertise.',
    'My work has ranged from launching performance ads in Germany to developing go-to-market plans across Asia Pacific and building tools and training for merchants.',
  ],
};

export interface Experience {
  period: string;
  group?: string;
  company: string;
  role: string;
  location: string;
  description: string;
  achievement: string;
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
      'Built customer support tools and developed training for merchants on order fulfillment.',
    achievement:
      'The training and account support contributed to a 20% drop in the merchant-fault refund rate; customer service handling time fell by 50% after the launch of live chat and a chatbot.',
    highlights: [
      'Improved overall fulfillment performance through key account guidance and training programs for merchants across markets, including AI-assisted content and webinars; contributed to a 40% increase in tool adoption and a 20% reduction in the merchant-fault refund rate.',
      'Built a live chat system for customer support and a chatbot, increasing the volume of customer feedback while reducing the need for manual support; delivered CSAT +20 ppt, handling time −50%, chatbot containment rate 50 ppt.',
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
      'Led product marketing for TikTok Ads’ small and medium-sized advertisers in Asia Pacific.',
    achievement:
      'Worked with Sales to understand how advertisers ran their businesses, then turned those findings into industry playbooks, regional launch plans and product recommendations.',
    highlights: [
      'Partnered with Sales to interview advertisers about their business models and the barriers they faced when using advertising products.',
      'Developed campaign recommendations based on sellers’ inventory, warehouse coverage and promotional calendars.',
      'Worked with Product and Engineering to investigate why some automated e-commerce campaigns struggled to spend their budgets.',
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
      'Improved the tools regional teams used to create and distribute merchant communications.',
    achievement: 'Launched Seller Academy platforms across multiple markets.',
    highlights: [
      'Simplified how regional teams prepared and distributed merchant communications, reducing repetitive editing work.',
      'Supported Seller Academy operations and improvements so merchants could find and use practical guidance in their everyday work.',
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
      'Selected from headquarters for an expatriate assignment in London to help build TikTok’s European advertising business from the ground up, moving from client solutions into product marketing. I worked with gaming and e-commerce advertisers on campaign performance.',
    achievement:
      'Helped launch performance ads in Germany and developed planning tools and training for regional teams.',
    highlights: [
      'Partnered with Sales on advertiser pitches and campaign optimization for gaming and e-commerce clients.',
      'Built an Excel prototype for budget planning and reporting, then worked with engineers to turn it into scalable planning tools.',
      'Created product training and business planning resources for regional teams, including sales enablement on advertising products.',
      'Helped set up day-to-day business operations and cross-functional ways of working as the European team grew.',
    ],
    clients: [] as string[],
    projectSlugs: ['eu-business-zero-to-one', 'product-marketing-eu', 'budget-planning-tools'],
  },
  {
    period: '2017.06 — 2018.06',
    company: 'Starcom',
    role: 'Media Strategy Manager',
    location: 'Beijing',
    description: 'Led cross-channel media strategy for BMW China.',
    achievement:
      'Used audience research and campaign performance data to recommend budget allocation and channel mix.',
    highlights: [],
    clients: [] as string[],
    projectSlugs: [],
  },
  {
    period: '2015.06 — 2017.06',
    company: 'Mindshare',
    role: 'Media Strategy Specialist',
    location: 'Beijing',
    description:
      'Planned and executed cross-channel campaigns for Caterpillar, American Express, BP and Happy Valley.',
    achievement: 'Analyzed audience behavior and campaign performance to guide media recommendations.',
    highlights: [],
    clients: [] as string[],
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
  discovery?: string;
  actions: { title: string; description: string }[];
  outcome: string;
  takeaway: string;
  metrics?: { label: string; value: string }[];
  parentSlug?: string;
  projectSlugs?: string[];
  placeholder?: boolean;
}

const projectEntries: Project[] = [
  {
    slug: 'eu-business-zero-to-one',
    title: 'Building the EU Ads Business from 0 to 1',
    category: 'Business Building · Product Marketing · Key Accounts',
    period: '2018.06 — 2022.03',
    summary:
      'Helped build TikTok’s European advertising business from the ground up, working across business operations, product marketing and key account management.',
    tags: [
      'Business Operations',
      'Business Analysis',
      'Product Marketing',
      'Key Account Management',
    ],
    context:
      'When I was sent to London in 2018, TikTok’s European ads business was still at a very early stage: a sales team still in the single digits, no client book of business established, several cross-team roles still unfilled, no internal or external collaboration processes in place, limited visibility into where revenue was actually coming from in each market, clear gaps in the product portfolio against competing platforms in Europe, and almost no market awareness of TikTok Ads at all.',
    responsibility:
      'Part of the local team that built TikTok’s European ads business from 0 to 1. I started in Client Solutions, where I built the team and operating mechanisms and partnered with sales leadership on business building and analysis, then moved into regional Product Marketing in June 2019 and worked directly with advertisers on strategy and campaign delivery.',
    actions: [
      {
        title: 'Build the business and its core processes',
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
      'Established cross-team collaboration models, SOPs and operating cadences for the European ads business; turned revenue targets into market- and sales-level goals, metrics and review dashboards; supported launches across Germany, France, Spain, Italy and the Nordics, including auction ads in DACH; built a product knowledge hub and sales enablement that reached 1,000+ unique readers and 7,000+ document visits and was later adopted by teams globally; and helped Engineering improve delivery for gaming advertisers.',
    takeaway:
      'Business building, product marketing, and account management informed one another: analysis clarified priorities, product work supported regional adoption, and advertiser delivery kept both grounded in practical needs.',
  },
  {
    slug: 'product-marketing-eu',
    title: 'Launching Performance Ads in Germany',
    category: 'Product Marketing · Germany Launch',
    period: '2020.01 — 2020.08',
    summary:
      'I worked with Sales to estimate advertiser demand in Germany and used those estimates to make the case for engineering resources. While Product and Legal worked through local requirements, I partnered with the German sales lead to prepare the first group of advertisers for launch.',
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
    discovery:
      'Collecting advertisers’ estimated spend with EU and regional sales teams showed enough demand in Germany to make the case for a higher launch priority and more development resources. As the alpha launch ran, daily market- and account-level data showed where objectives, bidding, budgets, creative quality and measurement needed clearer guidance.',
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
      'Researched how small e-commerce sellers in Southeast Asia run their businesses, then turned the findings into advertising guidance and a cross-team product feature.',
    tags: ['Advertiser Research', 'GTM', 'Voice of Customer'],
    context:
      'While researching small e-commerce businesses in Southeast Asia, I found that some sellers paused advertising even when campaigns generated orders. They were worried about keeping up with demand, which raised a question for both advertising guidance and product design: what made them hold back?',
    responsibility:
      'I conducted the research and turned the findings into a playbook showing sellers how to adjust campaign pacing and geographic targeting based on stock levels and warehouse locations. I also worked with other teams to launch a feature that let sellers transfer settled TikTok Shop earnings to their ad accounts — the research and playbook were my contribution, while the funding feature was a cross-team effort.',
    discovery:
      'The reasons came down to how their businesses operated. Some Indonesian fashion sellers stocked different items in different warehouses, so a surge in orders from one region could make on-time delivery difficult; others needed cash to replenish stock. Advertising advice only works when it fits where stock sits, how fast it can move, and when cash is available.',
    actions: [
      {
        title: 'Turn inventory and cash-flow findings into an advertiser playbook',
        description:
          'Showed sellers how to adjust campaign pacing and geographic targeting based on stock levels and warehouse locations, instead of recommending the same approach to every advertiser.',
      },
      {
        title: 'Launch an earnings-transfer feature with other teams',
        description:
          'Worked with other teams on a feature that let sellers transfer settled TikTok Shop earnings to their ad accounts, addressing the cash constraint surfaced in the research.',
      },
    ],
    outcome:
      'Translated inventory, warehousing and cash-flow conditions into practical advertising guidance, and contributed to a cross-team feature that gave sellers more flexibility to fund campaigns.',
    takeaway:
      'Advertising advice only works when it fits how the seller’s business actually runs — where stock sits, how fast it can move, and when cash is available.',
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
    placeholder: true,
  },
  {
    "slug": "customer-service-im-chatbot",
    "title": "Building Customer Service Live Chat and a Chatbot",
    "category": "Local Services · Customer Service",
    "period": "2025.06 — Present",
    "summary": "Built a live chat system for customer support and a chatbot, increasing the volume of customer feedback while reducing the need for manual support and improving satisfaction and handling efficiency.",
    "tags": [
      "Customer Service IM",
      "Chatbot",
      "Service Operations"
    ],
    "context": "Merchant support needed a way to handle more customer feedback without adding manual headcount, while keeping service quality consistent.",
    "responsibility": "Led the rollout plan with Product and the BPO support team on product readiness and support readiness, and contributed to building the live chat and chatbot capabilities for merchant support.",
    "actions": [
      {
        "title": "Build a live chat system for customer support",
        "description": "Built instant messaging for customer support so merchants could reach service agents directly and feedback could be tracked through one channel."
      },
      {
        "title": "Add self-service chatbot capabilities",
        "description": "Built a chatbot for common questions to resolve them before they reached an agent, reducing the need for manual support."
      },
      {
        "title": "Improve service quality and efficiency",
        "description": "Connected the new service channels with customer satisfaction, handling time and customer feedback volume."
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
    "outcome": "Increased the volume of customer feedback while reducing the need for manual support. Delivered a 20-percentage-point increase in CSAT and a 50% reduction in handling time; chatbot containment rate: 50 ppt.",
    "takeaway": "Live chat and the chatbot combined human support with self-service to improve service quality and efficiency."
  },
  {
    "slug": "merchant-education-enablement",
    "title": "Scaling Seller Fulfillment Education in Indonesia",
    "category": "Local Services · Merchant Education",
    "period": "2025.06 — Present",
    "summary": "Improved overall merchant fulfillment performance through key account guidance and training programs for merchants across markets, including AI-assisted content and webinars.",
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
        "description": "Delivered webinars as part of training that extended guidance beyond individual accounts."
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
    "takeaway": "Direct key account guidance and wider merchant training supported tool adoption and better fulfillment performance together."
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
    discovery:
      'Mapping end-to-end tasks showed that some steps were standardized enough for AI, while others first needed more complete information, more stable inputs or clearer business standards. Prioritizing by frequency, repeatability and verifiability pointed to the most suitable pilot scenarios.',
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
      'Completed workflow discovery and opportunity identification, and produced an AI product operations and workflow migration plan covering task design, human review checkpoints, rollout enablement and ongoing evaluation. Solution design completed; performance validation pending.',
    takeaway:
      'AI workflow migration is as much an operations design challenge as a technology one: value comes from connecting real tasks, clear standards, human checkpoints, and a feedback loop that keeps improving the workflow.',
  },
];

// Homepage reading order: Germany launch, APAC advertiser research and the EU overview first.
const projectOrder = [
  'product-marketing-eu',
  'apac-inbound-voc',
  'eu-business-zero-to-one',
  'budget-planning-tools',
  'seller-academy-platforms',
  'seller-outreach-system',
  'customer-service-im-chatbot',
  'merchant-education-enablement',
  'ai-ops-workflow-migration',
  'voc-system',
];

export const projects: Project[] = projectOrder.map(
  slug => projectEntries.find(entry => entry.slug === slug)!,
);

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
