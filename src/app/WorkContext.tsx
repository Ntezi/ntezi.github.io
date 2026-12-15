'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { jobs, type Topic } from '../data/experience';
import { projects } from '../data/projects';
import type { SearchEntry } from '../data/search';

type WorkState = {
  topic: Topic | null;
  chooseTopic: (topic: Topic | null) => void;
  /** ids of open jobs and projects */
  open: ReadonlySet<string>;
  toggle: (id: string) => void;
  selectedWork: (jobId: string) => string;
  selectWork: (jobId: string, workId: string) => void;
  /** Opens a search or skill result and moves the reader to it. */
  reveal: (entry: SearchEntry) => void;
};

const WorkContext = createContext<WorkState | null>(null);

const startOpen = ['umwalimu-sacco', projects[0].id];

export function WorkProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(startOpen));
  const [selected, setSelected] = useState<Record<string, string>>({});

  const chooseTopic = useCallback((next: Topic | null) => {
    setTopic(next);
    if (!next) return;
    // Close jobs outside the topic so the matching ones stay in view.
    const faded = new Set(jobs.filter((job) => !job.topics.includes(next)).map((job) => job.id));
    setOpen((current) => new Set([...current].filter((id) => !faded.has(id))));
  }, []);

  const toggle = useCallback((id: string) => {
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }, []);

  const selectWork = useCallback((jobId: string, workId: string) => {
    setSelected((current) => ({ ...current, [jobId]: workId }));
  }, []);

  const reveal = useCallback(
    (entry: SearchEntry) => {
      const id = entry.job?.id ?? entry.projectId;
      flushSync(() => {
        if (id) setOpen((current) => new Set(current).add(id));
        if (entry.job) {
          selectWork(entry.job.id, entry.job.workId);
          const job = jobs.find((item) => item.id === entry.job?.id);
          setTopic((current) => (current && !job?.topics.includes(current) ? null : current));
        }
      });
      const target = document.getElementById(entry.anchor);
      target?.scrollIntoView();
      // Jobs and projects have a button to land on; everything else takes focus itself.
      (target?.querySelector<HTMLElement>('[aria-expanded]') ?? target)?.focus({ preventScroll: true });
    },
    [selectWork],
  );

  const value = useMemo<WorkState>(
    () => ({
      topic,
      chooseTopic,
      open,
      toggle,
      selectedWork: (jobId) => selected[jobId] ?? jobs.find((job) => job.id === jobId)!.work[0].id,
      selectWork,
      reveal,
    }),
    [topic, chooseTopic, open, toggle, selected, selectWork, reveal],
  );

  return <WorkContext.Provider value={value}>{children}</WorkContext.Provider>;
}

export function useWork() {
  const value = useContext(WorkContext);
  if (!value) throw new Error('useWork must be used inside WorkProvider');
  return value;
}
