import { certifications, education, languages, organizations, publication } from '../../data/education';
import { Section, textLink } from '../components/Section';

const heading = 'text-[17px] font-semibold leading-snug';
const small = 'text-[15px] text-slate-600';

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {education.map((entry) => (
          <div key={entry.id} id={`education-${entry.id}`} tabIndex={-1} className="scroll-mt-32 min-[861px]:scroll-mt-20">
            <h3 className={heading}>{entry.institution}</h3>
            <p className={`mt-1 ${small}`}>{entry.degree}<br />{entry.period}<br />{entry.note}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" title="Licenses & certifications">
      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {certifications.map((cert) => (
          <li key={cert.id} id={`cert-${cert.id}`} tabIndex={-1} className="flex scroll-mt-32 justify-between gap-5 py-3 min-[861px]:scroll-mt-20">
            <div>
              <h3 className={heading}>{cert.name}</h3>
              <p className={small}>{cert.issuer}, {cert.date}</p>
            </div>
            {cert.url && <a href={cert.url} aria-label={`Show credential: ${cert.name}`} className={`shrink-0 text-[15px] ${textLink}`}>Show credential</a>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Publications() {
  return (
    <Section id="publications" title="Publications">
      <h3 className={heading}>{publication.title}</h3>
      <p className={small}>{publication.venue}</p>
      <p className="my-2 max-w-[70ch]">{publication.summary}</p>
      <a href={publication.url} className={textLink}>Show publication</a>
    </Section>
  );
}

export function Languages() {
  return (
    <Section id="languages" title="Languages and organizations">
      <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {[{ title: 'Languages', items: languages }, { title: 'Organizations', items: organizations }].map((group) => (
          <div key={group.title}>
            <h3 className={heading}>{group.title}</h3>
            <ul className={`mt-1 ${small}`}>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
