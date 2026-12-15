'use client';

import { useState } from 'react';
import { search } from '../../data/search';
import { useWork } from '../WorkContext';

const SHOWN = 5;
const suggestions = [
  { label: 'Payments', query: 'payment' },
  { label: 'Kafka', query: 'Kafka' },
  { label: 'Foundry', query: 'Foundry' },
  { label: 'Japan', query: 'Japan' },
];

export function Finder() {
  const { reveal } = useWork();
  const [query, setQuery] = useState('');
  const results = search(query);
  const hidden = results.length - SHOWN;

  return (
    <div className="mt-7 max-w-[620px]">
      <label htmlFor="finder" className="mb-2 block font-semibold">Find something in my work</label>
      <input
        id="finder"
        type="search"
        autoComplete="off"
        placeholder="A skill, company or country"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="min-h-[52px] w-full rounded-[10px] border border-slate-600 bg-slate-900 px-4 text-[17px] text-white placeholder:text-slate-400"
      />
      <div className="mt-2 flex flex-wrap items-center gap-x-4 text-slate-400">
        <span>Try</span>
        {suggestions.map((item) => (
          <button key={item.label} type="button" onClick={() => setQuery(item.query)} className="min-h-10 text-teal-300 underline underline-offset-4">
            {item.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-2">
        {results.slice(0, SHOWN).map((entry) => (
          <button key={entry.key} type="button" onClick={() => reveal(entry)} className="group block w-full border-t border-slate-800 py-2.5 text-left">
            <span className="font-semibold group-hover:underline">{entry.title}</span>
            <span className="block text-[15px] font-normal text-slate-400">{entry.source}, {entry.detail}</span>
          </button>
        ))}
        {hidden > 0 && <p className="border-t border-slate-800 py-2.5 text-[15px] text-slate-400">and {hidden} more. Add a word to narrow it.</p>}
        {results.length === 0 && query.trim().length > 1 && (
          <p className="text-slate-300">Nothing matches that. Try a skill such as Kafka, or a country.</p>
        )}
      </div>
    </div>
  );
}
