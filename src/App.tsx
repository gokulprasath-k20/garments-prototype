import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ProductProvider } from './context/ProductContext';
import { EnquiryProvider } from './context/EnquiryContext';
import { EnquiryModal } from './components/product/EnquiryModal';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CustomCursor } from './components/animation/CustomCursor';
import { PageTransition } from './components/animation/PageTransition';

// Lazy loading page routes
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const CollectionsPage = lazy(() => import('./pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const CustomTailoringPage = lazy(() => import('./pages/CustomTailoringPage').then((m) => ({ default: m.CustomTailoringPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

// ScrollToTop component on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Fallback Loader
const LoadingFallback: React.FC = () => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-4">
    <div className="w-12 h-12 rounded-full border-4 border-brand-gold/30 border-t-brand-gold animate-spin" />
    <span className="font-serif text-sm text-brand-emerald tracking-wide">Loading Aadhira Showroom...</span>
  </div>
);

// Route content wrapper for page transitions
const AnimatedRoutes: React.FC = () => {
  return (
    <PageTransition>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/tailoring" element={<CustomTailoringPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </PageTransition>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ProductProvider>
        <EnquiryProvider>
          <Router>
            <ScrollToTop />
            <CustomCursor />
            <div className="min-h-screen flex flex-col bg-brand-ivory text-brand-charcoal">
              <AnnouncementBar />
              <Header />
              <main className="flex-grow">
                <AnimatedRoutes />
              </main>
              <Footer />
              <EnquiryModal />
            </div>
          </Router>
        </EnquiryProvider>
      </ProductProvider>
    </LanguageProvider>
  );
};

export default App;

