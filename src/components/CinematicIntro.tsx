'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useExperience } from '@/context/ExperienceContext';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function CinematicIntro() {
  const { introDone, completeIntro, reducedMotion } = useExperience();
  const [phase, setPhase] = useState<'monogram' | 'typography' | 'reveal'>('monogram');

  useEffect(() => {
    if (introDone) return;
    setPhase('monogram');
    if (reducedMotion) {
      completeIntro();
      return;
    }

    const t1 = setTimeout(() => setPhase('typography'), 800);
    const t2 = setTimeout(() => setPhase('reveal'), 2000);
    const t3 = setTimeout(() => completeIntro(), 2650);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [introDone, reducedMotion, completeIntro]);

  return (
    <AnimatePresence>
      {!introDone && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'reveal' ? 0 : 1, scale: phase === 'reveal' ? 1.03 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[1200] bg-[#FBF9F5] flex flex-col items-center justify-center overflow-hidden px-6"
          role="dialog"
          aria-label="Portfolio Introduction"
        >
          {/* Luminous Champagne Radial Atmosphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1.25 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="absolute w-[620px] h-[620px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(201,166,107,0.2) 0%, rgba(223,197,150,0.06) 50%, transparent 70%)',
            }}
          />

          {/* Concentric Architectural Halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75, rotate: -20 }}
            animate={{ opacity: 0.5, scale: 1, rotate: 0 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-champagne/40 pointer-events-none"
          />

          {/* Center Monogram & Typography */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
            {/* Animated Hexagonal Monogram */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-24 h-24 sm:w-28 sm:h-28 mb-8 flex items-center justify-center"
            >
              <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
                <motion.polygon
                  points="60,6 110,33 110,87 60,114 10,87 10,33"
                  fill="none"
                  stroke="#C9A66B"
                  strokeWidth="1.8"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.polygon
                  points="60,14 102,37 102,83 60,106 18,83 18,37"
                  fill="none"
                  stroke="#E4D3B8"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <motion.span
                initial={{ opacity: 0, letterSpacing: '0.4em' }}
                animate={{ opacity: 1, letterSpacing: '0.18em' }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="absolute font-serif text-2xl sm:text-3xl font-semibold text-champagne-deep tracking-[0.18em] pl-1"
              >
                {PORTFOLIO_DATA.identity.monogram}
              </motion.span>
            </motion.div>

            {/* 3D Perspective Name Reveal */}
            <div style={{ perspective: '900px' }} className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, rotateX: 45, y: 36 }}
                animate={
                  phase !== 'monogram'
                    ? { opacity: 1, rotateX: 0, y: 0 }
                    : { opacity: 0, rotateX: 45, y: 36 }
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight text-titanium"
              >
                {PORTFOLIO_DATA.identity.firstName}{' '}
                <span className="italic luxury-gold-text">
                  {PORTFOLIO_DATA.identity.lastName}
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={
                phase !== 'monogram' ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.32em] text-slate-muted font-medium"
            >
              Shopify &bull; Full-Stack Developer &bull; Digital Exhibition
            </motion.p>
          </div>

          {/* Skip Intro Button */}
          <button
            type="button"
            onClick={completeIntro}
            className="absolute bottom-8 right-8 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sand bg-white text-xs font-mono tracking-widest uppercase text-titanium hover:border-champagne hover:text-champagne-deep transition-colors shadow-pearl-sm"
          >
            <span>Skip Intro</span>
            <ArrowRight size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
