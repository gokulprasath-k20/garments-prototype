import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../src/context/LanguageContext';
import { ProductProvider } from '../src/context/ProductContext';
import { EnquiryProvider } from '../src/context/EnquiryContext';

import { HomePage } from '../src/pages/HomePage';
import { CollectionsPage } from '../src/pages/CollectionsPage';
import { ProductDetailPage } from '../src/pages/ProductDetailPage';
import { CustomTailoringPage } from '../src/pages/CustomTailoringPage';
import { AboutPage } from '../src/pages/AboutPage';
import { ContactPage } from '../src/pages/ContactPage';
import { NotFoundPage } from '../src/pages/NotFoundPage';
import { AnnouncementBar } from '../src/components/layout/AnnouncementBar';
import { Header } from '../src/components/layout/Header';
import { Footer } from '../src/components/layout/Footer';

window.scrollTo = vi.fn();

const renderWithProviders = (ui: React.ReactElement, { route = '/' } = {}) => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <LanguageProvider>
        <ProductProvider>
          <EnquiryProvider>
            {ui}
          </EnquiryProvider>
        </ProductProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
};

describe('Milestone 4 - Page Hardening & Section Integrity', () => {
  describe('H1 Tag Count Verification', () => {
    it('verifies HomePage has exactly 1 H1 element', () => {
      renderWithProviders(<HomePage />);
      const h1s = screen.getAllByRole('heading', { level: 1 });
      expect(h1s).toHaveLength(1);
    });

    it('verifies CollectionsPage has exactly 1 H1 element', () => {
      renderWithProviders(<CollectionsPage />);
      const h1s = screen.getAllByRole('heading', { level: 1 });
      expect(h1s).toHaveLength(1);
    });

    it('verifies ProductDetailPage has exactly 1 H1 element', () => {
      renderWithProviders(<ProductDetailPage />, { route: '/product/p1' });
      const h1s = screen.getAllByRole('heading', { level: 1 });
      expect(h1s).toHaveLength(1);
    });

    it('verifies CustomTailoringPage has exactly 1 H1 element', () => {
      renderWithProviders(<CustomTailoringPage />);
      const h1s = screen.getAllByRole('heading', { level: 1 });
      expect(h1s).toHaveLength(1);
    });

    it('verifies AboutPage has exactly 1 H1 element', () => {
      renderWithProviders(<AboutPage />);
      const h1s = screen.getAllByRole('heading', { level: 1 });
      expect(h1s).toHaveLength(1);
      expect(h1s[0].textContent).toMatch(/About Aadhira Loom & Lifestyle|ஆதிரா லும் & லைஃப்ஸ்டைல் பற்றி/i);
    });

    it('verifies ContactPage has exactly 1 H1 element', () => {
      renderWithProviders(<ContactPage />);
      const h1s = screen.getAllByRole('heading', { level: 1 });
      expect(h1s).toHaveLength(1);
    });

    it('verifies NotFoundPage has exactly 1 H1 element', () => {
      renderWithProviders(<NotFoundPage />);
      const h1s = screen.getAllByRole('heading', { level: 1 });
      expect(h1s).toHaveLength(1);
      expect(h1s[0].textContent).toMatch(/404 - Page Not Found|404 - பக்கம் கிடைக்கவில்லை/i);
    });
  });

  describe('Home Page 15 Sections Presence', () => {
    it('renders all 15 required sections across the Home Page shell', () => {
      const { container } = renderWithProviders(
        <div className="min-h-screen flex flex-col bg-brand-ivory text-brand-charcoal">
          <AnnouncementBar />
          <Header />
          <main className="flex-grow">
            <HomePage />
          </main>
          <Footer />
        </div>
      );

      const sectionNames = [
        'announcement-bar',
        'header',
        'hero',
        'trust-highlights',
        'featured-collections',
        'new-arrivals',
        'custom-tailoring-story',
        'process-steps',
        'fabric-categories',
        'lookbook-gallery',
        'testimonials',
        'store-experience',
        'faq-accordion',
        'map-placeholder',
        'footer',
      ];

      for (const sectionName of sectionNames) {
        const el = container.querySelector(`[data-section="${sectionName}"]`);
        expect(el).toBeInTheDocument();
      }
    });
  });

  describe('FAQ Accordion Toggle Behavior', () => {
    it('toggles FAQ accordion open and closed with aria-expanded attribute', () => {
      renderWithProviders(<HomePage />);

      const faqBtn = screen.getByRole('button', {
        name: /What is the turnaround time for express custom tailoring in Salem\?/i,
      });

      // Initially open ('faq-1' is default open)
      expect(faqBtn).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByText(/24-to-48 hour shirt and designer blouse tailoring/i)).toBeInTheDocument();

      // Toggle close
      fireEvent.click(faqBtn);
      expect(faqBtn).toHaveAttribute('aria-expanded', 'false');

      // Toggle open again
      fireEvent.click(faqBtn);
      expect(faqBtn).toHaveAttribute('aria-expanded', 'true');
    });
  });

  describe('Custom 404 Page Requirements', () => {
    it('renders NotFoundPage with 404 heading, message, return to Home, and return to Collections CTAs', () => {
      renderWithProviders(<NotFoundPage />);

      expect(screen.getByRole('heading', { level: 1, name: /404 - Page Not Found/i })).toBeInTheDocument();
      expect(screen.getByText(/The page or garment collection you are looking for does not exist/i)).toBeInTheDocument();

      const homeCta = screen.getByRole('link', { name: /Return to Homepage/i });
      expect(homeCta).toBeInTheDocument();
      expect(homeCta).toHaveAttribute('href', '/');

      const collectionsCta = screen.getByRole('link', { name: /Browse Collections/i });
      expect(collectionsCta).toBeInTheDocument();
      expect(collectionsCta).toHaveAttribute('href', '/collections');
    });
  });

  describe('About Page Requirements', () => {
    it('renders AboutPage with Salem heritage story, Silk Mark purity, and prototype notice', () => {
      renderWithProviders(<AboutPage />);

      expect(screen.getByRole('heading', { level: 1, name: /About Aadhira Loom & Lifestyle/i })).toBeInTheDocument();
      expect(screen.getByText(/Established in 1988 in the historic handloom city of/i)).toBeInTheDocument();
      expect(screen.getByText(/Silk Mark Purity/i)).toBeInTheDocument();
      expect(screen.getByText(/Master Craftsmanship/i)).toBeInTheDocument();
      expect(screen.getByText(/Artisan Welfare/i)).toBeInTheDocument();
      expect(
        screen.getAllByText(/Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store./i)[0]
      ).toBeInTheDocument();
    });
  });
});
