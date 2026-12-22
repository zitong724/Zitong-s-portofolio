interface EuCaseWorkstream {
  title: string;
  text: string;
  wide?: boolean;
  relatedProject?: { slug: string; label: string };
}

interface EuCaseLens {
  title?: string;
  text: string;
}

interface EuCasePart {
  title: string;
  intro?: string;
  analysis?: EuCaseLens[];
  workstreams: EuCaseWorkstream[];
  relatedCase?: boolean;
}

interface EuCaseSection {
  id: string;
  label: string;
  title: string;
  intro: string;
  parts: EuCasePart[];
}

export const euSections: EuCaseSection[] = [
  {
    id: 'business-foundations',
    label: 'Business & operating foundations',
    title: 'Build the Business and Its Operating Foundations',
    intro:
      'I partnered with sales leadership to establish how the European ads business worked across teams. Alongside building its operating foundations, I analyzed the business and team landscape to identify priorities and give the business a clearer direction.',
    parts: [
      {
        title: 'Operating setup and cross-team collaboration',
        workstreams: [
          {
            title: 'Onboard new hires and cross-functional contacts',
            text: 'Onboarded new team members and key contacts across supporting functions — including Legal, Finance, Sales Operations, and Tax — helping them understand the ads business and its products and build working relationships with Sales and Client Solutions.',
          },
          {
            title: 'Establish cross-team collaboration models, SOPs and mechanisms',
            text: 'Defined how Sales worked with supporting functions, with clear collaboration models, ownership, and cadence — such as the standard turnaround for contract reviews — while adapting workflows locally, clarifying client-service standards, and documenting shared SOPs for day-to-day operations.',
          },
          {
            title: 'Set up recurring meeting and information-sync mechanisms',
            text: 'Established a regular operating cadence: weekly meetings within the European Sales team, cross-team information sync across Europe, and a recurring collaboration meeting between Europe and HQ, keeping everyone aligned on business updates, priorities, and work requiring cross-functional coordination.',
          },
        ],
      },
      {
        title: 'Business planning and performance management',
        intro:
          'I led business planning and performance analysis to identify growth barriers and set priorities.',
        analysis: [
          {
            title: 'Sales contribution & the book of business',
            text: 'Reviewed revenue contribution across salespeople and accounts. Revenue was concentrated among leading salespeople and clients whose demand required relatively limited selling effort, indicating that the wider team’s commercial contribution was below expectations. Looking at active selling alongside headline revenue helped separate readily available advertiser demand from the impact of the Sales team.',
          },
          {
            title: 'Market performance & attainable opportunity',
            text: 'Compared revenue contribution across European markets with targetable opportunity and attainable goals, revealing gaps between current performance and what each market could realistically address. This attainable-opportunity view informed regional priorities, targets, and performance reviews.',
          },
        ],
        workstreams: [
          {
            title: 'Translate revenue targets into goals, metrics and dashboards',
            text: 'Turned revenue targets into market- and sales-level goals, defined key business metrics, and established recurring business reviews and performance dashboards, giving the team a consistent basis for assessing progress and identifying where action was needed.',
          },
        ],
      },
    ],
  },
  {
    id: 'product-marketing-operation',
    label: 'Product marketing & operation',
    title: 'Shape Product Strategy and Drive Market Adoption',
    intro:
      'In June 2019, I moved into Product Marketing to connect regional business and advertiser needs with product teams. Across my European experience, I combined product operations, localization, and market launches with tools and enablement that helped Sales turn product knowledge into actionable customer growth plans.',
    parts: [
      {
        title: 'Product research and localization design',
        analysis: [
          {
            text: 'Compared our advertising portfolio with competing platforms in Europe and identified substantial product-parity gaps. The available products lacked a clear differentiated value proposition, while Sales pitches were not sufficiently focused on the offerings that performed well — pointing to a need to clarify differentiation and refocus pitches on the strongest-performing products.',
          },
        ],
        workstreams: [
          {
            title: 'Translate regional requirements into product inputs',
            text: 'Brought together advertiser needs and regional business requirements, including compliance requests and local user expectations, to inform product localization through collaboration with commercial and product teams.',
          },
        ],
      },
      {
        title: 'Product and market launches',
        workstreams: [
          {
            title: 'Support launches across European markets',
            text: 'Participated in launches across Germany, France, Spain, Italy, and the Nordics. Also supported auction advertising in German-speaking markets (DACH), product localization and compliance, and the rollout of targeting capabilities.',
          },
          {
            title: 'March Madness: a focused app adoption campaign',
            text: 'Helped develop and deliver a coordinated activation for Mobile App Install advertising across new and existing app accounts. Combined a sales kickoff, product one-pagers, updated pitching materials, app event optimization training, an external webinar, and a recorded platform walkthrough, followed by outreach, account reviews, and shared performance tracking.',
          },
        ],
        relatedCase: true,
      },
      {
        title: 'Product marketing and positioning',
        workstreams: [
          {
            title: 'Activate product understanding and adoption',
            text: 'Ran internal and external activations to help Sales and advertisers understand key advertising products, their value, and how to apply them in campaigns, supporting product adoption across the region.',
          },
          {
            title: 'Diagnose where adoption was held back',
            text: 'Used business, sales, and account-level analysis — delivery and budget consumption, objective selection, creative performance, audience strategy, and tracking health — to identify recurring issues and translate them into training priorities. Mapped a progression from basic account hygiene to advanced optimization.',
          },
          {
            title: 'Test-and-learn plans and product incentives',
            text: 'Designed learning agendas and test plans that turned recurring advertiser questions into hypotheses, setup requirements, and evaluation criteria, including a dayparting study on creative efficiency and fatigue. Also developed an ad-credit incentive plan for Lowest Cost bidding tied to account monitoring and customer-approved case studies.',
          },
          {
            title: 'Quarterly assessments and external education',
            text: 'Proposed and built a product quiz system with HR and leadership, introducing quarterly testing that fed into performance reviews. Initiated an external case-study bank and a workflow for turning account teams’ optimization experience into practical, public-facing articles, giving Sales relevant examples and advertisers accessible guidance.',
          },
        ],
      },
      {
        title: 'Sales and advertiser enablement',
        workstreams: [
          {
            title: 'Create a shared product and business knowledge hub',
            text: 'Built a shared hub and educational content, alongside a structured sales enablement program covering new-hire onboarding and advanced learning. Partnered with HR to establish recurring onboarding sessions; the materials were later adopted by teams globally.',
          },
          {
            title: 'Optimization School and auction sales enablement',
            text: 'Created a shared learning path from beginner to advanced, covering campaign objectives and billing, auction fundamentals, learning phase, setup, audience strategy, bidding, creative quality, troubleshooting, and scaling. Connected each concept to a decision, organized optimization tools by purpose and limitations, and added account-review guides, diagnostic checklists, and training sessions. Reached 1,000+ unique readers and 7,000+ document visits, and was circulated beyond Europe for global use.',
          },
          {
            title: 'Turn account insights into reusable growth playbooks',
            text: 'Translated individual advertiser reviews into reusable growth playbooks and testing frameworks across European markets, enabling local Sales teams to independently develop customer growth plans. Extended them into lifecycle guidance for testing, scaling, and established advertisers, plus pre-holiday preparation covering account funding, campaign schedules, creative supply, tracking, and operational coverage, reinforced through Auction Adoption Fortnight — peer sharing, product sessions, account-review training, and a brief-based campaign exercise.',
          },
          {
            title: 'Productize planning and forecasting workflows',
            text: 'Built an Excel-based MVP for budget planning and performance forecasting, turning manual support into a self-service tool. Validated its adoption, then partnered with Engineering to develop a scalable tool and supported training and rollout.',
            relatedProject: {
              slug: 'budget-planning-tools',
              label: 'Explore the planning tools case',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'key-account-management',
    label: 'Key account management',
    title: 'Manage Key Accounts from Pitch to Execution',
    intro:
      'Alongside business building and product work, I worked directly with advertisers across industries — including gaming app and e-commerce clients — on media planning, proposals, pitches, customized product solutions, and campaign delivery. This client-facing experience grounded my understanding of advertising products in real business needs.',
    parts: [
      {
        title: 'Client-facing work',
        workstreams: [
          {
            title: 'Develop advertiser media plans and proposals',
            text: 'Translated advertiser business needs into media plans and proposals, connecting campaign strategy with relevant advertising products.',
          },
          {
            title: 'Partner with Sales on client pitches',
            text: 'Worked with Sales on advertiser pitches, bringing product understanding and campaign recommendations into client conversations.',
          },
          {
            title: 'Customize product solutions with engineers',
            wide: true,
            text: 'Combined ongoing performance analysis with engineering collaboration to address advertiser-specific delivery issues. When several gaming app clients saw delivery decline after an initial period, I compared impression data, advertiser-provided audience profiles, and addressable audience estimates across markets, suggesting delivery was stalling before the relevant audience had been fully reached. I brought the hypothesis to the engineering team, whose user-level analysis supported it, and helped drive algorithm improvements. I also worked with product and engineering teams on delivery issues affecting an automated advertising product for e-commerce clients.',
          },
          {
            title: 'Support campaign execution and optimization',
            text: 'Helped advertisers execute campaigns and optimize performance, building a deeper understanding of how advertising products worked in practice.',
          },
          {
            title: 'Review accounts to identify growth opportunities',
            text: 'Conducted one-to-one advertiser reviews to understand account performance and identify opportunities for customer growth. These reviews also informed the playbooks and testing frameworks used in wider sales enablement.',
          },
        ],
      },
    ],
  },
];
