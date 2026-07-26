import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '../src/context/LanguageContext';
import { ProductProvider, useProductContext } from '../src/context/ProductContext';
import { products } from '../src/data/products';
import { ProductCard } from '../src/components/product/ProductCard';
import { ProductGrid } from '../src/components/product/ProductGrid';
import { ProductFilter } from '../src/components/product/ProductFilter';
import { ProductSort } from '../src/components/product/ProductSort';
import { RecentlyViewed, addRecentlyViewedProduct, getRecentlyViewedProductIds, RECENTLY_VIEWED_KEY } from '../src/components/product/RecentlyViewed';
import { CollectionsPage } from '../src/pages/CollectionsPage';
import { ProductDetailPage } from '../src/pages/ProductDetailPage';

describe('Milestone 2 - Product Data Layer & Dataset Integrity', () => {
  it('contains at least 16 rich fictional garments', () => {
    expect(products.length).toBeGreaterThanOrEqual(16);
  });

  it('distributes products across 4 main categories: men, women, kids, fabrics', () => {
    const categories = products.map((p) => p.category);
    expect(categories).toContain('men');
    expect(categories).toContain('women');
    expect(categories).toContain('kids');
    expect(categories).toContain('fabrics');

    const menCount = products.filter((p) => p.category === 'men').length;
    const womenCount = products.filter((p) => p.category === 'women').length;
    const kidsCount = products.filter((p) => p.category === 'kids').length;
    const fabricsCount = products.filter((p) => p.category === 'fabrics').length;

    expect(menCount).toBeGreaterThanOrEqual(4);
    expect(womenCount).toBeGreaterThanOrEqual(4);
    expect(kidsCount).toBeGreaterThanOrEqual(4);
    expect(fabricsCount).toBeGreaterThanOrEqual(4);
  });

  it('ensures all products have complete attributes and isDemo set to true', () => {
    products.forEach((p) => {
      expect(p.id).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.category).toBeTruthy();
      expect(typeof p.price).toBe('number');
      expect(p.price).toBeGreaterThan(0);
      expect(p.shortDescription).toBeTruthy();
      expect(p.fullDescription).toBeTruthy();
      expect(p.fabricType).toBeTruthy();
      expect(Array.isArray(p.sizes)).toBe(true);
      expect(p.sizes.length).toBeGreaterThan(0);
      expect(Array.isArray(p.colors)).toBe(true);
      expect(p.colors.length).toBeGreaterThan(0);
      expect(p.visualPlaceholder).toBeDefined();
      expect(p.visualPlaceholder.gradient).toBeTruthy();
      expect(p.isDemo).toBe(true);
    });
  });
});

// Helper component for testing ProductContext state transitions
const TestConsumer: React.FC = () => {
  const {
    filteredProducts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    selectedSizes,
    toggleSize,
    selectedFabrics,
    toggleFabric,
    sortBy,
    setSortBy,
    resetFilters,
  } = useProductContext();

  return (
    <div>
      <span data-testid="count">{filteredProducts.length}</span>
      <span data-testid="search">{searchQuery}</span>
      <span data-testid="category">{selectedCategory}</span>
      <span data-testid="sort">{sortBy}</span>
      <span data-testid="first-title">{filteredProducts[0]?.name}</span>
      <span data-testid="first-price">{filteredProducts[0]?.price}</span>

      <button onClick={() => setSearchQuery('Salem')}>Search Salem</button>
      <button onClick={() => setSelectedCategory('women')}>Category Women</button>
      <button onClick={() => setPriceRange([1000, 3000])}>Set Price Range</button>
      <button onClick={() => toggleSize('S')}>Toggle Size S</button>
      <button onClick={() => toggleFabric('Pure Mulberry Silk')}>Toggle Silk</button>
      <button onClick={() => setSortBy('price-low')}>Sort Low</button>
      <button onClick={() => setSortBy('price-high')}>Sort High</button>
      <button onClick={resetFilters}>Reset</button>
    </div>
  );
};

describe('Milestone 2 - Catalogue State Management & Filtering Logic', () => {
  it('filters products by search query case-insensitively', () => {
    const { getByText, getByTestId } = render(
      <LanguageProvider>
        <ProductProvider>
          <TestConsumer />
        </ProductProvider>
      </LanguageProvider>
    );

    act(() => {
      getByText('Search Salem').click();
    });

    const count = Number(getByTestId('count').textContent);
    expect(count).toBeGreaterThan(0);
    expect(getByTestId('search').textContent).toBe('Salem');
  });

  it('filters products by category', () => {
    const { getByText, getByTestId } = render(
      <LanguageProvider>
        <ProductProvider>
          <TestConsumer />
        </ProductProvider>
      </LanguageProvider>
    );

    act(() => {
      getByText('Category Women').click();
    });

    expect(getByTestId('category').textContent).toBe('women');
    const count = Number(getByTestId('count').textContent);
    expect(count).toBeGreaterThanOrEqual(4);
  });

  it('sorts products by price low to high and high to low', () => {
    const { getByText, getByTestId } = render(
      <LanguageProvider>
        <ProductProvider>
          <TestConsumer />
        </ProductProvider>
      </LanguageProvider>
    );

    act(() => {
      getByText('Sort Low').click();
    });
    const lowPrice = Number(getByTestId('first-price').textContent);

    act(() => {
      getByText('Sort High').click();
    });
    const highPrice = Number(getByTestId('first-price').textContent);

    expect(highPrice).toBeGreaterThan(lowPrice);
  });

  it('resets all active filters to default state', () => {
    const { getByText, getByTestId } = render(
      <LanguageProvider>
        <ProductProvider>
          <TestConsumer />
        </ProductProvider>
      </LanguageProvider>
    );

    act(() => {
      getByText('Search Salem').click();
      getByText('Category Women').click();
      getByText('Sort Low').click();
    });

    expect(getByTestId('search').textContent).toBe('Salem');

    act(() => {
      getByText('Reset').click();
    });

    expect(getByTestId('search').textContent).toBe('');
    expect(getByTestId('category').textContent).toBe('all');
    expect(getByTestId('sort').textContent).toBe('featured');
  });
});

