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
    label: 'Business building & core processes',
    title: 'Build the Business and Its Core Processes',
    intro:
      'I partnered with sales leadership to establish how the European ads business worked across teams: operating processes, planning, and performance management.',
    parts: [
      {
        title: 'Operating setup and cross-team collaboration',
        workstreams: [
          {
            title: 'Onboard new hires and cross-functional contacts',
            text: 'Onboarded new team members and key contacts across Legal, Finance, Sales Operations and Tax, so they understood the ads business and could work with Sales and Client Solutions.',
          },
          {
            title: 'Set collaboration models, SOPs and cadences',
            text: 'Defined how Sales worked with supporting functions, including ownership and turnaround times such as contract reviews, documented shared SOPs, and set a fixed rhythm of internal weekly meetings plus a recurring Europe–HQ review.',
          },
        ],
      },
      {
        title: 'Business planning and performance management',
        intro:
          'I led planning and performance analysis to identify growth barriers and set priorities.',
        analysis: [
          {
            title: 'Sales contribution & the book of business',
            text: 'Revenue was concentrated among leading salespeople and clients whose demand needed little selling, while the wider team contributed less than expected. Separating readily available demand from Sales impact changed how performance was reviewed.',
          },
          {
            title: 'Market performance & attainable opportunity',
            text: 'Compared revenue by market with the demand each market could actually reach, which showed where performance sat well below the room available and set regional priorities, targets and review focus.',
          },
        ],
        workstreams: [
          {
            title: 'Translate revenue targets into goals, metrics and dashboards',
            text: 'Split targets by market and salesperson, defined key metrics, and set up recurring business reviews and performance dashboards.',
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
      'In June 2019 I moved into Product Marketing to connect regional business and advertiser needs with product teams, pairing localization and launches with tools and enablement.',
    parts: [
      {
        title: 'Product research and localization design',
        analysis: [
          {
            text: 'Compared our portfolio with competing platforms in Europe: substantial parity gaps, no clear differentiated value proposition, and pitches that did not focus on the strongest products.',
          },
        ],
        workstreams: [
          {
            title: 'Translate regional requirements into product inputs',
            text: 'Pulled advertiser needs, compliance requests and local user expectations together and brought them into localization work with commercial and product teams.',
          },
        ],
      },
      {
        title: 'Product and market launches',
        workstreams: [
          {
            title: 'Support launches across European markets',
            text: 'Took part in launches in Germany, France, Spain, Italy and the Nordics, including auction advertising in DACH, localization, compliance and targeting rollout.',
          },
          {
            title: 'March Madness: an app-install campaign',
            text: 'Combined a sales kickoff, one-pagers, updated pitch materials, app event optimization training, a client webinar and a recorded walkthrough, followed by outreach, account reviews and performance tracking.',
          },
        ],
        relatedCase: true,
      },
      {
        title: 'Product marketing and positioning',
        workstreams: [
          {
            title: 'Diagnose where adoption was held back',
            text: 'Used delivery and budget consumption, objective choice, creative performance, audience strategy and tracking health to find recurring issues, then turned them into training priorities and a path from account hygiene to advanced optimization.',
          },
          {
            title: 'Test-and-learn plans and product incentives',
            text: 'Turned recurring advertiser questions into hypotheses, setup requirements and evaluation criteria, including a dayparting study on creative fatigue, and designed an ad-credit plan for Lowest Cost bidding.',
          },
        ],
      },
      {
        title: 'Sales and advertiser enablement',
        workstreams: [
          {
            title: 'Build a knowledge hub and Optimization School',
            text: 'Created a shared learning path from billing and auction basics through to troubleshooting and scaling, with account-review guides and diagnostic checklists. It reached 1,000+ unique readers and 7,000+ document visits and was later used by teams globally.',
          },
          {
            title: 'Turn account reviews into playbooks and tools',
            text: 'Translated single-account reviews into reusable growth playbooks and testing frameworks across markets, then productized the Excel budget-planning prototype with Engineering.',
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
      'I also worked directly with gaming and e-commerce advertisers on media plans, pitches, custom solutions and delivery, which kept product work grounded in real needs.',
    parts: [
      {
        title: 'Client-facing work',
        workstreams: [
          {
            title: 'Develop media plans and pitch with Sales',
            text: 'Translated advertiser needs into media plans and proposals, and joined Sales in client conversations.',
          },
          {
            title: 'Diagnose stalled gaming delivery with engineers',
            text: 'Several gaming advertisers saw impressions fall sharply after running for a while. Comparing delivery trends, player profiles and reachable audiences suggested many potential players had not seen the ads; Engineering’s user-level analysis confirmed it and shaped changes to the delivery algorithm.',
          },
          {
            title: 'Support execution and account reviews',
            text: 'Helped advertisers run and optimize campaigns, and ran one-to-one reviews to find growth opportunities, which fed the playbooks and testing frameworks.',
          },
        ],
      },
    ],
  },
];


export const euOverview = {
  challenge:
    'When I was sent to London in 2018, the European sales team was a handful of people: no client base yet, several roles unfilled, no collaboration process in place, a product portfolio that had not taken shape, and almost no market awareness of TikTok Ads.',
  role:
    'Part of the local team that built the business from 0 to 1: I started in Client Solutions, building the team and operating mechanisms alongside sales leadership on planning and analysis, then moved into regional Product Marketing in June 2019 and worked directly with advertisers.',
  findings: [
    {
      category: 'Ways of Working',
      title: 'No shared collaboration or communication structure',
      text: 'Roles between Sales, Client Solutions and local functions such as Legal, Finance and Sales Operations were muddled, so information did not travel well; there was also no stable channel between the European team and product teams at HQ.',
    },
    {
      category: 'Team Scaling',
      title: 'Fast hiring added repetitive work',
      text: 'The team hired quickly with no systematic onboarding or training content. Product training relied on one or two people explaining things now and then, so everyone repeated the same work and new hires got very different information.',
    },
    {
      category: 'Revenue Structure',
      title: 'Revenue depended on a narrow base',
      text: 'Revenue was concentrated among leading salespeople and clients whose demand needed little selling, while the wider team contributed less than expected. Separating ready demand from Sales impact changed how performance was reviewed.',
    },
    {
      category: 'Market Opportunity',
      title: 'Market performance sat below the opportunity available',
      text: 'Comparing revenue by market with the advertiser demand that could actually be reached showed several markets well below the room they had. That gap map set regional priorities, targets and review focus.',
    },
    {
      category: 'Product Portfolio',
      title: 'A product portfolio without clear differentiation',
      text: 'Against competing platforms in Europe the portfolio had substantial parity gaps and no clear differentiated value proposition, and pitches were not focused on the best-performing products.',
    },
    {
      category: 'Delivery Performance',
      title: 'Delivery stalled before the audience was reached',
      text: 'Several gaming advertisers saw impressions drop sharply after running for a while. Comparing delivery trends, player profiles and reachable audiences pointed to many potential players never seeing the ads; Engineering’s user-level analysis confirmed it and informed the algorithm change.',
    },
  ],
  impact:
    'Established collaboration models, SOPs and an operating cadence; turned revenue targets into market- and sales-level goals, metrics and dashboards; supported launches in Germany, France, Spain, Italy and the Nordics, including auction ads in DACH; built a knowledge hub and enablement that reached 1,000+ readers and 7,000+ visits and was later used globally; and helped Engineering improve gaming delivery.',
  reflection:
    'Business building, product marketing, and account management informed one another: analysis clarified priorities, product work supported regional adoption, and advertiser delivery kept both grounded in practical needs.',
};
