import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { useLanguage } from '../context/LanguageContext';
import { useProductContext } from '../context/ProductContext';
import { VisualPlaceholder } from '../components/common/VisualPlaceholder';
import { RecentlyViewed, addRecentlyViewedProduct } from '../components/product/RecentlyViewed';
import { ProductCard } from '../components/product/ProductCard';
import {
  ArrowLeft,
  Check,
  Scissors,
  Shield,
  Heart,
  Star,
  Ruler,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';

import { useEnquiry } from '../context/EnquiryContext';
import { ScrollReveal, StaggerContainer } from '../components/animation/ScrollReveal';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { getProductById, getRelatedProducts } = useProductContext();
  const { openEnquiry } = useEnquiry();

  const product = id ? getProductById(id) : undefined;
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColorName, setSelectedColorName] = useState<string>('');

  useEffect(() => {
    if (product) {
      addRecentlyViewedProduct(product.id);
      if (product.sizes.length > 0) setSelectedSize(product.sizes[0]);
      if (product.colors.length > 0) setSelectedColorName(product.colors[0].name);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <SEO title="Garment Not Found — Aadhira Loom & Lifestyle" description="The requested garment could not be found." />
        <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-2xl font-bold text-brand-charcoal">
          Garment Not Found
        </h1>
        <p className="text-sm text-brand-charcoal-muted max-w-md mx-auto">
          The product code "{id}" does not exist in our showroom catalogue or has been removed.
        </p>
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-emerald text-brand-ivory font-semibold text-sm hover:bg-brand-emerald-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collections Catalogue</span>
        </Link>
      </div>
    );
  }

  const title = language === 'ta' && product.nameTa ? product.nameTa : product.name;
  const shortDesc = language === 'ta' && product.shortDescriptionTa ? product.shortDescriptionTa : product.shortDescription;
  const fullDesc = language === 'ta' && product.fullDescriptionTa ? product.fullDescriptionTa : product.fullDescription;

  const relatedProducts = getRelatedProducts(product, 4);

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SEO
        title={`${title} — Aadhira Loom & Lifestyle`}
        description={shortDesc}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-brand-charcoal-muted">
        <Link to="/" className="hover:text-brand-emerald">
          {t('nav.home')}
        </Link>
        <span>/</span>
        <Link to="/collections" className="hover:text-brand-emerald">
          {t('nav.collections')}
        </Link>
        <span>/</span>
        <span className="text-brand-charcoal font-semibold uppercase">{product.category}</span>
        <span>/</span>
        <span className="text-brand-charcoal font-medium truncate max-w-xs">{title}</span>
      </nav>

      {/* Main Product Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Product Visual Gallery */}
        <ScrollReveal animation="fade-left">
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-brand-ivory-border">
              <VisualPlaceholder
                title={title}
                category={product.subcategory || product.category.toUpperCase()}
                placeholder={product.visualPlaceholder}
                aspectRatio="portrait"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded bg-brand-gold text-brand-charcoal text-xs font-bold uppercase tracking-wider shadow">
                {product.badge || 'Handloom Authentic'}
              </span>
              <span className="absolute bottom-4 right-4 px-2.5 py-1 rounded bg-black/70 backdrop-blur-sm text-brand-ivory text-xs font-medium">
                Demo product
              </span>
            </div>

            {/* Color Preview Swatch Bar */}
            <div className="bg-white p-4 rounded-xl border border-brand-ivory-border flex items-center justify-between">
              <span className="text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Available Colors:
              </span>
              <div className="flex items-center gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColorName(c.name)}
                    className={`w-7 h-7 rounded-full border-2 transition-all p-0.5 ${
                      selectedColorName === c.name ? 'border-brand-gold scale-110 shadow-md' : 'border-transparent'
                    }`}
                    title={c.name}
                    aria-label={c.name}
                  >
                    <span className="block w-full h-full rounded-full" style={{ backgroundColor: c.hex }} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Product Details & Actions */}
        <ScrollReveal animation="fade-right" delay={150}>
        <div className="space-y-6">
          <div className="space-y-3 border-b border-brand-gold/30 pb-6">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-brand-emerald-subtle text-brand-emerald text-xs font-bold uppercase tracking-wider">
                {product.category} • {product.subcategory}
              </span>
              {product.rating > 0 && (
                <span className="flex items-center gap-1 text-xs font-semibold text-brand-gold-dark bg-brand-gold/10 px-2 py-0.5 rounded">
                  <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal leading-tight">
              {title}
            </h1>

            <div className="flex items-baseline gap-4 pt-2">
              <span className="text-3xl font-bold text-brand-emerald">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-lg line-through text-brand-charcoal-light">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-brand-gold/20 text-brand-gold-dark text-xs font-bold">
                    {discountPercent}% Off
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3 text-sm text-brand-charcoal-muted leading-relaxed">
            <p className="font-medium text-brand-charcoal">{shortDesc}</p>
            <p>{fullDesc}</p>
          </div>

          {/* Size Selector & Size Chart */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                Select Size: <span className="text-brand-emerald font-semibold">{selectedSize}</span>
              </span>
              <span className="text-xs text-brand-emerald hover:underline cursor-pointer flex items-center gap-1">
                <Ruler className="w-3.5 h-3.5" />
                <span>Size Guide</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all ${
                    selectedSize === size
                      ? 'bg-brand-emerald text-brand-ivory border-brand-emerald shadow-sm'
                      : 'bg-white text-brand-charcoal border-brand-ivory-border hover:bg-brand-ivory'
                  }`}
                  aria-pressed={selectedSize === size}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Specifications Box */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-white border border-brand-ivory-border text-xs shadow-sm">
            <div>
              <span className="text-brand-charcoal-light block">Fabric Composition:</span>
              <span className="font-semibold text-brand-charcoal">{product.fabricType}</span>
            </div>
            {product.weave && (
              <div>
                <span className="text-brand-charcoal-light block">Weave Technique:</span>
                <span className="font-semibold text-brand-charcoal">{product.weave}</span>
              </div>
            )}
            <div>
              <span className="text-brand-charcoal-light block">Authenticity Guarantee:</span>
              <span className="font-semibold text-brand-emerald flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> 100% Genuine Handloom
              </span>
            </div>
            <div>
              <span className="text-brand-charcoal-light block">Custom Tailoring:</span>
              <span className="font-semibold text-brand-charcoal">
                {product.customizationAvailable ? 'Stitching & Alteration Available' : 'Standard Fit'}
              </span>
            </div>
          </div>

          {/* Care Instructions */}
          {product.careInstructions && product.careInstructions.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal block">
                Care Instructions:
              </span>
              <ul className="list-disc list-inside text-xs text-brand-charcoal-muted space-y-1">
                {product.careInstructions.map((instruction, idx) => (
                  <li key={idx}>{instruction}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <button
              onClick={() => openEnquiry(product)}
              className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal font-semibold text-sm tracking-wide uppercase shadow transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t('btn.enquire_now')}</span>
            </button>

            <Link
              to="/tailoring"
              className="w-full sm:flex-1 py-3.5 px-6 rounded-xl border-2 border-brand-emerald text-brand-emerald hover:bg-brand-emerald/10 font-semibold text-sm tracking-wide uppercase transition-all flex items-center justify-center gap-2"
            >
              <Scissors className="w-4 h-4" />
              <span>{t('nav.tailoring')}</span>
            </Link>
          </div>

          <div className="pt-4 flex items-center gap-6 text-xs text-brand-charcoal-muted border-t border-brand-ivory-border">
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-brand-emerald" />
              <span>Authentic Handloom Certified</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-brand-gold" />
              <span>Bespoke Blouse & Fit Alterations</span>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <ScrollReveal animation="fade-up-3d">
          <section className="space-y-6 pt-8 border-t border-brand-gold/30">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald block">
                  More From This Category
                </span>
                <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
                  You May Also Like
                </h2>
              </div>
              <Link
                to="/collections"
                className="text-xs font-semibold text-brand-emerald hover:underline flex items-center gap-1"
              >
                <span>Explore All</span>
                <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </Link>
            </div>

            <StaggerContainer animation="fade-up-3d" staggerInterval={100} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relProduct) => (
                <ProductCard
                  key={relProduct.id}
                  product={relProduct}
                  onEnquire={() => navigate(`/product/${relProduct.id}`)}
                />
              ))}
            </StaggerContainer>
          </section>
        </ScrollReveal>
      )}

      {/* Recently Viewed Products Section */}
      <RecentlyViewed currentProductId={product.id} maxItems={4} />
    </div>
  );
};
