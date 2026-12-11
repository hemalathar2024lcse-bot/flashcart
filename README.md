# FlashCart – frontend

Flipkart-style storefront with a scenario prompt on top. Type something like
"Going to a friend's birthday party tonight, budget ₹3000, I'm a girl" and FlashCart builds
a full set (outfit, footwear, accessories, fragrance, bag) that stays within the budget.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Structure

```
src/
  App.tsx                    page layout and state
  types.ts                   Product, Scenario, Bundle types
  data/products.ts           mock catalogue (swap for an API call)
  lib/parsePrompt.ts         pulls budget, occasion, audience out of the text
  lib/occasions.ts           occasion keywords and budget split per slot
  lib/recommend.ts           builds the in-budget bundle (swap for backend / LLM)
  hooks/useCart.ts           cart state saved in localStorage
  components/                Header, ScenarioPrompt, ScenarioSummary, BundleView,
                             ProductCard, CartDrawer
```

## Connecting your backend

- Products: replace `products` in `src/data/products.ts` with data from your API.
  Set `image` on a product to show a real photo instead of the emoji tile.
- Smarter prompts: keep `buildBundle(scenario)` as the interface and replace its body with a
  call to your backend or an LLM that returns `{ lines: [{ slot, pickId, options }] }`.
- Checkout: `CartDrawer.tsx` has a placeholder button for your order API.
