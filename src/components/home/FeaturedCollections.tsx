import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowRight } from 'lucide-react';
import { VisualPlaceholder } from '../common/VisualPlaceholder';
import { StaggerContainer } from '../animation/ScrollReveal';

export const FeaturedCollections: React.FC = () => {
  const { t } = useLanguage();

  const categories = [
    {
      id: 'men',
      title: t('home.categories.men'),
      desc: t('home.categories.men_desc'),
      placeholderTitle: 'Men\'s Silk Kurta & Suit',
      categoryTag: 'Men\'s Fashion',
      link: '/collections?category=men',
    },
    {
      id: 'women',
      title: t('home.categories.women'),
      desc: t('home.categories.women_desc'),
      placeholderTitle: 'Kanchipuram Pure Zari Saree',
      categoryTag: 'Women\'s Silks',
      link: '/collections?category=women',
    },
    {
      id: 'kids',
      title: t('home.categories.kids'),
      desc: t('home.categories.kids_desc'),
      placeholderTitle: 'Kids Handloom Festive Set',
      categoryTag: 'Kids Collection',
      link: '/collections?category=kids',
    },
    {
      id: 'fabrics',
      title: t('home.categories.fabrics'),
      desc: t('home.categories.fabrics_desc'),
      placeholderTitle: 'Unstitched Raw Silk & Cotton',
      categoryTag: 'Unstitched Fabrics',
      link: '/collections?category=fabrics',
    },
  ];

  return (
    <section aria-label="Featured Collections" data-section="featured-collections" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-brand-emerald">
          Curated Showcase
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal">
          {t('home.categories.title')}
        </h2>
        <p className="text-sm text-brand-charcoal-muted">
          {t('home.categories.subtitle')}
        </p>
      </div>

      <StaggerContainer animation="flip-up" staggerInterval={130} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-2xl border border-brand-ivory-border shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group h-full"
          >
            <div className="relative overflow-hidden">
              <VisualPlaceholder
                title={cat.placeholderTitle}
                category={cat.categoryTag}
                aspectRatio="portrait"
              />
            </div>
            <div className="p-5 flex flex-col flex-grow space-y-3">
              <h3 className="font-serif text-lg font-bold text-brand-charcoal group-hover:text-brand-emerald transition-colors">
                {cat.title}
              </h3>
              <p className="text-xs text-brand-charcoal-muted leading-relaxed flex-grow">
                {cat.desc}
              </p>
              <div className="pt-2">
                <Link
                  to={cat.link}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-emerald hover:text-brand-emerald-dark transition-colors uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
                >
                  <span>{t('btn.explore_collections')}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </StaggerContainer>
    </section>
  );
};
