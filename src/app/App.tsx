import { site } from '../data/site';
import { WorkProvider } from './WorkContext';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Certifications, Education, Languages, Publications } from './sections/Education';
import { Experience } from './sections/Experience';
import { Featured } from './sections/Featured';
import { Header, SectionNav } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Research } from './sections/Research';
import { Services } from './sections/Services';
import { Skills } from './sections/Skills';

export default function App() {
  return (
    <WorkProvider>
      <div className="min-h-screen bg-white text-slate-900">
        <Header />
        <main id="main-content">
          <Hero />
          <div className="mx-auto grid max-w-[1180px] px-4 sm:px-8 min-[861px]:grid-cols-[170px_minmax(0,1fr)] min-[861px]:gap-x-12 lg:gap-x-20">
            <SectionNav />
            <div className="min-w-0 divide-y divide-slate-200">
              <About />
              <Experience />
              <Services />
              <Projects />
              {site.features.showResearch && <Research />}
              <Education />
              <Certifications />
              <Skills />
              <Publications />
              <Languages />
              <Featured />
            </div>
          </div>
        </main>
        <Contact />
      </div>
    </WorkProvider>
  );
}
