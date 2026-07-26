import React from 'react';
import { useProductContext } from '../../context/ProductContext';
import { useLanguage } from '../../context/LanguageContext';
import { Search, RotateCcw, Filter, X, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { CategoryFilter } from '../../types/product';

interface ProductFilterProps {
  className?: string;
  isMobileDrawer?: boolean;
  onCloseMobile?: () => void;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  className = '',
  isMobileDrawer = false,
  onCloseMobile,
}) => {
  const {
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
    resetFilters,
    availableFabrics,
    availableSizes,
    minPriceInDataset,
    maxPriceInDataset,
    activeFilterCount,
  } = useProductContext();

  const { t } = useLanguage();

  const [expandedSections, setExpandedSections] = React.useState({
    categories: true,
    price: true,
    sizes: true,
    fabrics: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const categoriesList: { id: CategoryFilter; labelEn: string; labelTa: string }[] = [
    { id: 'all', labelEn: 'All Collections', labelTa: 'அனைத்து ஆடைகள்' },
    { id: 'men', labelEn: "Men's Collection", labelTa: 'ஆண்கள் ஆடை' },
    { id: 'women', labelEn: "Women's Collection", labelTa: 'பெண்கள் ஆடை' },
    { id: 'kids', labelEn: "Kids' Wear", labelTa: 'குழந்தைகள் ஆடை' },
    { id: 'fabrics', labelEn: 'Fabrics & Suiting', labelTa: 'துணி வகைகள்' },
  ];

  const formatPrice = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <aside
      className={`bg-white rounded-2xl border border-brand-ivory-border p-5 space-y-6 shadow-sm ${className}`}
      aria-label="Product catalogue filters"
      role="search"
    >
      {/* Header & Reset Action */}
      <div className="flex items-center justify-between pb-4 border-b border-brand-ivory-border">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-brand-emerald" />
          <h2 className="font-serif text-lg font-bold text-brand-charcoal">
            {t('filter.category')} & Filters
          </h2>
          {activeFilterCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-brand-emerald text-brand-ivory text-xs font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-brand-emerald hover:text-brand-emerald-dark flex items-center gap-1 hover:underline focus:outline-none focus:ring-1 focus:ring-brand-gold rounded px-1"
              aria-label="Clear all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('btn.clear_filters')}</span>
            </button>
          )}

          {isMobileDrawer && onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="p-1 rounded-lg hover:bg-brand-ivory text-brand-charcoal"
              aria-label="Close filters"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Search Input Filter */}
      <div className="space-y-2">
        <label htmlFor="catalogue-search-input" className="block text-xs font-bold uppercase tracking-wider text-brand-charcoal">
          Search Catalogue
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal-light" />
          <input
            id="catalogue-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('header.search_placeholder')}
            className="w-full pl-9 pr-8 py-2 text-sm bg-brand-ivory/50 border border-brand-ivory-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-charcoal placeholder:text-brand-charcoal-light"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-brand-charcoal-light hover:text-brand-charcoal"
              aria-label="Clear search query"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Categories Accordion/Tabs */}
      <div className="border-t border-brand-ivory-border pt-4 space-y-3">
        <button
          onClick={() => toggleSection('categories')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brand-charcoal text-left focus:outline-none"
          aria-expanded={expandedSections.categories}
        >
          <span>{t('filter.category')}</span>
          {expandedSections.categories ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expandedSections.categories && (
          <div className="space-y-1.5 pt-1">
            {categoriesList.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-brand-emerald text-brand-ivory shadow-sm'
                      : 'bg-brand-ivory/40 hover:bg-brand-ivory text-brand-charcoal border border-brand-ivory-border'
                  }`}
                  aria-pressed={isSelected}
                >
                  <span>{cat.labelEn}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand-gold" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Price Range Filter Slider */}
      <div className="border-t border-brand-ivory-border pt-4 space-y-3">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brand-charcoal text-left focus:outline-none"
          aria-expanded={expandedSections.price}
        >
          <span>{t('filter.price_range')}</span>
          {expandedSections.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expandedSections.price && (
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between text-xs font-semibold text-brand-emerald">
              <span>{formatPrice(priceRange[0])}</span>
              <span>to</span>
              <span>{formatPrice(priceRange[1])}</span>
            </div>

            <div className="space-y-2">
              <label htmlFor="price-max-range" className="sr-only">
                Maximum Price Range
              </label>
              <input
                id="price-max-range"
                type="range"
                min={minPriceInDataset}
                max={maxPriceInDataset}
                step={500}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full accent-brand-emerald cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* Sizes Filter Checkboxes */}
      <div className="border-t border-brand-ivory-border pt-4 space-y-3">
        <button
          onClick={() => toggleSection('sizes')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brand-charcoal text-left focus:outline-none"
          aria-expanded={expandedSections.sizes}
        >
          <span>{t('filter.size')}</span>
          {expandedSections.sizes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expandedSections.sizes && (
          <div className="flex flex-wrap gap-2 pt-1">
            {availableSizes.map((size) => {
              const isChecked = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors ${
                    isChecked
                      ? 'bg-brand-gold text-brand-charcoal border-brand-gold font-bold shadow-sm'
                      : 'bg-white text-brand-charcoal border-brand-ivory-border hover:bg-brand-ivory'
                  }`}
                  aria-pressed={isChecked}
                >
                  {size}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Fabric Types Filter Checkboxes */}
      <div className="border-t border-brand-ivory-border pt-4 space-y-3">
        <button
          onClick={() => toggleSection('fabrics')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brand-charcoal text-left focus:outline-none"
          aria-expanded={expandedSections.fabrics}
        >
          <span>Fabric Type</span>
          {expandedSections.fabrics ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expandedSections.fabrics && (
          <div className="space-y-2 pt-1 max-h-48 overflow-y-auto pr-1">
            {availableFabrics.map((fabric) => {
              const isChecked = selectedFabrics.includes(fabric);
              return (
                <label
                  key={fabric}
                  className="flex items-center gap-2 text-xs font-medium text-brand-charcoal cursor-pointer hover:text-brand-emerald"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleFabric(fabric)}
                    className="rounded text-brand-emerald focus:ring-brand-gold w-3.5 h-3.5"
                  />
                  <span>{fabric}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};
