export const topics = ['Payments', 'AI and data', 'Streaming', 'Hardware', 'Leadership'] as const;
export type Topic = (typeof topics)[number];

/** Years as decimals, e.g. 2023.42 = June 2023. `end: null` runs to the edge of the timeline. */
export type Span = { start: number; end: number | null };

export type WorkItem = {
  id: string;
  title: string;
  body: string;
  tech: string[];
  demo?: 'payment';
  link?: { href: string; label: string };
};

export type Job = {
  id: string;
  title: string;
  company: string;
  context: string;
  period: string;
  spans: Span[];
  topics: Topic[];
  work: WorkItem[];
};

export const timeline = { start: 2013, end: 2027, ticks: [2013, 2017, 2021, 2025] };

export const jobs: Job[] = [
  {
    id: 'hence',
    title: 'Forward Deployed Engineer',
    company: 'Hence Technologies',
    context: 'London, remote from Accra. Consultancy',
    period: 'Jun 2025 – Present',
    spans: [{ start: 2025.42, end: null }],
    topics: ['AI and data'],
    work: [
      {
        id: 'working-with-clients',
        title: 'Working with clients',
        body: 'Hence builds AI and data systems for legal teams. I work directly with stakeholders in the United States, Europe and Africa, turn what they describe into requirements, and deliver the full-stack features and integrations behind it.',
        tech: ['Palantir Foundry', 'TypeScript', 'React', 'Python'],
      },
      {
        id: 'moving-a-live-app-between-foundry-stacks',
        title: 'Moving a live app between Foundry stacks',
        body: 'The Unruly Corporation needed its application moved to another Palantir Foundry stack. Frontend and backend had to point at the right runtime, OSDK versions had to agree, OAuth clients needed new configuration, and the application had to be wired back to the ontology.',
        tech: ['Palantir Foundry', 'OSDK', 'OAuth', 'TypeScript', 'React'],
      },
      {
        id: 'finding-root-causes',
        title: 'Finding root causes',
        body: 'When a pipeline or the shared data model misbehaves, I trace it to the source before touching it. I favour changes that can be rolled back.',
        tech: ['Palantir Foundry', 'Data engineering'],
      },
    ],
  },
  {
    id: 'umwalimu-sacco',
    title: 'Digital Factory Manager',
    company: 'UMWALIMU SACCO',
    context: 'The savings and credit cooperative for Rwanda’s teachers. Kigali',
    period: 'Jun 2023 – Dec 2026',
    spans: [{ start: 2023.42, end: 2027 }],
    topics: ['Payments', 'Leadership'],
    work: [
      {
        id: 'instant-payments',
        title: 'Instant payments',
        body: 'eKash moves money between banks and mobile wallets in Rwanda. I led the work that connected the cooperative to it through the national payment system, using ISO 20022 messages. The hard part is never the happy path. Send a test transfer below and see.',
        tech: ['C#', 'ASP.NET Core', 'ISO 20022', 'SQL Server'],
        demo: 'payment',
      },
      {
        id: 'atm-access',
        title: 'ATM access',
        body: 'Cards and cash machines speak an older language, ISO 8583. I led the PostBridge integration that lets members reach their accounts from an ATM.',
        tech: ['C#', 'ISO 8583'],
      },
      {
        id: 'loans-online',
        title: 'Loans online',
        body: 'I directed delivery of the online loan application, so a teacher can apply remotely.',
        tech: ['C#', 'ASP.NET Core', 'SQL Server'],
        link: { href: 'https://loan.umwalimusacco.rw:447/', label: 'Visit the loan site' },
      },
      {
        id: 'provisioning-for-bad-loans',
        title: 'Provisioning for bad loans',
        body: 'IFRS 9 asks lenders to estimate losses before they happen. I led the automation of that expected credit loss calculation.',
        tech: ['C#', 'SQL Server'],
      },
      {
        id: 'school-fees-and-school-lunches',
        title: 'School fees and school lunches',
        body: 'Led integrations that collect school fees and Dusangire Lunch school-feeding contributions, joining the bank’s systems to MTN’s, including escrow deposits and liquidation.',
        tech: ['C#', 'ASP.NET Core', 'SQL Server'],
      },
      {
        id: 'events-and-text-messages',
        title: 'Events and text messages',
        body: 'I introduced Go for the SMPP connection that carries text messages, and Kafka to keep account information synchronized and validated between systems.',
        tech: ['Go', 'SMPP', 'Kafka', 'Redis'],
      },
      {
        id: 'how-the-team-ships',
        title: 'How the team ships',
        body: 'I brought in Agile delivery, CI/CD and containers, and mentored the engineers in architecture and system design.',
        tech: ['Docker', 'GitHub Actions', 'Mentoring'],
      },
    ],
  },
  {
    id: 'credit-jambo',
    title: 'Senior Software Developer Lead',
    company: 'Credit Jambo',
    context: 'Musanze, Rwanda, remote. Consultancy',
    period: 'Nov 2025 – Jun 2026',
    spans: [{ start: 2025.83, end: 2026.5 }],
    topics: ['Payments', 'Leadership'],
    work: [
      {
        id: 'architecture-of-jambo360',
        title: 'Architecture of Jambo360',
        body: 'Jambo360 is a digital-finance platform built as microservices. With the CTO, I worked out the service boundaries and the main design decisions.',
        tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Microservices'],
      },
      {
        id: 'standards-and-reviews',
        title: 'Standards and reviews',
        body: 'I introduced structured code reviews and shared engineering standards, then planned the work against delivery milestones with the team.',
        tech: ['React', 'React Native', 'TypeScript', 'Mentoring'],
      },
    ],
  },
  {
    id: 'wiredin-lead',
    title: 'Senior Software Developer, Team Lead',
    company: 'WiredIn',
    context: 'Kigali. Client work in Rwanda, Europe, Japan and the US',
    period: 'Feb 2020 – Jun 2023',
    spans: [{ start: 2020.08, end: 2023.5 }],
    topics: ['Payments', 'Leadership'],
    work: [
      {
        id: 'leading-client-teams',
        title: 'Leading client teams',
        body: 'I ran delivery for several clients at once, from requirements to release, and caught design and business-logic problems in review. The assignments below ran through WiredIn during the same years.',
        tech: ['Java', 'Spring Boot', 'Node.js', 'PHP', 'Yii2', 'React', 'AWS', 'Docker', 'Mentoring'],
      },
      {
        id: 'irembopay',
        title: 'IremboPay',
        body: 'I contributed to the IremboPay payment gateway as part of the WiredIn team.',
        tech: [],
        link: { href: 'https://irembo.com/irembopay/', label: 'Visit IremboPay' },
      },
    ],
  },
  {
    id: 'us-streaming',
    title: 'Software Engineer, US audio streaming',
    company: 'Audacy and AmperWave',
    context: 'Through WiredIn and Cardinal Peak. Remote',
    period: 'Sep 2020 – Sep 2022',
    spans: [{ start: 2020.67, end: 2022.75 }],
    topics: ['Streaming'],
    work: [
      {
        id: 'live-audio-at-audacy',
        title: 'Live audio at Audacy',
        body: 'For the first year I built microservices that deliver live radio over HTTP Live Streaming, where audio travels as a sequence of small files.',
        tech: ['Node.js', 'AWS', 'Kubernetes', 'Redis', 'PostgreSQL', 'HLS'],
      },
      {
        id: 'ads-at-amperwave',
        title: 'Ads at AmperWave',
        body: 'Then I moved to ad serving: extending older ad systems, adding ad features to the web player, and debugging production across new services and legacy code.',
        tech: ['PHP', 'React', 'Kafka', 'AWS', 'Docker', 'Kubernetes', 'HLS'],
      },
    ],
  },
  {
    id: 'energiepartners',
    title: 'Software Engineer',
    company: 'EnergiePartners',
    context: 'Through WiredIn. Netherlands, remote',
    period: '2020, then 2022 – 2023',
    spans: [{ start: 2020.08, end: 2020.67 }, { start: 2022.75, end: 2023.5 }],
    topics: [],
    work: [
      {
        id: 'two-assignments-one-client',
        title: 'Two assignments, one client',
        body: 'A seven-month first assignment in 2020, and a return in October 2022. I worked on the Android app and its backend with the Dutch product team.',
        tech: ['Java', 'Android', 'Python', 'Django'],
      },
    ],
  },
  {
    id: 'algorithm-consultant',
    title: 'Data and systems consultant',
    company: 'Algorithm Inc.',
    context: 'Kigali, remote. Consultancy',
    period: 'Feb 2020 – Mar 2023',
    spans: [{ start: 2020.08, end: 2023.25 }],
    topics: ['AI and data', 'Payments'],
    work: [
      {
        id: 'tax-receipts-rwanda-to-ghana',
        title: 'Tax receipts, Rwanda to Ghana',
        body: 'Shops in Rwanda report sales to the tax authority through electronic billing machines. I improved the systems behind them and helped prepare their introduction in Ghana with the Ghana Revenue Authority.',
        tech: ['Java', 'PHP', 'MySQL'],
      },
      {
        id: 'the-data-warehouse',
        title: 'The data warehouse',
        body: 'I ran ETL for the Ishyiga Data Warehouse, automated database backups to Amazon S3, and handled migrations and monitoring.',
        tech: ['Python', 'MySQL', 'AWS', 'Data engineering'],
      },
      {
        id: 'connecting-healthcare',
        title: 'Connecting healthcare',
        body: 'I contributed to a system linking pharmacies, insurers and hospitals.',
        tech: ['Java', 'PHP'],
      },
    ],
  },
  {
    id: 'trainer-mentor',
    title: 'Trainer and mentor',
    company: 'WiredIn Academy and African Leadership International',
    context: 'Part-time, alongside WiredIn',
    period: 'Nov 2022 – Jun 2023',
    spans: [{ start: 2022.83, end: 2023.5 }],
    topics: ['Leadership'],
    work: [
      {
        id: 'teaching-python',
        title: 'Teaching Python',
        body: 'Beginners learned by pairing on real exercises, and by debugging together.',
        tech: ['Python', 'Mentoring'],
      },
      {
        id: 'interview-practice',
        title: 'Interview practice',
        body: 'I ran mock technical and behavioural interviews for the Tech Career Catalyst program and reviewed CVs.',
        tech: ['Mentoring'],
      },
    ],
  },
  {
    id: 'rexvirt',
    title: 'Engineer, professional internship',
    company: 'Rexvirt Communications',
    context: 'Tokyo, through Japan’s ABE Initiative',
    period: 'Sep 2019 – Jan 2020',
    spans: [{ start: 2019.67, end: 2020.08 }],
    topics: ['Hardware'],
    work: [
      {
        id: 'the-device',
        title: 'The device',
        body: 'I designed the circuit board in KiCad and a 3D-printed case in Fusion 360, around an Arduino.',
        tech: ['Arduino', 'KiCad', 'IoT'],
      },
      {
        id: 'the-software',
        title: 'The software',
        body: 'Then I wrote the web app, mobile app and REST API that talk to it.',
        tech: ['PHP', 'Yii2', 'React Native', 'Android', 'AWS', 'MySQL', 'IoT'],
      },
    ],
  },
  {
    id: 'wiredin-developer',
    title: 'Software Developer',
    company: 'WiredIn',
    context: 'Kigali, with clients in Japan',
    period: 'Oct 2015 – Aug 2017',
    spans: [{ start: 2015.75, end: 2017.67 }],
    topics: [],
    work: [
      {
        id: 'bridge-engineer',
        title: 'Bridge engineer',
        body: 'My job was to make sure a request from a Japanese client and the code written in Kigali meant the same thing. I also built the backends and mobile apps.',
        tech: ['PHP', 'Yii2', 'Ionic', 'Angular', 'AWS', 'PostgreSQL', 'MySQL', 'Redis', 'Docker'],
      },
    ],
  },
  {
    id: 'algorithm-early',
    title: 'Support Manager, first a Junior Developer',
    company: 'Algorithm Inc.',
    context: 'Kigali',
    period: 'May 2013 – Sep 2015',
    spans: [{ start: 2013.33, end: 2015.75 }],
    topics: ['Leadership'],
    work: [
      {
        id: 'leading-support',
        title: 'Leading support',
        body: 'I led ten specialists placed with different clients. I also built a bug-reporting tool to log, route and track issues.',
        tech: ['PHP', 'Java', 'MySQL'],
      },
      {
        id: 'predicting-stock-outs',
        title: 'Predicting stock-outs',
        body: 'My first job: features in Ishyiga that warn a business before it runs out, and forecast what to buy.',
        tech: ['Java', 'MySQL'],
      },
    ],
  },
];
