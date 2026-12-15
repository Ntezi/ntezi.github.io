import { profile } from '../../data/profile';
import { Finder } from '../components/Finder';

export function Hero() {
  return (
    <section id="top" className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-[1180px] items-center gap-8 px-4 py-10 sm:px-8 sm:py-16 md:grid-cols-[minmax(0,1.5fr)_minmax(0,300px)] lg:gap-20">
        <div>
          <h1 className="text-balance text-[34px] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]">
            {profile.headline}. <span className="text-teal-300">{profile.focus}.</span>
          </h1>
          <p className="mt-4 max-w-[58ch] text-lg text-slate-300">{profile.tagline}</p>
          <Finder />
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href="#experience" className="inline-flex min-h-[46px] items-center rounded-lg bg-teal-300 px-5 font-semibold text-slate-950 hover:bg-teal-200">See my experience</a>
            <a href={profile.resume} download="Marius_Ngaboyamahina_CV.pdf" className="inline-flex min-h-[46px] items-center rounded-lg border border-slate-600 px-5 hover:bg-slate-800">Download CV</a>
          </div>
        </div>
        <figure className="order-first flex items-center gap-4 md:order-none md:block">
          <img src="/assets/profile-img.jpg" alt={profile.name} width={480} height={560} fetchPriority="high" className="size-24 rounded-2xl object-cover md:aspect-[6/7] md:h-auto md:w-full" />
          <figcaption className="text-[15px] text-slate-400 md:mt-3">{profile.location}</figcaption>
        </figure>
      </div>
    </section>
  );
}
