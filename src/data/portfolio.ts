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
  contextPoints?: string[];
  solutions?: string[];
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
      'Helped build TikTok’s European ads business from the ground up — sales training, product localization and key accounts — then moved into regional product marketing.',
    tags: [
      'Business Operations',
      'Business Analysis',
      'Product Marketing',
      'Key Account Management',
    ],
    context:
      'The European ads business was being built from nothing in 2018, with no settled team, working process or product portfolio.',
    contextPoints: [
      'Only a handful of sales people were on board; several roles were still unfilled and no client base existed yet.',
      'There was no shared way of working across Sales, Client Solutions, Legal, Finance and Sales Operations — for example, one legal reviewer supported 10 sales covering 60 clients, and all contract reviews had to finish within two days.',
      'The product portfolio had not taken shape, and there was no stable channel between the European team and product teams at HQ.',
    ],
    solutions: [
      'With sales leadership, I clarified ownership and named contacts for each role, then built training for sales and advertisers.',
      'I brought Legal, Finance and Sales Operations together, defined ownership and turnaround times, documented SOPs, and set a weekly meeting and review cadence.',
      'I carried advertiser needs and local compliance requests into product localization, and pushed launches through a stable regional-to-HQ channel.',
    ],
    responsibility:
      'I started as Europe’s only Client Solutions Manager, helping set up the team and working ways with sales leadership; from June 2019 I moved into regional Product Marketing and kept working directly with advertisers.',
    actions: [
      {
        title: 'Start with a handful of people',
        description:
          'Trained sales colleagues in advertising fundamentals, pitched alongside them and helped advertisers optimize campaigns. As the team grew quickly, I agreed on who would handle client requests and built training for sales teams and advertisers.',
      },
      {
        title: 'Break targets down to markets and salespeople',
        description:
          'Compared market potential with revenue by product, then worked with sales leaders to split regional targets by market and salesperson. Built dashboards so progress was tracked in regular business reviews.',
      },
      {
        title: 'Adapt the product and diagnose stalled gaming delivery',
        description:
          'Brought regional needs into product localization and launches. When impressions fell across several gaming accounts, compared delivery trends, player profiles and reachable audiences so Engineering could confirm the cause and adjust the delivery algorithm.',
      },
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
    contextPoints: [
      'Local compliance requirements had to be met before the product could be offered to German advertisers.',
      'Demand in Germany had to be estimated to make the case for a higher launch priority and more development resources.',
      'Selected advertisers had to be onboarded and ready before the alpha launch.',
    ],
    solutions: [
      'Over six months I worked with EU compliance, Legal and HQ product teams to bring performance ads in line with German requirements.',
      'I partnered with regional sales teams to collect advertisers’ estimated spend, using demand evidence to win a higher launch priority and more engineering resources.',
      'I built the launch plan with the DE sales head, preparing the first alpha advertisers through onboarding, localized materials and team training.',
    ],
    responsibility:
      'I led the Germany launch end to end: aligning compliance and resources, building the launch plan with the DE sales head, and running the alpha with daily monitoring and optimization.',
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
      'Built a budget planning and performance forecasting calculator in Excel, then worked with Engineering to productize it so sellers could answer one question themselves: what will this budget deliver?',
    tags: ['Budget Planning', 'Forecasting', 'Productization'],
    context:
      'As the European sales team grew in 2019, the same planning questions came up every day.',
    contextPoints: [
      'Sales repeatedly asked what a given budget would deliver, and where to look first when a campaign underperformed.',
      'Answers relied on individual judgement and repeated manual recalculation, so they could not scale as the team grew.',
    ],
    solutions: [
      'Using budget, market, channel mix and industry as inputs, I built a model that compared allocation options and projected their performance.',
      'The spreadsheet prototype spread first across European teams, then I turned its logic into product requirements and worked with Engineering to productize it.',
    ],
    responsibility:
      'I built the calculator prototype and defined its logic, inputs and outputs, then partnered with Engineering to productize it for broader use.',
    actions: [
      {
        title: 'Turn budget planning into a model',
        description:
          'For a given budget, target market, channel mix and industry, it generated several allocation options and projected how each would perform, so teams could compare options instead of guessing.',
      },
      {
        title: 'Let the tool spread before scaling it',
        description:
          'The calculator caught on across Europe first, then teams in other regions started using it, which helped make the case for product investment.',
      },
      {
        title: 'Work with Engineering on productization',
        description: 'Translated the logic in the spreadsheet into product requirements, so the tool was easier to use and easier to roll out to more teams.',
      },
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
    contextPoints: [
      'Training materials were scattered across teams, with no shared editorial standard.',
      'Guidance sat apart from the seller workflow, so merchants had to leave the task at hand to find an answer.',
    ],
    solutions: [
      'With Product and Engineering I launched nine sites, pulled scattered materials into one structure, and set shared editorial standards.',
      'I mapped tutorials, growth tips and policy guidance to specific steps in the seller portal where merchants needed them.',
    ],
    responsibility:
      'I worked with Product and Engineering to launch nine Academy sites, with local teams producing content under shared standards I helped set.',
    actions: [
      {
        title: 'One place to learn in each market',
        description:
          'Launched nine Seller Academy sites with Product and Engineering and pulled scattered materials into one structure, so sellers had a starting point instead of searching across teams.',
      },
      {
        title: 'Help local teams publish independently',
        description:
          'We created shared guidelines for writing and publishing lessons, so each market could update its own content under the same standards. Quarterly analysis of how sellers navigated the site told Product where to improve and Content what to revise.',
      },
      {
        title: 'Bring guidance into the workflow',
        description: 'Sellers came to TikTok Shop to sell, so we mapped tool tutorials, shop management tips, growth plans and policy guidance to specific steps in the seller portal, where sellers needed them.',
      },
    ],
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
    contextPoints: [
      'Local teams created the task, edited the email and sent it themselves, and repetitive editing took too long.',
      'Delivery failures were handled differently in each market, with no shared contingency plan.',
    ],
    solutions: [
      'I rebuilt the outreach tool to remove repetitive edits and shorten the flow from task creation to send.',
      'I updated the operating procedures and contingency plan, so every market follows one process for routine sends and failure fallback.',
    ],
    responsibility:
      'I led the product operations rebuild of the outreach tool, redesigned how regional teams create outreach tasks, and rewrote the failure-response process.',
    actions: [
      {
        title: 'Map what happens before a seller opens an email',
        description:
          'Walked through each market’s steps for creating a task and found where repetitive editing, waiting and rework piled up.',
      },
      {
        title: 'Rebuild the outreach tool',
        description:
          'With the team, simplified repetitive edits and improved reliability. Editing time alone fell by 70%, before a message was even sent.',
      },
      {
        title: 'Give teams one process for failed sends',
        description:
          'Revised operating procedures and the contingency plan, so every market had a standard for routine sends and a fallback when something went wrong.',
      },
    ],
    outcome:
      'Email editing time fell 70% and tool stability reached 99%; markets now follow one process for routine sends and failures instead of relying on individual judgement.',
    takeaway:
      'The outreach experience is not just the moment someone hits send: every edit before it and every failure after it decides whether a team has to work late.',
    metrics: [
      { label: 'Email editing time', value: '−70%' },
      { label: 'Tool stability', value: '99%' },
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
    contextPoints: [
      'Indonesian fashion sellers stopped campaigns after orders arrived, often because stock sat in a warehouse that could not reach the buyer in time.',
      'Similar problems kept surfacing across accounts; verifying a common pattern required comparing many advertisers at once.',
    ],
    solutions: [
      'The playbook tied campaign pacing and geographic targeting to where stock sat and which warehouses could deliver on time.',
      'I compared affected accounts to find a common pattern, then took the evidence to Product and Engineering to refine the delivery algorithm.',
    ],
    responsibility:
      'I ran the research and wrote the advertising playbook, then established a Voice of Customer process and launch standards in APAC so customer evidence reached prioritization discussions.',
    discovery:
      'A seller might have enough stock overall, but the warehouse closest to the buyer might not have the right item, and moving stock between warehouses takes time; others needed cash for their next wholesale order. Advertising advice only works when it fits where stock sits, how fast it can move and when cash is available.',
    actions: [
      {
        title: 'Plan around the stock on hand',
        description:
          'In the playbook, inventory records guided campaign pacing and geographic targeting: slow down before likely stockouts, and focus on regions each warehouse could serve on time.',
      },
      {
        title: 'Turn a single case into a pattern',
        description:
          'With automated campaigns, some e-commerce advertisers spent normally for two days and then struggled to spend their budgets. Comparing affected accounts and taking the pattern to Product and Engineering helped refine the delivery algorithm.',
      },
      {
        title: 'Make customer evidence part of planning',
        description: 'Established a Voice of Customer process in APAC alongside product launch standards, so teams could bring advertiser evidence into prioritization; the approach was later extended to global teams.',
      },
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
    contextPoints: [],
    solutions: [],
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
    "summary": "Built live chat and a chatbot from scratch to handle more feedback with less manual work: handling time down 50%, CSAT up 20 percentage points.",
    "tags": [
      "Customer Service IM",
      "Chatbot",
      "Service Operations"
    ],
    "context": "Opening a direct support line would bring more feedback, but it also raised a staffing question.",
    "contextPoints": [
      "More merchants would reach out through the new live channel, and it was unclear how many requests actually needed a person.",
      "Satisfaction and handling time had to be tracked through one shared measurement.",
    ],
    "solutions": [
      "The chatbot resolved common questions before they reached an agent, so manual effort did not grow with volume.",
      "I aligned one shared measurement for CSAT and handling time, tracked from day one of the launch.",
    ],
    "responsibility": "I led the rollout plan, aligned product readiness with the outsourced support team, and contributed to building the live chat and chatbot capabilities.",
    "actions": [
      {
        "title": "Make it easier to ask for help",
        "description": "Built instant messaging for merchant support so sellers could reach an agent directly and feedback could be tracked in one channel."
      },
      {
        "title": "Let the chatbot take the common questions",
        "description": "The bot resolved routine questions before they reached an agent, so manual effort did not grow with volume."
      },
      {
        "title": "Get the support team ready for day one",
        "description": "Aligned product and outsourced support schedules so agents could take live requests from launch, with one way to track satisfaction and handling time."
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
    "outcome": "CSAT rose 20 percentage points and handling time fell by half, while we received more feedback with less manual support.",
    "takeaway": "Live chat and the chatbot are not substitutes: self-service handles the common questions, people handle the complex ones, and the combination improves both experience and efficiency."
  },
  {
    "slug": "merchant-education-enablement",
    "title": "Scaling Seller Fulfillment Education in Indonesia",
    "category": "Local Services · Merchant Education",
    "period": "2025.06 — Present",
    "summary": "Made Indonesia’s complex fulfillment rules easy for merchants to follow through AI animations, live webinars and one-on-one guidance, with video completion around 80%.",
    "tags": [
      "Merchant Enablement",
      "AI-assisted Content",
      "Webinars"
    ],
    "context": "Indonesian merchants struggled less with the rules themselves than with seeing their consequences for the customer.",
    "contextPoints": [
      "Merchants made everyday decisions without seeing what the customer would experience next.",
      "Complex fulfillment rules had to be taught at scale, across group sessions and key accounts.",
    ],
    "solutions": [
      "Each lesson opened with what the customer would experience next, linking everyday decisions to their customer impact.",
      "AI animations scaled the rules for groups, webinars walked merchants through them live, and key account sessions tied the rules to real fulfillment issues.",
    ],
    "responsibility": "I designed the lesson formats — AI animations, live webinars and one-on-one key account guidance — and checked whether behaviour changed afterwards.",
    "actions": [
      {
        "title": "Start every lesson with what the customer experiences",
        "description": "Connected each everyday decision to its effect on the customer, so merchants understood why the step mattered."
      },
      {
        "title": "Use each format for what it does best",
        "description": "AI animations made complex rules easier to follow at scale, webinars walked groups through the guidance live, and key account conversations tied the same rules to real fulfillment issues."
      },
      {
        "title": "Check whether behavior changed afterwards",
        "description": "Tracked video completion, tool adoption and refunds to decide which lessons needed rework."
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
    "outcome": "Video completion was about 80%, with satisfaction of 100% for video courses and 90% for webinars; training and direct support contributed to a 40% increase in tool adoption and a 20% drop in the merchant-fault refund rate.",
    "takeaway": "Rules often fail to land because they are explained as a platform process; explaining consequences from the customer’s side is what makes merchants follow them."
  },
  {
    slug: 'ai-ops-workflow-migration',
    title: 'Migrating Operations Workflows to AI',
    category: 'AI Product Operations · Workflow Design',
    period: 'To be added',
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
    contextPoints: [
      'Cases were judged one by one, experience was held by individuals, and information stayed scattered across tools.',
      'Models, evaluation tools and Agents were ready in Product and Engineering, but no one had connected them to real operations tasks.',
    ],
    solutions: [
      'I interviewed operations staff and screened candidate steps by frequency, repeatability and verifiability to choose pilot scenarios.',
      'I turned the needs into scenario definitions, inputs and outputs, acceptance criteria and the human–AI split, with human review checkpoints and a feedback loop.',
    ],
    responsibility:
      'I led workflow discovery and turned business needs into scenario definitions, inputs and outputs, acceptance criteria and the human–AI division of labour.',
    discovery:
      'Mapping end-to-end tasks showed that some steps were standardized enough for AI, while others first needed more complete information, more stable inputs or clearer business standards. Prioritizing by frequency, repeatability and verifiability pointed to the right pilot scenarios.',
    actions: [
      {
        title: 'Decide what is actually ready for AI',
        description:
          'Interviewed operations staff and mapped how they labeled cases, reviewed decisions and investigated missed risks, then screened candidate steps by frequency, repeatability and verifiability.',
      },
      {
        title: 'Start where the work starts',
        description:
          'What a reviewer can verify later depends on what was recorded at upload, so I turned the team’s needs into fields contributors complete, information reviewers see and checks the platform runs.',
      },
      {
        title: 'Design who checks the AI’s work',
        description:
          'For each pilot I mapped the steps the agent owns and the points where a person confirms the result, and set up a feedback loop where good cases become templates and failures become evaluation cases.',
      },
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
