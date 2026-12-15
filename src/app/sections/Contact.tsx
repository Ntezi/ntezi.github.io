import { profile } from '../../data/profile';

const button = 'inline-flex min-h-[46px] items-center rounded-lg px-5';

export function Contact() {
  return (
    <footer id="contact" className="scroll-mt-[62px] bg-slate-950 py-10 text-slate-300">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
        <h2 className="text-[28px] font-bold leading-tight text-white">Contact</h2>
        <p className="mt-2">Tell me what you are trying to make easier.</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a href={`mailto:${profile.email}`} className={`${button} bg-teal-300 font-semibold text-slate-950 hover:bg-teal-200`}>{profile.email}</a>
          <a href={profile.linkedin} className={`${button} border border-slate-600 hover:bg-slate-800`}>LinkedIn</a>
          <a href={profile.github} className={`${button} border border-slate-600 hover:bg-slate-800`}>GitHub</a>
        </div>
      </div>
    </footer>
  );
}
