import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const ProcessSteps: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      num: '01',
      title: t('home.process.step1'),
      desc: t('home.process.step1_desc'),
    },
    {
      num: '02',
      title: t('home.process.step2'),
      desc: t('home.process.step2_desc'),
    },
    {
      num: '03',
      title: t('home.process.step3'),
      desc: t('home.process.step3_desc'),
    },
  ];

  return (
    <section aria-label="Process Steps" data-section="process-steps" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-brand-emerald">
          Bespoke Journey
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal">
          {t('home.process.title')}
        </h2>
        <p className="text-sm text-brand-charcoal-muted">
          {t('home.process.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step) => (
          <div
            key={step.num}
            className="bg-white p-8 rounded-2xl border border-brand-ivory-border shadow-sm text-center space-y-4 hover:shadow-md transition-shadow relative"
          >
            <div className="w-14 h-14 rounded-full bg-brand-gold/20 text-brand-gold-dark border-2 border-brand-gold mx-auto flex items-center justify-center font-serif text-2xl font-bold">
              {step.num}
            </div>
            <h3 className="font-serif text-xl font-bold text-brand-charcoal">
              {step.title}
            </h3>
            <p className="text-xs text-brand-charcoal-muted leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
