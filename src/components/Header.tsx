import type { FormEvent } from 'react';

interface Props {
  query: string;
  onQuery: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ query, onQuery, cartCount, onOpenCart }: Props) {
  const submit = (e: FormEvent) => {
    e.preventDefault();
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="header">
      <div className="header__inner">
        <a className="logo" href="#top" aria-label="FlashCart home">
          <span className="logo__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-5.7L13.5 2Z" fill="currentColor" />
            </svg>
          </span>
          FlashCart
        </a>

        <form className="search" role="search" onSubmit={submit}>
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search shoes, kurtas, earbuds…"
            aria-label="Search products"
          />
        </form>

        <button className="cart-btn" onClick={onOpenCart} aria-label={`Open cart, ${cartCount} items`}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M3 4h2l2.4 11h10.2L20 7H6.2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Cart
          {cartCount > 0 && <span className="cart-btn__count">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}
