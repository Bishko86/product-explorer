# Live-coding task: Product Explorer

The UI of this app is **already implemented**. Your job is the data layer:
fetch data from a public API and prepare it for the UI.

## Where you work

> **Implement your changes only in `src/app/api/products-api.ts`.**
>
> Everything else (`src/app/ui/`, `src/app/app.ts`, templates, styles) is ready
> and should not be modified. The `Product` / `ProductStats` types in
> `src/app/api/product.model.ts` are the contract with the UI — don't change them.

You are **free to choose how you fetch data**: native `fetch()`, Angular
`HttpClient` (already provided in `app.config.ts`), or anything else you're
comfortable with. Angular experience is not required. The only rule: the
method signatures in `ProductsApi` must stay as they are (async methods
return Promises — if you use `HttpClient`, `firstValueFrom` from `rxjs`
converts an Observable to a Promise).

## How to run

```bash
npm install
npm start        # opens http://localhost:4200
```

The page reloads automatically when you save. Each section of the page shows
a ⚠ hint until the corresponding step is implemented, so you can complete the
steps one by one and watch the page light up.

## The API

[DummyJSON](https://dummyjson.com/docs/products) — free, no API key.

```
GET https://dummyjson.com/products?limit=100&delay=1000
```

Response shape (trimmed):

```json
{
  "products": [
    {
      "id": 1,
      "title": "Essence Mascara Lash Princess",
      "category": "beauty",
      "price": 9.99,
      "rating": 4.94,
      "brand": "Essence",
      "thumbnail": "https://...",
      "...": "more fields you may ignore"
    }
  ],
  "total": 194,
  "skip": 0,
  "limit": 100
}
```

The `delay=1000` parameter makes the API respond after 1 second — keep it,
it makes the loading state visible.

## Steps

### Step 1 — Load products

Implement `loadProducts()`: request the endpoint above and resolve with the
list of products. If the request fails (network error or non-2xx status),
the promise must reject so the UI can show its error state.

### Step 2 — Unique categories

Implement `getCategories(products)`: every category present in the list,
**without duplicates**, sorted alphabetically. Derive it from the data you
already have — don't call another endpoint.

### Step 3 — Filtering

Implement `filterProducts(products, search, category)`: return the products
matching **both** conditions:

- title contains `search`, case-insensitive (empty string matches everything);
- product belongs to `category` (`null` means all categories).

### Step 4 — Statistics

Implement `getStats(products)` for the currently visible products:

- `count` — how many products;
- `averagePrice` — average price rounded to 2 decimals (`0` for an empty list);
- `topRated` — title of the product with the highest rating (`null` for an empty list).

### Bonus (if time allows)

- **Caching:** pressing "Reload" currently re-fetches everything. Make
  `loadProducts()` fetch only once and reuse the result on later calls.
- Discussion: what would you change to make this production-ready?

## Rules

- Googling and reading documentation is fine; AI assistants are not, for this exercise.
- Think out loud — how you approach the problem matters as much as the result.
- Ask questions whenever anything is unclear.
