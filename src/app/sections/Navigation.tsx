'use client';

import { useEffect, useRef, useState } from 'react';
import { navigation } from '../../data/navigation';
import { profile } from '../../data/profile';

const headerLinks = [
  { label: 'Featured', href: '#featured' },
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-[62px] max-w-[1180px] items-center gap-3 px-4 text-[15px] sm:gap-5 sm:px-8 sm:text-base">
        <a href="#top" className="mr-auto font-semibold leading-tight">{profile.name}</a>
        <nav aria-label="Links" className="flex gap-3 sm:gap-5">
          {headerLinks.map((link) => (
            <a key={link.label} href={link.href} className="py-2.5 text-slate-600 hover:text-indigo-700">{link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/** Marks the section being read: the last one whose top has passed under the header. */
function useCurrentSection() {
  const [current, setCurrent] = useState(navigation[0].id);
  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = navigation.filter((item) => (document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity) < 180);
      setCurrent((atEnd ? navigation.at(-1) : passed.at(-1) ?? navigation[0])!.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return current;
}

export function SectionNav() {
  const current = useCurrentSection();
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>('[aria-current]');
    if (nav.current && link) nav.current.scrollLeft = link.offsetLeft - nav.current.offsetLeft;
  }, [current]);

  return (
    <nav
      ref={nav}
      aria-label="Sections"
      className="sticky top-[62px] z-40 flex gap-5 overflow-x-auto border-b border-slate-200 bg-white py-1 min-[861px]:z-0 min-[861px]:grid min-[861px]:gap-0 min-[861px]:self-start min-[861px]:border-0 min-[861px]:py-14"
    >
      {navigation.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-current={item.id === current ? 'location' : undefined}
          className="shrink-0 py-2.5 text-slate-600 hover:text-slate-900 aria-[current]:font-semibold aria-[current]:text-slate-900 min-[861px]:py-[7px]"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
