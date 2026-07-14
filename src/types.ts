export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviewCount: number;
  badge: string | null;
  tags: string[];
  firmness: string;
  sizes: string[];
  features: string[];
  thumbnail: string | null;
  description: string;
}

export interface FilterState {
  categories: string[];
  firmness: string[];
  sizes: string[];
  priceRange: [number, number] | null;
  search: string;
}

export interface AppState {
  filters: FilterState;
  sort: string;
  filtersOpen: boolean;
  cart: string[];
}

export interface FilterOption {
  value: string;
  label: string;
}
