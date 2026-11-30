'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useExperience } from '@/context/ExperienceContext';

export default function CustomCursor() {
  const { cursorMode, cursorLabel, customCursorEnabled, reducedMotion } = useExperience();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!customCursorEnabled || reducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [customCursorEnabled, reducedMotion, visible]);

  if (!customCursorEnabled || reducedMotion || !visible) return null;

  const isExpanded = cursorMode !== 'default';
  const sizeClass =
    cursorMode === 'drag'
      ? 'w-16 h-16 border-champagne-deep bg-champagne/15'
      : cursorMode === 'expand'
      ? 'w-14 h-14 border-champagne bg-champagne/15'
      : cursorMode === 'pointer'
      ? 'w-11 h-11 border-champagne-deep bg-champagne/10'
      : 'w-8 h-8 border-titanium/40 bg-transparent';

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center backdrop-blur-[1px] ${sizeClass}`}
      >
        {isExpanded && cursorLabel && (
          <span className="text-[9px] font-mono tracking-[0.16em] text-champagne-deep uppercase font-bold">
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full transition-opacity duration-150 ${
          isExpanded ? 'w-1 h-1 bg-champagne-deep opacity-60' : 'w-1.5 h-1.5 bg-champagne-deep opacity-90'
        }`}
      />
    </div>
  );
}
