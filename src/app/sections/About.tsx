import { profile } from '../../data/profile';
import { Section } from '../components/Section';

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[70ch] space-y-3.5">
        {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Section>
  );
}
