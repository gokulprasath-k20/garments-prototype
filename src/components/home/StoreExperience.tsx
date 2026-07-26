import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Store, Sparkles, Clock, MapPin, Award } from 'lucide-react';
import { VisualPlaceholder } from '../common/VisualPlaceholder';

export const StoreExperience: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section aria-label="Store Experience" data-section="store-experience" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-emerald-subtle text-brand-emerald text-xs font-semibold uppercase tracking-wider">
            <Store className="w-4 h-4 text-brand-emerald" />
            <span>Salem Flagship Showroom</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal">
            {t('home.experience.title')}
          </h2>

          <p className="text-sm text-brand-charcoal-muted leading-relaxed">
            Step into our spacious Salem showroom designed with warm teakwood interiors, traditional brass lamp displays, and private bridal lounge suites. Enjoy personalized tea &amp; silk drape consultations with senior stylists.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-brand-ivory-border shadow-sm">
              <Sparkles className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-xs font-bold text-brand-charcoal uppercase">Private Fitting Suites</h3>
                <p className="text-[11px] text-brand-charcoal-muted">Dedicated mirror fitting rooms for families and bridal trials.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-brand-ivory-border shadow-sm">
              <Award className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-xs font-bold text-brand-charcoal uppercase">Master Weaver Showcase</h3>
                <p className="text-[11px] text-brand-charcoal-muted">Live handloom shuttle weave demonstrations on select days.</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-brand-emerald text-brand-ivory text-xs space-y-1">
            <div className="flex items-center gap-2 font-bold text-brand-gold">
              <Clock className="w-4 h-4" />
              <span>{t('header.store_hours')}</span>
            </div>
            <div className="flex items-center gap-2 text-brand-ivory/80">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
              <span>124 Heritage Handloom Avenue, Salem - 636001</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <VisualPlaceholder
            title="Salem Showroom Bridal Lounge"
            category="Showroom Ambience"
            aspectRatio="portrait"
            className="rounded-2xl shadow-md border border-brand-ivory-border"
          />
          <VisualPlaceholder
            title="Personal Silk Drapery Session"
            category="Styling Consultation"
            aspectRatio="portrait"
            className="rounded-2xl shadow-md border border-brand-ivory-border mt-6"
          />
        </div>
      </div>
    </section>
  );
};
