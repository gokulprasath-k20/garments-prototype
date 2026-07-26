import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MapPin, Clock, Navigation, Car, Phone } from 'lucide-react';

export const MapPlaceholder: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section aria-label="Salem Showroom Map" data-section="map-placeholder" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl border border-brand-ivory-border shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-3 gap-0">
        
        {/* Left 2 Cols: Interactive Map Visual Container */}
        <div className="lg:col-span-2 min-h-[320px] bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden text-brand-ivory space-y-4">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d4af37_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

          <div className="z-10 w-14 h-14 rounded-full bg-brand-gold/20 border-2 border-brand-gold flex items-center justify-center text-brand-gold shadow-lg">
            <MapPin className="w-8 h-8 animate-bounce" />
          </div>

          <div className="z-10 space-y-1">
            <h3 className="font-serif text-2xl font-bold text-brand-gold">
              Aadhira Loom &amp; Lifestyle Showroom
            </h3>
            <p className="text-xs text-brand-ivory/90 font-medium max-w-md mx-auto">
              124 Heritage Handloom Avenue, Cross Cut Road, Salem - 636001, Tamil Nadu
            </p>
          </div>

          <div className="z-10 flex flex-wrap items-center justify-center gap-3 pt-2">
            <span className="px-3.5 py-1.5 rounded-full bg-brand-gold text-brand-charcoal text-xs font-bold uppercase tracking-wider shadow">
              Interactive Map Prototype Placeholder
            </span>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-brand-emerald border border-brand-gold/40 text-brand-gold text-xs font-bold uppercase tracking-wider hover:bg-brand-emerald-dark transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Right Col: Showroom Details, Parking & Hours */}
        <div className="p-8 bg-brand-ivory/50 flex flex-col justify-center space-y-6 border-t lg:border-t-0 lg:border-l border-brand-ivory-border">
          <h3 className="font-serif text-xl font-bold text-brand-charcoal border-b border-brand-gold/30 pb-3">
            {t('home.map.title')}
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-brand-charcoal block">Showroom Address</span>
                <span className="text-brand-charcoal-muted leading-relaxed">
                  124 Heritage Handloom Avenue, Salem - 636001, Tamil Nadu
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-brand-charcoal block">Operating Hours</span>
                <span className="text-brand-charcoal-muted">10:00 AM – 9:00 PM (Monday – Sunday)</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Car className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-brand-charcoal block">Valet &amp; Visitor Parking</span>
                <span className="text-brand-charcoal-muted">Complimentary covered valet parking available at Salem showroom premise.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-brand-charcoal block">Showroom Helpdesk</span>
                <span className="text-brand-charcoal-muted">+91 94421 87650 / +91 427 2498700</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
