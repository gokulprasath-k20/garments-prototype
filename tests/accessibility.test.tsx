import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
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
import { VisualPlaceholder } from '../src/components/common/VisualPlaceholder';

window.scrollTo = vi.fn();

const renderPageWithProviders = (ui: React.ReactElement, { route = '/' } = {}) => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <LanguageProvider>
        <ProductProvider>
          <EnquiryProvider>
            <div className="min-h-screen flex flex-col bg-brand-ivory text-brand-charcoal">
              <AnnouncementBar />
              <Header />
              <main className="flex-grow">
                {ui}
              </main>
              <Footer />
            </div>
          </EnquiryProvider>
        </ProductProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
};

describe('Milestone 4 - Accessibility Verification', () => {
  it('renders semantic landmark HTML tags (header, nav, main, section, footer)', () => {
    const { container } = renderPageWithProviders(<HomePage />);

    expect(container.querySelector('header')).toBeInTheDocument();
    expect(container.querySelector('nav')).toBeInTheDocument();
    expect(container.querySelector('main')).toBeInTheDocument();
    expect(container.querySelector('footer')).toBeInTheDocument();

    const sections = container.querySelectorAll('section');
    expect(sections.length).toBeGreaterThanOrEqual(10);
  });

  it('ensures all VisualPlaceholder elements include alt text and category tags', () => {
    render(
      <VisualPlaceholder
        title="Silk Saree Motif"
        category="Heritage Silks"
        aspectRatio="portrait"
      />
    );

    const imgElement = screen.getByRole('img', { name: /Silk Saree Motif/i });
    expect(imgElement).toBeInTheDocument();
    expect(imgElement).toHaveAttribute('aria-label', 'Silk Saree Motif (Heritage Silks visual placeholder)');
    expect(screen.getByText('Heritage Silks')).toBeInTheDocument();
  });

  it('provides accessible aria-expanded attributes on interactive controls', () => {
    renderPageWithProviders(<Header />);

    const menuButtons = screen.getAllByRole('button', { name: /Open navigation menu|Close navigation menu/i });
    expect(menuButtons.length).toBeGreaterThan(0);
    expect(menuButtons[0]).toHaveAttribute('aria-expanded');
  });

  it('enforces single H1 on every routed page', () => {
    const pageCases = [
      { name: 'HomePage', page: <HomePage /> },
      { name: 'CollectionsPage', page: <CollectionsPage /> },
      { name: 'ProductDetailPage', page: <ProductDetailPage />, route: '/product/p1' },
      { name: 'CustomTailoringPage', page: <CustomTailoringPage /> },
      { name: 'AboutPage', page: <AboutPage /> },
      { name: 'ContactPage', page: <ContactPage /> },
      { name: 'NotFoundPage', page: <NotFoundPage /> },
    ];

    for (const testCase of pageCases) {
      const { container, unmount } = renderPageWithProviders(testCase.page, { route: testCase.route || '/' });
      const h1Count = container.querySelectorAll('h1').length;
      expect(h1Count).toBe(1);
      unmount();
    }
  });
});
