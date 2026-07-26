import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Scissors, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { VisualPlaceholder } from '../common/VisualPlaceholder';

export const CustomTailoringStory: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section aria-label="Custom Tailoring Story" data-section="custom-tailoring-story" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-3xl border border-brand-ivory-border shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-6 sm:p-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold-dark text-xs font-semibold uppercase tracking-wider">
            <Scissors className="w-4 h-4 text-brand-emerald" />
            <span>Salem Master Atelier</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal leading-tight">
            {t('home.tailoring.title')}
          </h2>

          <p className="text-sm text-brand-charcoal-muted leading-relaxed">
            {t('home.tailoring.desc')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-brand-ivory/60 border border-brand-ivory-border">
              <Clock className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-xs font-bold text-brand-charcoal uppercase">24-48 Hr Express Stitching</h3>
                <p className="text-[11px] text-brand-charcoal-muted mt-0.5">Rapid turnaround for cotton &amp; silk shirts.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-brand-ivory/60 border border-brand-ivory-border">
              <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-xs font-bold text-brand-charcoal uppercase">15-Point Body Fit</h3>
                <p className="text-[11px] text-brand-charcoal-muted mt-0.5">Precision measurement by senior tailors.</p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Link
              to="/tailoring"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-brand-ivory font-semibold text-xs uppercase tracking-wider shadow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
            >
              <Scissors className="w-4 h-4 text-brand-gold" />
              <span>{t('btn.book_tailoring')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-lg border border-brand-ivory-border">
          <VisualPlaceholder
            title="Master Tailor Hand-Finishing Silk Suit"
            category="Salem Atelier Studio"
            aspectRatio="portrait"
          />
        </div>
      </div>
    </section>
  );
};