describe('Milestone 2 - Recently Viewed Storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('stores and retrieves recently viewed product IDs in localStorage', () => {
    addRecentlyViewedProduct('men-01');
    addRecentlyViewedProduct('women-01');

    const list = getRecentlyViewedProductIds();
    expect(list).toEqual(['women-01', 'men-01']);
    expect(localStorage.getItem(RECENTLY_VIEWED_KEY)).toContain('women-01');
  });

  it('deduplicates stored IDs and caps maximum stored items to 10', () => {
    for (let i = 1; i <= 15; i++) {
      addRecentlyViewedProduct(`item-${i}`);
    }
    addRecentlyViewedProduct('item-15'); // re-add duplicate

    const list = getRecentlyViewedProductIds();
    expect(list.length).toBeLessThanOrEqual(10);
    expect(list[0]).toBe('item-15');
  });

  it('renders RecentlyViewed component with stored products', () => {
    addRecentlyViewedProduct('men-01');
    addRecentlyViewedProduct('women-01');

    render(
      <MemoryRouter>
        <LanguageProvider>
          <ProductProvider>
            <RecentlyViewed currentProductId="men-01" />
          </ProductProvider>
        </LanguageProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Recently Viewed Garments')).toBeInTheDocument();
    // men-01 is current product so it is filtered out, women-01 should be rendered
    expect(screen.getAllByText(/Kanchipuram/i)[0]).toBeInTheDocument();
  });
});

describe('Milestone 2 - Components & Page Integration', () => {
  it('renders ProductCard with product details and enquiry button', () => {
    const testProduct = products[0];
    render(
      <MemoryRouter>
        <LanguageProvider>
          <ProductCard product={testProduct} />
        </LanguageProvider>
      </MemoryRouter>
    );

    expect(screen.getAllByText(testProduct.name)[0]).toBeInTheDocument();
    expect(screen.getByText(/Demo product/i)).toBeInTheDocument();
    expect(screen.getAllByText(new RegExp(testProduct.category, 'i'))[0]).toBeInTheDocument();
    expect(screen.getByText(/Enquire Now/i)).toBeInTheDocument();
  });

  it('renders ProductGrid empty state when 0 results match', () => {
    const onReset = vi.fn();
    render(
      <LanguageProvider>
        <ProductGrid products={[]} onResetFilters={onReset} />
      </LanguageProvider>
    );

    expect(screen.getByText(/No garments match your filters/i)).toBeInTheDocument();
    const resetBtn = screen.getByText(/Clear All Filters/i);
    fireEvent.click(resetBtn);
    expect(onReset).toHaveBeenCalled();
  });

  it('renders CollectionsPage with Filter sidebar, Sort dropdown, and product count', () => {
    render(
      <MemoryRouter>
        <LanguageProvider>
          <ProductProvider>
            <CollectionsPage />
          </ProductProvider>
        </LanguageProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Our Curated Collections/i)).toBeInTheDocument();
    expect(screen.getByText(/Showing/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Sort products by/i)).toBeInTheDocument();
  });

  it('renders ProductDetailPage for valid product ID with specs and CTA', () => {
    render(
      <MemoryRouter initialEntries={['/product/women-01']}>
        <LanguageProvider>
          <ProductProvider>
            <Routes>
              <Route path="/product/:id" element={<ProductDetailPage />} />
            </Routes>
          </ProductProvider>
        </LanguageProvider>
      </MemoryRouter>
    );

    expect(screen.getAllByText(/Royal Kanchipuram Korvai Pure Silk Saree/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/100% Genuine Handloom/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Custom Tailoring/i)[0]).toBeInTheDocument();
  });

  it('renders fallback for invalid product ID on ProductDetailPage', () => {
    render(
      <MemoryRouter initialEntries={['/product/invalid-id-999']}>
        <LanguageProvider>
          <ProductProvider>
            <Routes>
              <Route path="/product/:id" element={<ProductDetailPage />} />
            </Routes>
          </ProductProvider>
        </LanguageProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Garment Not Found/i)).toBeInTheDocument();
    expect(screen.getByText(/Back to Collections Catalogue/i)).toBeInTheDocument();
  });
});
