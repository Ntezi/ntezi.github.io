import { certifications, education, publication } from './education';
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
  ...education.map((item) =>
    entry(
      { key: `education/${item.id}`, title: item.degree, source: item.institution, detail: item.period, tech: [], anchor: `education-${item.id}` },
      ['education', item.note],
    ),
  ),
  entry(
    { key: 'publication', title: publication.title, source: 'Publication', detail: '2019', tech: [], anchor: 'publications' },
    [publication.venue, publication.summary],
  ),
  ...[foundryLearn, foundryPractice].map((item) =>
    entry({ key: item.id, title: item.title, source: 'Featured', detail: 'Website', tech: [], anchor: item.id }, [item.description]),
  ),
];

// Keeps names such as "c#", "node.js" and "asp.net" whole, without sentence full stops.
const toWords = (text: string) =>
  text
    .toLowerCase()
    .split(/[^\p{L}\p{N}#+.]+/u)
    .map((word) => word.replace(/^\.+|\.+$/g, ''))
    .filter(Boolean);

const indexedWords = new Map(searchIndex.map((e) => [e.key, toWords(e.text)]));
const allWords = new Set([...indexedWords.values()].flat());
const techWords = new Set(searchIndex.flatMap((e) => e.tech.flatMap(toWords)));

/**
 * Short words and technology names match whole words when they can, so "go" doesn't find "goes"
 * and "java" doesn't find "javascript". Anything else matches from the start of a word.
 */
function matcher(query: string) {
  const whole = allWords.has(query) && (query.length <= 3 || techWords.has(query));
  return whole ? (word: string) => word === query : (word: string) => word.startsWith(query);
}

export function search(query: string): SearchEntry[] {
  const words = toWords(query);
  if (words.join('').length < 2) return [];
  const matchers = words.map(matcher);
  return searchIndex.filter((e) => matchers.every((matches) => indexedWords.get(e.key)!.some(matches)));
}

export const entriesForSkill = (skill: string) => searchIndex.filter((e) => e.tech.includes(skill));
