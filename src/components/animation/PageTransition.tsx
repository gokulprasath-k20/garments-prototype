import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitionStage, setTransitionStage] = useState<'idle' | 'curtain-in' | 'curtain-out'>('idle');
  const prevPathRef = useRef(location.pathname);
  const isFirstMount = useRef(true);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReduced =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;

    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (location.pathname !== prevPathRef.current) {
      if (prefersReduced) {
        setDisplayChildren(children);
        prevPathRef.current = location.pathname;
        return;
      }

      // Step 1: Slide silk curtain in over current page
      setTransitionStage('curtain-in');

      // Step 2: Swap content halfway when curtain covers screen
      const swapTimer = setTimeout(() => {
        setDisplayChildren(children);
        prevPathRef.current = location.pathname;
        window.scrollTo(0, 0);

        // Step 3: Slide silk curtain out to reveal new page
        setTransitionStage('curtain-out');
      }, 450);

      // Step 4: Reset to idle after curtain reveals new page
      const resetTimer = setTimeout(() => {
        setTransitionStage('idle');
      }, 950);

      return () => {
        clearTimeout(swapTimer);
        clearTimeout(resetTimer);
      };
    } else {
      setDisplayChildren(children);
    }
  }, [location.pathname, children]);

  return (
    <div className="relative overflow-hidden">
      {/* Luxury Brand Silk & Gold Curtain Overlay */}
      <div
        className={`page-curtain page-curtain--${transitionStage}`}
        aria-hidden="true"
      >
        <div className="page-curtain__gold-line" />
        <div className="page-curtain__content">
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-brand-gold uppercase">
            Aadhira Loom
          </span>
          <span className="text-[10px] uppercase font-semibold tracking-widest text-brand-ivory/70 mt-1 block">
            Salem Handloom Atelier
          </span>
        </div>
      </div>

      {/* Page Content Viewport */}
      <div className={`page-content page-content--${transitionStage}`}>
        {displayChildren}
      </div>
    </div>
  );
};
