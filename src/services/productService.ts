import { FilterState, Product } from '../types';

export interface CatalogQuery {
  filters: FilterState;
  sort: string;
}

export interface CatalogPayload {
  products: Product[];
  filters: {
    categories: Array<{ value: string; label: string }>;
    firmness: Array<{ value: string; label: string }>;
    sizes: Array<{ value: string; label: string }>;
    priceRanges: Array<{ value: [number, number]; label: string }>;
  };
  sortOptions: Array<{ value: string; label: string }>;
}

export interface ProductResponse {
  product: Product;
}

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3800';

function createQueryString({ filters, sort }: CatalogQuery) {
  const params = new URLSearchParams();

  if (filters.categories.length > 0) {
    params.set('categories', filters.categories.join(','));
  }

  if (filters.firmness.length > 0) {
    params.set('firmness', filters.firmness.join(','));
  }

  if (filters.sizes.length > 0) {
    params.set('sizes', filters.sizes.join(','));
  }

  if (filters.priceRange) {
    params.set('minPrice', String(filters.priceRange[0]));
    params.set('maxPrice', String(filters.priceRange[1]));
  }

  if (filters.search.trim()) {
    params.set('search', filters.search.trim());
  }

  if (sort) {
    params.set('sort', sort);
  }

  return params.toString();
}

async function requestJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchCatalog(query: CatalogQuery): Promise<CatalogPayload> {
  const queryString = createQueryString(query);
  const path = queryString ? `/api/catalog?${queryString}` : '/api/catalog';

  return requestJson<CatalogPayload>(path);
}

export async function fetchProducts(query: CatalogQuery): Promise<{ products: Product[] }> {
  const queryString = createQueryString(query);
  const path = queryString ? `/api/products?${queryString}` : '/api/products';

  return requestJson<{ products: Product[] }>(path);
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  try {
    const response = await requestJson<ProductResponse>(`/api/products/${encodeURIComponent(slug)}`);
    return response.product;
  } catch (error) {
    if (error instanceof Error && error.message.includes('404')) {
      return null;
    }

    throw error;
  }
}