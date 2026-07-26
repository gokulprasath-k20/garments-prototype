import React from 'react';
import { SEO } from '../components/common/SEO';
import { useLanguage } from '../context/LanguageContext';
import { Hero } from '../components/home/Hero';
import { TrustHighlights } from '../components/home/TrustHighlights';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { NewArrivals } from '../components/home/NewArrivals';
import { CustomTailoringStory } from '../components/home/CustomTailoringStory';
import { ProcessSteps } from '../components/home/ProcessSteps';
import { FabricCategories } from '../components/home/FabricCategories';
import { LookbookGallery } from '../components/home/LookbookGallery';
import { Testimonials } from '../components/home/Testimonials';
import { StoreExperience } from '../components/home/StoreExperience';
import { FAQAccordion } from '../components/home/FAQAccordion';
import { MapPlaceholder } from '../components/home/MapPlaceholder';
import { ScrollReveal } from '../components/animation/ScrollReveal';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-12 pb-16">
      <SEO
        title={t('page.home.title')}
        description="Explore pure Salem silk sarees, handcrafted men's kurtas, raw handloom fabrics, and custom tailoring services at Aadhira Loom & Lifestyle, Salem."
      />

      {/* Section 3: Hero */}
      <Hero />

      {/* Section 4: Trust Highlights (Internal StaggerContainer) */}
      <TrustHighlights />

      {/* Section 5: Featured Collections (Internal StaggerContainer) */}
      <FeaturedCollections />

      {/* Section 6: New Arrivals */}
      <ScrollReveal animation="fade-up-3d">
        <NewArrivals />
      </ScrollReveal>

      {/* Section 7: Custom Tailoring Story */}
      <ScrollReveal animation="fade-left">
        <CustomTailoringStory />
      </ScrollReveal>

      {/* Section 8: Process Steps */}
      <ScrollReveal animation="reveal-drape">
        <ProcessSteps />
      </ScrollReveal>

      {/* Section 9: Fabric Categories (Internal StaggerContainer) */}
      <FabricCategories />

      {/* Section 10: Lookbook Gallery */}
      <ScrollReveal animation="zoom-out-enter" duration={900}>
        <LookbookGallery />
      </ScrollReveal>

      {/* Section 11: Testimonials (Internal StaggerContainer) */}
      <Testimonials />

      {/* Section 12: Store Experience */}
      <ScrollReveal animation="fade-up-3d">
        <StoreExperience />
      </ScrollReveal>

      {/* Section 13: FAQ Accordion */}
      <ScrollReveal animation="flip-up">
        <FAQAccordion />
      </ScrollReveal>

      {/* Section 14: Map Placeholder */}
      <ScrollReveal animation="zoom-out-enter" delay={100}>
        <MapPlaceholder />
      </ScrollReveal>
    </div>
  );
};

export default HomePage;
