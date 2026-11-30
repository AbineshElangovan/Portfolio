'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExperience } from '@/context/ExperienceContext';

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { reducedMotion } = useExperience();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      const checkSection = (window as unknown as { __checkActiveSection?: () => void }).__checkActiveSection;
      if (checkSection) checkSection();
      const navbarScroll = (window as unknown as { __navbarOnScroll?: () => void }).__navbarOnScroll;
      if (navbarScroll) navbarScroll();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
