import React from 'react';
import { Sparkles, Feather, Flower2, Layers, Sun } from 'lucide-react';
import { VisualMotif } from '../../types/product';

interface VisualPlaceholderProps {
  title?: string;
  category?: string;
  placeholder?: VisualMotif;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'wide';
  className?: string;
  badge?: string;
}

export const VisualPlaceholder: React.FC<VisualPlaceholderProps> = ({
  title = 'Aadhira Loom Garment',
  category = 'Handloom Collection',
  placeholder,
  aspectRatio = 'portrait',
  className = '',
  badge,
}) => {
  const aspectClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
    wide: 'aspect-[16/9]',
  };

  const gradientClass = placeholder?.gradient || 'from-brand-emerald-dark via-brand-emerald to-[#0f2e24]';

  // Render SVG / Icon Motif based on motif type
  const renderMotifIcon = () => {
    const motif = placeholder?.motif || 'temple';
    switch (motif) {
      case 'peacock':
        return <Feather className="w-8 h-8 text-brand-gold group-hover:scale-110 transition-transform" aria-hidden="true" />;
      case 'lotus':
      case 'floral':
        return <Flower2 className="w-8 h-8 text-brand-gold group-hover:scale-110 transition-transform" aria-hidden="true" />;
      case 'geometric':
        return <Layers className="w-8 h-8 text-brand-gold group-hover:scale-110 transition-transform" aria-hidden="true" />;
      case 'mango':
      case 'temple':
      default:
        return <Sun className="w-8 h-8 text-brand-gold group-hover:scale-110 transition-transform" aria-hidden="true" />;
    }
  };

  return (
    <div
      role="img"
      aria-label={`${title} (${category} visual placeholder)`}
      className={`relative overflow-hidden bg-gradient-to-br ${gradientClass} flex flex-col items-center justify-center p-6 text-center text-brand-ivory border border-brand-gold/30 rounded-lg group ${aspectClasses[aspectRatio]} ${className}`}
    >
      {/* Decorative Radial Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-15" />

      {/* Decorative Border Ring Motif */}
      <div className="absolute inset-2 border border-dashed border-brand-gold/25 rounded-md pointer-events-none" />

      {/* Demo watermark / badge overlay if provided */}
      {badge && (
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-brand-gold/90 text-brand-charcoal text-[10px] font-bold tracking-wider uppercase shadow-sm z-10">
          {badge}
        </span>
      )}

      {/* Content Motif Shell */}
      <div className="relative z-10 flex flex-col items-center space-y-3">
        <div className="w-14 h-14 rounded-full bg-brand-gold/10 border border-brand-gold/40 flex items-center justify-center backdrop-blur-sm shadow-inner">
          {renderMotifIcon()}
        </div>
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold/90 block">
            {category}
          </span>
          <h4 className="font-serif text-sm font-medium text-brand-ivory px-2 line-clamp-2 leading-snug">
            {title}
          </h4>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-brand-gold/70">
          <Sparkles className="w-3 h-3" />
          <span>Authentic Loom Weave</span>
        </div>
      </div>
    </div>
  );
};
