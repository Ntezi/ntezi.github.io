export type Project = {
  id: string;
  title: string;
  context: string;
  period: string;
  description: string;
  tech: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    id: 'hirwa',
    title: 'Hirwa, a microservice-based point of sale system',
    context: 'Personal project',
    period: 'Jan 2021 – Present',
    description:
      'A till, a stockroom and an accountant all see a sale differently, so I split the system that way: nine services, from catalog and inventory to payment and billing, each with one clear responsibility. A web console brings them together.',
    tech: ['TypeScript', 'Node.js', 'TypeORM', 'PostgreSQL', 'Redis', 'React', 'RTK Query', 'Tailwind CSS', 'Docker', 'Microservices'],
  },
  {
    id: 'sarating',
    title: 'S. A. Rating',
    context: 'Master’s research project',
    period: 'Nov 2018 – Sep 2019',
    description:
      'Which bank or clinic do people rate best? This reads their online reviews, scores the sentiment, and ranks services with a method that stops three good reviews from beating three hundred. My IEEE paper describes the idea.',
    tech: ['Python', 'Django', 'Machine learning', 'NLP'],
    link: { href: 'https://github.com/Ntezi/SARating', label: 'See the code' },
  },
  {
    id: 'rwanda-guide',
    title: 'Rwanda Guide',
    context: 'Directory for residents and visitors',
    period: 'May 2015 – Mar 2020',
    description:
      'One place for visitors and residents to find sights, hotels, food and shops, and for small businesses to be found.',
    tech: ['PHP', 'Yii2', 'AWS'],
  },
  {
    id: 'ishyiga',
    title: 'Ishyiga line of software',
    context: 'Algorithm Inc.',
    period: 'May 2013 – Sep 2015',
    description:
      'Software for running a small business day to day, in versions for pharmacies, clinics and hotels. I worked on five of the packages.',
    tech: ['PHP', 'Java', 'MySQL'],
  },
];
