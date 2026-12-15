export const site = {
  title: 'Marius Ngaboyamahina — Software Engineer & Technical Lead',
  description:
    'Marius Ngaboyamahina is a software engineer and technical lead based in Accra, building payment systems, data platforms and AI workflows. Explore the work job by job.',
  url: 'https://ntezi.github.io',
  features: {
    showResearch: false,
  },
} as const;

export type SiteConfig = typeof site;
