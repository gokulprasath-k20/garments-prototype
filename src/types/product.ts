export type Category = 'men' | 'women' | 'kids' | 'fabrics';

export type CategoryFilter = 'all' | 'men' | 'women' | 'kids' | 'fabrics';

export type SortOption = 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface VisualMotif {
  gradient: string;
  motif: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface Product {
  id: string;
  name: string;
  nameTa?: string;
  category: Category;
  subcategory: string;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  shortDescriptionTa?: string;
  fullDescription: string;
  fullDescriptionTa?: string;
  fabricType: string;
  weave?: string;
  careInstructions: string[];
  sizes: string[];
  colors: ProductColor[];
  badge?: string;
  visualPlaceholder: VisualMotif;
  isDemo: true;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  customizationAvailable: boolean;
  tags: string[];
}

export interface FilterOptions {
  category: CategoryFilter;
  minPrice: number;
  maxPrice: number;
  sizes: string[];
  fabrics: string[];
  searchQuery: string;
  sortBy: SortOption;
}
