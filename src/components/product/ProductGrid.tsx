import React from 'react';
import { Product } from '../../types/product';
import { ProductCard } from './ProductCard';
import { useLanguage } from '../../context/LanguageContext';
import { SearchX, RotateCcw } from 'lucide-react';
import { StaggerContainer } from '../animation/ScrollReveal';

interface ProductGridProps {
  products: Product[];
  onResetFilters?: () => void;
  onEnquireProduct?: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onResetFilters,
  onEnquireProduct,
}) => {
  const { t } = useLanguage();

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center border border-brand-ivory-border shadow-sm max-w-2xl mx-auto my-8 space-y-4">
        <div className="w-16 h-16 rounded-full bg-brand-emerald-subtle text-brand-emerald flex items-center justify-center mx-auto">
          <SearchX className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-xl font-bold text-brand-charcoal">
            No garments match your filters.
          </h3>
          <p className="text-sm text-brand-charcoal-muted max-w-md mx-auto">
            {t('search.no_results')} Try expanding your price range, clearing selected fabric types or size filters.
          </p>
        </div>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-gold text-brand-charcoal font-semibold text-sm hover:bg-brand-gold-hover transition-colors shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('btn.clear_filters')}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <StaggerContainer animation="fade-up-3d" staggerInterval={80} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onEnquire={onEnquireProduct}
        />
      ))}
    </StaggerContainer>
  );
};
