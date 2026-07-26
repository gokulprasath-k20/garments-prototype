import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { Menu, X, Scissors, ShoppingBag, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const { t } = useLanguage();
  const { openEnquiry } = useEnquiry();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', labelKey: 'nav.home' },
    { path: '/collections', labelKey: 'nav.collections' },
    { path: '/tailoring', labelKey: 'nav.tailoring', icon: Scissors },
    { path: '/about', labelKey: 'nav.about' },
    { path: '/contact', labelKey: 'nav.contact' },
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header data-section="header" className="sticky top-0 z-40 bg-brand-emerald text-brand-ivory shadow-md border-b border-brand-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Monogram Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg p-1"
            aria-label="Aadhira Loom & Lifestyle Homepage"
          >
            <div className="w-11 h-11 rounded-full bg-brand-emerald-dark border-2 border-brand-gold flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
              <span className="font-serif text-2xl font-bold text-brand-gold tracking-tighter">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-brand-ivory group-hover:text-brand-gold transition-colors">
                {t('header.brand_name')}
              </span>
              <span className="text-[10px] tracking-widest uppercase font-medium text-brand-gold/90 -mt-1">
                {t('header.brand_tagline')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Main Navigation">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors py-2 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${
                      isActive
                        ? 'text-brand-gold border-brand-gold font-semibold'
                        : 'text-brand-ivory/90 border-transparent hover:text-brand-gold hover:border-brand-gold/50'
                    }`
                  }
                >
                  {IconComponent && <IconComponent className="w-4 h-4 text-brand-gold" />}
                  <span>{t(item.labelKey)}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Actions & Language Switcher */}
          <div className="hidden md:flex items-center gap-4">
            <LanguageSwitcher />
            <button
              onClick={() => openEnquiry()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-charcoal bg-brand-gold hover:bg-brand-gold-hover rounded shadow transition-all transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t('header.enquiry_btn')}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-brand-ivory hover:text-brand-gold hover:bg-brand-emerald-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-emerald-dark border-b border-brand-gold/30 px-4 pt-3 pb-6 animate-fadeIn">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2.5 rounded-md text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${
                      isActive
                        ? 'bg-brand-emerald text-brand-gold font-semibold border-l-4 border-brand-gold'
                        : 'text-brand-ivory/90 hover:bg-brand-emerald hover:text-brand-gold'
                    }`
                  }
                >
                  {IconComponent && <IconComponent className="w-5 h-5 text-brand-gold" />}
                  <span>{t(item.labelKey)}</span>
                </NavLink>
              );
            })}
          </nav>
          
          <div className="mt-6 pt-4 border-t border-brand-gold/20 flex flex-col gap-3">
            <button
              onClick={() => {
                closeMobileMenu();
                openEnquiry();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-charcoal bg-brand-gold hover:bg-brand-gold-hover rounded shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('header.enquiry_btn')}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
