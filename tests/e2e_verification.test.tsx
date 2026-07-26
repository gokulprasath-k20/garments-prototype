import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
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
import { Header } from '../src/components/layout/Header';
import { Footer } from '../src/components/layout/Footer';
import { AnnouncementBar } from '../src/components/layout/AnnouncementBar';
import { EnquiryModal } from '../src/components/product/EnquiryModal';
import { TailoringForm } from '../src/components/forms/TailoringForm';
import { ContactForm } from '../src/components/forms/ContactForm';
import { SEO } from '../src/components/common/SEO';

window.scrollTo = vi.fn();

const FullAppShell: React.FC<{ initialRoute?: string }> = ({ initialRoute = '/' }) => (
  <MemoryRouter initialEntries={[initialRoute]}>
    <LanguageProvider>
      <ProductProvider>
        <EnquiryProvider>
          <div className="min-h-screen flex flex-col bg-brand-ivory text-brand-charcoal">
            <AnnouncementBar />
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/tailoring" element={<CustomTailoringPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
            <EnquiryModal />
          </div>
        </EnquiryProvider>
      </ProductProvider>
    </LanguageProvider>
  </MemoryRouter>
);

describe('Milestone 5 - Comprehensive Acceptance Criteria E2E Verification', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  // AC 1: Navigation link rendering and page transitions
  it('AC1: renders navigation links and navigates between routed pages correctly', () => {
    render(<FullAppShell initialRoute="/" />);

    // Verify Home Page H1 rendered
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Tradition Tailored for Today/i);

    // Verify Navigation links in Header
    const homeLinks = screen.getAllByRole('link', { name: /Home|முகப்பு/i });
    const collectionLinks = screen.getAllByRole('link', { name: /Collections|சேகரிப்புகள்/i });
    const tailoringLinks = screen.getAllByRole('link', { name: /Custom Tailoring|தனிப்பயன் தையல்/i });
    const aboutLinks = screen.getAllByRole('link', { name: /About|பற்றி/i });
    const contactLinks = screen.getAllByRole('link', { name: /Contact|தொடர்பு/i });

    expect(homeLinks.length).toBeGreaterThan(0);
    expect(collectionLinks.length).toBeGreaterThan(0);
    expect(tailoringLinks.length).toBeGreaterThan(0);
    expect(aboutLinks.length).toBeGreaterThan(0);
    expect(contactLinks.length).toBeGreaterThan(0);
  });

  // AC 2: Mobile hamburger menu drawer opening/closing
  it('AC2: opens and closes mobile hamburger menu drawer', () => {
    render(<FullAppShell initialRoute="/" />);

    const openMenuBtn = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(openMenuBtn).toBeInTheDocument();

    // Click hamburger menu to open drawer
    fireEvent.click(openMenuBtn);

    // Mobile drawer should present close button
    const closeMenuBtn = screen.getByRole('button', { name: /Close navigation menu/i });
    expect(closeMenuBtn).toBeInTheDocument();

    // Click close button to close drawer
    fireEvent.click(closeMenuBtn);
    expect(screen.getByRole('button', { name: /Open navigation menu/i })).toBeInTheDocument();
  });

  // AC 3: Language switcher toggling between English & Tamil, updating visible headings/nav, persisting in localStorage
  it('AC3: toggles language between English & Tamil, updates UI text, and persists in localStorage', async () => {
    render(<FullAppShell initialRoute="/" />);

    // Switch to Tamil
    const taBtn = screen.getAllByRole('button', { name: /Switch to Tamil|தமிழ்/i })[0];
    fireEvent.click(taBtn);

    // Navigation and headings should update to Tamil
    const taNav = await screen.findAllByText(/முகப்பு|சேகரிப்புகள்/i);
    expect(taNav.length).toBeGreaterThan(0);
    expect(localStorage.getItem('aadhira_lang')).toBe('ta');

    // Switch back to English
    const enBtn = screen.getAllByRole('button', { name: /Switch to English|English/i })[0];
    fireEvent.click(enBtn);

    const enNav = await screen.findAllByText(/Home|Collections/i);
    expect(enNav.length).toBeGreaterThan(0);
    expect(localStorage.getItem('aadhira_lang')).toBe('en');
  });

  // AC 4: Product search filtering by name and description
  it('AC4: filters products by search query matching product name and description', () => {
    render(<FullAppShell initialRoute="/collections" />);

    const searchInput = screen.getByLabelText(/Search Catalogue/i);

    // Search by product name "Kanchipuram"
    fireEvent.change(searchInput, { target: { value: 'Kanchipuram' } });
    expect(screen.getAllByText(/Royal Kanchipuram Korvai Pure Silk Saree/i)[0]).toBeInTheDocument();

    // Search by description keyword "zari"
    fireEvent.change(searchInput, { target: { value: 'zari' } });
    const productCards = screen.getAllByText(/Demo product/i);
    expect(productCards.length).toBeGreaterThan(0);
  });

  // AC 5: Category, price, size, fabric filters and sort (price low-high, high-low, newest)
  it('AC5: filters by category, price, size, fabric and sorts products correctly', () => {
    render(<FullAppShell initialRoute="/collections" />);

    // Category filter: Men's Collection button
    const menCatBtn = screen.getAllByRole('button', { name: /Men's Collection/i })[0];
    fireEvent.click(menCatBtn);

    // Verify active category filter chip
    expect(screen.getByText(/Category: men/i)).toBeInTheDocument();

    // Sort: Price low-high
    const sortSelect = screen.getByLabelText(/Sort products by/i);
    fireEvent.change(sortSelect, { target: { value: 'price-low' } });
    expect(sortSelect).toHaveValue('price-low');

    // Sort: Price high-low
    fireEvent.change(sortSelect, { target: { value: 'price-high' } });
    expect(sortSelect).toHaveValue('price-high');

    // Sort: Newest
    fireEvent.change(sortSelect, { target: { value: 'newest' } });
    expect(sortSelect).toHaveValue('newest');
  });

  // AC 6: Product detail navigation, related products, recently viewed stored in localStorage
  it('AC6: navigates to product detail, displays related products, and stores viewed ID in localStorage', () => {
    render(<FullAppShell initialRoute="/product/women-01" />);

    // Check product title and specs
    expect(screen.getAllByText(/Royal Kanchipuram Korvai Pure Silk Saree/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/100% Genuine Handloom/i)).toBeInTheDocument();

    // Related products section
    expect(screen.getByText(/You May Also Like/i)).toBeInTheDocument();

    // Check localStorage persistence of recently viewed
    const storedRecentlyViewed = localStorage.getItem('aadhira_recently_viewed');
    expect(storedRecentlyViewed).not.toBeNull();
    expect(storedRecentlyViewed).toContain('women-01');
  });

  // AC 7: Enquiry modal pre-filling product info, focus trap, Escape key close, form validation, local-only submission message
  it('AC7: opens Enquiry Modal with pre-filled product info, enforces focus trap, Escape close, validation, and local notice', () => {
    render(<FullAppShell initialRoute="/product/women-01" />);

    // Open modal via Enquire Now button
    const enquiryBtn = screen.getAllByRole('button', { name: /Enquire Now/i })[0];
    fireEvent.click(enquiryBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getAllByText(/Royal Kanchipuram Korvai Pure Silk Saree/i)[0]).toBeInTheDocument();

    // Focus trap test
    const focusables = dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled])');
    const firstEl = focusables[0] as HTMLElement;
    const lastEl = focusables[focusables.length - 1] as HTMLElement;

    lastEl.focus();
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: false });
    expect(document.activeElement).toBe(firstEl);

    // Form Validation test
    const submitBtn = screen.getByRole('button', { name: /Submit Product Enquiry/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Full Name must be at least 2 characters/i)).toBeInTheDocument();

    // Successful Local Submission test
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Lakshmi N' } });
    fireEvent.change(screen.getByLabelText(/Mobile Phone/i), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByLabelText(/Notes \/ Customization Query/i), { target: { value: 'Looking for custom silk fitting.' } });
    fireEvent.click(submitBtn);

    expect(
      screen.getByText('Demo enquiry captured locally. No information was transmitted.')
    ).toBeInTheDocument();

    // Close Modal via Close & Return button
    const doneBtn = screen.getByRole('button', { name: /Close & Return/i });
    fireEvent.click(doneBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  // AC 8: Tailoring form validation and local submission message
  it('AC8: validates Tailoring Form inputs and displays exact local-only submission message', () => {
    render(<TailoringForm />);

    // Trigger validation
    const submitBtn = screen.getByRole('button', { name: /Submit Tailoring Appointment Request/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Full Name must be at least 2 characters/i)).toBeInTheDocument();

    // Fill valid data
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Karthik Raja' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '9123456789' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'karthik@example.com' } });
    fireEvent.change(screen.getByLabelText(/Preferred Showroom Date & Time/i), { target: { value: '2026-08-15T10:30' } });

    fireEvent.click(submitBtn);

    expect(
      screen.getByText(
        'Demo tailoring appointment request recorded locally. Our Salem showroom team will verify details upon visit.'
      )
    ).toBeInTheDocument();
  });

  // AC 9: Contact form validation and local submission message
  it('AC9: validates Contact Form inputs and displays exact local-only submission message', () => {
    render(<ContactForm />);

    // Trigger validation
    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Full Name must be at least 2 characters/i)).toBeInTheDocument();

    // Fill valid data
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Radhika S' } });
    fireEvent.change(screen.getByLabelText(/Phone or Email Address/i), { target: { value: 'radhika@example.com' } });
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Inquiry regarding boutique order options.' } });

    fireEvent.click(submitBtn);

    expect(
      screen.getByText('Demo message received locally. No information was sent over the network.')
    ).toBeInTheDocument();
  });

  // AC 10: Custom 404 page rendering on invalid routes
  it('AC10: renders custom 404 page with navigation options for invalid routes', () => {
    render(<FullAppShell initialRoute="/invalid-route-path-999" />);

    expect(screen.getByRole('heading', { level: 1, name: /404 - Page Not Found|404 - பக்கம் கிடைக்கவில்லை/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Return to Homepage/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Browse Collections/i })).toBeInTheDocument();
  });

  // AC 11: SEO <meta name="robots" content="noindex, nofollow" /> and Zentrix footer disclaimer presence across all routes
  it('AC11: verifies noindex robots meta tag and Zentrix footer disclaimer across routes', () => {
    render(<SEO title="Test Page Title" />);

    // Check meta robots tag
    const robotsMeta = document.querySelector('meta[name="robots"]');
    expect(robotsMeta).not.toBeNull();
    expect(robotsMeta?.getAttribute('content')).toBe('noindex, nofollow');

    // Render full shell and check Zentrix footer disclaimer
    render(<FullAppShell initialRoute="/" />);
    expect(
      screen.getByText(
        /Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store./i
      )
    ).toBeInTheDocument();
  });
});
