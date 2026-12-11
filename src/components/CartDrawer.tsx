import { useEffect, useState } from 'react';
import type { CartItem } from '../hooks/useCart';
import { formatINR } from '../lib/format';

interface Props {
  open: boolean;
  items: CartItem[];
  total: number;
  onClose: () => void;
  onQty: (id: string, qty: number) => void;
  onClear: () => void;
}

export default function CartDrawer({ open, items, total, onClose, onQty, onClear }: Props) {
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      <div className={open ? 'scrim is-open' : 'scrim'} onClick={onClose} aria-hidden="true" />
      <aside
        className={open ? 'drawer is-open' : 'drawer'}
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        aria-hidden={!open}
      >
        <div className="drawer__head">
          <h2 className="h2">Your cart</h2>
          <button className="btn btn--text" onClick={onClose}>
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <p className="muted drawer__empty">
            Your cart is empty. Describe your plan above and add the set it builds.
          </p>
        ) : (
          <ul className="drawer__list">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="drawer__item">
                <div className="line__thumb" style={{ background: product.tint }}>
                  {product.image ? <img src={product.image} alt="" /> : (
                    <span aria-hidden="true">{product.category.slice(0, 1).toUpperCase()}</span>
                  )}
                </div>
                <div className="drawer__info">
                  <p className="line__name">{product.name}</p>
                  <p className="muted small">{product.brand}</p>
                  <p>
                    <strong>{formatINR(product.price * qty)}</strong>
                  </p>
                </div>
                <div className="stepper" role="group" aria-label={`Quantity of ${product.name}`}>
                  <button onClick={() => onQty(product.id, qty - 1)} aria-label="Decrease">
                    −
                  </button>
                  <span>{qty}</span>
                  <button onClick={() => onQty(product.id, qty + 1)} aria-label="Increase">
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div className="drawer__foot">
            <p className="drawer__total">
              <span>Total</span>
              <strong>{formatINR(total)}</strong>
            </p>
            <button
              className="btn btn--primary btn--block"
              onClick={() => setNote('Checkout isn’t connected yet. Hook it to your backend order API.')}
            >
              Proceed to checkout
            </button>
            <button className="btn btn--text btn--block" onClick={onClear}>
              Empty cart
            </button>
            {note && <p className="muted small">{note}</p>}
          </div>
        )}
      </aside>
    </>
  );
}
