import { products } from '../data/products';
import type { AudiencePref, Bundle, BundleLine, OccasionKey, Product, Scenario, Slot } from '../types';
import { OCCASIONS } from './occasions';

const fits = (p: Product, aud: AudiencePref) =>
  aud === 'any' || p.audience === 'unisex' || p.audience === aud;

const discount = (p: Product) => (p.mrp - p.price) / p.mrp;

/** Higher is better. Swap this out for a call to your backend / LLM later. */
function score(p: Product, occasion: OccasionKey, target: number): number {
  const tagHit = p.tags.includes(occasion) ? 3 : 0;
  const closeness = 1 - Math.min(1, Math.abs(p.price - target * 0.85) / Math.max(target, 1));
  return tagHit + p.rating * 0.5 + discount(p) * 2 + closeness * 1.5;
}

export function buildBundle(sc: Scenario): Bundle | null {
  if (!sc.budget || !sc.occasion) return null;
  const { budget, occasion } = sc;
  const slots = OCCASIONS[occasion].slots;
  let aud: AudiencePref = sc.audience;

  const poolFor = (slot: Slot, a: AudiencePref, used: Set<string>) =>
    products.filter(
      (p) =>
        p.category === slot.category &&
        p.tags.includes(occasion) &&
        !used.has(p.id) &&
        fits(p, a)
    );
  const minPrice = (list: Product[]) => (list.length ? Math.min(...list.map((p) => p.price)) : 0);

  // Drop trailing slots until the cheapest possible set fits the budget.
  const active = [...slots];
  const none = new Set<string>();
  while (
    active.length > 1 &&
    active.reduce((sum, sl) => sum + minPrice(poolFor(sl, aud, none)), 0) > budget
  ) {
    active.pop();
  }

  const used = new Set<string>();
  let spent = 0;
  const lines: BundleLine[] = slots.map((slot) => {
    const allotted = Math.round(budget * slot.share);
    const idx = active.indexOf(slot);
    if (idx === -1) return { slot, allotted, options: [], pickId: null };

    const reserve = active
      .slice(idx + 1)
      .reduce((sum, sl) => sum + minPrice(poolFor(sl, aud, used)), 0);
    const cap = Math.min(budget - spent - reserve, allotted * 2.2);
    const options = poolFor(slot, aud, used)
      .filter((p) => p.price <= cap)
      .sort((a, b) => score(b, occasion, allotted) - score(a, occasion, allotted));
    const pick = options[0] ?? null;
    if (pick) {
      used.add(pick.id);
      spent += pick.price;
      if (aud === 'any' && pick.audience !== 'unisex') aud = pick.audience;
    }
    return { slot, allotted, options, pickId: pick?.id ?? null };
  });

  const byId = (id: string | null) => products.find((p) => p.id === id) ?? null;
  const total = () => lines.reduce((sum, l) => sum + (byId(l.pickId)?.price ?? 0), 0);

  // Trim: swap the priciest pick for a cheaper option until we fit, else drop the last slot.
  let guard = 60;
  while (total() > budget && guard-- > 0) {
    const picked = lines
      .map((l) => ({ l, cur: byId(l.pickId) }))
      .filter((x): x is { l: BundleLine; cur: Product } => x.cur !== null)
      .sort((a, b) => b.cur.price - a.cur.price);
    let changed = false;
    for (const { l, cur } of picked) {
      const cheaper = l.options.find((o) => o.price < cur.price);
      if (cheaper) {
        l.pickId = cheaper.id;
        changed = true;
        break;
      }
    }
    if (!changed) {
      const last = [...lines].reverse().find((l) => l.pickId);
      if (!last) break;
      last.pickId = null;
    }
  }

  const chosen = new Set(lines.map((l) => l.pickId).filter(Boolean) as string[]);
  const extras = products
    .filter(
      (p) =>
        !chosen.has(p.id) &&
        p.tags.includes(occasion) &&
        fits(p, aud) &&
        p.price <= budget * 0.3
    )
    .sort((a, b) => score(b, occasion, budget * 0.15) - score(a, occasion, budget * 0.15))
    .slice(0, 8);

  return { budget, occasion, audience: aud, lines, extras };
}

export const findProduct = (id: string | null) => products.find((p) => p.id === id) ?? null;
