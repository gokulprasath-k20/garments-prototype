import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Sparkles, Phone, Clock, MapPin } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section aria-label="Showroom Announcement" data-section="announcement-bar" className="bg-brand-emerald-dark text-brand-ivory text-xs py-2.5 px-4 border-b border-brand-gold/20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center gap-1.5 font-medium tracking-wide text-brand-gold">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-gold shrink-0" />
          <span>{t('header.announcement')}</span>
        </div>

        <div className="hidden md:flex items-center gap-4 text-brand-ivory/80 text-[11px]">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-brand-gold" />
            <span>Salem Showroom</span>
          </div>
          <span className="text-brand-gold/40">|</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-brand-gold" />
            <span>{t('header.store_hours')}</span>
          </div>
          <span className="text-brand-gold/40">|</span>
          <a
            href="tel:+919442187650"
            className="flex items-center gap-1 hover:text-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
          >
            <Phone className="w-3 h-3 text-brand-gold" />
            <span>+91 94421 87650</span>
          </a>
        </div>
      </div>
    </section>
  );
};
