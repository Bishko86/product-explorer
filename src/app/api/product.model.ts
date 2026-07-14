/**
 * Data contract between the API layer and the UI.
 * The UI is built against these types — do not change them.
 */

export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  brand?: string;
  thumbnail: string;
}

export interface ProductStats {
  /** Number of products in the given list. */
  count: number;
  /** Average price of the given list, rounded to 2 decimals. 0 for an empty list. */
  averagePrice: number;
  /** Title of the product with the highest rating, or null for an empty list. */
  topRated: string | null;
}
