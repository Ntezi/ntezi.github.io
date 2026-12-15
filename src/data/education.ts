export type Education = {
  id: string;
  degree: string;
  institution: string;
  period: string;
  note: string;
};

export const education: Education[] = [
  {
    id: 'kobe',
    institution: 'Kobe Institute of Computing, Graduate School of Information Technology',
    degree: 'Master’s degree, Information Systems',
    period: 'Oct 2017 – Sep 2019, Kobe, Japan',
    note: 'Advanced networks, cloud software development, project management and systems architecture',
  },
  {
    id: 'rwanda',
    institution: 'University of Rwanda, College of Science and Technology',
    degree: 'Bachelor of Science, Computer Engineering',
    period: '2010 – 2013, Kigali, Rwanda',
    note: 'Formerly Kigali Institute of Science and Technology',
  },
];

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    id: 'foundry-developer',
    name: 'Certified Palantir Foundry Application Developer Associate',
    issuer: 'Palantir Technologies',
    date: 'Nov 2026',
    url: 'https://verify.skilljar.com/c/sqo2eh84bsic',
  },
  {
    id: 'foundry-aware',
    name: 'Certified Palantir Foundry Aware Professional',
    issuer: 'Palantir Technologies',
    date: 'Sep 2026',
    url: 'https://verify.skilljar.com/c/jpakwmr4qgyd',
  },
  { id: 'ccna', name: 'Cisco Certified Network Associate (CCNA)', issuer: 'Cisco', date: 'earned May 2013' },
  { id: 'jlpt-n4', name: 'Japanese-Language Proficiency Test, N4', issuer: 'Japan Foundation', date: 'Aug 2019' },
];

export const publication = {
  title: 'The Impact of Sentiment Analysis on Social Media to Assess Customer Satisfaction: Case of Rwanda',
  venue: '2019 IEEE 4th International Conference on Big Data Analytics (ICBDA), pp. 356–359',
  summary: 'A concept for rating public and private services in Rwanda from what customers say on social media.',
  url: 'https://doi.org/10.1109/ICBDA.2019.8713212',
};

export const languages = [
  'Kinyarwanda, native',
  'English, full professional',
  'French, professional working',
  'Japanese, elementary (JLPT N4)',
];

export const organizations = [
  'IEEE, since 2019',
  'Internet Society (ISOC), since 2022',
  'The Room, since 2022',
  'Rwanda Software Association, since 2015',
  'kLab, since 2014',
];
