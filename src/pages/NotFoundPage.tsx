import React from 'react';
import { SEO } from '../components/common/SEO';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { Home, Compass, ShoppingBag } from 'lucide-react';
import { ScrollReveal } from '../components/animation/ScrollReveal';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16">
      <SEO
        title={t('page.notfound.title')}
        description="The requested page could not be found on Aadhira Loom & Lifestyle."
      />

      <ScrollReveal animation="fade-up-3d">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-brand-ivory-border shadow-md text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-brand-gold/10 border-2 border-brand-gold/40 text-brand-gold mx-auto flex items-center justify-center shadow-inner">
            <Compass className="w-10 h-10 text-brand-gold" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald block">
              Error 404
            </span>
            <h1 className="font-serif text-3xl font-bold text-brand-charcoal">
              {t('page.notfound.heading')}
            </h1>
            <p className="text-xs text-brand-charcoal-muted leading-relaxed">
              {t('page.notfound.subheading')}
            </p>
          </div>

          {/* Dual Return CTAs: Return to Home & Return to Collections */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal font-semibold text-xs uppercase tracking-wider shadow transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <Home className="w-4 h-4" />
              <span>{t('btn.back_home')}</span>
            </Link>

            <Link
              to="/collections"
              className="w-full sm:w-1/2 py-3 px-4 rounded-xl border-2 border-brand-emerald text-brand-emerald hover:bg-brand-emerald/10 font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t('btn.back_collections')}</span>
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};

export default NotFoundPage;
