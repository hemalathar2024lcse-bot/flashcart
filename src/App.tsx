import { useEffect, useMemo, useRef, useState } from 'react';
import type { Category, Product, Scenario } from './types';
import { CATEGORY_LABELS } from './data/products';
import { getProducts } from './lib/api';
import { parseScenario } from './lib/parsePrompt';
import { buildBundle } from './lib/recommend';
import { useCart } from './hooks/useCart';
import Header from './components/Header';
import ScenarioPrompt from './components/ScenarioPrompt';
import ScenarioSummary from './components/ScenarioSummary';
import BundleView from './components/BundleView';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import LoginPage from './components/LoginPage';

type Sort = 'relevance' | 'low' | 'high' | 'rating';

export default function App() {
  const [entered, setEntered] = useState(
    () => sessionStorage.getItem('flashcart-entered') === 'true'
  );
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [sort, setSort] = useState<Sort>('relevance');
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [toast, setToast] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);
  const [productsRequest, setProductsRequest] = useState(0);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();
    setProductsLoading(true);
    setProductsError(null);
    getProducts(controller.signal)
      .then(setProducts)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setProductsError(
            error instanceof Error ? error.message : 'An unexpected error occurred.'
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setProductsLoading(false);
      });

    return () => controller.abort();
  }, [productsRequest]);

  const bundle = useMemo(
    () => (scenario && products.length ? buildBundle(scenario, products) : null),
    [scenario, products]
  );
  // Remount BundleView whenever the plan changes so swaps reset.
  const bundleKey = scenario
    ? `${scenario.budget}-${scenario.occasion}-${scenario.audience}`
    : 'none';

  const catalogue = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!favoritesOnly || favorites.has(p.id)) &&
        (!q || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q))
    );
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, query, category, sort, favoritesOnly, favorites]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const announce = (message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  };

  const addProduct = (product: Product) => {
    cart.add(product);
    announce(`${product.name} added to cart`);
  };

  const toggleFavorite = (product: Product) => {
    const removing = favorites.has(product.id);
    setFavorites((current) => {
      const next = new Set(current);
      if (removing) next.delete(product.id);
      else next.add(product.id);
      return next;
    });
    announce(
      removing
        ? `${product.name} removed from saved items`
        : `${product.name} saved for later`
    );
  };

  if (!entered) {
    return (
      <LoginPage
        onEnter={(name) => {
          sessionStorage.setItem('flashcart-entered', 'true');
          sessionStorage.setItem('flashcart-name', name);
          setEntered(true);
        }}
      />
    );
  }

  const runPrompt = (text: string) => {
    setScenario(parseScenario(text));
    setTimeout(
      () => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' }),
      50
    );
  };

  return (
    <>
      <Header
        query={query}
        onQuery={setQuery}
        cartCount={cart.count}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <ScenarioPrompt onSubmit={runPrompt} />

        {scenario && (
          <section className="section" id="results" aria-live="polite">
            <ScenarioSummary
              scenario={scenario}
              onChange={setScenario}
              onClear={() => setScenario(null)}
            />
            {bundle && (
              <BundleView
                key={bundleKey}
                bundle={bundle}
                qtyOf={cart.qtyOf}
                onAdd={addProduct}
                isFavorite={(id) => favorites.has(id)}
                onToggleFavorite={toggleFavorite}
                onAddAll={(list) => {
                  cart.ensure(list);
                  announce(`${list.length} items added to cart`);
                  setCartOpen(true);
                }}
              />
            )}
          </section>
        )}

        <section className="section" id="catalogue">
          <div className="catalogue__head">
            <h2 className="h2">Browse everything</h2>
            <label className="sort">
              <span className="sr-only">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="relevance">Sort: Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>

          <div className="cats" role="tablist" aria-label="Categories">
            {(['all', ...Object.keys(CATEGORY_LABELS)] as (Category | 'all')[]).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                className={category === c ? 'cat is-on' : 'cat'}
                onClick={() => setCategory(c)}
              >
                {c === 'all' ? 'All' : CATEGORY_LABELS[c]}
              </button>
            ))}
          </div>

          <div className="catalogue__tools">
            <button
              type="button"
              className={favoritesOnly ? 'saved-filter is-on' : 'saved-filter'}
              aria-pressed={favoritesOnly}
              onClick={() => setFavoritesOnly((value) => !value)}
            >
              <span aria-hidden="true">♥</span> Saved items
              <span className="saved-filter__count">{favorites.size}</span>
            </button>
            <p className="catalogue__count" aria-live="polite">
              Showing {catalogue.length} {catalogue.length === 1 ? 'item' : 'items'}
            </p>
          </div>

          {productsLoading ? (
            <p className="muted" role="status">Loading products from the backend…</p>
          ) : productsError ? (
            <div role="alert">
              <p className="muted">Could not load products: {productsError}</p>
              <button className="btn btn--ghost" onClick={() => setProductsRequest((n) => n + 1)}>
                Retry
              </button>
            </div>
          ) : catalogue.length ? (
            <div className="grid">
              {catalogue.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  qty={cart.qtyOf(p.id)}
                  onAdd={addProduct}
                  isFavorite={favorites.has(p.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : (
            <p className="muted">
              {favoritesOnly && favorites.size === 0
                ? 'No saved items yet. Tap the heart on a product to save it here.'
                : `No products match “${query}”. Try a different word or clear the category filter.`}
            </p>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>FlashCart · connected to the Spring Boot product API</p>
      </footer>

      <CartDrawer
        open={cartOpen}
        items={cart.items}
        total={cart.total}
        onClose={() => setCartOpen(false)}
        onQty={cart.setQty}
        onClear={cart.clear}
      />
      <div className={toast ? 'toast is-visible' : 'toast'} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
