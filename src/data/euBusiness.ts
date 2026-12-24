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
      'I worked with sales leadership to set up how the business ran across teams: processes, planning, and performance.',
    parts: [
      {
        title: 'Operating setup and cross-team collaboration',
        workstreams: [
          {
            title: 'Onboard people and set collaboration mechanisms',
            text: 'Helped new hires and key contacts in Legal, Finance and Sales Operations understand the business, defined ownership and turnaround times, documented shared SOPs, and set weekly meetings plus a Europe–HQ review.',
          },
        ],
      },
      {
        title: 'Business planning and performance management',
        analysis: [
          {
            title: 'Sales contribution & market opportunity',
            text: 'Looked at revenue by salesperson, account and market alongside the demand each market could reach: revenue sat with a few sellers, and several markets performed well below their potential, which set regional priorities and targets.',
          },
        ],
        workstreams: [
          {
            title: 'Turn targets into goals, metrics and dashboards',
            text: 'Split targets by market and salesperson, defined key metrics, and set up recurring reviews and dashboards.',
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
      'In June 2019 I moved into Product Marketing, connecting regional and advertiser needs with product teams.',
    parts: [
      {
        title: 'Product research and localization',
        workstreams: [
          {
            title: 'Turn regional requirements into product inputs',
            text: 'Compared the portfolio with competing platforms to find gaps, and brought advertiser needs, compliance requests and local expectations into localization.',
          },
        ],
      },
      {
        title: 'Product and market launches',
        workstreams: [
          {
            title: 'Support launches and product campaigns',
            text: 'Took part in launches in Germany, France, Spain, Italy and the Nordics, including auction ads in DACH, compliance and targeting; ran March Madness across kickoff, materials, training and a client webinar to drive app installs.',
          },
        ],
        relatedCase: true,
      },
      {
        title: 'Product marketing and positioning',
        workstreams: [
          {
            title: 'Diagnose adoption and test incentives',
            text: 'Traced recurring issues in delivery, objective choice, creative and tracking into training priorities, and turned advertiser questions into test plans and an ad-credit incentive.',
          },
        ],
      },
      {
        title: 'Sales and advertiser enablement',
        workstreams: [
          {
            title: 'Build a knowledge hub and Optimization School',
            text: 'Created a learning path from auction basics to troubleshooting and scaling, with account-review guides. It reached 1,000+ readers and 7,000+ visits and was later used globally.',
          },
          {
            title: 'Turn reviews into playbooks and tools',
            text: 'Turned single-account reviews into reusable growth playbooks and testing frameworks, then productized the budget-planning prototype with Engineering.',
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
      'I also worked directly with gaming and e-commerce advertisers on plans, pitches and delivery.',
    parts: [
      {
        title: 'Client-facing work',
        workstreams: [
          {
            title: 'Develop media plans and pitch with Sales',
            text: 'Translated advertiser needs into media plans and joined Sales in client conversations.',
          },
          {
            title: 'Diagnose gaming delivery and review accounts',
            text: 'Compared delivery trends, player profiles and reachable audiences to explain falling impressions, which Engineering verified before changing the algorithm; one-to-one reviews then surfaced growth opportunities.',
          },
        ],
      },
    ],
  },
];


export const euOverview = {
  challenge:
    'The European ads business was being built from nothing in 2018, with no settled team, working process or product portfolio.',
  challengePoints: [
    'Only a handful of sales people were on board; several roles were still unfilled and no client base existed yet.',
    'There was no shared way of working across Sales, Client Solutions, Legal, Finance and Sales Operations — for example, one legal reviewer supported 10 sales covering 60 clients, and all contract reviews had to finish within two days.',
    'The product portfolio had not taken shape, and there was no stable channel between the European team and product teams at HQ.',
  ],
  challengeSolutions: [
    'With sales leadership, I clarified ownership and named contacts for each role, then built training for sales and advertisers.',
    'I brought Legal, Finance and Sales Operations together, defined ownership and turnaround times, documented SOPs, and set a weekly meeting and review cadence.',
    'I carried advertiser needs and local compliance requests into product localization, and pushed launches through a stable regional-to-HQ channel.',
  ],
  role:
    'I started as Europe’s only Client Solutions Manager, helping set up the team and working ways with sales leadership; from June 2019 I moved into regional Product Marketing and kept working directly with advertisers.',
  findings: [
    {
      category: 'Ways of Working',
      title: 'No shared collaboration structure',
      text: 'Roles across Sales, Client Solutions, Legal, Finance and Sales Operations were muddled, and there was no stable channel between the European team and product teams at HQ.',
    },
    {
      category: 'Team Scaling',
      title: 'Fast hiring, no training system',
      text: 'The team hired quickly without onboarding or training content, so a few people repeated the same explanations and new hires learned unevenly.',
    },
    {
      category: 'Revenue Structure',
      title: 'Revenue came from a narrow base',
      text: 'Revenue sat with a few leading sellers and easy-to-convert accounts; separating ready demand from Sales impact changed how performance was reviewed.',
    },
    {
      category: 'Market Opportunity',
      title: 'Markets sat below their potential',
      text: 'Comparing revenue by market with reachable demand showed several markets well below their room; that gap map set priorities, targets and review focus.',
    },
    {
      category: 'Product Portfolio',
      title: 'No clear product differentiation',
      text: 'Against European competitors the portfolio had real parity gaps, and pitches were not focused on the products that performed best.',
    },
    {
      category: 'Delivery Performance',
      title: 'Delivery stalled before the audience',
      text: 'Gaming impressions dropped sharply; comparing delivery trends, player profiles and reachable audiences showed many players never saw the ads, which Engineering verified and fixed in the algorithm.',
    },
  ],
  impact:
    'Set collaboration models, SOPs and an operating cadence; split targets by market and salesperson; supported launches in Germany, France, Spain, Italy and the Nordics; built enablement that reached 1,000+ readers and 7,000+ visits and was later used globally; and helped improve gaming delivery.',
  reflection:
    'Business building, product marketing, and account management informed one another: analysis clarified priorities, product work supported regional adoption, and advertiser delivery kept both grounded in practical needs.',
};
