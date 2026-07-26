import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useProductContext } from '../../context/ProductContext';
import { ProductCard } from '../product/ProductCard';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const NewArrivals: React.FC = () => {
  const { t } = useLanguage();
  const { products } = useProductContext();
  const navigate = useNavigate();

  // Select top new arrival products (up to 4 items)
  const newProducts = products.filter((p) => p.badge || p.tags.includes('new')).slice(0, 4);
  const displayProducts = newProducts.length > 0 ? newProducts : products.slice(0, 4);

  return (
    <section aria-label="New Arrivals" data-section="new-arrivals" className="bg-brand-emerald-subtle/40 py-12 px-4 sm:px-6 lg:px-8 border-y border-brand-gold/20">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-brand-gold/30 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-emerald">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Fresh Loom Weaves</span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-brand-charcoal">
              {t('home.new_arrivals.title')}
            </h2>
          </div>
          <p className="text-xs text-brand-charcoal-muted max-w-md">
            {t('home.new_arrivals.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEnquire={() => navigate(`/product/${product.id}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
