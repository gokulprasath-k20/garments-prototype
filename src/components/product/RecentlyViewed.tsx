import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProductContext } from '../../context/ProductContext';
import { useLanguage } from '../../context/LanguageContext';
import { Product } from '../../types/product';
import { VisualPlaceholder } from '../common/VisualPlaceholder';
import { Clock, ArrowRight } from 'lucide-react';

export const RECENTLY_VIEWED_KEY = 'aadhira_recently_viewed';

export const addRecentlyViewedProduct = (productId: string) => {
  if (!productId) return;
  try {
    const raw = localStorage.getItem(RECENTLY_VIEWED_KEY);
    let list: string[] = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) list = [];
    list = [productId, ...list.filter((id) => id !== productId)].slice(0, 10);
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(list));
  } catch (err) {
    console.error('Error writing recently viewed items to localStorage', err);
  }
};

export const getRecentlyViewedProductIds = (): string[] => {
  try {
    const raw = localStorage.getItem(RECENTLY_VIEWED_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (err) {
    return [];
  }
};

interface RecentlyViewedProps {
  currentProductId?: string;
  maxItems?: number;
}

export const RecentlyViewed: React.FC<RecentlyViewedProps> = ({
  currentProductId,
  maxItems = 4,
}) => {
  const { getProductById } = useProductContext();
  const { language } = useLanguage();
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);

  useEffect(() => {
    const ids = getRecentlyViewedProductIds();
    const filteredIds = currentProductId ? ids.filter((id) => id !== currentProductId) : ids;
    const items = filteredIds
      .map((id) => getProductById(id))
      .filter((p): p is Product => Boolean(p))
      .slice(0, maxItems);

    setRecentProducts(items);
  }, [currentProductId, getProductById, maxItems]);

  if (recentProducts.length === 0) {
    return null;
  }

  const formatPrice = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <section className="bg-brand-ivory/60 border border-brand-ivory-border rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-brand-gold/20 pb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-brand-emerald" />
          <h2 className="font-serif text-xl font-bold text-brand-charcoal">
            Recently Viewed Garments
          </h2>
        </div>
        <Link
          to="/collections"
          className="text-xs font-semibold text-brand-emerald hover:text-brand-emerald-dark flex items-center gap-1 hover:underline"
        >
          <span>View All Collections</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {recentProducts.map((product) => {
          const title = language === 'ta' && product.nameTa ? product.nameTa : product.name;
          return (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="bg-white rounded-xl p-3 border border-brand-ivory-border hover:shadow-md transition-all group space-y-2"
            >
              <div className="rounded-lg overflow-hidden border border-brand-ivory-border">
                <VisualPlaceholder
                  title={title}
                  category={product.category}
                  placeholder={product.visualPlaceholder}
                  aspectRatio="square"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-emerald block">
                  {product.category}
                </span>
                <h3 className="font-serif text-xs font-semibold text-brand-charcoal line-clamp-1 group-hover:text-brand-emerald transition-colors">
                  {title}
                </h3>
                <span className="text-xs font-bold text-brand-emerald block">
                  {formatPrice(product.price)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
