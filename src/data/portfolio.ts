const roleLines = ['Product Marketing', 'Go-to-Market Strategy', 'Product Operations'];

export const profile = {
  name: 'Zitong Wang',
  role: roleLines.join(' · '),
  roleLines,
  intro:
    'I bring 10+ years of experience across advertising, e-commerce, and local services, including product marketing, client solutions, and operations roles at ByteDance, Starcom, and Mindshare. At TikTok, I partnered with advertisers across Europe and APAC.',
  about: [
    'I bring 10+ years of experience across advertising, e-commerce, and local services, including product marketing, client solutions, and operations roles at ByteDance, Starcom, and Mindshare. At TikTok, I partnered with advertisers across Europe and APAC.',
    'In advertising, I helped build TikTok’s European ads business in its early years, including launching performance advertising solutions in Germany. I later led product marketing initiatives across APAC, translating advertisers’ business needs into go-to-market strategies and product priorities.',
    'I start by understanding how a customer’s business operates—their growth goals, business model, and operational constraints—before recommending an advertising or product solution. In Indonesia, for example, sellers’ inventory locations and fulfillment capacity were important considerations when evaluating viable markets and campaigns.',
    'In e-commerce and local services, I focused on building and driving adoption of merchant-facing and internal tools, including seller education platforms, merchant communications, customer support, and fulfillment workflows. Beyond launching tools, I worked on the operating processes and cross-functional rollouts needed to make them useful at scale.',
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
      'Led product operations for internal workflows, merchant-facing tools, and fulfillment systems. Established standardized processes and tooling to manage the product requirements lifecycle from intake through prioritization and delivery.',
    achievement:
      'Targeted key-account enablement and scalable merchant training increased tool adoption by 40% and reduced merchant-caused refunds by 20%. The rollout of live support chat and a chatbot was associated with a 60% drop in complaint rate and a 50% reduction in average handling time.',
    highlights: [
      'Merchant enablement: improved fulfillment outcomes through targeted support for key accounts and scalable training programs, including AI-assisted learning content and webinars. Contributed to a 40% increase in tool adoption and a 20% reduction in merchant-caused refund rate.',
      'Customer support operations: led the rollout of merchant live chat and chatbot-assisted support, contributing to a 60% reduction in complaint rate and a 50% reduction in average handling time (AHT).',
      'AI workflow operations: assessed existing quality-review and labeling workflows, defined migration requirements and pre-/post-launch success metrics, and coordinated the rollout of four AI-powered workflows or tools.',
      'Building the product operations function: recruited and led the product operations team, aligned with leadership on its mandate and responsibilities, established product and user research routines, and built the product request and launch workflow and tooling — consolidating scattered offline processes into an online system so information stays transparent, centralized and traceable between product and business teams.',
    ],
    clients: [] as string[],
    projectSlugs: ['customer-service-im-chatbot', 'product-delist-gtm', 'ai-ops-workflow-migration'],
    projectLinks: [
      { highlight: 0, slug: 'product-delist-gtm' },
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
      'Crafted ad product solution messages grounded in advertisers’ business operations, and built internal Voice of Customer (VoC) processes and tools to turn advertiser feedback into product decisions more effectively.',
    achievement:
      'Partnered with Sales to translate advertiser research into GTM priorities and product roadmap inputs, contributing to 12+ product iterations. Regional advertising revenue grew 50% year over year during this period.',
    highlights: [
      'Industry message crafting: partnered with Sales on 100+ advertiser interviews across beauty, education, fashion, and travel to deeply understand how each industry operates; reframed ad product capabilities as business solutions by tying adoption to real operating models and growth priorities, so the message spoke to how advertisers run their business rather than to a feature list.',
      'Product revenue growth: contributed to 50% YoY growth in regional advertising revenue by aligning campaign and creative strategies with e-commerce advertisers’ product portfolios, promotion calendars, and fulfillment constraints.',
      'Product GTM & adoption: established launch readiness criteria, market-level adoption targets, and standardized GTM playbooks across APAC. Built a Voice of Customer (VoC) process later adopted by global teams and partnered cross-functionally to inform 12+ product iterations.',
    ],
    clients: [] as string[],
    projectSlugs: ['client-business-research', 'apac-inbound-voc'],
    projectLinks: [{ highlight: 0, slug: 'client-business-research' }, { highlight: 2, slug: 'apac-inbound-voc' }],
  },
  {
    period: '2022.04 — 2023.10',
    group: 'bytedance',
    company: 'TikTok Global E-commerce',
    role: 'Product Operations Lead, Merchant Tools',
    location: 'Shanghai',
    description:
      'Built the PSO team’s go-to-market SOP and product request management process, launched merchant education platforms across 9 markets, and improved the efficiency and effectiveness of internal outreach tools.',
    achievement: 'Launched Seller Academy websites across nine markets, increasing merchant CSAT by 60% and Academy content engagement by 12%.',
    highlights: [
      'GTM and request management: built the PSO team’s go-to-market SOP and product request management process, standardizing how requests are captured, prioritized and tracked.',
      'Rebuilt Merchant Outreach System: redesigned outreach tooling and workflows, reducing email editing time by 70% while standardizing request intake, approvals, and incident handling across regional teams.',
      'Seller education platforms: launched and optimized nine Seller Academy sites, improving CSAT by 60% and increasing Academy content engagement by 12%.',
    ],
    clients: [] as string[],
    projectSlugs: ['seller-academy-platforms', 'seller-outreach-system'],
    projectLinks: [
      { highlight: 1, slug: 'seller-outreach-system' },
      { highlight: 2, slug: 'seller-academy-platforms' },
    ],
  },
  {
    period: '2018.06 — 2022.03',
    group: 'bytedance',
    company: 'TikTok Ads Europe',
    role: 'Client Solutions Manager → Product Marketing Manager',
    location: 'London',
    description:
      'Relocated from headquarters to London as an early member of TikTok’s European advertising business, initially in Client Solutions and later in Product Marketing.',
    achievement:
      'Led the Germany launch of performance advertising solutions, helping generate tens of millions of dollars in advertising revenue over eight months, and developed planning tools and enablement resources later scaled globally.',
    highlights: [
      'European market buildout: established core business KPIs, cross-functional operating processes and SOPs, and a recurring performance review cadence.',
      'Germany launch: partnered with Sales to launch performance advertising solutions, contributing to tens of millions of dollars in advertising revenue over eight months through key-account pitches, campaign optimization, and advertiser education at scale.',
      'Product adoption: systematically built a performance advertising knowledge base covering the full spectrum of performance ad fundamentals, plus growth playbooks for key scenarios and industries; adopted by global teams and reaching 1,000+ internal readers. Partnered with HR to systematize onboarding and training, lifting performance ads adoption to 90%.',
      'Strategic account management: partnered with Sales to advise enterprise advertisers across the UK, DACH, and France — including Apple, Sony Pictures, Gismart, SayGames, and Huawei — on campaign performance, budget planning, quarterly business reviews (QBRs), compliance and product solutions, creator partnerships, and event execution.',
      'Internal tooling: developed an Excel-based budget planning and performance forecasting calculator as a spreadsheet MVP; after adoption by hundreds of colleagues globally, partnered with Engineering to productize it into a scalable internal product.',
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
  overviewLead?: string;
  tags: string[];
  context?: string;
  research?: { conclusion: string; reading: string; briefs: { title: string; points: string[] }[] };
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
    slug: 'client-business-research',
    title: 'Understand Clients’ Businesses Before Selling Solutions',
    category: 'TikTok Ads APAC · Client Solutions & Sales Enablement',
    period: '2024 — 2025',
    summary: 'Why would a clothing shop pause ads just as orders took off? I led research across six business models in Asia Pacific to help sales teams tailor recommendations to inventory, staffing and how each client earns revenue.',
    tags: ['Industry Research', 'Client Solutions', 'Sales Enablement'],
    overviewLead: 'Our sales guides explained how each ad product worked, but left advertisers to figure out where it fit in their business. We changed the starting question from “Which features do you use?” to “How does a customer find you, decide to buy and complete a purchase?”',
    responsibility: 'As regional product marketing lead for small and medium-sized businesses at TikTok Ads, I designed the research process with our strategy team. I led product marketers in working with local sales teams to translate interviews into industry guides and product requests.',
    challenges: [
      {
        tag: 'Marketing expertise', title: 'Limited marketing support',
        desc: 'Many small business owners juggle several roles. A list of ad features leaves them to work out where advertising fits into their day.',
        solution: { title: 'Explain the benefit in their terms', desc: 'Start with a familiar decision. If a clinic has open slots next week, show how ads could reach nearby customers and how staff could measure success by counting visits.' },
      },
      {
        tag: 'Budget & ROI', title: 'Tight budgets and pressure for quick returns',
        desc: 'Small advertisers watch costs closely. If they see no extra sales in the first few days, they may pause spending.',
        solution: { title: 'Estimate affordable spend and ROI', desc: 'Map the sales cycle and payment timing. Subtract product costs, fees, fulfillment and target profit from order value to estimate the maximum ad spend per sale. Model likely budgets and returns at different conversion rates.' },
      },
      {
        tag: 'Tools & data', title: 'Different tools and data systems',
        desc: 'A large advertiser may have a dedicated CRM. A small shop might manage inquiries in a messaging app and track orders in a spreadsheet. Each setup captures different data.',
        solution: { title: 'Fit ads into the tools clients use', desc: 'Ask the owner to walk through a sale. Identify where leads arrive, which fields staff record and which conversion signals they can share. Then plan how leads enter that workflow and where integrations are needed.' },
      },
    ],
    research: {
      conclusion: 'In-depth industry research can help answer all three questions and more.',
      reading: 'Additional reading · Six industry briefs',
      briefs: [
        {
          "title": "Fashion retail",
          "points": [
            "Fast trend cycles and frequent launches make video production and livestream staffing a constraint.",
            "One small shop paused ads when orders surged because staff tracked stock by hand.",
            "A cross-border seller tested popular Vietnamese designs in small batches in Thailand before increasing inventory."
          ]
        },
        {
          "title": "Travel and hospitality",
          "points": [
            "Hotel bookings through travel platforms carry commissions. Direct bookings help protect margins.",
            "Room upgrades, dining and spa visits can add value beyond the nightly rate.",
            "In Southeast Asia, paydays, school breaks and travel fairs shape when travelers book."
          ]
        },
        {
          "title": "Beauty clinics",
          "points": [
            "Distance matters. A nearby prospect is more likely to make it to an appointment.",
            "Clinics with staff available to reply can use messaging. Forms help busy teams screen inquiries.",
            "A trial visit, a purchase and a repeat booking each reveal more about customer value than the initial inquiry."
          ]
        },
        {
          "title": "Financial services",
          "points": [
            "Banks use web forms to collect the details needed to assess eligibility.",
            "For brokerages, a first trade gives a clearer signal of customer value than an app install.",
            "Long sales cycles make expected lifetime value a useful guide to affordable acquisition costs."
          ]
        },
        {
          "title": "Recruitment",
          "points": [
            "Job platforms need to attract candidates and reach employers who buy recruiting services.",
            "On the employer side, a lead’s value depends on whether it reaches a hiring decision-maker.",
            "Contracts can take months to close. Renewals help reveal the long-term value of each account."
          ]
        },
        {
          "title": "Affiliate marketing in Japan",
          "points": [
            "Affiliate agencies earn the difference between the payout for an agreed action and the cost of acquiring it.",
            "A click on a comparison page can lead to a consultation well before a paid subscription.",
            "When an account reports only button clicks, the agency cannot tell which campaigns led to a payout from that signal alone."
          ]
        }
      ],
    },
    metrics: [
      { label: 'Industry Playbooks', value: '4' },
      { label: 'Revenue growth YoY*', value: '+134.4%' },
      { label: 'Active advertiser growth YoY (sales accounts)*', value: '+84.2%' },
    ],
    outcome: "* Both growth rates refer to one anonymized industry (Industry X). Market opportunities and other factors contributed to the growth. The research’s individual contribution was not measured.",
    takeaway: 'Before pitching a solution, I like to ask advertisers, “What’s the biggest challenge your business faces right now?” That question matters even more when every dollar counts. Once I understand the problem, we can discuss how our product might help and whether it’s worth the investment.',
  },
  {
    slug: 'eu-business-zero-to-one',
    title: 'Building TikTok’s European Ads Business from the Ground Up',
    category: 'Business Building · Product Marketing · Key Accounts',
    period: '2018.06 — 2022.03',
    summary:
      'When TikTok entered Europe, our team needed to adapt its ad products to local requirements, establish how the regional team would work and build relationships with key advertisers.',
    tags: [
      'Business Operations',
      'Business Analysis',
      'Product Marketing',
      'Key Account Management',
    ],
    context:
      'In 2018, TikTok’s European advertising business was in its early stages, without established teams, operating processes, or a localized product portfolio.',
    challenges: [
      {
        tag: 'Ways of Working',
        title: 'Unclear cross-functional ownership and workflows',
        desc: 'Ownership and escalation paths across Sales, Client Solutions, Legal, Finance, and Sales Operations were poorly defined, with no consistent coordination process between the European and HQ product teams.',
        solution: {
          title: 'Clarify decision rights and establish shared SOPs',
          desc: 'With sales leadership I clarified decision rights and ownership, named contacts for each role, defined turnaround times, documented shared SOPs, and set a weekly meeting plus a Europe–HQ review cadence.',
        },
      },
      {
        tag: 'Delivery Performance',
        title: 'Ads weren’t reaching the intended audience',
        desc: 'Gaming impressions dropped sharply; comparing delivery trends, player profiles and reachable audiences showed many players never saw the ads.',
        solution: {
          title: 'Diagnose gaming delivery with Engineering',
          desc: 'Comparing delivery trends, player profiles and reachable audiences let Engineering confirm the cause and adjust the delivery algorithm; one-to-one reviews then surfaced growth opportunities.',
        },
      },
    ],
    responsibility:
      'I joined as the first Client Solutions Manager in Europe, helping establish cross-functional workflows with Sales leadership. In June 2019, I moved into regional Product Marketing while continuing to work directly with advertisers on launch readiness, adoption, and product strategy.',
    metrics: [
      { label: 'Markets supported', value: '5' },
    ],
    outcome:
      'Established cross-functional operating processes, supported market launches across Germany, France, Spain, Italy and the Nordics, and partnered with Engineering to improve ad delivery for gaming advertisers.',
    takeaway:
      'Building a new market starts with clear ownership, operating rhythms, and alignment across teams. Analysis sets direction, product work supports adoption, and client delivery shows whether both hold up.',
  },
  {
    slug: 'product-marketing-eu',
    title: 'Launching Performance Ads in Germany',
    category: 'Product Marketing · Germany Launch',
    period: '2020.01 — 2020.08',
    summary:
      'I quantified demand for performance ads in Germany to make the case for engineering resources. In parallel, I worked with product and legal teams to clarify local compliance requirements.',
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
        title: 'Compliance requirements and limited engineering capacity',
        desc: 'German compliance requirements had to be met before the product could be offered locally, and the size of German demand had to be estimated to argue for launch priority and engineering resources.',
        solution: {
          title: 'Resolve compliance blockers and secure engineering capacity',
          desc: 'Over six months, I partnered with Compliance, Legal, and HQ Product teams to address Germany-specific requirements. I worked with Sales to estimate advertiser spend potential, building the business case for prioritizing the launch and allocating additional engineering resources.',
        },
      },
      {
        tag: 'Launch Readiness',
        title: 'Advertisers had to be ready before go-live',
        desc: 'Selected advertisers had to be onboarded and ready before the alpha launch, while the product itself was still being built.',
        solution: {
          title: 'Establish launch readiness and onboard alpha advertisers',
          desc: 'I led the launch plan with the German sales lead and his team — cross-functional preparations, advertiser onboarding, localized materials and sales training — and 56 advertiser accounts were configured for the alpha launch in the first week.',
        },
      },
      {
        tag: 'Measurement',
        title: 'No established performance optimization playbook',
        desc: 'As the alpha ran, daily market- and account-level data showed where objectives, bidding, budgets, creative quality and measurement still lacked clear guidance.',
        solution: {
          title: 'Translate daily performance data into optimization guidance',
          desc: 'A one-month launch with daily monitoring turned market- and account-level data into guidance on objectives, bidding, budgets, creative quality and measurement; worked with Sales, Client Solutions, and Product to resolve advertiser-reported blockers and document repeatable optimization practices.',
        },
      },
    ],
    responsibility:
      'My role was to lead the Germany launch end to end — estimating advertiser demand with Sales and using those estimates to make the case for engineering resources, building the launch plan with the DE sales head, and running the alpha with the first group of advertisers through daily monitoring and optimization.',
    metrics: [
      { label: 'Alpha accounts onboarded (week 1)', value: '56' },
      { label: 'Market-wide CPM increase', value: '≈30%' },
      { label: 'Daily auction revenue (mid-Aug)', value: '≈$45K' },
      { label: 'Rank by auction ad revenue (5 European markets)', value: '#2' },
    ],
    outcome:
      'Market-wide CPM increased by about 30%, and daily auction revenue reached approximately $45,000 by mid-August — ranking Germany second by auction advertising revenue among the five markets tracked, one month after launch.',
    takeaway:
      'A successful launch depends on aligning compliance, commercial priorities, and cross-functional execution, then turning daily performance insights into practical guidance that helps advertisers and teams improve.',
  },
  {
    slug: 'budget-planning-tools',
    title: 'Building a Performance Advertising Sales Enablement Toolkit',
    category: 'Sales Enablement · Performance Advertising · Internal Tools',
    period: '2018.06 — 2022.03',
    summary:
      'As TikTok’s European sales team grew, I built a toolkit to help account teams explain performance ads, plan budgets and forecast campaign results.',
    tags: ['Sales Enablement', 'Performance Advertising', 'Scenario-Based Playbooks', 'Internal Tools'],
    context:
      'Rapid team growth made individual coaching difficult to scale. New hires needed a consistent learning path, while experienced salespeople faced recurring questions about campaign objectives, troubleshooting, scaling, and budget allocation.',
    challenges: [
      {
        tag: 'Onboarding & Product Knowledge',
        title: 'New hires lacked a consistent foundation in performance advertising',
        desc: 'With no standardized learning materials, a few experienced colleagues repeatedly answered questions about auction fundamentals, campaign setup, measurement, and optimization. Knowledge transfer depended heavily on who was available to help.',
        solution: {
          title: 'Build a structured performance advertising knowledge base',
          points: [
            'Organized learning content into a progression from auction and measurement fundamentals to campaign setup, troubleshooting, optimization, and scaling.',
            'Worked with HR and regional teams to make the materials part of a repeatable onboarding and training path.',
            'Made the knowledge base searchable and reusable across markets rather than relying on one-to-one explanations.',
          ],
        },
      },
      {
        tag: 'Scenario-Based Sales Guidance',
        title: 'Product knowledge did not always translate into advertiser recommendations',
        desc: 'Sales teams needed practical answers for different advertiser objectives and account situations, not just explanations of individual product features. One-off account reviews and recommendations were difficult to reuse.',
        solution: {
          title: 'Turn recurring customer scenarios into sales playbooks',
          points: [
            'Created scenario-based guidance for account reviews, objective selection, bidding and budget decisions, performance troubleshooting, and campaign scaling.',
            'Translated recurring advertiser questions and successful account reviews into reusable diagnostic steps, test plans, and growth playbooks.',
            'Helped teams connect platform capabilities to the advertiser’s goals and operating context in client conversations.',
          ],
        },
      },
      {
        tag: 'Self-Service Planning Tools',
        title: 'Budget and performance planning relied on repeated manual calculations',
        desc: 'Salespeople regularly needed to estimate what a campaign budget could achieve and compare planning assumptions. Without a shared model, forecasts depended on individual spreadsheets and repeated requests for expert help.',
        solution: {
          title: 'Prototype a calculator, validate demand, and productize it',
          points: [
            'Built an Excel-based budget planning and performance forecasting calculator with defined assumptions, inputs, and outputs for comparing scenarios.',
            'Shared the prototype across European sales teams; adoption by hundreds of colleagues across regions demonstrated demand for a self-service tool.',
            'Translated the spreadsheet logic into product requirements and partnered with Engineering to develop a scalable internal version.',
          ],
        },
      },
    ],
    responsibility:
      'I led the enablement workstream: identified recurring knowledge gaps and sales scenarios, developed the learning content and practical playbooks, partnered with HR on onboarding, and designed the calculator MVP before working with Engineering on its productization.',
    metrics: [
      { label: 'Knowledge base readers', value: '1,000+' },
      { label: 'Content visits', value: '7,000+' },
      { label: 'Calculator adopters', value: 'Hundreds' },
    ],
    outcome:
      'The knowledge base reached more than 1,000 internal readers and 7,000 visits, with materials later reused by teams globally. The calculator spread beyond Europe to hundreds of colleagues, providing evidence for Engineering investment and its transition from a spreadsheet MVP to an internal product.',
    takeaway:
      'Effective sales enablement goes beyond training people on features. It connects product knowledge to real advertiser scenarios and turns repeated expert guidance into playbooks and self-service tools that teams can use at scale.',
  },
  {
    slug: 'seller-academy-platforms',
    title: 'Scaling Seller Education Across Markets',
    category: 'Seller Education · Platform Operations',
    period: '2022.04 — 2023.10',
    summary:
      'Nine markets needed their own Seller Academy sites. I helped local teams publish and update courses independently while maintaining common quality standards.',
    tags: ['Seller Education', 'Merchant Enablement', 'Platform Operations'],
    context:
      'As TikTok Shop expanded into nine markets, sellers lacked a centralized source for product education, operating guidance, and platform policies.',
    challenges: [
{
        tag: 'Scattered Content',
        title: 'No single place, no shared standard',
        desc: 'Training materials were scattered across teams, with no shared editorial standard, and merchants lacked a consistent, easy-to-navigate learning experience.',
        solution: {
          title: 'Launch the sites and set the standards',
          desc: 'Partnered with Product and Engineering to launch nine localized Seller Academy sites, consolidate fragmented learning materials, and introduce common editorial and publishing standards. Used quarterly content and navigation analysis to inform product improvements and content updates.',
        },
      },
      {
        tag: 'Workflow',
        title: 'Help content was disconnected from seller workflows',
        desc: 'Guidance sat apart from the seller workflow, so merchants had to leave the task at hand to find an answer.',
        solution: {
          title: 'Embed contextual guidance into the seller workflow',
          desc: 'We surfaced relevant tutorials, store management guidance, growth tips, and policy information at the points where sellers needed support within their workflow.',
        },
      },
    ],
    responsibility:
      'My role was to launch the nine Academy sites with Product and Engineering, establish editorial standards that enabled local teams to create, publish, and maintain content independently, and move guidance into the steps where sellers work.',
    outcome:
      'Nine sites launched, with CSAT up 60% and Academy content engagement up 12%. Shared standards and quarterly reports gave Product and Content teams a common basis for deciding what to fix next.',
    takeaway:
      'Effective seller education depends on discoverable content, consistent standards, and support embedded in the seller workflow — not simply producing more materials.',
    metrics: [
      { label: 'Seller Academy sites launched', value: '9' },
      { label: 'CSAT', value: '+60%' },
      { label: 'Seller content engagement', value: '+12%' },
    ],
  },
  {
    slug: 'seller-outreach-system',
    title: 'Rebuilding the Merchant Outreach System',
    category: 'Merchant Communications · Channel Governance · Global Operations',
    period: '2022.08 — 2023.10',
    overviewLead:
      'Frequent ownership changes left merchant communications fragmented: tools were underused, channel access lacked controls, and workflows were inconsistent. No team had end-to-end visibility into merchant messaging frequency, and local accountability for communication quality was unclear.',
    summary:
      'Merchants often received duplicate updates from policy, product, marketing and education teams. I helped coordinate what each team sent, which channels they used and how they measured engagement.',
    tags: ['Outreach Governance', 'Process Design', 'Global Operations'],
    tallCards: true,
    challenges: [
      {
        tag: 'Shared Perspective',
        title: 'Senders saw channels, not the merchant experience',
        desc:
          'The people sending outreach had little visibility into how channels performed or what the overall picture looked like, so it was hard for them to empathize with what merchants actually went through.',
        solution: {
          title: 'Start from the merchant, then agree on shared ground rules',
          points: [
            'Make the reality visible: shared the current state across all teams — real bad cases, performance data and merchant feedback.',
            'Set the bottom line: once merchant experience is damaged, the credibility of the platform and every channel suffers with it, weakening the impact of all messages. Less is more.',
            'Build consensus on alternatives: outreach is not the only answer. Deliver important information inside merchants’ core operating journeys — for example, surfacing policy changes in the payout flow — instead of relying heavily on outreach channels.',
            'Bring leadership in: secured leadership attention, named a POC in each market, and had them co-author the outreach rules and share governance.',
          ],
        },
      },
      {
        tag: 'Priority & Ownership',
        title: 'Too many messages, and nobody owned what merchants received',
        desc:
          'A dozen-plus teams sent through their own channels with no shared view or common standards: merchants were flooded, and high-interference channels became a shortcut to hit team metrics. Publishing rights sat with dozens of roles while no local owner was accountable for the outcome, so duplicate messages, repeated policies and unchecked product names, translations and links went straight to merchants.',
        solution: {
          title: 'Prioritize channels and messages, then put an owner behind every send',
          points: [
            'Channel priority: redefined the tiering by channel attributes, level of interruption and existing performance data.',
            'Message priority: graded by importance × urgency — for example, transaction-blocking tasks that need action within 24 hours are exempt from frequency caps but never sent to all merchants.',
            'Content standards: established content guidelines and co-built approval standards with Marketing, with scenario-specific templates embedded in the tool.',
            'Ownership and safeguards: created a market-owner mechanism where each owner is accountable for local content and regularly reviews send volume and performance.',
          ],
        },
      },
      {
        tag: 'Tooling',
        title: 'Inefficient tools and insufficient built-in controls',
        desc:
          'Creating and sending outreach was inefficient and delivery was unreliable. Sending limits and approvals depended on manual checks and offline conversations, with no system-enforced safeguards to support consistent governance across markets.',
        solution: {
          title: 'Build the rules into the tool',
          points: [
            'Email editor and templates: redesigned the editing experience using established UX patterns and reusable templates.',
            'Access controls and approvals: embedded role-based permissions and a documented dual-approval workflow directly into the platform.',
            'Frequency capping: enforced message limits at the point of sending, automatically blocking requests that exceeded the cap.',
            'Audience and channel governance: introduced standardized targeting, channel-selection, and reporting rules across teams.',
            'Measurement and analytics: instrumented key events, built performance dashboards, and enabled end-to-end messaging funnel analysis.',
          ],
        },
      },
    ],
    responsibility:
      'I led the end-to-end redesign of merchant communications governance: diagnosed workflow and tooling gaps, aligned priorities with Product, built the required SOPs, secured engineering support, and drove adoption across market owners.',
    metrics: [
      { label: 'Merchant-facing stability', value: '99%' },
      { label: 'Email editing time', value: '−70%' },
      { label: 'Information consistency', value: '0% → 70%' },
    ],
    outcome:
      'Consolidated fragmented channel workflows into an end-to-end SOP with 10+ checkpoints. Built the business case for engineering investment and rolled out a standardized governance framework, later adapted for Southeast Asia, Europe, and the U.S. Results: platform stability reached 99%, email editing time fell 70%, and communication consistency improved from 0% to 70%.',
    takeaway:
      'Outreach governance starts from the merchant experience, not from another approval step: define what the business wants to achieve overall, then embed governance rules into product workflows to use merchants’ limited attention more effectively.',
  },
  {
    slug: 'apac-inbound-voc',
    title: 'Turning Customer Feedback into Product Decisions',
    category: 'Customer Research · Voice of Customer (VoC) · Workflow Design',
    period: '2023.10 — 2025.06',
    summary:
      'I combined advertiser feedback from across Asia Pacific with product usage and campaign data to identify recurring problems and help product teams set priorities.',
    tags: ['Customer Research', 'VoC Operations', 'Workflow Design'],
    context:
      'Customer feedback came from interviews, sales conversations, support tickets, product testing, and performance data, but there was no centralized intake, clear ownership, or consistent prioritization framework.',
    challenges: [
{
        tag: 'Scattered Inputs',
        title: 'Fragmented feedback sources and unclear ownership',
        desc: 'Findings sat with different teams, regions and product lines, and qualitative feedback was rarely validated against quantitative usage and performance data. Once submitted, feedback had no clear owner, status or next step, so a customer problem could not reliably reach a product decision.',
        solution: {
          title: 'A centralized VoC intake and four-stage workflow',
          desc: 'I split VoC into feedback intake; synthesis and validation; prioritization; and implementation tracking, wrote the end-to-end SOP, and agreed the split across regional product marketing, customer service, sales, product teams and HQ.',
          points: [
            'Centralized feedback intake with standardized statuses: evidence needed, under review, accepted, in development, and released.',
            'Assigned clear ownership for deduplicating feedback within and across regions to prevent duplicate feature requests.',
            'Held biweekly prioritization reviews with HQ Product and recognized high-quality, evidence-backed contributions rather than rewarding submission volume.',
          ],
        },
      },
      {
        tag: 'Operating Load',
        title: 'Manual feedback consolidation became a bottleneck',
        desc: 'As channels and contributors grew, searching past material, merging similar issues, chasing evidence and writing summaries became most of the work — and a few deep interviews still could not say how common a problem was.',
        solution: {
          title: 'Turn the SOP into a platform',
          desc: 'Defined requirements for a VoC platform with two core modules and initiated a pilot for AI-assisted feedback analysis.',
          points: [
            'AI-assisted analysis: consolidate interview notes, research findings, support tickets, and day-to-day customer interactions; search historical feedback, extract customer quotes, cluster recurring themes, and link supporting evidence to product requirements.',
            'Visual dashboards: enrich behavioral and performance dashboards with qualitative feedback and customer segments to identify patterns and prioritize follow-up research.',
            'Supporting operations: product naming, multilingual aliases, product mapping, source lists and quality checks on merging and evidence.',
          ],
        },
      },
      {
        tag: 'Requirement Quality',
        title: 'Customers often request features rather than describe underlying needs',
        desc: 'A single deep interview can explain why something happens, but not how widespread it is. Without that check, a handful of feature requests turn straight into a product plan.',
        solution: {
          title: 'Verify both ways before it becomes a requirement',
          desc: 'Qualitative work explains the context and root cause; usage, adoption and performance data show reach and impact. We combined both to evaluate the reach, severity, and priority of each proposed requirement, returning to customers when the signals conflicted.',
          points: [
            'Four questions per requirement: what is the customer really trying to do, why do current options fail, why was an existing capability not adopted, and would the proposed fix actually solve it.',
            'A requirement template that demands the task, the problem, the suggested direction, business impact and supporting evidence.',
            'An escalation template for key accounts: business background, the real problem, success criteria, product performance and evidence.',
          ],
        },
      },
      {
        tag: 'Research Depth',
        title: 'We asked about features, not the business',
        desc: 'Interviews were framed around a preset product question. A feature request is one possible solution to an underlying customer need — advertisers may pause ads not because of the ad product, but because stock sits in the wrong warehouse.',
        solution: {
          title: 'Study the business before the product',
          desc: 'I broadened the research scope from individual ad features to advertisers’ business models, offerings, customer acquisition funnels, customer journeys, and success metrics, and separated business-led from product-led research so not every interview circled one product question.',
          points: [
            'Before an interview: read existing usage and performance data, align the customer background with Sales, then tailor the question list.',
            'Resolved factual questions using existing data before interviews, reserving interview time for motivations, decision-making processes, and unmet needs.',
            'Integrated product-specific questions into broader business interviews to reduce duplicated outreach and respondent fatigue.',
          ],
        },
      },
    ],
    loopSummary:
      'Four stages: collect (regional interviews, market visits, recurring support issues, context from sales), consolidate and verify (one description and classification, merging similar feedback, filling evidence gaps), review (validate the underlying need, prioritize requests, and assign accountable owners), track delivery (by status, with validation and rollout after launch). Issues that did not require product changes were addressed through education, customer guidance, or operational improvements.',
    responsibility:
      'As the project lead, I established an end-to-end VoC process to translate customer insights into actionable product priorities: ran 100+ advertiser interviews to see how they actually run their business, defined the goal and first-phase scope, split the four stages across teams, set research and requirement standards, ran reviews and biweekly follow-ups, and specified the platform (AI-assisted analysis and dashboards) the loop runs on.',
    metrics: [
      { label: 'In-depth advertiser interviews', value: '100+' },
      { label: 'Stages in the VoC loop', value: '4' },
      { label: 'Product improvement areas launched', value: '4' },
    ],
    outcome:
      'The loop became a standing routine for regional teams: one intake, merging rules, shared statuses and biweekly reviews carried requirements to launch across payments, campaign setup, creative reporting, and lead conversion feedback integrations. Issues that did not require product changes were addressed through education or operational improvements. Research left interview templates and a requirement quality framework, and the VoC platform pilot structured recurring pain points, root causes, and supporting customer quotes for easier analysis and prioritization.',
    takeaway:
      'Customer feedback creates value when it is validated, prioritized, translated into action, and re-evaluated after launch. Build the loop first — then there is something worth productizing.',
  },
  {
    slug: 'customer-service-im-chatbot',
    title: 'Launching Merchant Live Chat and Chatbot Support',
    category: 'Local Services · Customer Service',
    period: '2025.10 — 2026.04',
    summary:
      'I led the transition from support tickets to live chat and chatbot support. I also set up a process for support and product teams to investigate recurring issues reported by customers and merchants.',
    tags: ['Merchant Live Chat', 'Chatbot', 'Inbound Governance', 'Service Operations'],
    tallCards: true,
    context:
      'Optimizing the inbound experience so issues are surfaced and resolved promptly was the core goal. Across two business lines and three markets, the work combined root-cause governance, a channel upgrade, and building merchant support from scratch.',
    challenges: [
      {
        tag: 'Inbound Root Causes',
        title: 'The support queue was absorbing product problems',
        desc:
          'Complaints made up over half of inbound, with product and journey issues far above benchmark. Payment confirmations, order signals and dine-in voucher confusion were hard to fix in the short term, so resolution took weeks to months and the support channel became a temporary backstop.',
        solution: {
          title: 'Map the issues, then fix the sources',
          points: [
            'Produced a two-phase inbound plan with clear ownership across product fixes, process and tooling.',
            'Ran targeted drill-downs on payments, order signals and voucher confusion, driving dashboards, clearer page messaging and improved FAQs.',
            'Combined product and operational changes helped reduce dine-in voucher complaints substantially.',
          ],
        },
      },
      {
        tag: 'Escalation',
        title: 'Nobody owned the handoff across teams',
        desc:
          'Inbound issues spanned experience, support, transaction, creator and engineering teams, but there was no shared alert threshold, tiered SLA, impact sweep or downgraded-closure standard — and no pre-launch readiness check.',
        solution: {
          title: 'One escalation SOP with clear owners',
          points: [
            'Agreed the principle: customer service operations communicates early without blocking launches, supplies user verbatims and full-picture data afterwards, and the business owner owns the CPO for the specific issue.',
            'Set up weekly CPO reporting, alert thresholds, tiered SLAs, full impact sweeps and agreed downgrade targets before closing.',
            'Moved readiness checks into PRD and launch review, with FAQs, agent scripts and risk checks prepared in advance.',
          ],
        },
      },
      {
        tag: 'Channel Migration',
        title: 'Two business lines, three markets on IM',
        desc:
          'The offline ticket platform was slow and could not support real-time chat or self-service. Migrating two business lines across three markets to 100% IM meant balancing system stability, outsourced-support scheduling and peak moments such as live streams and holidays; the early chatbot recognized limited keywords and ignored order and user context.',
        solution: {
          title: 'Staged go/no-go rollout, built on shared metrics',
          points: [
            'Ramped both flows in stages to 100%, with go/no-go checks on stability, hourly volume, agent shifts and the business calendar, plus UAT and boundary-case rules.',
            'Defined broad and narrow CPO, containment, satisfaction, first-response and agent-productivity metrics, and pushed for the tracking and dashboards to read them.',
            'Iterated weekly on saved replies, translation, AI summaries and entry paths; evolved the bot from a static FAQ list into keyword detection, suggested questions, order-aware CTAs and post-resolution surveys.',
          ],
        },
      },
      {
        tag: 'Merchant Support',
        title: 'Merchant support had to be built from zero',
        desc:
          'Merchants relied on email. We had to launch a PC and app help center, move them onto tickets, and validate self-service deflection, outsourced support and a closed loop for merchant feedback.',
        solution: {
          title: 'Launch, measure, then fix what the data exposes',
          points: [
            'Launched the PC and app help center and migrated support from email to tickets, followed by a recap across traffic, self-service, outsourced operations and CSAT.',
            'Follow-up actions: fix app survey triggers, strengthen entry points and notifications, improve FAQs for high-dissatisfaction topics, clarify policies and appeal rules, and keep agent training consistent.',
          ],
        },
      },
    ],
    responsibility:
      'As product operations owner for customer service, working alongside the product manager, I drove the shift from a legacy ticket platform to real-time messaging (IM) and an intelligent chatbot, then partnered with upstream and downstream teams to keep the migration smooth once the product was built. I also set up the cross-team collaboration SOP and issue drill-down framework to channel user and merchant feedback from support to the teams that could act on it. I owned the IM and chatbot rollout, outsourced-support scheduling, metrics and instrumentation, and root-cause drill-downs and recaps.',
    metrics: [
      { label: 'Complaint rate', value: '−60%' },
      { label: 'Handling time', value: '−50%' },
      { label: 'Live migration', value: '0 incidents' },
    ],
    outcome:
      'Both business lines across three markets reached 100% IM on schedule, with zero incidents in the live migration. With self-service and the cross-team escalation mechanism in place, the complaint rate fell 60% and handling time dropped 50%, while inquiry volume grew without a matching rise in manual tickets. The merchant help center also launched, completing the move from email to tickets. Remaining priorities are cases that depend on external partners, low survey response and merchant resolution time, alongside stronger intent recognition and FAQ content.',
    takeaway:
      'A new channel does not fix a broken journey. Self-service contains the routine volume, an escalation SOP fixes the root causes, and neither holds unless the metrics, the people and the rollout pace are aligned.',
  },
  {
    slug: 'product-delist-gtm',
    title: 'Driving Adoption of the Product Hide Tool for Restaurant Merchants',
    category: 'Local Services · Product Operations & GTM',
    period: '2025.09 — 2026.06',
    summary:
      'I led the rollout of the Product Hide tool for restaurants in Indonesia. We gave cashiers permission to mark items as sold out and used store visits to identify where the tool needed improvement.',
    tags: ['Product Operations', 'Go-to-Market', 'Merchant Research', 'Adoption & Enablement'],
    tallCards: true,
    context:
      'Helping stores mark stockouts themselves — rather than wait for platform enforcement — was the core goal. The tool had already launched, but adoption stayed low, so the work combined permission unblocking, layered GTM and field research.',
    challenges: [
      {
        tag: 'Long-tail Stockouts',
        title: 'Long-tail stockouts were costly to police',
        desc:
          'Merchant-caused stockouts kept rising, mostly from sparse store×item combinations that platform rules could not cover. Enforcement was heavy-handed — it could cut a merchant’s orders by up to 20% — yet stores had no habit of marking items themselves.',
        solution: {
          title: 'Fix permissions first, then build the habit',
          points: [
            'Default-enabled permissions and pushed them down to cashiers (activation 23% → 99%), and made it easier to search for items and mark them as sold out.',
            'Prioritized high-GMV, high-refund merchants, starting with the top chains that drove most of the problem.',
            'Defined a "tried → used across stores → used well" funnel and a shared metric set to track adoption and quality.',
          ],
        },
      },
      {
        tag: 'Layered GTM',
        title: 'The message never reached the person holding the phone',
        desc:
          'The chain ran from product operations through BD, headquarters, store managers to cashiers and lost strength at every step. Store visits showed over 60% of stores did not even know the feature existed, while high staff turnover and weak headquarters follow-through made one-off training ineffective.',
        solution: {
          title: 'Run a layered GTM for BD, headquarters and stores',
          points: [
            'Equipped BD with trilingual playbooks, decks, short videos, checklists and daily/weekly performance pushes, plus a 1v1 meeting agenda and store visit lists.',
            'Ran a repeatable top-merchant playbook — group setup, alignment, action list and follow-up — with tailored messaging and store-level data for key accounts.',
            'Compared scalable channels (in-app messages, email, SMS, local field force) by reach and cost.',
          ],
        },
      },
      {
        tag: 'Field Research',
        title: 'The blocker was awareness and access, not usability',
        desc:
          'Merchant interviews, store visits and outbound calls pointed to the same root cause: most stores had never heard of the tool, or their app was centrally managed with no cashier-level account. Stores that did use it were mostly held back by buyer-side inventory being out of sync.',
        solution: {
          title: 'Turn field insights into prioritized product fixes',
          points: [
            'Translated findings into Q3 requirements: buyer-side inventory sync, clearer error messages, stockout alerts, regional delisting and API access for SaaS merchants.',
            'Updated training materials to lead with scenarios and impact, and added dashboard fields on penalty loss so store managers could see the cost of inaction.',
            'Set a clear fix sequence: sync bug first, then contact data cleanup, then owner/admin outreach and multi-channel nudges.',
          ],
        },
      },
      {
        tag: 'Product & Data Loop',
        title: 'Tool and platform states were out of sync',
        desc:
          'Platform enforcement and store-side delisting did not share state, so stores hit repeated errors when marking an item already flagged by the platform. Buyers could still order items already marked sold out, and a five-day auto-restore plus missing stockout alerts made consistent use hard.',
        solution: {
          title: 'Define metrics and iterate with the product team',
          points: [
            'Pushed product changes on permission rollout, error messaging, how long items stay hidden and in-app education surfaces, alongside API integration for SaaS chains.',
            'Defined store penetration, weekly active rate, stockout handling rate and continuity metrics, with dashboards and daily/weekly reviews.',
          ],
        },
      },
    ],
    responsibility:
      'I set adoption targets for the Product Hide tool and developed separate training materials for business development teams, restaurant headquarters and store staff. I worked with product, analytics and account teams to translate field research into product requirements and operating procedures.',
    metrics: [
      { label: 'Store penetration', value: '4.8% → 15.7%' },
      { label: 'Permission activation', value: '23% → 99%' },
      { label: 'MFRR gap (users)', value: '−0.41pp' },
    ],
    outcome:
      'Enabling access by default for frontline staff raised activation from 23% to 99%, and store penetration rose from 4.8% to 15.7% during the rollout, with top merchants reaching around 30%. In a matched descriptive comparison, stores using the tool had a 0.41pp lower merchant-caused refund rate (roughly 20% relative), and when stores used the tool, they did so on time in 98% of cases. Mixue held its refund rate near 1.5% despite rising sales, and 77% of survey respondents rated the experience 4/5. Work remains on the buyer-side sync bug, ~8% operation errors, low continuity and the 83.5% miss rate at store×item level, alongside dashboards, regional delisting and API integration.',
    takeaway:
      'Launching a tool is not adoption. When the person who needs to act cannot see the feature, has no permission, or never heard of it, the highest-leverage work is unlocking access and carrying the message all the way to the shop floor — then letting field evidence decide what to fix next.',
  },
  {
    slug: 'ai-ops-workflow-migration',
    title: 'Migrating Internal Operations Workflows to AI',
    category: 'AI Product Operations · Workflow Redesign · Change Management',
    period: '2026.01 — 2026.06',
    summary:
      'I mapped quality review and data labeling workflows to identify tasks AI could handle and decisions that still needed human review.',
    tags: [
      'AI Product Operations',
      'Workflow Redesign',
      'User Enablement',
      'Continuous Optimization',
    ],
    context:
      'Quality review and labeling workloads grew more complex, while nominal tool adoption masked limited integration into day-to-day workflows.',
    challenges: [
{
        tag: 'Depth of Use',
        title: 'High tool access, low meaningful usage',
        desc: 'Tool access reached 100%, but usage depth remained low: some analysts ran fewer than 100 queries a year, and more than ten routine steps still ran on documents and manual handoffs.',
        solution: {
          title: 'Map the work, not the tool',
          desc: 'I interviewed operators one by one and broke each workflow into action, pain point, frequency, effort and opportunity, documenting each use case by frequency, case volume, cycle time, staffing requirements, and automation potential.',
        },
      },
      {
        tag: 'Process Gaps',
        title: 'Critical workflows were managed outside the platform',
        desc: 'Review criteria were maintained separately across six sites in 13 documents, requiring updates three to four times per month and substantial manual maintenance, with limited version control or validation. Re-review workflows required manual data extraction across systems and relabeling of 400–600 cases per week.',
        solution: {
          title: 'Embed SOP requirements into product workflows',
          desc: 'Translated documented entry and exit criteria into structured fields, in-product guidance, and automated validation checks. Where immediate automation was not feasible, piloted standardized manual workflows before adding requirements to the product backlog.',
        },
      },
      {
        tag: 'Migration Risk',
        title: 'Workflow migration requires change management, not just features',
        desc: 'An earlier analytics tool launched without aligning expectations or explaining its value; operators kept their workarounds and adoption stalled. AI-powered workflows introduce model variability and depend on well-defined task boundaries, inputs, outputs, and handoff protocols.',
        solution: {
          title: 'Drive adoption before and after launch',
          desc: 'Pre-launch: map existing workflows and templates, define module interfaces and handoff requirements, and align scope, owners, and milestones. Post-launch: combine training, adoption monitoring, feedback collection, and iterative improvement.',
        },
      },
      {
        tag: 'Data Visibility',
        title: 'No one could see how the tools were used',
        desc: 'Most new tools lacked event instrumentation and accessible usage data, limiting our ability to measure adoption, effectiveness, and opportunities for improvement.',
        solution: {
          title: 'Define success metrics and instrument the workflow',
          desc: 'Metrics were set per tool across performance, adoption and satisfaction — volume and accuracy for the sample library, turnaround and coverage for review, AI automation rate, human escalation rate, and human-review coverage — plus dashboards by team and tool.',
        },
      },
    ],
    responsibility:
      'My role was to interview operators about how the work really runs, decompose ten high-frequency workflows into discrete tasks, identify automation candidates, and partner with ML and Engineering teams to design AI-assisted workflows, define requirements, and drive operational adoption.',
    metrics: [
      { label: 'High-frequency workflows mapped', value: '10' },
      { label: 'Prioritized workflow improvement requirements', value: '10' },
      { label: 'AI workflows supported at rollout', value: '4' },
    ],
    outcome:
      'Mapped ten end-to-end workflows into actionable product requirements and established a common launch and measurement framework. Supported the rollout of four AI workflows through training, adoption tracking, and user feedback. Efficiency outcomes remain under validation.',
    takeaway:
      'The value of an AI tool depends less on what it can do than on how well the old workflow is handed over: expectations, standards, data and feedback have to be connected first, or the tool is simply bypassed.',
    loopSummary:
      'Day to day the loop is: monitor key workflow metrics, review successful and failed cases, standardize effective patterns into reusable templates, conduct regular user interviews, and run quarterly satisfaction surveys — then feed the results back into the SOP and the next product iteration.',
  },
];

// Homepage reading order: Germany launch, APAC advertiser research and the Europe overview first.
const projectOrder = [
  'client-business-research',
  'product-marketing-eu',
  'apac-inbound-voc',
  'eu-business-zero-to-one',
  'budget-planning-tools',
  'seller-academy-platforms',
  'seller-outreach-system',
  'customer-service-im-chatbot',
  'product-delist-gtm',
  'ai-ops-workflow-migration',
];

export const projects: Project[] = projectOrder.map(
  slug => projectEntries.find(entry => entry.slug === slug)!,
);

export const approach = [
  {
    title: 'Start with the customer’s business problem',
    text: 'Use client conversations and industry research to understand business models, product mix, promotional calendars, and operating constraints.',
  },
  {
    title: 'Turn insights into measurable execution',
    text: 'Translate insights into campaign optimization, budget decisions, product positioning, launch plans, and education that teams can use.',
  },
  {
    title: 'Build repeatable, scalable systems',
    text: 'Turn working solutions into shared tools, educational resources, and reusable working practices through collaboration across teams.',
  },
];
