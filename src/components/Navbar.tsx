'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, MousePointer } from 'lucide-react';
import { useExperience, SectionId } from '@/context/ExperienceContext';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import MagneticButton from './MagneticButton';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const {
    activeSection,
    setActiveSection,
    scrollProgress,
    navigateToSection,
    customCursorEnabled,
    setCustomCursorEnabled,
    replayIntro,
    isModalOpen,
  } = useExperience();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds: SectionId[] = [
      'home',
      'about',
      'skills',
      'projects',
      'experience',
      'resume',
      'contact',
    ];

    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavClick = (id: SectionId) => {
    setActiveSection(id);
    setMobileOpen(false);
    navigateToSection(id);
  };

  if (isModalOpen) return null;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto max-w-6xl mx-auto rounded-full transition-all duration-500 ${
            scrolled
              ? 'bg-white/92 backdrop-blur-xl border border-sand shadow-pearl-md px-4 sm:px-6 py-2.5'
              : 'bg-white/75 backdrop-blur-md border border-sand/70 px-4 sm:px-6 py-3'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Brand Monogram */}
            <MagneticButton
              onClick={() => handleNavClick('home')}
              cursorLabel="TOP"
              ariaLabel="Return to top — Abinesh Elangovan"
              className="flex items-center gap-3 group text-left"
            >
              <span className="w-9 h-9 rounded-full border border-champagne/60 bg-slate-900 overflow-hidden shadow-pearl-sm group-hover:border-champagne transition-colors shrink-0">
                <img
                  src={PORTFOLIO_DATA.identity.portrait}
                  alt={PORTFOLIO_DATA.identity.fullName}
                  className="w-full h-full object-cover [object-position:50%_15%]"
                />
              </span>
              <span className="hidden sm:flex flex-col leading-none">
                <span className="font-serif text-base font-semibold tracking-wide text-titanium whitespace-nowrap">
                  Abinesh <span className="text-champagne-deep italic">Elangovan</span>
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-muted mt-0.5 whitespace-nowrap">
                  Full-Stack &bull; Shopify
                </span>
              </span>
            </MagneticButton>

            {/* Desktop Navigation Links */}
            <ul className="hidden lg:flex items-center gap-1" role="menubar">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} role="none">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 ${
                        isActive ? 'text-white font-semibold' : 'text-slate-dark hover:text-titanium'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep shadow-gold-glow"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCustomCursorEnabled(!customCursorEnabled)}
                title={customCursorEnabled ? 'Disable custom cursor' : 'Enable custom cursor'}
                aria-label="Toggle custom cursor"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sand bg-white text-[10px] font-mono uppercase tracking-wider text-slate-dark hover:text-champagne-deep hover:border-champagne/60 transition-colors shadow-pearl-sm"
              >
                <MousePointer size={12} className={customCursorEnabled ? 'text-champagne-deep' : 'text-slate-muted'} />
                <span>{customCursorEnabled ? 'Cursor On' : 'Cursor Off'}</span>
              </button>

              <button
                type="button"
                onClick={replayIntro}
                title="Replay opening sequence"
                aria-label="Replay opening sequence"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-champagne/40 bg-champagne/10 text-[10px] font-mono uppercase tracking-wider text-champagne-deep font-semibold hover:bg-champagne/20 transition-colors"
              >
                <Sparkles size={11} />
                <span>Intro</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-sand bg-white text-titanium hover:border-champagne transition-colors shadow-pearl-sm"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Scroll progress indicator */}
          <div className="mt-2 h-[2px] w-full bg-porcelain rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep transition-[width] duration-150"
              style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-white/98 backdrop-blur-2xl pt-24 pb-10 px-6 flex flex-col justify-between"
          >
            <ul className="space-y-3">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl border text-left transition-all ${
                        isActive
                          ? 'border-champagne bg-champagne/15 text-champagne-deep font-semibold shadow-pearl-sm'
                          : 'border-sand bg-white text-titanium hover:border-champagne/50'
                      }`}
                    >
                      <span className="font-serif text-2xl font-medium">{item.label}</span>
                      <span className="font-mono text-xs text-slate-muted">0{idx + 1}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="pt-6 border-t border-sand flex items-center justify-between text-xs font-mono text-slate-muted">
              <span>{PORTFOLIO_DATA.identity.email}</span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  replayIntro();
                }}
                className="text-champagne-deep font-semibold underline underline-offset-4"
              >
                Replay Intro
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
