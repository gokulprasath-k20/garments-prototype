import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Sparkles, ArrowRight, MapPin } from 'lucide-react';
import { VisualPlaceholder } from '../common/VisualPlaceholder';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Hero Showcase"
      data-section="hero"
      className="relative bg-gradient-to-b from-brand-emerald-dark via-brand-emerald to-brand-emerald text-brand-ivory py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-brand-gold/30 overflow-hidden"
    >
      {/* Original SVG Visual Art Motif (Handloom Weave Background Pattern) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
          <pattern id="loom-weave-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 0 10 L 20 10 M 10 0 L 10 20" stroke="#d4af37" strokeWidth="1" fill="none" />
            <circle cx="10" cy="10" r="2" fill="#d4af37" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#loom-weave-pattern)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-semibold uppercase tracking-wider border border-brand-gold/40">
            <Sparkles className="w-4 h-4" />
            <span>Salem Flagship Showroom</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-brand-ivory">
            {t('page.home.heading')}
          </h1>

          <p className="text-base sm:text-lg text-brand-ivory/85 leading-relaxed max-w-2xl">
            {t('page.home.subheading')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <Link
              to="/collections"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal font-semibold text-sm tracking-wide uppercase shadow-lg transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <span>{t('btn.explore_collections')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border-2 border-brand-gold text-brand-gold hover:bg-brand-gold/10 font-semibold text-sm tracking-wide uppercase transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <MapPin className="w-4 h-4" />
              <span>{t('btn.plan_visit')}</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <VisualPlaceholder
            title="Salem Pure Zari Silk Saree"
            category="Heritage Weaves"
            aspectRatio="portrait"
            className="shadow-xl rounded-2xl border border-brand-gold/30"
          />
          <VisualPlaceholder
            title="Bespoke Raw Silk Suit"
            category="Master Tailoring"
            aspectRatio="portrait"
            className="shadow-xl rounded-2xl border border-brand-gold/30 mt-6 sm:mt-8"
          />
        </div>
      </div>
    </section>
  );
};
