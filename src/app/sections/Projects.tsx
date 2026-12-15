'use client';

import { projects } from '../../data/projects';
import { Section, textLink } from '../components/Section';
import { useWork } from '../WorkContext';

export function Projects() {
  const { open, toggle } = useWork();
  return (
    <Section id="projects" title="Projects">
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {projects.map((project) => {
          const isOpen = open.has(project.id);
          return (
            <div key={project.id} id={`project-${project.id}`} className="scroll-mt-32 min-[861px]:scroll-mt-20">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`project-${project.id}-panel`}
                  onClick={() => toggle(project.id)}
                  className="group grid w-full grid-cols-[minmax(0,1fr)_20px] gap-x-5 py-4 text-left sm:grid-cols-[minmax(0,1fr)_auto_20px]"
                >
                  <span className="text-[17px] font-semibold leading-snug group-hover:text-indigo-700">{project.title}</span>
                  <span className="row-start-2 text-[15px] font-normal text-slate-600 sm:row-start-auto">{project.period}</span>
                  <span aria-hidden="true" className="col-start-2 row-start-1 text-[22px] font-normal leading-none text-slate-600 sm:col-start-3">{isOpen ? '–' : '+'}</span>
                  <span className="col-start-1 text-[15px] font-normal text-slate-600">{project.context}</span>
                </button>
              </h3>
              <div id={`project-${project.id}-panel`} hidden={!isOpen} className="max-w-[70ch] space-y-2.5 pb-6">
                <p>{project.description}</p>
                {project.link && <p><a href={project.link.href} className={textLink}>{project.link.label}</a></p>}
                <p className="text-[15px] text-slate-600">{project.tech.join(', ')}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
