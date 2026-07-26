import React from 'react';
import { SEO } from '../components/common/SEO';
import { useLanguage } from '../context/LanguageContext';
import { Award, Heart, ShieldCheck, ShieldAlert } from 'lucide-react';
import { VisualPlaceholder } from '../components/common/VisualPlaceholder';
import { ScrollReveal } from '../components/animation/ScrollReveal';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <SEO
        title={t('page.about.title')}
        description="Learn about Aadhira Loom & Lifestyle's 35+ year legacy in Salem handloom silk weaving, weaver cluster direct sourcing, and bespoke South Indian garments."
      />

      {/* Header Section with single H1 */}
      <ScrollReveal animation="fade-up">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-emerald">
            Our Heritage Story
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand-charcoal">
            {t('page.about.heading')}
          </h1>
          <p className="text-base text-brand-charcoal-muted leading-relaxed">
            {t('page.about.subheading')}
          </p>
        </div>
      </ScrollReveal>

      {/* Heritage Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <ScrollReveal animation="fade-left">
          <VisualPlaceholder
            title="Salem Handloom Shuttle Weaving Studio"
            category="Salem Heritage Weaving"
            aspectRatio="video"
            className="rounded-2xl shadow-md border border-brand-ivory-border"
          />
        </ScrollReveal>

        <ScrollReveal animation="fade-right" delay={150}>
          <div className="space-y-4 text-sm text-brand-charcoal leading-relaxed">
            <h2 className="font-serif text-2xl font-bold text-brand-emerald">
              Salem Weaving Legacy &amp; Modern Tailoring
            </h2>
            <p>
              Established in 1988 in the historic handloom city of <strong>Salem, Tamil Nadu</strong>, <strong>Aadhira Loom &amp; Lifestyle</strong> began as a modest weaving collective dedicated to preserving the fine artistry of authentic handloom drapes and traditional menswear.
            </p>
            <p>
              Every warp and weft in our sarees and unstitched fabrics tells a story of patience, precision, and cultural pride. By working directly with over 150 master weaver families across Salem, Sirumugai, and Kanchipuram, we eliminate intermediaries, ensuring fair artisan livelihoods while delivering uncompromised fabric purity.
            </p>
            <p>
              Today, we bridge tradition with modern elegance by combining heritage loom fabrics with an in-house master custom tailoring atelier, bringing custom fit luxury to contemporary wardrobes.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Store Values Grid */}
      <ScrollReveal animation="fade-up">
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
            Guiding Principles
          </span>
          <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
            Our Pillars of Craftsmanship &amp; Purity
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm space-y-3">
            <Award className="w-8 h-8 text-brand-gold" />
            <h3 className="font-serif text-lg font-bold text-brand-charcoal">Silk Mark Purity</h3>
            <p className="text-xs text-brand-charcoal-muted leading-relaxed">
              100% certified pure silk weaves backed by Silk Mark Organization of India authenticity guarantees.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm space-y-3">
            <ShieldCheck className="w-8 h-8 text-brand-gold" />
            <h3 className="font-serif text-lg font-bold text-brand-charcoal">Master Craftsmanship</h3>
            <p className="text-xs text-brand-charcoal-muted leading-relaxed">
              Decades of expertise in handloom shuttle weaving, hand zari border creation, and bespoke pattern drafting.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm space-y-3">
            <Heart className="w-8 h-8 text-brand-gold" />
            <h3 className="font-serif text-lg font-bold text-brand-charcoal">Artisan Welfare</h3>
            <p className="text-xs text-brand-charcoal-muted leading-relaxed">
              Direct weaver cluster engagement empowering traditional loom weaver families across Tamil Nadu.
            </p>
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* Private Prototype Demo Notice */}
      <ScrollReveal animation="blur-in">
        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-2xl text-xs text-amber-900 flex items-start gap-4 shadow-sm max-w-4xl mx-auto">
          <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-sm block">Private Concept Prototype Notice</span>
            <p className="leading-relaxed">
              Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store.
            </p>
          </div>
        </div>
      </ScrollReveal>

    </div>
  );
};

export default AboutPage;
