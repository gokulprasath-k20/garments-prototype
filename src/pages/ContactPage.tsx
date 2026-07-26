import React from 'react';
import { SEO } from '../components/common/SEO';
import { useLanguage } from '../context/LanguageContext';
import { ContactForm } from '../components/forms/ContactForm';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Store,
  Share2,
  Info,
  ExternalLink,
} from 'lucide-react';
import { ScrollReveal } from '../components/animation/ScrollReveal';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <SEO
        title={t('page.contact.title')}
        description="Visit Aadhira Loom & Lifestyle showroom in Salem, Tamil Nadu. Phone: +91 90000 00000, Email: hello@aadhiraloom.example."
      />

      {/* Page Header */}
      <ScrollReveal animation="fade-up-3d">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Info className="w-4 h-4 text-amber-700" />
            <span>Demo Contact Details</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand-charcoal">
            {t('page.contact.heading')}
          </h1>
          <p className="text-base text-brand-charcoal-muted">
            Visit our Salem showroom or send us a message for personalized handloom saree and custom tailoring inquiries.
          </p>
        </div>
      </ScrollReveal>

      {/* Clear Demo Notice Banner */}
      <ScrollReveal animation="blur-in">
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl text-xs text-amber-900 flex items-start gap-3 shadow-sm max-w-4xl mx-auto">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold block text-sm">Demo Showroom Prototype Notice</span>
            <p>
              The showroom contact information displayed on this page consists of <strong>Demo contact details</strong> for prototype representation. No external calls or emails are dispatched over the network.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Column: Contact Cards, Timings, Map & Social Media Placeholders */}
        <ScrollReveal animation="fade-left">
          <div className="space-y-8">
            
            {/* Flagship Showroom Info Card */}
            <div className="bg-brand-emerald text-brand-ivory p-8 rounded-2xl border border-brand-gold/40 shadow-lg space-y-6">
              <div className="flex items-center justify-between border-b border-brand-gold/30 pb-4">
                <div className="flex items-center gap-3">
                  <Store className="w-6 h-6 text-brand-gold" />
                  <h2 className="font-serif text-2xl font-bold text-brand-gold">
                    Salem Showroom
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded bg-brand-gold/20 text-brand-gold text-xs font-bold uppercase tracking-wider">
                  Flagship Branch
                </span>
              </div>

              <div className="space-y-5 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-brand-gold text-xs uppercase tracking-wider">
                      Showroom Address
                    </h4>
                    <p className="text-brand-ivory font-medium mt-0.5 leading-relaxed">
                      Demo Showroom, Salem, Tamil Nadu
                    </p>
                    <p className="text-brand-ivory/70 text-xs mt-0.5">
                      Landmark: Near Handloom Textile Zone, Salem - 636001
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-brand-gold text-xs uppercase tracking-wider">
                      Telephone &amp; WhatsApp
                    </h4>
                    <p className="text-brand-ivory font-semibold mt-0.5">
                      +91 90000 00000
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-brand-gold text-xs uppercase tracking-wider">
                      Official Email Support
                    </h4>
                    <p className="text-brand-ivory font-semibold mt-0.5">
                      hello@aadhiraloom.example
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Store Hours Card */}
            <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm space-y-4">
              <div className="flex items-center gap-3 border-b border-brand-gold/20 pb-3">
                <Clock className="w-5 h-5 text-brand-gold" />
                <h3 className="font-serif text-lg font-bold text-brand-charcoal">
                  Store Operating Hours
                </h3>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-brand-charcoal p-3 bg-brand-ivory/60 rounded-xl">
                <span>Monday – Sunday:</span>
                <span className="text-brand-emerald font-bold">10:00 AM – 9:00 PM (Mon - Sun)</span>
              </div>
              <p className="text-[11px] text-brand-charcoal-muted">
                * Open on all festival days and national holidays for wedding saree consultations.
              </p>
            </div>

            {/* Map-Style Visual Placeholder */}
            <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm space-y-3">
              <h3 className="font-serif text-lg font-bold text-brand-charcoal flex items-center justify-between">
                <span>Interactive Map Placeholder</span>
                <span className="text-xs font-sans text-brand-emerald font-semibold">Salem Location</span>
              </h3>

              <div className="w-full h-52 rounded-xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 border border-brand-gold/30 flex flex-col items-center justify-center p-6 text-brand-ivory space-y-3 text-center relative overflow-hidden shadow-inner">
                {/* Decorative grid pattern */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]" />
                
                <MapPin className="w-10 h-10 text-brand-gold animate-bounce z-10" />
                <div className="z-10 space-y-1">
                  <span className="font-serif font-bold text-base text-brand-gold block">
                    Aadhira Loom &amp; Lifestyle Showroom
                  </span>
                  <span className="text-xs text-brand-ivory/90 block">
                    Demo Showroom, Salem, Tamil Nadu
                  </span>
                </div>
                <span className="z-10 px-3 py-1 rounded-full bg-brand-gold text-brand-charcoal text-[10px] font-bold uppercase tracking-wider">
                  Map View Prototype Placeholder
                </span>
              </div>
            </div>

            {/* Social Media Placeholders */}
            <div className="bg-white p-6 rounded-2xl border border-brand-ivory-border shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-brand-gold" />
                <h3 className="font-serif text-base font-bold text-brand-charcoal">
                  Connect With Us (Social Media Placeholders)
                </h3>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="px-3.5 py-2 rounded-lg bg-brand-ivory border border-brand-ivory-border font-medium text-brand-charcoal flex items-center gap-1.5 cursor-pointer hover:border-brand-gold transition-colors">
                  <span>Instagram: @aadhiraloom.demo</span>
                  <ExternalLink className="w-3 h-3 text-brand-charcoal-muted" />
                </span>
                <span className="px-3.5 py-2 rounded-lg bg-brand-ivory border border-brand-ivory-border font-medium text-brand-charcoal flex items-center gap-1.5 cursor-pointer hover:border-brand-gold transition-colors">
                  <span>Facebook: /AadhiraLoomSalem</span>
                  <ExternalLink className="w-3 h-3 text-brand-charcoal-muted" />
                </span>
                <span className="px-3.5 py-2 rounded-lg bg-brand-ivory border border-brand-ivory-border font-medium text-brand-charcoal flex items-center gap-1.5 cursor-pointer hover:border-brand-gold transition-colors">
                  <span>WhatsApp: +91 90000 00000</span>
                  <ExternalLink className="w-3 h-3 text-brand-charcoal-muted" />
                </span>
              </div>
            </div>

          </div>
        </ScrollReveal>

        {/* Right Column: Contact Form */}
        <ScrollReveal animation="fade-right" delay={150}>
          <div>
            <ContactForm />
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
};
