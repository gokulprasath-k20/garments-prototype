import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { useLanguage } from '../context/LanguageContext';
import { useProductContext } from '../context/ProductContext';
import { ProductFilter } from '../components/product/ProductFilter';
import { ProductSort } from '../components/product/ProductSort';
import { ProductGrid } from '../components/product/ProductGrid';
import { Filter, X, RotateCcw } from 'lucide-react';
import { CategoryFilter, Product } from '../types/product';
import { ScrollReveal } from '../components/animation/ScrollReveal';

export const CollectionsPage: React.FC = () => {
  const { t } = useLanguage();
  const {
    filteredProducts,
    products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedSizes,
    toggleSize,
    selectedFabrics,
    toggleFabric,
    resetFilters,
    activeFilterCount,
  } = useProductContext();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const handleEnquireProduct = (product: Product) => {
    // Navigates or opens enquiry modal
    window.location.href = `/product/${product.id}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEO
        title={t('page.collections.title')}
        description="Browse our complete catalogue of authentic Kanchipuram silk sarees, Salem handloom dhotis, designer kurtas, kids festive wear, and unstitched luxury fabrics."
      />

      {/* Header Banner */}
      <ScrollReveal animation="fade-up">
        <div className="border-b border-brand-gold/30 pb-6 space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-emerald">
            Showroom Catalogue
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal">
            {t('page.collections.heading')}
          </h1>
          <p className="text-sm text-brand-charcoal-muted max-w-3xl">
            {t('page.collections.subheading')} Discover pure handloom silk weaves, organic combed cottons, and custom suiting crafted by master weavers.
          </p>
        </div>
      </ScrollReveal>

      {/* Control Bar: Mobile Filter Button, Product Counter, Active Filters, & Sort Dropdown */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-brand-ivory-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Left Side: Mobile Filter Toggle & Count Indicator */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-3.5 py-2 rounded-lg bg-brand-emerald text-brand-ivory text-xs font-semibold hover:bg-brand-emerald-dark transition-colors shadow-sm"
            aria-label="Open filter menu"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-brand-gold text-brand-charcoal text-[10px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="text-xs font-semibold text-brand-charcoal">
            Showing <span className="text-brand-emerald font-bold">{filteredProducts.length}</span> of{' '}
            <span className="text-brand-charcoal font-bold">{products.length}</span> garments
          </div>
        </div>

        {/* Right Side: Product Sort Dropdown */}
        <div className="w-full md:w-auto flex justify-end">
          <ProductSort />
        </div>
      </div>

      {/* Active Filter Chips Bar */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 bg-brand-ivory/50 p-3 rounded-xl border border-brand-ivory-border text-xs">
          <span className="font-bold text-brand-charcoal">Active Filters:</span>

          {searchQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-emerald/10 text-brand-emerald font-medium">
              Search: "{searchQuery}"
              <button onClick={() => setSearchQuery('')} className="hover:text-brand-emerald-dark">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-emerald/10 text-brand-emerald font-medium uppercase">
              Category: {selectedCategory}
              <button onClick={() => setSelectedCategory('all' as CategoryFilter)} className="hover:text-brand-emerald-dark">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedSizes.map((size) => (
            <span key={size} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-gold/20 text-brand-charcoal font-medium">
              Size: {size}
              <button onClick={() => toggleSize(size)} className="hover:text-black">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {selectedFabrics.map((fabric) => (
            <span key={fabric} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-emerald/10 text-brand-emerald font-medium">
              Fabric: {fabric}
              <button onClick={() => toggleFabric(fabric)} className="hover:text-brand-emerald-dark">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          <button
            onClick={resetFilters}
            className="ml-auto text-xs font-bold text-brand-emerald hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        </div>
      )}

      {/* Main Layout: Sidebar Filter + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Sidebar Filter */}
        <div className="hidden lg:block lg:col-span-1 sticky top-24">
          <ProductFilter />
        </div>

        {/* Mobile Filter Overlay Drawer */}
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden flex justify-start">
            <div className="w-full max-w-xs bg-white h-full overflow-y-auto p-4 shadow-2xl">
              <ProductFilter
                isMobileDrawer={true}
                onCloseMobile={() => setIsMobileFilterOpen(false)}
              />
            </div>
          </div>
        )}

        {/* Product Grid Area */}
        <div className="lg:col-span-3">
          <ProductGrid
            products={filteredProducts}
            onResetFilters={resetFilters}
            onEnquireProduct={handleEnquireProduct}
          />
        </div>
      </div>
    </div>
  );
};
