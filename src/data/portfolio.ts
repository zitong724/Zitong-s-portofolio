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
  projectLinks?: { highlight: number; slug: string }[];
}

export const experiences: Experience[] = [
  {
    period: '2025.06 — Present',
    group: 'bytedance',
    company: 'TikTok Local Services',
    role: 'Product Operations',
    location: 'Beijing',
    description:
      'Ran product operations for internal operations tools, merchant service tools and fulfillment tooling, and built the process and tooling that manage the product requirement lifecycle.',
    achievement:
      'Key account guidance and scalable education lifted tool adoption by 40% and cut the merchant-fault refund rate by 20%; service instant messaging and a chatbot cut the complaint rate by 60% and handling time by 50%.',
    highlights: [
      'Merchant education & enablement: improved overall fulfillment performance. Contributed to a 40% increase in tool adoption and a 20% reduction in the merchant-fault refund rate through key account guidance and scalable education delivery to more merchants, such as using AI to significantly improve content quality and delivering webinars.',
      'Customer service tool operations: led the rollout of customer service instant messaging and a chatbot, contributing to a 60% reduction in complaint rate and a 50% reduction in handling time.',
      'Model platform operations: led AI workflow research and migration for the review and labelling team, defining the product operations standard and metric set before and after launch, and supporting four AI product lines at rollout.',
    ],
    clients: [] as string[],
    projectSlugs: ['customer-service-im-chatbot', 'ai-ops-workflow-migration'],
    projectLinks: [
      { highlight: 1, slug: 'customer-service-im-chatbot' },
      { highlight: 2, slug: 'ai-ops-workflow-migration' },
    ],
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
      'Advertiser research with Sales shaped product and go-to-market decisions: customer feedback became 12 major product improvements, and regional ad revenue grew 50% year on year.',
    highlights: [
      'Advertiser research: led the team, in partnership with Sales, to conduct 100+ advertiser interviews across beauty, education, fashion and travel, understand how their businesses operate, and identify advertising solutions suited to their needs.',
      'Revenue growth: grew regional ad revenue 50% YoY by tailoring e-commerce advertisers’ campaigns and creative strategies to their product mix, promotional calendars and fulfillment capacity.',
      'GTM & product adoption: established product launch criteria, an adoption target breakdown framework, GTM standards and a voice-of-customer process in APAC, later adopted by global teams; worked with cross-functional teams to turn customer feedback into 12 major product improvements.',
    ],
    clients: [] as string[],
    projectSlugs: ['apac-inbound-voc', 'voc-system'],
    projectLinks: [{ highlight: 0, slug: 'apac-inbound-voc' }],
  },
  {
    period: '2022.04 — 2023.10',
    group: 'bytedance',
    company: 'TikTok Global E-commerce',
    role: 'Merchant Tool Product Operations Lead',
    location: 'Shanghai',
    description:
      'Improved the tools regional teams used to create and distribute merchant communications.',
    achievement: 'Launched Seller Academy platforms across 9 markets, lifting merchant satisfaction by 60% and content penetration by 12%.',
    highlights: [
      'Outreach tools optimization: led improvements to merchant outreach tools, cutting email editing time by 70%; standardized task creation, approval workflows and contingency procedures across global teams.',
      'Merchant academy platforms: launched and optimized 9 Seller Academy websites, increasing CSAT by 60% and content penetration by 12%.',
    ],
    clients: [] as string[],
    projectSlugs: ['seller-academy-platforms', 'seller-outreach-system'],
    projectLinks: [
      { highlight: 0, slug: 'seller-outreach-system' },
      { highlight: 1, slug: 'seller-academy-platforms' },
    ],
  },
  {
    period: '2018.06 — 2022.03',
    group: 'bytedance',
    company: 'TikTok Ads Europe',
    role: 'Client Solutions Manager → Product Marketing Manager',
    location: 'London',
    description:
      'Selected from headquarters for an expatriate assignment in London to help build TikTok’s European advertising business from the ground up, moving from client solutions into product marketing.',
    achievement:
      'Launched performance ads in Germany, contributing to $90M in advertising revenue over 8 months, and turned planning tools and training into assets global teams could reuse.',
    highlights: [
      'Europe market zero to one: defined key business metrics, set up cross-functional collaboration models and SOPs, and established data-driven performance tracking and operations.',
      'Germany market launch: partnered with Sales to launch performance ads, contributing to $90M in advertising revenue over 8 months through key-account pitches, campaign optimization, and advertiser education at scale.',
      'Product adoption: built “Optimization School,” a performance advertising knowledge hub used by global teams, reaching an internal audience of 1,000 and generating 8,000 views; developed and delivered advertiser training on ad products and campaign fundamentals, increasing performance ads adoption to 90%.',
      'Account management: partnered with Sales and advertisers from multiple industries across the UK, DACH and FR — including Apple, Sony Pictures, Gismart, SayGames and Huawei — on performance analysis and optimization, budget planning, QBRs, compliance and product solutions, creator partnerships, and event execution.',
      'Built tools: independently built Excel-based budget planning, forecasting, and reporting tools as MVPs; after adoption by hundreds of users globally, partnered with engineers to productize them into scalable internal tools.',
    ],
    clients: [] as string[],
    projectSlugs: ['eu-business-zero-to-one', 'product-marketing-eu', 'budget-planning-tools'],
    projectLinks: [
      { highlight: 0, slug: 'eu-business-zero-to-one' },
      { highlight: 1, slug: 'product-marketing-eu' },
      { highlight: 4, slug: 'budget-planning-tools' },
    ],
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
  solution: { title: string; desc?: string; points?: string[] };
}

export interface ProjectModel {
  tocLabel: string;
  title: string;
  subtitle: string;
  pillars: { label: string; role: string; items: string[] }[];
  flowTitle: string;
  flowNote: string;
  steps: { title: string; desc: string }[];
  loop: string;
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
  tallCards?: boolean;
  loopSummary?: string;
  model?: ProjectModel;
}

const projectEntries: Project[] = [
  {
    slug: 'eu-business-zero-to-one',
    title: 'Building the EU Ads Business from 0 to 1',
    category: 'Business Building · Product Marketing · Key Accounts',
    period: '2018.06 — 2022.03',
    summary:
      'When TikTok’s European ads business started, the team, product localisation and key accounts all had to be built from zero: there was no local playbook to follow, the product was not yet adapted to Europe, and the business needed to move fast.',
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
      'My role was to start as Europe’s only Client Solutions Manager, setting up the team and ways of working with sales leadership, then move into regional Product Marketing from June 2019 — still working directly with advertisers and shaping business impact from the product side.',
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
      'Germany was the priority market in Europe, but performance ads had not launched and nobody had sized advertiser demand: winning engineering resources meant quantifying that demand first, while Product and Legal were still working through local requirements.',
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
      'My role was to lead the Germany launch end to end — estimating advertiser demand with Sales and using those estimates to make the case for engineering resources, building the launch plan with the DE sales head, and running the alpha with the first group of advertisers through daily monitoring and optimisation.',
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
      'Budget planning and performance forecasting were manual Excel work, and sellers kept asking the same question — what will this budget deliver? — with nobody able to answer it quickly.',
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
      'My role was to build the calculator prototype and define its logic, inputs and outputs, then partner with Engineering to productise it so sellers could answer that question themselves.',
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
      'Seller education depended on a central team to produce and publish content: local teams had to queue for resources to update a course, and guidance sat apart from the steps where sellers actually work. Nine markets needed Academy sites at once, with no content model that balanced shared standards and local ownership.',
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
      'My role was to launch the nine Academy sites with Product and Engineering, help set the shared content standards that local teams then produced and updated against independently, and move guidance into the steps where sellers work.',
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
    title: 'Rebuilding Merchant Outreach Tools and Workflows',
    category: 'Outreach Governance · Global Operations',
    period: '2022.04 — 2023.10',
    summary:
      'Outreach used to be every team for itself: each team pushed policy, product, campaign and education messages through its own tools and channels, and nobody owned what a single seller actually received or whether it worked.',
    tags: ['Outreach Governance', 'Process Design', 'Global Operations'],
    tallCards: true,
    context:
      'Three things were true at once: sellers were drowning in messages, nobody owned the outcome, and the loudest channels were being used as a shortcut.',
    challenges: [
      {
        tag: 'Message Overload',
        title: 'More messages, fewer readers',
        desc:
          'Tier-4+ sellers got roughly 5k in-app messages a month, yet 65% of sellers and 10% of Tier-4+ partners opened none of them, and announcements often sat below a 1% open rate. Email volume grew 70× in a year — 171k in March 2022 to 12.2M in March 2023 — while its open rate fell from 38.54% to 8.45% (−30.1pp). Inbox was the most used channel and the least opened, worst in ID, MY, PH and TH, and marketing did worse than store operations. The habit behind it was “the more reach the better”, against an audience already split into not aware, not clear and not interested.',
        solution: {
          title: 'Tier the channels, then cap them',
          points: [
            'Three interruption tiers: Tier 1 only GEC’s most important notices — SC toast 2/mo, SC popup 3/mo (1 per team), App Push 12/mo (4 per team), email 3/wk.',
            'Tier 2: SC banner 8/mo, live 7 days each. Tier 3 stays open: 6 announcements a week.',
            'Priority by importance × urgency: order, appeal, IM and service uncapped but never to All; marketing 2 per user a week; recruitment 1, never to All.',
            'Message-to-All SOP: PSO, GNE and Ops only — 8 a month, 2 a day max, a written reason and POC sign-off.',
          ],
        },
      },
      {
        tag: 'Governance',
        title: '70+ people could publish, nobody owned the result',
        desc:
          '70+ POCs held publish or approval rights — including new hires and interns — across 10+ teams, 9 markets and 8 channels, and no local owner was accountable for the seller experience or the result. Requests collided: four teams sent recall emails, Ops and GNE repeated one policy, three AM POCs each sent up to seven messages a week. Content failed on its own — wrong feature names, machine translation, English copy with Bahasa images, broken links — while the editor did not always save, data was hard to query and POCs kept changing.',
        solution: {
          title: 'Give each market an owner, and make approval real',
          points: [
            'OMO: a named owner per market with the power to say no, measured on campaign open rate and CSAT — live in six SEA markets (ID, TH, VN, MY, PH, SG) plus CB, SG and TH confirmed.',
            'Four roles — Publisher, Approver, Owner, Market PSO: publishing centralised now, everyone later within productised permissions; eight recurring owner jobs, from quota gatekeeping to the biweekly sync.',
            'Approval: Business POC → PR → optional Legal (1–3 days each), then online four-eye sign-off with a checklist; long term, permissions capped by team.',
          ],
        },
      },
      {
        tag: 'Channel Abuse',
        title: 'Popups and push were doing GTM’s job',
        desc:
          'High-interference channels became a shortcut for going to market: GNE used popups to close a policy-education OKR, CB Ops used popups to pull sellers into groups, SG PSO pushed an old tool through App Push, and one team asked for a popup every day for a week. Then came the incidents — 90 people mis-sent a UPS deactivation notice to 90k UK sellers, unrecallable, which turned into spam complaints and a PR issue that needed an apology letter; a test email reached 282,481 people (77,028 clicks, 27.27%); a recall email with the wrong subject went to about 110k warm leads.',
        solution: {
          title: 'Say what outreach is not for, then tighten the gate',
          points: [
            'Principles: outreach is not a universal answer — fix the car before asking people to drive it; let the feature explain itself; less is more; refine the audience; content drives an action.',
            'Content guidelines: four questions before sending, subject within 10 words, body with time, impact, CTA and reasons, no watermarks, Academy links.',
            'Bad-case library built from the real incidents; high-interference channels closed to all but GEC’s most important notices; All needs a reason plus POC approval.',
            'System messages merged and retired so one policy stops arriving three times.',
          ],
        },
      },
    ],
    responsibility:
      'My role was to rebuild the product and the way it was run together: diagnosing the business problem, consolidating requirements and setting priorities, driving cross-team delivery, designing the market owner model and the content and approval standards, and owning outreach performance analysis and day-to-day tool support. Scope covered in-app messages, announcements, email, home page placements and app push, plus creator and partner communications; shared product capability and operating rules gave every market a baseline, while localisation, coordination and execution sat with local teams and were adjusted through ongoing performance reviews.',
    model: {
      tocLabel: 'Operating model',
      title: 'One shared foundation, so every market can run its own outreach',
      subtitle: 'Product capability and operating rules built together; each market owns local execution and the seller experience.',
      pillars: [
        {
          label: 'Product capability',
          role: 'Define and drive the build',
          items: ['Editing and templates', 'Audience and channels', 'Permissions and approval', 'Distribution strategy', 'Data, preview and testing'],
        },
        {
          label: 'Operating model',
          role: 'One standard, stated clearly',
          items: ['Content standards', 'Review ownership', 'Channel and audience rules', 'Market owners', 'Collaboration and review cadence'],
        },
      ],
      flowTitle: 'Each market executes',
      flowNote: 'Localisation, cross-team coordination and accountability for the result',
      steps: [
        { title: 'Set the objective', desc: 'Audience · necessity · action' },
        { title: 'Localise the content', desc: 'Language · presentation · landing page' },
        { title: 'Review content and setup', desc: 'Business sign-off · local gatekeeping' },
        { title: 'Coordinate and publish', desc: 'Channel · audience · priority' },
        { title: 'Review performance', desc: 'Volume · quality · business action' },
      ],
      loop: 'Data and usage feedback flow back: local content, scheduling and rules get adjusted, and the gaps become the next round of product requirements.',
    },
    metrics: [
      { label: 'Governance documents finalised', value: '6' },
      { label: 'Markets with an outreach owner', value: '6 SEA + CB' },
      { label: 'All-audience send ceiling', value: '8 / mo' },
    ],
    outcome:
      'Six core governance documents were finalised — the One-Pager, Market Owner Manual, Content Creation Guidelines, Message Approval Guidelines, the bad-case collection and the SOP Optimisation Project — and outreach owners were in place across six SEA markets plus CB, with the SG and TH staffing changes confirmed. Quota ceilings on high-interference channels, a second approval for All-audience sends and online four-eye approval are written into the SOP and running; the three incidents are what pushed all three through. A baseline and a review loop now exist too: channel usage and open rates by market, channel and message type, a full-message analysis across 9.2–9.30, historical benchmarks, and a monthly analysis → biweekly sync → quarterly review → SOP update cycle. The editor rebuild, full-funnel cross-channel data, moving approval fully online, strategy productisation and the Q3 “100% adoption of operational message templates” target are in progress or planned, not finished.',
    takeaway:
      'Governance is not one more approval step: it starts with naming who owns the result and what must never be sent. Quotas and tiers only work when someone is actually allowed to say no.',
  },
  {
    slug: 'apac-inbound-voc',
    title: 'From Customer Voice to Product Decisions',
    category: 'Customer Research · VOC Loop · Platform Design',
    period: '2023.10 — 2025.06',
    summary:
      'Across APAC, customer problems and verbatims sat in different teams, regions and product lines: qualitative feedback and quantitative data did not check each other, and nobody could tell a one-off request from a problem worth prioritising.',
    tags: ['Customer Research', 'VOC Operations', 'Platform Design'],
    context:
      'Customer voice existed everywhere — regional interviews, sales calls, support tickets, internal product testing and performance data — but it was owned by no one, and nothing said which problems were worth solving first.',
    challenges: [
      {
        tag: 'Scattered Inputs',
        title: 'The voice was everywhere, owned by no one',
        desc: 'Findings sat with different teams, regions and product lines, and qualitative feedback rarely met quantitative data. Once submitted, feedback had no clear owner, status or next step, so a customer problem could not reliably reach a product decision.',
        solution: {
          title: 'One entry point, four stages',
          desc: 'I split VOC into collection, consolidation and validation, review, and delivery tracking, wrote the end-to-end SOP, and agreed the split across regional product marketing, customer service, sales, product business teams and HQ.',
          points: [
            'One requirement intake with shared statuses: needs more evidence, in review, adopted, in build or testing, live.',
            'Consolidation ownership split by region and across regions, so the same issue is not filed twice in two teams.',
            'Biweekly reviews with HQ to keep every open requirement moving, plus a monthly recognition scheme for quality of input rather than volume.',
          ],
        },
      },
      {
        tag: 'Operating Load',
        title: 'Manual merging did not scale',
        desc: 'As channels and contributors grew, searching past material, merging similar issues, chasing evidence and writing requirement summaries became the bulk of the work — and a few deep interviews still could not say how common a problem was.',
        solution: {
          title: 'Turn the SOP into a platform',
          desc: 'I wrote the product requirements for a VOC platform with two core modules, and pushed an AI parsing pilot alongside it.',
          points: [
            'AI-assisted analysis: pool interviews, research notes, tickets and daily conversations; search past feedback, pull verbatims, cluster similar pain points and supply evidence for a requirement.',
            'Visual dashboards: start from usage funnel and performance data, then layer qualitative feedback and customer profiles to see where problems cluster and who to research next.',
            'Supporting operations: product naming, multilingual aliases, product relationship mapping, knowledge material and source lists — plus quality checks on merging and evidence.',
          ],
        },
      },
      {
        tag: 'Requirement Quality',
        title: 'Customers bring solutions, not problems',
        desc: 'A single deep interview can explain why something happens, but it cannot show how widespread it is. Without that check, a handful of feature requests turn straight into a product plan.',
        solution: {
          title: 'Verify both ways before it becomes a requirement',
          desc: 'Qualitative work explains the scenario and the cause; usage, adoption and performance data show reach and impact — and anomalies in the data send the team back to the customer. Both had to agree before a requirement moved.',
          points: [
            'Four questions on every requirement: what is the customer really trying to do, why do current options fail, why has an existing capability not been adopted, and would the proposed fix actually solve it?',
            'A requirement template that demands the task, the problem, the suggested direction, the importance and verifiable evidence.',
            'Case escalation template for key accounts: business background, the real problem, the customer’s bar for success, product performance and supporting evidence.',
          ],
        },
      },
      {
        tag: 'Research Depth',
        title: 'We asked about features, not the business',
        desc: 'Interviews were framed around a preset product question. But a customer naming a feature is only describing one way to solve their problem — in Indonesia, sellers paused ads after orders arrived simply because the stock sat in the wrong warehouse and cash had to go into the next wholesale order.',
        solution: {
          title: 'Study the business first, then the product',
          desc: 'I extended research from a single ad feature to business model, product and service mix, acquisition path, user journey and success criteria, and separated business-led from product-led studies so not every interview orbited a product question.',
          points: [
            'Three steps before every interview: analyse existing usage and performance data, align customer background and known issues with sales, then tailor the questions.',
            'Facts the data can answer are closed before the interview; the conversation goes after causes, expectations and how the customer decides.',
            'Product questions get merged into a suitable business interview, so one customer is not interviewed by five teams in a row.',
          ],
        },
      },
    ],
    loopSummary:
      'The loop is four stages: collect (regional interviews and market visits, recurring issues from support tickets, customer context and scenarios from sales), consolidate and verify (one description and product classification, merging similar feedback within and across regions, filling evidence gaps), review (product teams calibrate the need, set priority and name an owner), and track delivery (needs more evidence, in review, adopted, in build or testing, live — plus validation and rollout after launch). What product cannot solve moves to education, guidance or operational support, and the manual work that remains becomes the next round of platform requirements.',
    responsibility:
      'My role was to own VOC as the project owner and turn customer voice into product decisions: I ran 100+ advertiser interviews to understand how they actually run their business, then defined the goal and first-phase scope, split the four-stage SOP across teams, set research and requirement standards, ran reviews and biweekly follow-ups, and specified the platform (AI-assisted analysis and dashboards) that the loop now runs on. On the research side I built the three-step interview preparation and separated business-led from product-led studies; on the delivery side I pushed requirements into product iteration and tracked validation and adoption after launch.',
    metrics: [
      { label: 'In-depth advertiser interviews', value: '100+' },
      { label: 'Stages in the VOC loop', value: '4' },
      { label: 'Shipped requirement areas', value: '4' },
    ],
    outcome:
      'The loop runs end to end: one intake, regional and cross-region merging rules, shared statuses and biweekly reviews; regional teams used it to push a number of requirements through, some now live across payment experience, campaign setup and management, creative performance reporting and lead signal passback. Live features keep going through testing, sales and customer communication and adoption tracking, and problems that cannot be solved by product move into education, guidance or operational support. Research left behind interview preparation templates, an interview standard and a requirement quality framework that separate the solution a customer proposes from the problem to solve. On the platform side, requirements and an AI parsing pilot are done — structured pain-point categories, causes and verbatims with defined quality checks — while the full platform and wider channel integration are still being built in stages.',
    takeaway:
      'Customer voice is worth little as a pile of feedback; it matters once it can be verified into a pattern, argued into a priority, and checked again after launch. Build the loop first — then there is something worth productising.',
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
      'Customer service relied on manual handling alone: volumes and complexity kept rising, handling time and satisfaction were under pressure, and there was no live chat or chatbot capability in place.',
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
      'My role was to lead the rollout plan, align product readiness with the outsourced support team, and contribute to building the live chat and chatbot capabilities.',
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
    slug: 'ai-ops-workflow-migration',
    title: 'Migrating Operations Workflows to AI',
    category: 'AI Product Operations · Workflow Migration',
    period: '2026.01 — 2026.06',
    summary:
      'Adoption of the review and labelling team’s operations tools sat at 100%, while depth stayed shallow: review standards were maintained by hand in documents, recheck labelling meant stitching information across several systems, and once a new tool went live nobody could see how it was actually used.',
    tags: [
      'AI Product Operations',
      'Workflow Migration',
      'User Enablement',
      'Continuous Optimization',
    ],
    context:
      'Review and labelling work kept growing in volume and scenario complexity, while tools were adopted on paper but bypassed in daily work.',
    challenges: [
      {
        tag: 'Depth of Use',
        title: 'Everyone had the tool, few used it deeply',
        desc: 'Tool penetration was 100% but depth was shallow: some analysts ran fewer than 100 queries a year, and even with dashboards or SQL available, usage stayed low. Ten-plus routine steps still ran on documents and manual handoffs.',
        solution: {
          title: 'Map the work, not the tool',
          desc: 'I interviewed ten operators and broke each workflow into action, pain point, frequency and effort, so every scenario carried a number: how often it ran, how many cases, how long it took, how many people it held.',
        },
      },
      {
        tag: 'Process Gaps',
        title: 'The process never lived in the system',
        desc: 'Review standards lived per site: 13 documents × 6 sites for one domain, refreshed three to four times a month and taking a full-time person, with no way to confirm accuracy or flag edits; recheck labelling added 400–600 cases a week.',
        solution: {
          title: 'Translate offline SOPs into product capability',
          desc: 'Entry and exit standards that lived in documents became upload fields, information shown on the review page and platform checks; where productisation was not yet possible, the offline SOP ran first to prove feasibility before it entered the backlog.',
        },
      },
      {
        tag: 'Migration Risk',
        title: 'Switching the workflow is riskier than adding features',
        desc: 'An earlier analytics tool launched without aligning expectations or explaining its value; operators kept their workarounds, and adoption stayed poor. AI chains add uncertainty, and modules only work if their granularity and handoffs align first.',
        solution: {
          title: 'Manage the handover on both sides of launch',
          desc: 'Before launch: research the existing workflow and upload templates, align what each module passes on, and settle expectations and timeline (usable MVP versus long-term). After launch: training, usage tracking, feedback and iteration run together.',
        },
      },
      {
        tag: 'Data Visibility',
        title: 'No one could see how the tools were used',
        desc: 'Most new tools had no tracking and no underlying tables, so usage was invisible: whether a tool worked could only be guessed, and improvement could not be driven by data.',
        solution: {
          title: 'Define the metrics, then ask for the tracking',
          desc: 'Metrics were set per tool across performance, penetration and satisfaction — volume and accuracy for the sample and case library, turnaround and coverage for evaluation, automatic-decision and human-review rates for agents — plus dashboards by team, user and tool.',
        },
      },
    ],
    responsibility:
      'My role was to own the full path from discovery to rollout as the model platform’s product operations owner: mapping the ten high-frequency workflows, defining the standard for moving from an old workflow to an AI one — align before launch, then train, track, collect feedback and iterate — with a metric set for each tool. In practice that meant leading workflow research, translating operations needs into product and algorithm requirements, pushing for tracking and dashboards, running training and SOP communication, and sampling cases to set iteration priorities, across the sample and case library, the knowledge base, model evaluation and agent management.',
    metrics: [
      { label: 'High-frequency workflows mapped', value: '10' },
      { label: 'Requirements with a named owner', value: '10' },
      { label: 'AI product lines supported at rollout', value: '4' },
    ],
    outcome:
      'The discovery report broke ten workflows down end to end with a user-by-user view of responsibilities, tools and usage, and became ten requirements with named owners. The product operations framework — align before launch, then train, track, collect feedback and iterate — plus the four-tool metric table became the team standard. Four AI product lines were trained, tracked and interviewed, with a running SOP that links sample library, agents, evaluation and case library. Tracking requests, dashboards, case sampling, reusable templates and a quarterly satisfaction survey formed the data loop. Final efficiency gains from the migration are still being validated.',
    takeaway:
      'The value of an AI tool depends less on what it can do than on how well the old workflow is handed over: expectations, standards, data and feedback have to be connected first, or the tool is simply bypassed.',
    loopSummary:
      'Day to day the loop is: watch the core metrics on the dashboards, read the good and bad cases, turn good cases into templates on the platform, run regular user interviews and a quarterly satisfaction survey, then feed the result back into the SOP and the next product iteration.',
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
