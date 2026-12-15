import { certifications } from './education';
import { jobs } from './experience';
import { foundryLearn, foundryPractice } from './featured';
import { projects } from './projects';

export type SearchEntry = {
  key: string;
  title: string;
  source: string;
  detail: string;
  text: string;
  tech: string[];
  /** id of the element to scroll to */
  anchor: string;
  job?: { id: string; workId: string };
  projectId?: string;
};

const entry = (e: Omit<SearchEntry, 'text'>, words: string[]): SearchEntry => ({
  ...e,
  text: [e.title, e.source, e.detail, ...words, ...e.tech].join(' ').toLowerCase(),
});

export const searchIndex: SearchEntry[] = [
  ...jobs.flatMap((job) =>
    job.work.map((work) =>
      entry(
        {
          key: `${job.id}/${work.id}`,
          title: work.title,
          source: job.company,
          detail: job.period,
          tech: work.tech,
          anchor: `job-${job.id}`,
          job: { id: job.id, workId: work.id },
        },
        [job.title, job.context, work.body],
      ),
    ),
  ),
  ...projects.map((project) =>
    entry(
      {
        key: `project/${project.id}`,
        title: project.title,
        source: 'Project',
        detail: project.period,
        tech: project.tech,
        anchor: `project-${project.id}`,
        projectId: project.id,
      },
      [project.context, project.description],
    ),
  ),
  ...certifications.map((cert) =>
    entry(
      { key: `cert/${cert.id}`, title: cert.name, source: cert.issuer, detail: cert.date, tech: [], anchor: `cert-${cert.id}` },
      [],
    ),
  ),
  ...[foundryLearn, foundryPractice].map((item) =>
    entry({ key: item.href, title: item.title, source: 'Featured', detail: 'Website', tech: [], anchor: 'featured' }, [item.description]),
  ),
];

export function search(query: string): SearchEntry[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.join('').length < 2) return [];
  return searchIndex.filter((e) => words.every((word) => e.text.includes(word)));
}

export const entriesForSkill = (skill: string) => searchIndex.filter((e) => e.tech.includes(skill));
