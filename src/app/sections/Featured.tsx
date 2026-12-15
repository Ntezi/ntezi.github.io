import { foundryLearn, foundryPractice } from '../../data/featured';
import { Section, textLink } from '../components/Section';

const card = 'scroll-mt-32 rounded-xl min-[861px]:scroll-mt-20 border border-slate-200 p-6';

export function Featured() {
  return (
    <Section id="featured" title="Featured">
      <p className="mb-5 text-slate-600">Two sites I built while learning Palantir Foundry, open to anyone.</p>
      <div className="space-y-5">
        <article id={foundryLearn.id} tabIndex={-1} className={card}>
          <h3 className="text-[17px] font-semibold">{foundryLearn.title}</h3>
          <p className="mt-1.5 max-w-[70ch] text-slate-600">{foundryLearn.description}</p>
          <ul className="my-4 divide-y divide-slate-200 border-y border-slate-200">
            {foundryLearn.areas.map((area) => (
              <li key={area.name} className="flex justify-between gap-4 py-2">
                {area.name}<span className="text-slate-600">{area.notes} notes</span>
              </li>
            ))}
          </ul>
          <a href={foundryLearn.href} className={textLink}>{foundryLearn.linkLabel}</a>
        </article>
        <article id={foundryPractice.id} tabIndex={-1} className={card}>
          <h3 className="text-[17px] font-semibold">{foundryPractice.title}</h3>
          <p className="mb-3.5 mt-1.5 max-w-[70ch] text-slate-600">{foundryPractice.description}</p>
          <a href={foundryPractice.href} className={textLink}>{foundryPractice.linkLabel}</a>
        </article>
      </div>
    </Section>
  );
}
