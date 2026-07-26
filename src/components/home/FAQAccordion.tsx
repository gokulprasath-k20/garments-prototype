import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { faqs } from '../../data/FAQs';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQAccordion: React.FC = () => {
  const { language, t } = useLanguage();
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section aria-label="Frequently Asked Questions" data-section="faq-accordion" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-emerald-subtle text-brand-emerald text-xs font-semibold uppercase tracking-wider">
          <HelpCircle className="w-4 h-4 text-brand-emerald" />
          <span>Customer Information</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal">
          {t('home.faq.title')}
        </h2>
        <p className="text-sm text-brand-charcoal-muted">
          {t('home.faq.subtitle')}
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => {
          const isOpen = openFaqId === faq.id;
          const questionText = language === 'ta' ? faq.questionTa : faq.question;
          const answerText = language === 'ta' ? faq.answerTa : faq.answer;

          return (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-brand-ivory-border shadow-sm overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-base font-bold text-brand-charcoal hover:text-brand-emerald transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
              >
                <span>{questionText}</span>
                <ChevronDown
                  className={`w-5 h-5 text-brand-gold shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={`faq-answer-${faq.id}`}
                  className="px-5 pb-5 pt-1 border-t border-brand-ivory-border/60 text-xs text-brand-charcoal-muted leading-relaxed animate-fadeIn"
                >
                  <p>{answerText}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
