import { useMemo, useState } from 'react';
import type { Bundle, BundleLine, Product } from '../types';
import { OCCASIONS } from '../lib/occasions';
import { discountPct, formatINR } from '../lib/format';
import ProductCard from './ProductCard';

interface Props {
  bundle: Bundle;
  qtyOf: (id: string) => number;
  onAdd: (p: Product) => void;
  onAddAll: (list: Product[]) => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (p: Product) => void;
}

export default function BundleView({
  bundle,
  qtyOf,
  onAdd,
  onAddAll,
  isFavorite,
  onToggleFavorite,
}: Props) {
  const { budget, lines, extras, occasion } = bundle;
  const [picks, setPicks] = useState<Record<string, string | null>>(() =>
    Object.fromEntries(lines.map((l) => [l.slot.key, l.pickId]))
  );
  const findProduct = (id: string | null) =>
    id ? lines.flatMap((line) => line.options).find((product) => product.id === id) ?? null : null;

  const picked = useMemo(
    () =>
      lines.map((l) => ({ line: l, product: findProduct(picks[l.slot.key] ?? null) })),
    [lines, picks]
  );
  const total = picked.reduce((s, x) => s + (x.product?.price ?? 0), 0);
  const saved = picked.reduce((s, x) => s + (x.product ? x.product.mrp - x.product.price : 0), 0);
  const left = budget - total;
  const chosen = picked.map((x) => x.product).filter((p): p is Product => p !== null);

  /** Options that can replace this line's pick without breaking the budget. */
  const eligible = (line: BundleLine) => {
    const current = findProduct(picks[line.slot.key] ?? null);
    const takenElsewhere = new Set(
      Object.entries(picks)
        .filter(([k, v]) => k !== line.slot.key && v)
        .map(([, v]) => v as string)
    );
    return line.options.filter(
      (o) =>
        o.id !== current?.id &&
        !takenElsewhere.has(o.id) &&
        total - (current?.price ?? 0) + o.price <= budget
    );
  };

  const swap = (line: BundleLine) => {
    const list = eligible(line);
    if (!list.length) return;
    const current = findProduct(picks[line.slot.key] ?? null);
    const idx = current ? line.options.findIndex((o) => o.id === current.id) : -1;
    const next = list.find((o) => line.options.indexOf(o) > idx) ?? list[0];
    setPicks((prev) => ({ ...prev, [line.slot.key]: next.id }));
  };

  const cfg = OCCASIONS[occasion];

  return (
    <div className="bundle">
      <div className="bundle__head">
        <div>
          <h2 className="h2">
            {cfg.label} set under {formatINR(budget)}
          </h2>
          <p className="muted">
            {chosen.length} items · you save {formatINR(saved)} on MRP
          </p>
        </div>
        <button
          className="btn btn--primary"
          disabled={!chosen.length}
          onClick={() => onAddAll(chosen)}
        >
          Add all to cart · {formatINR(total)}
        </button>
      </div>

      <div className="meter" role="img" aria-label={`${formatINR(total)} of ${formatINR(budget)} used`}>
        <div className="meter__bar">
          {picked.map(({ line, product }, i) =>
            product ? (
              <span
                key={line.slot.key}
                className="meter__seg"
                style={{ width: `${(product.price / budget) * 100}%`, background: SEG[i % SEG.length] }}
                title={`${line.slot.label}: ${formatINR(product.price)}`}
              />
            ) : null
          )}
        </div>
        <div className="meter__legend">
          <span>
            <strong>{formatINR(total)}</strong> spent
          </span>
          <span className={left >= 0 ? 'ok' : 'bad'}>
            {left >= 0 ? `${formatINR(left)} left` : `${formatINR(-left)} over`}
          </span>
        </div>
      </div>

      <ol className="lines">
        {picked.map(({ line, product }, i) => {
          const options = eligible(line);
          return (
            <li className="line" key={line.slot.key}>
              <div className="line__slot">
                <span className="dot" style={{ background: SEG[i % SEG.length] }} aria-hidden="true" />
                <div>
                  <p className="line__label">{line.slot.label}</p>
                  <p className="muted small">Plan up to {formatINR(line.allotted)}</p>
                </div>
              </div>

              {product ? (
                <div className="line__item">
                  <div className="line__thumb" style={{ background: product.tint }}>
                    {product.image ? <img src={product.image} alt="" /> : (
                      <span aria-hidden="true">{product.category.slice(0, 1).toUpperCase()}</span>
                    )}
                  </div>
                  <div className="line__info">
                    <p className="card__brand">{product.brand}</p>
                    <p className="line__name">{product.name}</p>
                    <p className="card__price">
                      <strong>{formatINR(product.price)}</strong>
                      <s className="muted">{formatINR(product.mrp)}</s>
                      <span className="off">{discountPct(product.mrp, product.price)}% off</span>
                    </p>
                  </div>
                </div>
              ) : (
                <p className="line__empty muted">
                  {line.options.length
                    ? 'Skipped to keep the set within budget.'
                    : `Nothing in this category fits ${formatINR(line.allotted)}.`}
                </p>
              )}

              <div className="line__actions">
                {product && (
                  <button className="btn btn--ghost" onClick={() => onAdd(product)}>
                    {qtyOf(product.id) > 0 ? `In cart (${qtyOf(product.id)})` : 'Add'}
                  </button>
                )}
                <button className="btn btn--text" disabled={!options.length} onClick={() => swap(line)}>
                  {product ? 'Swap' : 'Add an item'}
                  {options.length > 0 && <span className="muted"> ({options.length})</span>}
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      {extras.length > 0 && (
        <div className="extras">
          <h3 className="h3">More that fit this plan</h3>
          <div className="grid">
            {extras.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                qty={qtyOf(p.id)}
                onAdd={onAdd}
                isFavorite={isFavorite(p.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const SEG = ['#17143F', '#FF4F6D', '#0E9F6E', '#F5A400', '#5B5BD6', '#14A3C7'];
