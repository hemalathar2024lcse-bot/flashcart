import type { Product } from '../types';
import { discountPct, formatINR } from '../lib/format';

interface Props {
  product: Product;
  qty: number;
  onAdd: (p: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (p: Product) => void;
}

export default function ProductCard({ product, qty, onAdd, isFavorite, onToggleFavorite }: Props) {
  return (
    <article className={qty > 0 ? 'card is-in-cart' : 'card'}>
      <div className="card__tile" style={{ background: product.tint }}>
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <span className="card__placeholder" role="img" aria-label={product.name}>
            {product.category.slice(0, 1).toUpperCase()}
          </span>
        )}
        <span className="card__off">{discountPct(product.mrp, product.price)}% off</span>
        <button
          type="button"
          className={isFavorite ? 'card__favorite is-active' : 'card__favorite'}
          onClick={() => onToggleFavorite(product)}
          aria-label={isFavorite ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
          aria-pressed={isFavorite}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
              fill={isFavorite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="card__body">
        <p className="card__brand">{product.brand}</p>
        <h3 className="card__name">{product.name}</h3>
        <p className="card__meta">
          <span className="rating">{product.rating.toFixed(1)} ★</span>
          <span className="muted">({product.reviews.toLocaleString('en-IN')})</span>
        </p>
        <p className="card__price">
          <strong>{formatINR(product.price)}</strong>
          <s className="muted">{formatINR(product.mrp)}</s>
        </p>
        <button className="btn btn--ghost btn--block card__add" onClick={() => onAdd(product)}>
          {qty > 0 ? `In cart (${qty}) · add another` : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}
