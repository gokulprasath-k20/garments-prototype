import React from 'react';
import { useProductContext } from '../../context/ProductContext';
import { useLanguage } from '../../context/LanguageContext';
import { SlidersHorizontal } from 'lucide-react';
import { SortOption } from '../../types/product';

export const ProductSort: React.FC = () => {
  const { sortBy, setSortBy } = useProductContext();
  const { t } = useLanguage();

  return (
    <div className="flex items-center gap-2 text-xs font-semibold text-brand-charcoal">
      <SlidersHorizontal className="w-4 h-4 text-brand-emerald" />
      <label htmlFor="product-sort-select" className="whitespace-nowrap">
        {t('filter.sort_by')}:
      </label>
      <select
        id="product-sort-select"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as SortOption)}
        className="bg-white border border-brand-ivory-border text-xs rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-charcoal font-medium cursor-pointer shadow-sm"
        aria-label="Sort products by"
      >
        <option value="featured">{t('filter.featured')}</option>
        <option value="price-low">{t('filter.price_low')}</option>
        <option value="price-high">{t('filter.price_high')}</option>
        <option value="newest">{t('filter.newest')}</option>
        <option value="rating">{t('filter.rating')}</option>
      </select>
    </div>
  );
};
