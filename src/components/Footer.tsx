'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';

export default function Footer() {
  const { navigateToSection, replayIntro } = useExperience();

  return (
    <footer className="relative z-10 border-t border-sand/80 bg-white/90 backdrop-blur-md py-10 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-muted">
        <div>
          &copy; {new Date().getFullYear()}{' '}
          <span className="text-titanium font-semibold">{PORTFOLIO_DATA.identity.fullName}</span>. Built with Next.js, TypeScript &amp; Three.js.
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={replayIntro}
            className="hover:text-champagne-deep transition-colors"
          >
            Replay Intro
          </button>
          <button
            type="button"
            onClick={() => navigateToSection('home')}
            className="hover:text-champagne-deep transition-colors"
          >
            Return to Top &uarr;
          </button>
        </div>
      </div>
    </footer>
  );
}
