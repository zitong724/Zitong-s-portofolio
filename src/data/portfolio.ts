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

export interface ProjectChallenge {
  tag: string;
  title: string;
  desc: string;
  solution: { title: string; desc: string };
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  tags: string[];
  context: string;
  challenges: ProjectChallenge[];
  responsibility: string;
  metrics?: { label: string; value: string }[];
  outcome: string;
  takeaway: string;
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
      'Helped build TikTok’s European ads business from the ground up — sales training, product localization and key accounts — then moved into regional product marketing.',
    tags: [
      'Business Operations',
      'Business Analysis',
      'Product Marketing',
      'Key Account Management',
    ],
    context:
      'The European ads business was being built from nothing in 2018, with no settled team, working process or product portfolio.',
    challenges: [
      {
        tag: 'Ways of Working',
        title: 'No shared collaboration structure',
        desc: 'Roles across Sales, Client Solutions, Legal, Finance and Sales Operations were muddled, and there was no stable channel between the European team and product teams at HQ.',
        solution: {
          title: 'Set up ownership and shared SOPs',
          desc: 'With sales leadership I clarified ownership and named contacts for each role, defined turnaround times, documented shared SOPs, and set a weekly meeting plus a Europe–HQ review cadence.',
        },
      },
      {
        tag: 'Team Scaling',
        title: 'Fast hiring, no training system',
        desc: 'The team hired quickly without onboarding or training content, so a few people repeated the same explanations and new hires learned unevenly.',
        solution: {
          title: 'Build a training path that scales',
          desc: 'I built a knowledge hub with a path from auction basics to troubleshooting and scaling, plus account-review guides; it reached 1,000+ readers and 7,000+ visits and was later used globally.',
        },
      },
      {
        tag: 'Delivery Performance',
        title: 'Delivery stalled before the audience',
        desc: 'Gaming impressions dropped sharply; comparing delivery trends, player profiles and reachable audiences showed many players never saw the ads.',
        solution: {
          title: 'Diagnose gaming delivery with Engineering',
          desc: 'Comparing delivery trends, player profiles and reachable audiences let Engineering confirm the cause and adjust the delivery algorithm; one-to-one reviews then surfaced growth opportunities.',
        },
      },
    ],
    responsibility:
      'I started as Europe’s only Client Solutions Manager, helping set up the team and working ways with sales leadership; from June 2019 I moved into regional Product Marketing, kept working directly with advertisers, and shaped business impact from the product side.',
    metrics: [
      { label: 'Enablement readers', value: '1,000+' },
      { label: 'Document visits', value: '7,000+' },
      { label: 'Launch markets', value: '5' },
    ],
    outcome:
      'Supported launches across Germany, France, Spain, Italy and the Nordics; training and enablement materials reached 1,000+ unique readers and 7,000+ document visits and were later used by teams globally; helped Engineering improve delivery for gaming advertisers.',
    takeaway:
      'Building from zero starts with who owns what and how people work together. Analysis sets direction, product work supports adoption, and client delivery shows whether both hold up.',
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
      'Launching performance ads in Germany had to clear compliance, secure engineering resources and prepare advertisers before go-live.',
    challenges: [
      {
        tag: 'Compliance & Resources',
        title: 'A compliance gate and a queue for engineers',
        desc: 'Local compliance requirements had to be met before the product could be offered to German advertisers, and demand in Germany had to be estimated to argue for a higher launch priority and more development resources.',
        solution: {
          title: 'Align compliance and win the resources',
          desc: 'Over six months I worked with EU compliance, Legal and HQ product teams to bring performance ads in line with German requirements. With EU and regional sales teams I collected advertisers’ estimated spend — evidence enough to raise launch priority and secure more engineering resources.',
        },
      },
      {
        tag: 'Launch Readiness',
        title: 'Advertisers had to be ready before go-live',
        desc: 'Selected advertisers had to be onboarded and ready before the alpha launch, while the product itself was still being built.',
        solution: {
          title: 'Prepare the plan and the alpha advertisers',
          desc: 'I led the launch plan with the DE sales head and his team, coordinating cross-functional preparations, advertiser onboarding, localized product materials and commercial team training; 56 alpha advertiser accounts were set up in the first week.',
        },
      },
      {
        tag: 'Measurement',
        title: 'Performance questions with no playbook',
        desc: 'As the alpha launch ran, daily market- and account-level data showed where objectives, bidding, budgets, creative quality and measurement needed clearer guidance.',
        solution: {
          title: 'Turn daily data into guidance',
          desc: 'I ran a one-month launch with daily monitoring and optimization, translated market- and account-level insights into guidance on objectives, bidding, budgets, creative quality and measurement, and worked with Sales, Client Solutions and Product to clear activation blockers and turn feedback into reusable best practices.',
        },
      },
    ],
    responsibility:
      'I led the Germany launch end to end: aligning compliance and resources, building the launch plan with the DE sales head, and running the alpha with daily monitoring and optimization.',
    metrics: [
      { label: 'Alpha accounts onboarded (week 1)', value: '56' },
      { label: 'Market CPM increase', value: '≈30%' },
      { label: 'Daily auction revenue (mid-Aug)', value: '≈$45K' },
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
      'Built a budget planning and performance forecasting calculator in Excel, then worked with Engineering to productize it so sellers could answer one question themselves: what will this budget deliver?',
    tags: ['Budget Planning', 'Forecasting', 'Productization'],
    context:
      'As the European sales team grew in 2019, the same planning questions came up every day.',
    challenges: [
      {
        tag: 'Repeated Questions',
        title: 'The same questions, answered by hand',
        desc: 'Sales repeatedly asked what a given budget would deliver, and where to look first when a campaign underperformed.',
        solution: {
          title: 'Turn the judgement into a model',
          desc: 'Using budget, market, channel mix and industry as inputs, I built a model that generated several allocation options and projected how each would perform, so teams could compare options instead of guessing.',
        },
      },
      {
        tag: 'Scaling',
        title: 'Answers that could not scale',
        desc: 'Answers relied on individual judgement and repeated manual recalculation, so they could not scale as the team grew.',
        solution: {
          title: 'Let it spread, then productize it',
          desc: 'The spreadsheet prototype spread across European teams and then into other regions, which made the case for product investment; I turned its logic into product requirements and worked with Engineering to productize it for more teams.',
        },
      },
    ],
    responsibility:
      'I built the calculator prototype and defined its logic, inputs and outputs, then partnered with Engineering to productize it for broader use.',
    metrics: [
      { label: 'Regions using the tool', value: 'X' },
      { label: 'Plans built without manual recalculation', value: 'X' },
      { label: 'Time saved per plan', value: 'X' },
    ],
    outcome:
      'The calculator went from a personal spreadsheet to a planning tool used across Europe and adopted by other regions; the productized version later reached more teams.',
    takeaway:
      'When one person is drowning in repeated questions, turning judgement into a tool beats answering a hundred times. Whether it spreads depends on solving a problem people will still have tomorrow.',
  },
  {
    slug: 'seller-academy-platforms',
    title: 'Scaling Seller Education Across Markets',
    category: 'Seller Education · Platform Operations',
    period: '2022.04 — 2023.10',
    summary:
      'Launched Seller Academy sites in nine markets, helped local teams publish independently under shared standards, and moved guidance into the steps where sellers actually work.',
    tags: ['Seller Education', 'Merchant Enablement', 'Platform Operations'],
    context:
      'When TikTok Shop entered nine markets in 2022, merchants had no single place to learn the products.',
    challenges: [
      {
        tag: 'Scattered Content',
        title: 'No single place, no shared standard',
        desc: 'Training materials were scattered across teams, with no shared editorial standard, and merchants had no one structure to start from.',
        solution: {
          title: 'Launch the sites and set the standards',
          desc: 'With Product and Engineering I launched nine Seller Academy sites and pulled scattered materials into one structure, then set shared guidelines for writing and publishing so each market could update its own content; quarterly analysis of how sellers navigated the site told Product where to improve and Content what to revise.',
        },
      },
      {
        tag: 'Workflow',
        title: 'Guidance sat outside the seller’s task',
        desc: 'Guidance sat apart from the seller workflow, so merchants had to leave the task at hand to find an answer.',
        solution: {
          title: 'Map guidance to the portal steps',
          desc: 'We mapped tool tutorials, shop management tips, growth plans and policy guidance to the specific steps in the seller portal where merchants needed them.',
        },
      },
    ],
    responsibility:
      'I worked with Product and Engineering to launch nine Academy sites, with local teams producing content under shared standards I helped set.',
    outcome:
      'Nine sites launched, with CSAT up 60% and content penetration up 12%. Shared standards and quarterly reports gave Product and Content teams a common basis for deciding what to fix next.',
    takeaway:
      'Training usually stalls not from a lack of content but from scattered materials, missing standards, and asking sellers to leave the task at hand to go find an answer.',
    metrics: [
      { label: 'Seller Academy sites launched', value: '9' },
      { label: 'CSAT', value: '+60%' },
      { label: 'Content penetration', value: '+12%' },
    ],
  },
  {
    slug: 'seller-outreach-system',
    title: 'Rebuilding the Seller Outreach System',
    category: 'Outreach Tools · Global Operations',
    period: '2022.04 — 2023.10',
    summary:
      'Rebuilt the seller outreach tool and its sending process: simpler repetitive edits, better reliability, and one set of practices for routine sends and failures.',
    tags: ['Outreach Tools', 'Workflow Design', 'Global Operations'],
    context:
      'Every seller outreach message went through a slow, inconsistent manual process.',
    challenges: [
      {
        tag: 'Manual Editing',
        title: 'Repetitive edits before every send',
        desc: 'Local teams created the task, edited the email and sent it themselves, and repetitive editing took too long.',
        solution: {
          title: 'Rebuild the tool around the real steps',
          desc: 'I walked through each market’s steps for creating a task, found where repetitive editing, waiting and rework piled up, then simplified repetitive edits and improved reliability with the team; editing time alone fell by 70%.',
        },
      },
      {
        tag: 'Failures',
        title: 'Every market handled failures differently',
        desc: 'Delivery failures were handled differently in each market, with no shared contingency plan.',
        solution: {
          title: 'One process for sends and failures',
          desc: 'I revised the operating procedures and the contingency plan, so every market had a standard for routine sends and a fallback when something went wrong; tool stability reached 99%.',
        },
      },
    ],
    responsibility:
      'I led the product operations rebuild of the outreach tool, redesigned how regional teams create outreach tasks, and rewrote the failure-response process.',
    outcome:
      'Email editing time fell 70% and tool stability reached 99%; markets now follow one process for routine sends and failures instead of relying on individual judgement.',
    takeaway:
      'The outreach experience is not just the moment someone hits send: every edit before it and every failure after it decides whether a team has to work late.',
    metrics: [
      { label: 'Email editing time', value: '−70%' },
      { label: 'Tool stability', value: '99%' },
      { label: 'Markets on one process', value: 'X' },
    ],
  },
  {
    slug: 'apac-inbound-voc',
    title: 'Turning Customer Insights into Product Marketing in APAC',
    category: 'Advertiser Research · Product Marketing',
    period: '2023.10 — 2025.06',
    summary:
      'Started from research into why Indonesian sellers paused ads even when orders came in, wrote the playbook, then turned customer evidence into an APAC feedback mechanism that shaped product priorities.',
    tags: ['Advertiser Research', 'GTM', 'Voice of Customer'],
    context:
      'Some APAC advertisers paused ads even when orders came in, but one account could not show whether the problem was widespread.',
    challenges: [
      {
        tag: 'Inventory Reality',
        title: 'Orders came in, then the ads stopped',
        desc: 'Indonesian fashion sellers stopped campaigns after orders arrived: the warehouse nearest the buyer often did not hold the item, moving stock takes time, and some sellers needed the cash for their next wholesale order.',
        solution: {
          title: 'Plan around where stock sits',
          desc: 'In the playbook, inventory records guided campaign pacing and geographic targeting: slow down before likely stockouts, and focus on the regions each warehouse could serve on time.',
        },
      },
      {
        tag: 'Pattern Verification',
        title: 'One account could not prove a pattern',
        desc: 'Similar problems kept surfacing across accounts, but a single account could not show whether the issue was widespread; verifying it meant comparing many advertisers at once.',
        solution: {
          title: 'Turn a single case into shared evidence',
          desc: 'With automated campaigns, some e-commerce advertisers spent normally for two days and then struggled to spend their budgets; I compared the affected accounts and took the pattern to Product and Engineering, which helped refine the delivery algorithm.',
        },
      },
      {
        tag: 'Voice of Customer',
        title: 'Evidence stopped at the individual case',
        desc: 'Customer evidence sat with individual teams, so it rarely reached the discussions that set product priorities.',
        solution: {
          title: 'Build a route into planning',
          desc: 'I established a Voice of Customer process in APAC alongside product launch standards, so teams could bring advertiser evidence into prioritization; the approach was later extended to global teams.',
        },
      },
    ],
    responsibility:
      'I ran the research and wrote the advertising playbook, then established a Voice of Customer process and launch standards in APAC so customer evidence reached prioritization discussions.',
    metrics: [
      { label: 'Major product improvements', value: '12' },
      { label: 'Advertisers compared in pattern checks', value: 'X' },
      { label: 'VoC reviews per quarter', value: 'X' },
    ],
    outcome:
      'The playbook went into seller conversations, and across my APAC role I helped deliver 12 major product improvements with cross-functional teams, including a feature that let sellers move settled TikTok Shop earnings into their ad accounts.',
    takeaway:
      'Customer feedback is worth little as a single complaint; it matters once it is verified into a pattern and brought into prioritization. The mechanism matters more than the individual case.',
  },
  {
    slug: 'voc-system',
    title: 'Building the VoC System',
    category: 'Customer Insights · Voice of Customer',
    period: 'To be added',
    summary: 'Placeholder case study — details and hero image to be added.',
    tags: [],
    context: 'Placeholder — details to be added.',
    challenges: [],
    responsibility: 'Placeholder — details to be added.',
    metrics: [],
    outcome: 'Placeholder — details to be added.',
    takeaway: 'Placeholder — details to be added.',
    placeholder: true,
  },
  {
    slug: 'customer-service-im-chatbot',
    title: 'Building Customer Service Live Chat and a Chatbot',
    category: 'Local Services · Customer Service',
    period: '2025.06 — Present',
    summary:
      'Built live chat and a chatbot from scratch to handle more feedback with less manual work: handling time down 50%, CSAT up 20 percentage points.',
    tags: ['Customer Service IM', 'Chatbot', 'Service Operations'],
    context:
      'Opening a direct support line would bring more feedback, but it also raised a staffing question.',
    challenges: [
      {
        tag: 'Volume vs Headcount',
        title: 'More feedback, unclear how much needs a person',
        desc: 'More merchants would reach out through the new live channel, and it was unclear how many requests actually needed a person.',
        solution: {
          title: 'Let the bot take the routine questions',
          desc: 'I built instant messaging for merchant support so sellers could reach an agent in one channel, and the chatbot resolved routine questions before they reached an agent, so manual effort did not grow with volume.',
        },
      },
      {
        tag: 'Measurement',
        title: 'No shared yardstick for satisfaction',
        desc: 'Satisfaction and handling time had to be tracked through one shared measurement, from day one of the launch.',
        solution: {
          title: 'Align the team and the measurement',
          desc: 'I led the rollout plan and aligned product and outsourced support schedules so agents could take live requests from launch, with one way to track satisfaction and handling time.',
        },
      },
    ],
    responsibility:
      'I led the rollout plan, aligned product readiness with the outsourced support team, and contributed to building the live chat and chatbot capabilities.',
    metrics: [
      { label: 'CSAT', value: '+20 ppt' },
      { label: 'Handling time', value: '−50%' },
      { label: 'Chatbot containment rate', value: '50 ppt' },
    ],
    outcome:
      'CSAT rose 20 percentage points and handling time fell by half, while we received more feedback with less manual support.',
    takeaway:
      'Live chat and the chatbot are not substitutes: self-service handles the common questions, people handle the complex ones, and the combination improves both experience and efficiency.',
  },
  {
    slug: 'merchant-education-enablement',
    title: 'Scaling Seller Fulfillment Education in Indonesia',
    category: 'Local Services · Merchant Education',
    period: '2025.06 — Present',
    summary:
      'Made Indonesia’s complex fulfillment rules easy for merchants to follow through AI animations, live webinars and one-on-one guidance, with video completion around 80%.',
    tags: ['Merchant Enablement', 'AI-assisted Content', 'Webinars'],
    context:
      'Indonesian merchants struggled less with the rules themselves than with seeing their consequences for the customer.',
    challenges: [
      {
        tag: 'Customer View',
        title: 'Merchants decided without seeing the customer side',
        desc: 'Merchants made everyday decisions without seeing what the customer would experience next, so the rules read as platform process rather than consequences.',
        solution: {
          title: 'Open every lesson with the customer',
          desc: 'Each lesson opened with what the customer would experience next, linking everyday decisions to their customer impact, and AI animations made the complex rules easier to follow at scale.',
        },
      },
      {
        tag: 'Scale',
        title: 'Complex rules had to be taught at scale',
        desc: 'Complex fulfillment rules had to be taught across group sessions and key accounts, without losing the specifics that decide whether a merchant follows them.',
        solution: {
          title: 'Use each format for what it does best',
          desc: 'Webinars walked groups through the guidance live and key account sessions tied the same rules to real fulfillment issues; I then tracked video completion, tool adoption and refunds to decide which lessons needed rework.',
        },
      },
    ],
    responsibility:
      'I designed the lesson formats — AI animations, live webinars and one-on-one key account guidance — and checked whether behaviour changed afterwards.',
    metrics: [
      { label: 'Tool adoption', value: '+40%' },
      { label: 'Merchant-fault refund rate', value: '−20%' },
      { label: 'Video completion', value: '≈80%' },
    ],
    outcome:
      'Video completion was about 80%, with satisfaction of 100% for video courses and 90% for webinars; training and direct support contributed to a 40% increase in tool adoption and a 20% drop in the merchant-fault refund rate.',
    takeaway:
      'Rules often fail to land because they are explained as a platform process; explaining consequences from the customer’s side is what makes merchants follow them.',
  },
  {
    slug: 'ai-ops-workflow-migration',
    title: 'Migrating Operations Workflows to AI',
    category: 'AI Product Operations · Workflow Design',
    period: '2026.01 — 2026.06',
    summary:
      'Found the steps in real operations workflows that suited AI, turned the needs into product requirements, and designed the human checkpoints and feedback loop around them.',
    tags: [
      'AI Product Operations',
      'Workflow Migration',
      'User Enablement',
      'Continuous Optimization',
    ],
    context:
      'Operations kept growing in volume and scenario complexity while decisions still relied on individual judgement.',
    challenges: [
      {
        tag: 'Discovery',
        title: 'Judgement lived with individuals',
        desc: 'Cases were judged one by one, experience was held by individuals, and information stayed scattered across tools; some steps were standard enough for AI, while others first needed more complete information or clearer business standards.',
        solution: {
          title: 'Screen steps by frequency and verifiability',
          desc: 'I interviewed operations staff and mapped how they labelled cases, reviewed decisions and investigated missed risks, then screened candidate steps by frequency, repeatability and verifiability to choose the pilot scenarios.',
        },
      },
      {
        tag: 'Inputs',
        title: 'AI was ready, but not connected to real tasks',
        desc: 'Models, evaluation tools and agents were ready in Product and Engineering, but no one had connected them to the operations work that needed them.',
        solution: {
          title: 'Start where the work starts',
          desc: 'What a reviewer can verify later depends on what was recorded at upload, so I turned the team’s needs into fields contributors complete, information reviewers see and checks the platform runs.',
        },
      },
      {
        tag: 'Human Checkpoints',
        title: 'Who verifies the AI’s work',
        desc: 'Handing a step to AI raised a design question: which decisions the agent owns, and where a person still confirms the result.',
        solution: {
          title: 'Design the checkpoints and the feedback loop',
          desc: 'For each pilot I mapped the steps the agent owns and the points where a person confirms the result, and set up a feedback loop where good cases become templates and failures become evaluation cases.',
        },
      },
    ],
    responsibility:
      'I led workflow discovery and turned business needs into scenario definitions, inputs and outputs, acceptance criteria and the human–AI division of labour.',
    metrics: [
      { label: 'Pilot scenarios defined', value: 'X' },
      { label: 'Human review checkpoints', value: 'X' },
      { label: 'Cycle-time impact', value: 'X' },
    ],
    outcome:
      'Completed workflow discovery and opportunity identification, and produced a migration plan covering task design, human review checkpoints, rollout enablement and ongoing evaluation. Solution design complete; impact pending validation.',
    takeaway:
      'Migrating workflows to AI is an operations design problem as much as a technical one: value comes from connecting real tasks, clear standards, human checkpoints and a feedback loop.',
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
