'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type CursorMode = 'default' | 'pointer' | 'drag' | 'expand';

export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'resume'
  | 'contact';

interface ExperienceContextValue {
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
  scrollProgress: number;
  setScrollProgress: (p: number) => void;
  cursorMode: CursorMode;
  cursorLabel: string;
  setCursor: (mode: CursorMode, label?: string) => void;
  resetCursor: () => void;
  customCursorEnabled: boolean;
  setCustomCursorEnabled: (enabled: boolean) => void;
  reducedMotion: boolean;
  webglSupported: boolean;
  qualityTier: 'high' | 'medium' | 'low';
  introDone: boolean;
  completeIntro: () => void;
  replayIntro: () => void;
  navigateToSection: (id: SectionId) => void;
  isModalOpen: boolean;
  setModalState: (id: string, open: boolean) => void;
  // Global normalized cursor coordinates: [-1 to 1]
  globalPointer: { x: number; y: number };
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

const INTRO_STORAGE_KEY = 'abinesh_portfolio_intro_seen_v1';

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorMode, setCursorMode] = useState<CursorMode>('default');
  const [cursorLabel, setCursorLabel] = useState('');
  const [customCursorEnabled, setCustomCursorEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [qualityTier, setQualityTier] = useState<'high' | 'medium' | 'low'>('high');
  const [introDone, setIntroDone] = useState(false);
  const [openModalIds, setOpenModalIds] = useState<string[]>([]);
  const [globalPointer, setGlobalPointer] = useState({ x: 0, y: 0 });

  const setModalState = useCallback((id: string, open: boolean) => {
    setOpenModalIds((prev) => {
      if (open) {
        return prev.includes(id) ? prev : [...prev, id];
      }
      return prev.filter((item) => item !== id);
    });
  }, []);

  const isModalOpen = openModalIds.length > 0;

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      // Normalize from -1 to 1 across the window
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setGlobalPointer({ x, y });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    // Check reduced motion preference
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    // Check WebGL support and device capability tier
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) {
        setWebglSupported(false);
        setQualityTier('low');
      } else {
        const isSmallMobile = window.innerWidth < 768;
        const cores = navigator.hardwareConcurrency || 4;
        if (isSmallMobile || cores <= 4) {
          setQualityTier('medium');
        } else {
          setQualityTier('high');
        }
      }
    } catch {
      setWebglSupported(false);
      setQualityTier('low');
    }

    // Only skip intro automatically if user prefers reduced motion
    if (mq.matches) {
      setIntroDone(true);
    }

    // Disable custom cursor on coarse pointers (touch devices)
    if (window.matchMedia('(pointer: coarse)').matches) {
      setCustomCursorEnabled(false);
    }

    return () => mq.removeEventListener('change', onMqChange);
  }, []);

  // High-precision viewport scroll-spy tracking active section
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

    const checkActiveSection = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, scrollY / docHeight)));
      }

      // If near bottom of the document, activate contact
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 70) {
        setActiveSection('contact');
        return;
      }

      // Check which section occupies the upper-middle viewport
      const probeY = Math.min(Math.max(window.innerHeight * 0.35, 180), 280);
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom > 80) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', checkActiveSection, { passive: true });
    window.addEventListener('resize', checkActiveSection, { passive: true });
    checkActiveSection();

    // Expose global updater so Lenis can trigger section updates on smooth scroll ticks
    (window as unknown as { __checkActiveSection?: () => void }).__checkActiveSection = checkActiveSection;

    return () => {
      window.removeEventListener('scroll', checkActiveSection);
      window.removeEventListener('resize', checkActiveSection);
      delete (window as unknown as { __checkActiveSection?: () => void }).__checkActiveSection;
    };
  }, []);

  const setCursor = useCallback((mode: CursorMode, label = '') => {
    setCursorMode(mode);
    setCursorLabel(label);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorMode('default');
    setCursorLabel('');
  }, []);

  const completeIntro = useCallback(() => {
    setIntroDone(true);
    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const replayIntro = useCallback(() => {
    setIntroDone(false);
    try {
      window.localStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToSection = useCallback((id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (!el) return;

    const navOffset = 88;
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);

    const lenisInstance = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenisInstance && typeof lenisInstance.scrollTo === 'function') {
      lenisInstance.scrollTo(targetY, { duration: 1.15, offset: 0 });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        activeSection,
        setActiveSection,
        scrollProgress,
        setScrollProgress,
        cursorMode,
        cursorLabel,
        setCursor,
        resetCursor,
        customCursorEnabled,
        setCustomCursorEnabled,
        reducedMotion,
        webglSupported,
        qualityTier,
        introDone,
        completeIntro,
        replayIntro,
        navigateToSection,
        isModalOpen,
        setModalState,
        globalPointer,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}
