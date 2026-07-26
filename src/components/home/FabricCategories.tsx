import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router-dom';
import { StaggerContainer } from '../animation/ScrollReveal';

export const FabricCategories: React.FC = () => {
  const { t } = useLanguage();

  const fabrics = [
    { name: 'Organic Handloom Cotton', type: 'Cotton', desc: 'Breathable combed South Indian cottons.' },
    { name: 'Pure French Linen', type: 'Linen', desc: 'Lightweight, crisp linen for summer shirts.' },
    { name: 'Artisanal Weave Denim', type: 'Denim', desc: 'Durable handloom slub denim textiles.' },
    { name: 'Flowing Silk Rayon', type: 'Rayon', desc: 'Soft drape rayon for festive ethnic tops.' },
    { name: 'Comfort Stretch Blends', type: 'Stretch Blends', desc: 'Flexible cotton-elastane formal suitings.' },
    { name: 'Zari Occasion Silk', type: 'Occasion Fabrics', desc: 'Rich mulberry & raw silk wedding weaves.' },
  ];

  return (
    <section aria-label="Fabric Categories" data-section="fabric-categories" className="bg-brand-emerald-dark text-brand-ivory py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-gold">
            Raw Material Pureness
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-ivory">
            {t('home.fabrics.title')}
          </h2>
          <p className="text-sm text-brand-ivory/80">
            {t('home.fabrics.subtitle')}
          </p>
        </div>

        <StaggerContainer animation="fade-up-3d" staggerInterval={90} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {fabrics.map((fabric, idx) => (
            <Link
              key={idx}
              to="/collections?category=fabrics"
              className="bg-brand-emerald/80 border border-brand-gold/30 hover:border-brand-gold p-4 rounded-xl text-center flex flex-col items-center space-y-2 hover:bg-brand-emerald hover:-translate-y-1 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold h-full"
            >
              <div className="w-10 h-10 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center font-bold text-sm">
                {fabric.type.slice(0, 2).toUpperCase()}
              </div>
              <h3 className="font-serif text-sm font-semibold text-brand-ivory group-hover:text-brand-gold transition-colors">
                {fabric.name}
              </h3>
              <p className="text-[11px] text-brand-ivory/70 leading-tight">
                {fabric.desc}
              </p>
            </Link>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
