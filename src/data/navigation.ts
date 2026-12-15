import { site } from './site';

export type NavItem = { label: string; id: string };

export const navigation: NavItem[] = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  ...(site.features.showResearch ? [{ label: 'Research', id: 'research' }] : []),
  { label: 'Education', id: 'education' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Skills', id: 'skills' },
  { label: 'Publications', id: 'publications' },
  { label: 'Languages', id: 'languages' },
  { label: 'Featured', id: 'featured' },
  { label: 'Contact', id: 'contact' },
];
