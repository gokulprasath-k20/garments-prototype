import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { testimonials } from '../../data/testimonials';
import { Star, Quote, Info } from 'lucide-react';
import { StaggerContainer } from '../animation/ScrollReveal';

export const Testimonials: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section aria-label="Customer Testimonials" data-section="testimonials" className="bg-brand-ivory/80 py-16 px-4 sm:px-6 lg:px-8 border-y border-brand-gold/20">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Info className="w-3.5 h-3.5 text-amber-700" />
            <span>Demo Testimonials Notice</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal">
            {t('home.testimonials.title')}
          </h2>

          <p className="text-sm text-brand-charcoal-muted">
            {t('home.testimonials.subtitle')}
          </p>
        </div>

        <StaggerContainer animation="fade-up-3d" staggerInterval={140} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4 relative h-full"
            >
              <Quote className="w-8 h-8 text-brand-gold/30 absolute top-4 right-4" />

              <div className="space-y-3">
                <div className="flex items-center gap-1 text-brand-gold">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold" />
                  ))}
                </div>

                <p className="text-xs text-brand-charcoal leading-relaxed italic">
                  "{language === 'ta' ? item.commentTa : item.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-brand-ivory-border space-y-1">
                <h3 className="font-serif text-sm font-bold text-brand-charcoal">
                  {item.name}
                </h3>
                <div className="flex items-center justify-between text-[11px] text-brand-charcoal-muted">
                  <span>{item.location} • {item.role}</span>
                  <span className="font-semibold text-brand-emerald">{item.garmentPurchased}</span>
                </div>
              </div>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
