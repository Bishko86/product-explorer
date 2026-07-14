# Interviewer guide — Product Explorer

> ⚠ **Do not share this file with candidates.** Keep the repo private and share
> a `candidate` branch that has this file removed (see "Sharing" below).

**Format:** ~45 min live coding, frontend part of a fullstack interview.
**Focus:** working with an API and manipulating data — *not* Angular knowledge.
The whole UI is pre-built; the candidate only implements
`src/app/api/products-api.ts` and may use `fetch`, `HttpClient`, or anything else.
Candidates without Angular experience are on equal footing.

## Timeline

| Time | Activity |
|---|---|
| 0–5 min | Intro, open project, walk through TASK.md, state the rules (docs/Google OK, AI assistants off) |
| 5–15 min | Step 1 — fetch & map |
| 15–22 min | Step 2 — unique categories |
| 22–32 min | Step 3 — combined filtering |
| 32–38 min | Step 4 — statistics |
| 38–45 min | Bonus (caching) and/or production-readiness discussion |

Reveal steps one at a time if you prefer more control; TASK.md lists them all,
which also works — candidates who read ahead and plan get credit for it.

## What each step tests

- **Step 1 (async):** reading an API contract (the response is `{products: [...]}`,
  not a bare array — do they check before coding?), typing the response,
  rejecting on non-2xx (`fetch` does **not** reject on 404/500 — do they check
  `res.ok`? HttpClient users get this for free — do they know that?).
- **Step 2 (unique):** `Set` / `reduce` fluency, deriving data instead of re-fetching.
- **Step 3 (filter):** combining predicates, case-insensitivity, handling the
  empty-search and null-category edge cases.
- **Step 4 (aggregate):** `reduce`/`Math.max`, division-by-zero guard for the
  empty list, rounding (`Math.round(x * 100) / 100` vs `toFixed` returning a string).
- **Bonus (caching):** do they cache the **promise** (correct — concurrent calls
  share one request) or the **result** with a boolean flag (still fine, discuss races)?

## Reference solution

```ts
import { Injectable } from '@angular/core';
import { Product, ProductStats } from './product.model';

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({ providedIn: 'root' })
export class ProductsApi {
  private cache?: Promise<Product[]>; // bonus

  loadProducts(): Promise<Product[]> {
    this.cache ??= this.fetchProducts(); // bonus; without it, just return fetchProducts()
    return this.cache;
  }

  private async fetchProducts(): Promise<Product[]> {
    const res = await fetch('https://dummyjson.com/products?limit=100&delay=1000');
    if (!res.ok) {
      this.cache = undefined; // don't cache failures
      throw new Error(`Request failed with status ${res.status}`);
    }
    const data: ProductsResponse = await res.json();
    return data.products;
  }

  getCategories(products: Product[]): string[] {
    return [...new Set(products.map((p) => p.category))].sort();
  }

  filterProducts(products: Product[], search: string, category: string | null): Product[] {
    const query = search.trim().toLowerCase();
    return products.filter(
      (p) =>
        (query === '' || p.title.toLowerCase().includes(query)) &&
        (category === null || p.category === category),
    );
  }

  getStats(products: Product[]): ProductStats {
    if (products.length === 0) {
      return { count: 0, averagePrice: 0, topRated: null };
    }
    const total = products.reduce((sum, p) => sum + p.price, 0);
    const top = products.reduce((best, p) => (p.rating > best.rating ? p : best));
    return {
      count: products.length,
      averagePrice: Math.round((total / products.length) * 100) / 100,
      topRated: top.title,
    };
  }
}
```

Equally valid with `HttpClient`:

```ts
private readonly http = inject(HttpClient);

loadProducts(): Promise<Product[]> {
  return firstValueFrom(
    this.http
      .get<ProductsResponse>('https://dummyjson.com/products?limit=100&delay=1000')
      .pipe(map((res) => res.products)),
  );
}
```

## Rubric (score each 0–2: not done / done with help / done cleanly)

| Criterion | Notes |
|---|---|
| Step 1: fetch, map nested response, error path | must check `res.ok` with fetch |
| Step 2: unique + sorted | `Set` or equivalent, no re-fetch |
| Step 3: combined filter, case-insensitive | edge cases handled |
| Step 4: aggregates | empty-list guard, correct rounding |
| Typing | types the response shape; no gratuitous `any` |
| Communication | thinks out loud, asks clarifying questions |
| Bonus: caching | caches promise, understands why |

**Middle-level bar:** steps 1–3 clean, step 4 mostly done, communicates well.
**Strong signal:** checks `res.ok` unprompted, asks about edge cases, gets to the bonus.
**Red flags:** codes against an imagined response shape without looking at the
real one; `any` everywhere; silent for 10+ minutes; edits the UI layer despite
the instructions.

## Good follow-up questions

- "`fetch` resolved fine on a 500 — why did your error state not show?" (if they missed `res.ok`)
- "Two components call `loadProducts()` at the same moment — how many HTTP requests happen with your cache?"
- "How would you debounce the search if filtering happened server-side?" (expect: timer/`debounceTime` + cancelling stale requests / `switchMap` / `AbortController`)
- "Where would error logging / retries / auth headers live in a real app?" (interceptors, wrapper around fetch)

## Sharing with the candidate

Keep this repo **private** on GitHub with a `candidate` branch where
`INTERVIEWER.md` is deleted. Then either:

- **StackBlitz (zero setup, recommended):** open
  `https://stackblitz.com/github/<org>/<repo>/tree/candidate` yourself, or make
  the repo public just for the interview slot. Everything (including `npm start`)
  runs in the browser.
- **Local:** send the candidate a zip / repo access; they run `npm install && npm start`
  (Node 20/22 required) and share their screen.

Rotate the task periodically: swap the API (e.g. restcountries.com — same steps:
unique regions, filter by name/region, population stats) to keep it fresh.
