import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export type RevealAnimation =
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'scale-in'
  | 'blur-in'
  | 'clip-up'
  | 'fade-up-3d'
  | 'reveal-drape'
  | 'flip-up'
  | 'zoom-out-enter';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: RevealAnimation;
  delay?: number;
  duration?: number;
  className?: string;
  stagger?: number;
  threshold?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  animation = 'fade-up-3d',
  delay = 0,
  duration = 800,
  className = '',
  stagger,
  threshold,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold: threshold ?? 0.12,
  });

  const totalDelay = stagger !== undefined ? stagger * 120 + delay : delay;

  return (
    <div
      ref={ref}
      className={`scroll-reveal scroll-reveal--${animation} ${isVisible ? 'scroll-reveal--visible' : ''} ${className}`}
      style={{
        transitionDelay: `${totalDelay}ms`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
};

/* Wrapper that auto-staggers direct children */
interface StaggerContainerProps {
  children: React.ReactNode;
  animation?: RevealAnimation;
  baseDelay?: number;
  staggerInterval?: number;
  className?: string;
  threshold?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  animation = 'fade-up-3d',
  baseDelay = 0,
  staggerInterval = 120,
  className = '',
  threshold = 0.1,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold,
  });

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;
        return (
          <div
            className={`scroll-reveal scroll-reveal--${animation} ${isVisible ? 'scroll-reveal--visible' : ''}`}
            style={{
              transitionDelay: `${baseDelay + index * staggerInterval}ms`,
              transitionDuration: '800ms',
            }}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
};
