import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Users, Maximize, Scissors, Sparkles } from 'lucide-react';
import { StaggerContainer } from '../animation/ScrollReveal';

export const TrustHighlights: React.FC = () => {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: Users,
      title: t('home.trust.family'),
      desc: t('home.trust.family_desc'),
    },
    {
      icon: Maximize,
      title: t('home.trust.sizes'),
      desc: t('home.trust.sizes_desc'),
    },
    {
      icon: Sparkles,
      title: t('home.trust.fabrics'),
      desc: t('home.trust.fabrics_desc'),
    },
    {
      icon: Scissors,
      title: t('home.trust.tailoring'),
      desc: t('home.trust.tailoring_desc'),
    },
  ];

  return (
    <section aria-label="Trust Highlights" data-section="trust-highlights" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <StaggerContainer animation="fade-up-3d" staggerInterval={120} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-start space-y-3 h-full"
            >
              <div className="p-3 rounded-xl bg-brand-emerald-subtle text-brand-emerald">
                <Icon className="w-6 h-6 text-brand-emerald" />
              </div>
              <h2 className="font-serif text-lg font-bold text-brand-charcoal">
                {item.title}
              </h2>
              <p className="text-xs text-brand-charcoal-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </StaggerContainer>
    </section>
  );
};
