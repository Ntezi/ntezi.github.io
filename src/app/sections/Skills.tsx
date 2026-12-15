'use client';

import { useState } from 'react';
import { entriesForSkill } from '../../data/search';
import { skillGroups } from '../../data/skills';
import { Section, chip } from '../components/Section';
import { useWork } from '../WorkContext';

export function Skills() {
  const { reveal } = useWork();
  const [group, setGroup] = useState(skillGroups[0]);
  const [skill, setSkill] = useState('Go');
  const entries = entriesForSkill(skill);

  return (
    <Section id="skills" title="Skills">
      <p className="text-slate-600">Choose a skill to see where I used it.</p>
      <div className="mb-4 mt-2 flex flex-wrap gap-x-5 border-b border-slate-200">
        {skillGroups.map((item) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={item === group}
            onClick={() => { setGroup(item); setSkill(item.skills[0]); }}
            className="border-b-2 border-transparent py-2.5 font-normal text-slate-600 aria-pressed:border-slate-900 aria-pressed:font-semibold aria-pressed:text-slate-900"
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((item) => (
          <button key={item} type="button" aria-pressed={item === skill} onClick={() => setSkill(item)} className={chip(item === skill)}>{item}</button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 min-h-16">
        <p><span className="font-semibold">{skill}</span> in {entries.length} {entries.length === 1 ? 'place' : 'places'}</p>
        {entries.map((entry) => (
          <button key={entry.key} type="button" onClick={() => reveal(entry)} className="block py-1.5 text-left font-normal text-indigo-700 hover:underline">
            {entry.title}, {entry.source}
          </button>
        ))}
      </div>
    </Section>
  );
}
