import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { MapPin, Phone, Mail, Clock, ShieldAlert, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer data-section="footer" className="bg-brand-charcoal text-brand-ivory/90 pt-12 pb-6 border-t-4 border-brand-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-emerald border border-brand-gold flex items-center justify-center">
                <span className="font-serif text-xl font-bold text-brand-gold">A</span>
              </div>
              <h2 className="font-serif text-xl font-bold text-brand-gold">
                {t('footer.about_heading')}
              </h2>
            </div>
            <p className="text-xs text-brand-ivory/70 leading-relaxed">
              {t('footer.about_desc')}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-brand-gold">
              <Clock className="w-4 h-4 shrink-0" />
              <span>{t('header.store_hours')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-brand-gold border-b border-brand-gold/30 pb-2">
              {t('footer.quick_links')}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-brand-gold transition-colors block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-brand-gold transition-colors block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold">
                  {t('nav.collections')}
                </Link>
              </li>
              <li>
                <Link to="/tailoring" className="hover:text-brand-gold transition-colors block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold">
                  {t('nav.tailoring')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-gold transition-colors block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-gold transition-colors block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-brand-gold border-b border-brand-gold/30 pb-2">
              {t('footer.categories')}
            </h3>
            <ul className="space-y-2 text-xs text-brand-ivory/80">
              <li>Salem Kanchipuram &amp; Soft Silk Sarees</li>
              <li>Handcrafted Men's Kurtas &amp; Linen Shirts</li>
              <li>Kids Traditional Pattu Pavadas &amp; Festive Wear</li>
              <li>Unstitched Raw Handloom Fabrics</li>
              <li>Bridal Trousseau &amp; Bespoke Outfits</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-brand-gold border-b border-brand-gold/30 pb-2">
              {t('footer.contact_info')}
            </h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed text-brand-ivory/80">{t('footer.address')}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="tel:+919442187650" className="hover:text-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold">
                  {t('footer.phone')}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="mailto:experience@aadhiraloom.com" className="hover:text-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold">
                  {t('footer.email')}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Mandatory Prototype Disclaimer Banner */}
        <div className="my-6 p-4 rounded-xl bg-brand-emerald-dark/80 border border-brand-gold/40 text-center shadow-inner">
          <div className="flex items-center justify-center gap-2 text-brand-gold text-xs font-semibold uppercase tracking-wider mb-1">
            <ShieldAlert className="w-4 h-4 text-brand-gold" />
            <span>Prototype Notice</span>
          </div>
          <p className="text-xs text-brand-ivory/90 max-w-3xl mx-auto font-medium">
            Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store.
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-brand-ivory/10 text-center text-xs text-brand-ivory/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>{t('footer.rights')}</p>
          <p className="flex items-center gap-1 text-[11px]">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-brand-gold fill-brand-gold" />
            <span>for Salem Handloom Heritage</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
