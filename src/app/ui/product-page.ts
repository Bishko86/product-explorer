import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ProductsApi } from '../api/products-api';
import { Product } from '../api/product.model';

/**
 * ─────────────────────────────────────────────────────────────
 *  UI layer — already implemented, DO NOT MODIFY.
 *  Your workspace is src/app/api/products-api.ts (see TASK.md).
 * ─────────────────────────────────────────────────────────────
 *
 * Each section of the page calls one method of ProductsApi and
 * shows a hint while that method is not implemented yet, so you
 * can complete the steps one by one and see the page light up.
 */

type Attempt<T> = { ok: true; value: T } | { ok: false; message: string };

function attempt<T>(fn: () => T): Attempt<T> {
  try {
    return { ok: true, value: fn() };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : String(e) };
  }
}

@Component({
  selector: 'app-product-page',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {
  private readonly api = inject(ProductsApi);

  protected readonly products = signal<Product[] | null>(null);
  protected readonly loading = signal(false);
  protected readonly loadError = signal<string | null>(null);

  protected readonly search = signal('');
  protected readonly category = signal<string | null>(null);

  protected readonly categories = computed<Attempt<string[]>>(() =>
    attempt(() => this.api.getCategories(this.products() ?? [])),
  );

  protected readonly filtered = computed<Attempt<Product[]>>(() =>
    attempt(() => this.api.filterProducts(this.products() ?? [], this.search(), this.category())),
  );

  /** Products actually shown: filtered if Step 3 works, everything otherwise. */
  protected readonly visible = computed<Product[]>(() => {
    const filtered = this.filtered();
    return filtered.ok ? filtered.value : (this.products() ?? []);
  });

  protected readonly stats = computed(() => attempt(() => this.api.getStats(this.visible())));

  constructor() {
    this.reload();
  }

  protected async reload(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(null);
    try {
      this.products.set(await this.api.loadProducts());
    } catch (e) {
      this.products.set(null);
      this.loadError.set(e instanceof Error ? e.message : 'Request failed');
    } finally {
      this.loading.set(false);
    }
  }

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected onCategory(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.category.set(value === '' ? null : value);
  }
}
