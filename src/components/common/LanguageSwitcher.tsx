import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe } from 'lucide-react';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="inline-flex items-center rounded-full bg-brand-emerald-dark p-1 text-xs border border-brand-gold/30">
      <Globe className="w-3.5 h-3.5 ml-1.5 mr-1 text-brand-gold" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-2.5 py-1 rounded-full font-medium transition-all duration-200 ${
          language === 'en'
            ? 'bg-brand-gold text-brand-charcoal font-semibold shadow-sm'
            : 'text-brand-ivory hover:text-brand-gold'
        }`}
        aria-label="Switch to English"
        aria-pressed={language === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ta')}
        className={`px-2.5 py-1 rounded-full font-medium transition-all duration-200 ${
          language === 'ta'
            ? 'bg-brand-gold text-brand-charcoal font-semibold shadow-sm'
            : 'text-brand-ivory hover:text-brand-gold'
        }`}
        aria-label="Switch to Tamil"
        aria-pressed={language === 'ta'}
      >
        தமிழ்
      </button>
    </div>
  );
};
