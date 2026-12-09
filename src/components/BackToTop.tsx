'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useExperience } from '@/context/ExperienceContext';
import MagneticButton from './MagneticButton';

export default function BackToTop() {
  const { scrollProgress, navigateToSection, isModalOpen } = useExperience();

  const visible = scrollProgress > 0.45 && !isModalOpen;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <MagneticButton
            onClick={() => navigateToSection('home')}
            cursorLabel="TOP"
            ariaLabel="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-sand bg-white/95 backdrop-blur-md text-xs font-mono uppercase tracking-wider text-slate-dark hover:border-champagne hover:text-champagne-deep transition-all shadow-pearl-lg"
          >
            <ArrowUp size={14} className="text-champagne-deep" />
            <span>Back to Top</span>
          </MagneticButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
