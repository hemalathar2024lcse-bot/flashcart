import type { AudiencePref, OccasionKey, Scenario } from '../types';
import { OCCASIONS, OCCASION_ORDER } from '../lib/occasions';
import { formatINR } from '../lib/format';

interface Props {
  scenario: Scenario;
  onChange: (s: Scenario) => void;
  onClear: () => void;
}

const QUICK = [1000, 2000, 3000, 5000, 10000];
const AUDIENCES: { v: AudiencePref; label: string }[] = [
  { v: 'any', label: 'Anyone' },
  { v: 'women', label: 'Women' },
  { v: 'men', label: 'Men' },
];

export default function ScenarioSummary({ scenario, onChange, onClear }: Props) {
  const { budget, occasion, audience } = scenario;

  return (
    <div className="summary">
      <div className="summary__row">
        <p className="summary__title">What we understood</p>
        <button className="btn btn--text" onClick={onClear}>
          Clear
        </button>
      </div>

      <div className="summary__fields">
        <label className="field">
          <span>Budget (₹)</span>
          <input
            type="number"
            min={100}
            step={100}
            inputMode="numeric"
            value={budget ?? ''}
            placeholder="e.g. 3000"
            onChange={(e) => {
              const v = parseInt(e.target.value, 10);
              onChange({ ...scenario, budget: Number.isFinite(v) && v > 0 ? v : null });
            }}
          />
        </label>

        <label className="field">
          <span>Occasion</span>
          <select
            value={occasion ?? ''}
            onChange={(e) =>
              onChange({ ...scenario, occasion: (e.target.value || null) as OccasionKey | null })
            }
          >
            <option value="">Pick one…</option>
            {OCCASION_ORDER.map((k) => (
              <option key={k} value={k}>
                {OCCASIONS[k].label}
              </option>
            ))}
          </select>
        </label>

        <div className="field" role="group" aria-label="Shopping for">
          <span>Shopping for</span>
          <div className="seg">
            {AUDIENCES.map((a) => (
              <button
                key={a.v}
                type="button"
                className={audience === a.v ? 'seg__btn is-on' : 'seg__btn'}
                aria-pressed={audience === a.v}
                onClick={() => onChange({ ...scenario, audience: a.v })}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {(!budget || !occasion) && (
        <div className="summary__hint">
          <p>
            {!budget && !occasion
              ? 'We couldn’t find a budget or an occasion in your message. Set them here.'
              : !budget
                ? 'We couldn’t find a budget in your message. Pick one:'
                : 'We couldn’t tell what the plan is. Choose an occasion above.'}
          </p>
          {!budget && (
            <div className="summary__quick">
              {QUICK.map((q) => (
                <button key={q} className="chip" onClick={() => onChange({ ...scenario, budget: q })}>
                  {formatINR(q)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
