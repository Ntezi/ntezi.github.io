import type { ReactNode } from 'react';

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="py-11 min-[861px]:py-14">
      <h2 id={`${id}-title`} className="mb-5 text-[28px] font-bold leading-tight tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export const textLink = 'text-indigo-700 underline underline-offset-[3px] hover:text-indigo-900';

export function chip(active: boolean) {
  return `min-h-10 rounded-lg border px-3.5 py-1 transition-colors ${
    active ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white hover:border-slate-900'
  }`;
}
