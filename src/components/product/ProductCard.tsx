import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types/product';
import { VisualPlaceholder } from '../common/VisualPlaceholder';
import { useLanguage } from '../../context/LanguageContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { MessageSquare, ArrowRight, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onEnquire?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEnquire }) => {
  const { language, t } = useLanguage();
  const { openEnquiry } = useEnquiry();

  const title = language === 'ta' && product.nameTa ? product.nameTa : product.name;
  const shortDesc = language === 'ta' && product.shortDescriptionTa ? product.shortDescriptionTa : product.shortDescription;

  // Format currency in INR
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleEnquire = () => {
    if (onEnquire) {
      onEnquire(product);
    } else {
      openEnquiry(product);
    }
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-brand-ivory-border hover:shadow-lg transition-all duration-300 flex flex-col group h-full">
      {/* Product Image / Visual Placeholder Shell */}
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden">
        <VisualPlaceholder
          title={title}
          category={product.subcategory || product.category.toUpperCase()}
          placeholder={product.visualPlaceholder}
          aspectRatio="portrait"
          badge={product.badge}
        />
        
        {/* Demo Indicator Tag */}
        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-brand-ivory text-[10px] font-medium tracking-wide">
          Demo product
        </span>
      </Link>

      {/* Card Body */}
      <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-brand-charcoal-muted font-medium">
            <span className="uppercase tracking-wider font-semibold text-brand-emerald">
              {product.category}
            </span>
            {product.rating > 0 && (
              <span className="flex items-center gap-1 text-brand-gold-dark font-semibold">
                <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            )}
          </div>

          <Link to={`/product/${product.id}`} className="block group-hover:text-brand-emerald transition-colors">
            <h3 className="font-serif text-base font-semibold text-brand-charcoal line-clamp-1">
              {title}
            </h3>
          </Link>

          <p className="text-xs text-brand-charcoal-light line-clamp-2 leading-relaxed">
            {shortDesc}
          </p>

          <div className="text-xs text-brand-charcoal-muted pt-1">
            <span className="font-medium text-brand-charcoal">Fabric:</span> {product.fabricType}
          </div>
        </div>

        {/* Color Swatches & Sizes summary */}
        <div className="space-y-2 pt-2 border-t border-brand-ivory-border">
          <div className="flex items-center justify-between">
            {/* Color Swatches */}
            <div className="flex items-center gap-1.5">
              {product.colors.map((color, idx) => (
                <span
                  key={idx}
                  className="w-3.5 h-3.5 rounded-full border border-gray-300 shadow-inner flex-shrink-0"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  aria-label={color.name}
                />
              ))}
            </div>

            {/* Size Summary */}
            <div className="flex items-center gap-1">
              {product.sizes.slice(0, 3).map((size, idx) => (
                <span
                  key={idx}
                  className="px-1.5 py-0.5 text-[10px] font-semibold bg-brand-ivory text-brand-charcoal rounded border border-brand-ivory-border"
                >
                  {size}
                </span>
              ))}
              {product.sizes.length > 3 && (
                <span className="text-[10px] text-brand-charcoal-muted font-medium">
                  +{product.sizes.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Pricing & CTA Button */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-brand-emerald">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs line-through text-brand-charcoal-light">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleEnquire}
                className="px-3 py-1.5 text-xs font-semibold rounded bg-brand-emerald text-brand-ivory hover:bg-brand-emerald-dark transition-colors flex items-center gap-1"
                aria-label={`Enquire about ${title}`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{t('btn.enquire_now')}</span>
              </button>
              
              <Link
                to={`/product/${product.id}`}
                className="p-1.5 text-brand-charcoal hover:text-brand-emerald hover:bg-brand-ivory rounded transition-colors"
                aria-label={`View details of ${title}`}
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
