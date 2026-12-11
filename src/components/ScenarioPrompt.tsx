import { useState } from 'react';
import type { FormEvent } from 'react';

const EXAMPLES = [
  "I'm going to a friend's birthday party tonight, budget ₹3000, I'm a girl",
  'Wedding this weekend, guy, I can spend 6k',
  'First day of college, under ₹4000',
  'Weekend trek to Munnar, budget ₹8000',
];

interface Props {
  onSubmit: (text: string) => void;
}

export default function ScenarioPrompt({ onSubmit }: Props) {
  const [text, setText] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) onSubmit(text.trim());
  };

  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <h1 className="hero__title">Where are you headed? We'll fill the cart.</h1>
        <p className="hero__sub">
          Describe your plan and your budget. FlashCart picks a full set that stays under it.
        </p>

        <form className="prompt" onSubmit={submit}>
          <label htmlFor="scenario" className="sr-only">
            Describe your plan and budget
          </label>
          <textarea
            id="scenario"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (text.trim()) onSubmit(text.trim());
              }
            }}
            placeholder="e.g. Going to a party tonight, budget ₹3000, I'm a girl"
          />
          <div className="prompt__bar">
            <div className="prompt__examples" aria-label="Examples">
              {EXAMPLES.map((ex) => (
                <button type="button" key={ex} className="chip" onClick={() => setText(ex)}>
                  {ex.length > 34 ? ex.slice(0, 32) + '…' : ex}
                </button>
              ))}
            </div>
            <button type="submit" className="btn btn--primary" disabled={!text.trim()}>
              Build my cart
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
