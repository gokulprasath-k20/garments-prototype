import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { Product, CategoryFilter, SortOption } from '../types/product';
import { products as initialProducts } from '../data/products';

interface ProductContextType {
  products: Product[];
  filteredProducts: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: CategoryFilter;
  setSelectedCategory: (category: CategoryFilter) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  selectedSizes: string[];
  setSelectedSizes: (sizes: string[]) => void;
  toggleSize: (size: string) => void;
  selectedFabrics: string[];
  setSelectedFabrics: (fabrics: string[]) => void;
  toggleFabric: (fabric: string) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  resetFilters: () => void;
  availableFabrics: string[];
  availableSizes: string[];
  minPriceInDataset: number;
  maxPriceInDataset: number;
  getProductById: (id: string) => Product | undefined;
  getRelatedProducts: (product: Product, limit?: number) => Product[];
  activeFilterCount: number;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(initialProducts);

  // Compute dataset bounds
  const minPriceInDataset = useMemo(() => {
    return Math.min(...products.map((p) => p.price));
  }, [products]);

  const maxPriceInDataset = useMemo(() => {
    return Math.max(...products.map((p) => p.price));
  }, [products]);

  const availableFabrics = useMemo(() => {
    const fabricsSet = new Set<string>();
    products.forEach((p) => {
      if (p.fabricType) fabricsSet.add(p.fabricType);
    });
    return Array.from(fabricsSet).sort();
  }, [products]);

  const availableSizes = useMemo(() => {
    const sizesSet = new Set<string>();
    products.forEach((p) => {
      p.sizes.forEach((s) => sizesSet.add(s));
    });
    return Array.from(sizesSet);
  }, [products]);

  // Filter & Search States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([minPriceInDataset, maxPriceInDataset]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Filter Toggle Helpers
  const toggleSize = useCallback((size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  }, []);

  const toggleFabric = useCallback((fabric: string) => {
    setSelectedFabrics((prev) =>
      prev.includes(fabric) ? prev.filter((f) => f !== fabric) : [...prev, fabric]
    );
  }, []);

  // Filter Reset Function
  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange([minPriceInDataset, maxPriceInDataset]);
    setSelectedSizes([]);
    setSelectedFabrics([]);
    setSortBy('featured');
  }, [minPriceInDataset, maxPriceInDataset]);

  // Active Filters Counter
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim() !== '') count++;
    if (selectedCategory !== 'all') count++;
    if (priceRange[0] > minPriceInDataset || priceRange[1] < maxPriceInDataset) count++;
    if (selectedSizes.length > 0) count += selectedSizes.length;
    if (selectedFabrics.length > 0) count += selectedFabrics.length;
    return count;
  }, [searchQuery, selectedCategory, priceRange, minPriceInDataset, maxPriceInDataset, selectedSizes, selectedFabrics]);

  // Filtered & Sorted Products computation
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'all' && p.category !== selectedCategory) {
          return false;
        }

        // Search query filter (case-insensitive on name, nameTa, shortDescription, fullDescription, fabricType, tags)
        if (searchQuery.trim() !== '') {
          const q = searchQuery.trim().toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchNameTa = p.nameTa ? p.nameTa.toLowerCase().includes(q) : false;
          const matchShortDesc = p.shortDescription.toLowerCase().includes(q);
          const matchFullDesc = p.fullDescription.toLowerCase().includes(q);
          const matchFabric = p.fabricType.toLowerCase().includes(q);
          const matchTags = p.tags ? p.tags.some((t) => t.toLowerCase().includes(q)) : false;

          if (!matchName && !matchNameTa && !matchShortDesc && !matchFullDesc && !matchFabric && !matchTags) {
            return false;
          }
        }

        // Price range filter
        if (p.price < priceRange[0] || p.price > priceRange[1]) {
          return false;
        }

        // Size filter
        if (selectedSizes.length > 0) {
          const hasSize = p.sizes.some((s) => selectedSizes.includes(s));
          if (!hasSize) return false;
        }

        // Fabric type filter
        if (selectedFabrics.length > 0) {
          if (!selectedFabrics.includes(p.fabricType)) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') {
          return a.price - b.price;
        }
        if (sortBy === 'price-high') {
          return b.price - a.price;
        }
        if (sortBy === 'newest') {
          const aNew = a.badge === 'New Arrival' ? 1 : 0;
          const bNew = b.badge === 'New Arrival' ? 1 : 0;
          if (aNew !== bNew) return bNew - aNew;
          return b.id.localeCompare(a.id);
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        // 'featured'
        const aBest = a.badge === 'Best Seller' || a.badge === 'Handloom Pure' ? 1 : 0;
        const bBest = b.badge === 'Best Seller' || b.badge === 'Handloom Pure' ? 1 : 0;
        return bBest - aBest;
      });
  }, [products, selectedCategory, searchQuery, priceRange, selectedSizes, selectedFabrics, sortBy]);

  // Lookup helper functions
  const getProductById = useCallback(
    (id: string) => {
      return products.find((p) => p.id === id);
    },
    [products]
  );

  const getRelatedProducts = useCallback(
    (product: Product, limit: number = 4) => {
      return products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, limit);
    },
    [products]
  );

  return (
    <ProductContext.Provider
      value={{
        products,
        filteredProducts,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        priceRange,
        setPriceRange,
        selectedSizes,
        setSelectedSizes,
        toggleSize,
        selectedFabrics,
        setSelectedFabrics,
        toggleFabric,
        sortBy,
        setSortBy,
        resetFilters,
        availableFabrics,
        availableSizes,
        minPriceInDataset,
        maxPriceInDataset,
        getProductById,
        getRelatedProducts,
        activeFilterCount,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};

export const useProducts = useProductContext;
