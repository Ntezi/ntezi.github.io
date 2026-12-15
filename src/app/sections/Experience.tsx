'use client';

import { jobs, timeline, topics, type Job } from '../../data/experience';
import { PaymentDemo } from '../components/PaymentDemo';
import { Section, chip, textLink } from '../components/Section';
import { useWork } from '../WorkContext';

const percent = (year: number) => ((year - timeline.start) / (timeline.end - timeline.start)) * 100;

// Shared by the year labels and every row so the bars line up with the years.
const columns = 'grid grid-cols-[minmax(0,1fr)_20px] gap-x-5 sm:grid-cols-[minmax(0,44fr)_minmax(0,56fr)_20px]';

export function Experience() {
  const { topic, chooseTopic } = useWork();
  return (
    <Section id="experience" title="Experience">
      <p className="max-w-[70ch] text-slate-600">
        Each bar is a job, and many overlap. Pick a topic to highlight where it comes up, or open a job and look through the work.
      </p>
      <div className="my-5 flex flex-wrap gap-2">
        {[null, ...topics].map((item) => (
          <button key={item ?? 'all'} type="button" aria-pressed={topic === item} onClick={() => chooseTopic(item)} className={chip(topic === item)}>
            {item ?? 'Everything'}
          </button>
        ))}
      </div>
      <div aria-hidden="true" className={`${columns} text-sm text-slate-600`}>
        <div className="relative h-6 sm:col-start-2">
          {timeline.ticks.map((year) => <span key={year} className="absolute" style={{ left: `${percent(year)}%` }}>{year}</span>)}
        </div>
      </div>
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {jobs.map((job) => <JobRow key={job.id} job={job} />)}
      </div>
    </Section>
  );
}

function JobRow({ job }: { job: Job }) {
  const { topic, open, toggle, selectedWork, selectWork } = useWork();
  const isOpen = open.has(job.id);
  // An open job is being read, so it never fades.
  const faded = topic !== null && !job.topics.includes(topic) && !isOpen;
  const selectedId = selectedWork(job.id);

  return (
    <div id={`job-${job.id}`} className={`scroll-mt-32 transition-opacity min-[861px]:scroll-mt-20 ${faded ? 'opacity-25' : ''}`}>
      <h3>
        <button type="button" aria-expanded={isOpen} aria-controls={`job-${job.id}-panel`} onClick={() => toggle(job.id)} className={`group w-full items-center py-4 text-left ${columns}`}>
          <span>
            <span className="block text-[17px] font-semibold leading-snug group-hover:text-indigo-700">{job.title}</span>
            <span className="block text-[15px] font-normal text-slate-600">{job.company}</span>
          </span>
          <span aria-hidden="true" className="relative row-start-2 mt-2 block h-3.5 sm:row-start-auto sm:mt-0">
            {job.spans.map((span) => (
              <span
                key={span.start}
                className={`absolute inset-y-0 min-w-1.5 rounded-[3px] group-hover:bg-slate-900 ${isOpen ? 'bg-slate-900' : 'bg-slate-400'}`}
                style={{ left: `${percent(span.start)}%`, width: `${percent(span.end ?? timeline.end) - percent(span.start)}%` }}
              />
            ))}
          </span>
          <span aria-hidden="true" className="col-start-2 row-start-1 text-[22px] font-normal leading-none text-slate-600 sm:col-start-3">{isOpen ? '–' : '+'}</span>
        </button>
      </h3>
      <div id={`job-${job.id}-panel`} hidden={!isOpen} className="pb-6 sm:pr-10">
        <p className="text-[15px] text-slate-600">{job.period}. {job.context}</p>
        <div className={job.work.length > 1 ? 'mt-3.5 grid gap-4 sm:grid-cols-[minmax(0,210px)_minmax(0,1fr)] sm:gap-8' : 'mt-2'}>
          {job.work.length > 1 && (
            <div className="flex flex-wrap content-start gap-1.5 sm:grid sm:gap-0">
              {job.work.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === selectedId}
                  onClick={() => selectWork(job.id, item.id)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-left leading-snug text-slate-600 hover:text-slate-900 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white sm:rounded-none sm:border-0 sm:border-l-2 sm:border-slate-200 sm:px-3.5 sm:font-normal sm:aria-pressed:border-slate-900 sm:aria-pressed:bg-transparent sm:aria-pressed:font-semibold sm:aria-pressed:text-slate-900"
                >
                  {item.title}
                </button>
              ))}
            </div>
          )}
          <div className={job.work.length > 1 ? 'sm:min-h-[170px]' : ''}>
            {/* Every piece stays in the page, so search engines can read the ones not on screen. */}
            {job.work.map((item) => (
              <div key={item.id} hidden={item.id !== selectedId}>
                <h4 className="mb-1.5 text-lg font-semibold leading-snug">{item.title}</h4>
                <p>{item.body}</p>
                {item.demo === 'payment' && item.id === selectedId && <PaymentDemo />}
                {item.tech.length > 0 && <p className="mt-3 text-[15px] text-slate-600">{item.tech.join(', ')}</p>}
                {item.link && <a href={item.link.href} className={`mt-2 inline-block text-[15px] ${textLink}`}>{item.link.label}</a>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
