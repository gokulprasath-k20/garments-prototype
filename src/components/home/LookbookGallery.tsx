import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { VisualPlaceholder } from '../common/VisualPlaceholder';

export const LookbookGallery: React.FC = () => {
  const { t } = useLanguage();

  const lookbookItems = [
    {
      title: 'Bridal Heritage Ensemble',
      tag: 'Festive Lookbook',
      desc: 'Crimson Kanchipuram zari saree paired with hand-embroidered velvet blouse and antique gold temple jewelry styling.',
    },
    {
      title: 'Royal Groom Kurta & Coat',
      tag: 'Bespoke Lookbook',
      desc: 'Ivory raw silk layered kurta with custom tailored bandhgala vest and handcrafted Salem silk dhoti drape.',
    },
    {
      title: 'Summer Linen Casuals',
      tag: 'Contemporary Lookbook',
      desc: 'Pastel olive organic linen shirt paired with tailored cotton trousers for effortless weekend sophistication.',
    },
  ];

  return (
    <section aria-label="Lookbook Gallery" data-section="lookbook-gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-brand-emerald">
          Style Inspiration
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal">
          {t('home.lookbook.title')}
        </h2>
        <p className="text-sm text-brand-charcoal-muted">
          {t('home.lookbook.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {lookbookItems.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-brand-ivory-border shadow-sm overflow-hidden flex flex-col group hover:shadow-lg transition-shadow"
          >
            <VisualPlaceholder
              title={item.title}
              category={item.tag}
              aspectRatio="portrait"
            />
            <div className="p-6 space-y-2 flex-grow">
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand-gold-dark bg-brand-gold/10 px-2.5 py-1 rounded">
                {item.tag}
              </span>
              <h3 className="font-serif text-xl font-bold text-brand-charcoal pt-1">
                {item.title}
              </h3>
              <p className="text-xs text-brand-charcoal-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
