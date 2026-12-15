'use client';

import { useEffect, useRef, useState } from 'react';

type StepState = 'idle' | 'active' | 'done' | 'silent';
type Step = { hop: number; state: StepState; text: string };

const hops = ['Sender’s app', 'Sending bank', 'National switch', 'Receiving bank', 'Recipient'];
const STEP_MS = 2300;

const outbound: Step[] = [
  { hop: 0, state: 'active', text: 'The app attaches a unique reference, so a double tap can’t become two payments.' },
  { hop: 1, state: 'active', text: 'The sending bank checks the account and reserves the money.' },
  { hop: 2, state: 'active', text: 'A credit transfer message, pacs.008, goes to the switch, which routes it.' },
];

const answered: Step[] = [
  ...outbound,
  { hop: 3, state: 'done', text: 'The receiving bank accepts and reports back with pacs.002.' },
  { hop: 4, state: 'done', text: 'Done. Now try it with the receiving bank going silent.' },
];

const silent: Step[] = [
  ...outbound,
  { hop: 3, state: 'silent', text: 'No answer. Was the money credited or not? Sending again could pay twice, so the bank doesn’t.' },
  { hop: 2, state: 'active', text: 'It asks about the original payment instead, with pacs.028.' },
  { hop: 3, state: 'done', text: 'The reply: accepted the first time. Only the answer got lost.' },
  { hop: 4, state: 'done', text: 'Paid once, and only once.' },
];

const look: Record<StepState, string> = {
  idle: 'border-slate-300',
  active: 'border-teal-300 bg-teal-300',
  done: 'border-slate-900 bg-slate-900 text-white',
  silent: 'border-dashed border-slate-900 outline outline-1 outline-dashed outline-slate-900',
};

const allIdle = () => hops.map((): StepState => 'idle');

export function PaymentDemo() {
  const [states, setStates] = useState(allIdle);
  const [message, setMessage] = useState('A simplified transfer. No real money moves.');
  const [goesSilent, setGoesSilent] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const play = (steps: Step[], index: number) => {
    const step = steps[index];
    setStates((current) =>
      current.map((state, hop) => (hop === step.hop ? step.state : state === 'active' ? 'done' : state)),
    );
    setMessage(step.text);
    if (index + 1 < steps.length) timer.current = setTimeout(() => play(steps, index + 1), STEP_MS);
  };

  const send = () => {
    clearTimeout(timer.current);
    setStates(allIdle());
    play(goesSilent ? silent : answered, 0);
  };

  return (
    <div className="mt-4 rounded-xl border border-slate-200 p-4">
      <ol className="mb-3.5 grid gap-1.5 sm:grid-cols-5">
        {hops.map((hop, index) => (
          <li key={hop} className={`rounded-lg border p-2 text-sm leading-tight transition-colors sm:min-h-[54px] ${look[states[index]]}`}>
            {hop}
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="min-h-[52px]">{message}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={send} className="min-h-11 rounded-lg border border-slate-300 px-4 hover:border-slate-900">
          Send RWF 5,000
        </button>
        <label className="flex min-h-11 items-center gap-2 font-normal">
          <input type="checkbox" checked={goesSilent} onChange={(event) => setGoesSilent(event.target.checked)} className="size-5 accent-slate-900" />
          Receiving bank goes silent
        </label>
      </div>
    </div>
  );
}
