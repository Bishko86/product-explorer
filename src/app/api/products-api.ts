import { Injectable } from '@angular/core';
import { Product, ProductStats } from './product.model';

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

/**
 * ═══════════════════════════════════════════════════════════════
 *  YOUR WORKSPACE — implement the methods below.
 *  See TASK.md in the project root for the full task description.
 *
 *  This is the ONLY file you need to edit.
 *  How you fetch is up to you: native fetch(), Angular HttpClient
 *  (already provided in app.config.ts), or anything else — as long
 *  as the method signatures stay the same.
 * ═══════════════════════════════════════════════════════════════
 */
@Injectable({ providedIn: 'root' })
export class ProductsApi {
  /**
   * Step 1 — Load products from the API.
   *
   * Endpoint: https://dummyjson.com/products?limit=100&delay=1000
   * Resolve with the list of products.
   * Reject / throw if the request fails.
   */
  async loadProducts(): Promise<Product[]> {
    throw new Error('Step 1: loadProducts() is not implemented yet');
  }

  /**
   * Step 2 — Return every category that appears in `products`.
   * No duplicates, sorted alphabetically.
   */
  getCategories(products: Product[]): string[] {
    throw new Error('Step 2: getCategories() is not implemented yet');
  }

  /**
   * Step 3 — Return the products that match BOTH conditions:
   *  - `search`: title contains the text, case-insensitive
   *              (empty string matches everything)
   *  - `category`: product belongs to this category
   *                (null means "all categories")
   */
  filterProducts(products: Product[], search: string, category: string | null): Product[] {
    throw new Error('Step 3: filterProducts() is not implemented yet');
  }

  /**
   * Step 4 — Compute statistics for the given list of products.
   * See the ProductStats type for the exact expectations.
   */
  getStats(products: Product[]): ProductStats {
    throw new Error('Step 4: getStats() is not implemented yet');
  }
}
