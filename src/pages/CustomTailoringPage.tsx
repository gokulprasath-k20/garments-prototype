import React from 'react';
import { SEO } from '../components/common/SEO';
import { useLanguage } from '../context/LanguageContext';
import { TailoringForm } from '../components/forms/TailoringForm';
import {
  Scissors,
  Sparkles,
  Shirt,
  Ruler,
  Package,
} from 'lucide-react';
import { ScrollReveal, StaggerContainer } from '../components/animation/ScrollReveal';

export const CustomTailoringPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <SEO
        title={t('page.tailoring.title')}
        description="Schedule a master custom tailoring consultation at Aadhira Loom & Lifestyle. Express shirt tailoring, wedding suitings, traditional silk dhotis, and designer blouses."
      />

      {/* Header Section */}
      <ScrollReveal animation="fade-up-3d">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold-dark text-xs font-semibold uppercase tracking-wider border border-brand-gold/40">
            <Scissors className="w-3.5 h-3.5" />
            <span>Bespoke Atelier &amp; Master Stitching</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand-charcoal">
            {t('page.tailoring.heading')}
          </h1>
          <p className="text-base text-brand-charcoal-muted leading-relaxed">
            {t('page.tailoring.subheading')} From express shirt stitching to handcrafted wedding sherwanis and intricate silk blouses, experience unmatched artisanal precision.
          </p>
        </div>
      </ScrollReveal>

      {/* 3-Step Booking Experience */}
      <section className="space-y-6">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
              Simple 3-Step Booking
            </span>
            <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
              How Our Atelier Experience Works
            </h2>
          </div>
        </ScrollReveal>

        <StaggerContainer animation="flip-up" staggerInterval={120} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm text-center space-y-3 relative h-full hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-brand-gold/20 text-brand-gold-dark border border-brand-gold/40 mx-auto flex items-center justify-center font-bold font-serif text-xl">
              1
            </div>
            <h3 className="font-serif text-lg font-semibold text-brand-charcoal">
              1. Choose Fabric
            </h3>
            <p className="text-xs text-brand-charcoal-muted leading-relaxed">
              Select from our wide collection of store handloom silks, Egyptian cottons, and linen weaves, or bring your own cherished fabric.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm text-center space-y-3 relative h-full hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-brand-gold/20 text-brand-gold-dark border border-brand-gold/40 mx-auto flex items-center justify-center font-bold font-serif text-xl">
              2
            </div>
            <h3 className="font-serif text-lg font-semibold text-brand-charcoal">
              2. Personalize Fit &amp; Style
            </h3>
            <p className="text-xs text-brand-charcoal-muted leading-relaxed">
              Choose your preferred fit (Slim, Regular, Comfort), lapels, collar style, sleeve cuffs, piping detail, or custom embroidery patterns.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm text-center space-y-3 relative h-full hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-brand-gold/20 text-brand-gold-dark border border-brand-gold/40 mx-auto flex items-center justify-center font-bold font-serif text-xl">
              3
            </div>
            <h3 className="font-serif text-lg font-semibold text-brand-charcoal">
              3. Showroom Fitting
            </h3>
            <p className="text-xs text-brand-charcoal-muted leading-relaxed">
              Visit our Salem flagship showroom for expert trial measurement by master tailors with personalized fitting and hand finishing.
            </p>
          </div>
        </StaggerContainer>
      </section>

      {/* Atelier Highlights: Express Shirt, Fabric Selection, Measurements, Fit Preferences & Estimated Delivery */}
      <StaggerContainer animation="fade-up-3d" staggerInterval={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl border border-brand-ivory-border shadow-sm space-y-2 h-full hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 rounded-lg bg-brand-emerald-subtle text-brand-emerald flex items-center justify-center">
            <Shirt className="w-5 h-5" />
          </div>
          <h4 className="font-serif text-base font-bold text-brand-charcoal">Express Shirt Tailoring</h4>
          <p className="text-xs text-brand-charcoal-muted leading-relaxed">
            Need a crisp, custom-fitted shirt urgently? Our Salem atelier provides express 24-to-48 hour shirt tailoring using premium cotton and silk blends.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-brand-ivory-border shadow-sm space-y-2 h-full hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 rounded-lg bg-brand-emerald-subtle text-brand-emerald flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-brand-gold" />
          </div>
          <h4 className="font-serif text-base font-bold text-brand-charcoal">Fabric Selection Info</h4>
          <p className="text-xs text-brand-charcoal-muted leading-relaxed">
            Access over 200+ exclusive in-store fabrics ranging from Salem raw silk, Mulberry silk, linen, to pure khadi cotton, or bring your own fabric.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-brand-ivory-border shadow-sm space-y-2 h-full hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 rounded-lg bg-brand-emerald-subtle text-brand-emerald flex items-center justify-center">
            <Ruler className="w-5 h-5" />
          </div>
          <h4 className="font-serif text-base font-bold text-brand-charcoal">Measurement Consultation</h4>
          <p className="text-xs text-brand-charcoal-muted leading-relaxed">
            Our experienced master tailors conduct detailed 15-point body measurement consultations ensuring perfect shoulder slope, drape, and armhole comfort.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-brand-ivory-border shadow-sm space-y-2 h-full hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 rounded-lg bg-brand-emerald-subtle text-brand-emerald flex items-center justify-center">
            <Package className="w-5 h-5 text-brand-gold" />
          </div>
          <h4 className="font-serif text-base font-bold text-brand-charcoal">Estimated Delivery</h4>
          <p className="text-xs text-brand-charcoal-muted leading-relaxed">
            Standard delivery timeline: 24-48 hrs for Express Shirts, 3-5 days for Custom Blouses &amp; Suits, with express rush service available upon request.
          </p>
        </div>
      </StaggerContainer>

      {/* Main Form Section */}
      <ScrollReveal animation="fade-up-3d">
        <div className="max-w-3xl mx-auto">
          <TailoringForm />
        </div>
      </ScrollReveal>
    </div>
  );
};
