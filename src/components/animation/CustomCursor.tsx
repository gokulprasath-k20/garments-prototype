import React, { useEffect, useRef, useState, useCallback } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailRef = useRef<TrailPoint[]>([]);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number>(0);
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'click' | 'text'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Check for touch device
  useEffect(() => {
    const isTouch = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    setIsTouchDevice(isTouch);

    // Also check for reduced motion
    const prefersReduced =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
    if (prefersReduced || isTouch) {
      setIsTouchDevice(true);
    }
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mousePos.current = { x: e.clientX, y: e.clientY };
    setIsVisible(true);

    // Add trail point
    trailRef.current.push({
      x: e.clientX,
      y: e.clientY,
      age: 0,
    });

    // Cap trail length
    if (trailRef.current.length > 30) {
      trailRef.current.shift();
    }
  }, []);

  const handleMouseDown = useCallback(() => setCursorState('click'), []);
  const handleMouseUp = useCallback(() => setCursorState('default'), []);
  const handleMouseLeave = useCallback(() => setIsVisible(false), []);
  const handleMouseEnter = useCallback(() => setIsVisible(true), []);

  // Detect hover targets
  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable =
        target.closest('a, button, [role="button"], input, select, textarea, label[for]');
      const isText = target.closest('p, h1, h2, h3, h4, h5, h6, span, li, blockquote');

      if (isClickable) {
        setCursorState('hover');
      } else if (isText) {
        setCursorState('text');
      } else {
        setCursorState('default');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    return () => document.removeEventListener('mouseover', handleMouseOver);
  }, [isTouchDevice]);

  // Animation loop
  useEffect(() => {
    if (isTouchDevice) return;

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    const animate = () => {
      // Smooth ring follow
      const dx = mousePos.current.x - ringPos.current.x;
      const dy = mousePos.current.y - ringPos.current.y;
      ringPos.current.x += dx * 0.15;
      ringPos.current.y += dy * 0.15;

      // Position dot (instant)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mousePos.current.x}px, ${mousePos.current.y}px) translate(-50%, -50%)`;
      }

      // Position ring (smooth follow)
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }

      // Draw trail on canvas
      drawTrail();

      // Age trail points
      trailRef.current = trailRef.current
        .map((p) => ({ ...p, age: p.age + 1 }))
        .filter((p) => p.age < 25);

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId.current);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isTouchDevice, handleMouseMove, handleMouseDown, handleMouseUp, handleMouseLeave, handleMouseEnter]);

  // Canvas resize
  useEffect(() => {
    if (isTouchDevice) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [isTouchDevice]);

  const drawTrail = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const points = trailRef.current;
    if (points.length < 2) return;

    // Draw golden thread trail
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const life = 1 - curr.age / 25;

      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.strokeStyle = `rgba(212, 175, 55, ${life * 0.4})`;
      ctx.lineWidth = life * 2;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Trail canvas */}
      <canvas
        ref={canvasRef}
        className="custom-cursor__trail"
        aria-hidden="true"
      />

      {/* Inner dot — the "needle" */}
      <div
        ref={dotRef}
        className={`custom-cursor__dot custom-cursor__dot--${cursorState}`}
        style={{ opacity: isVisible ? 1 : 0 }}
        aria-hidden="true"
      />

      {/* Outer ring — the "loom ring" */}
      <div
        ref={ringRef}
        className={`custom-cursor__ring custom-cursor__ring--${cursorState}`}
        style={{ opacity: isVisible ? 1 : 0 }}
        aria-hidden="true"
      >
        {/* Decorative loom spokes */}
        <span className="custom-cursor__spoke custom-cursor__spoke--1" />
        <span className="custom-cursor__spoke custom-cursor__spoke--2" />
      </div>
    </>
  );
};
