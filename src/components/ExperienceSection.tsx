'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  GraduationCap,
  Wrench,
  Award,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Calendar,
  MapPin,
  Layers,
  Building2,
} from 'lucide-react';
import { PORTFOLIO_DATA, TimelineItem } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';

type ExperienceFilter = 'all' | 'work' | 'education';

function kindBadge(kind: TimelineItem['kind']) {
  switch (kind) {
    case 'work':
      return { label: 'PRODUCTION WORK', style: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
    case 'internship':
      return { label: 'INTERNSHIP', style: 'bg-amber-50 text-amber-800 border-amber-200' };
    case 'education':
      return { label: 'ACADEMIC DEGREE', style: 'bg-champagne/15 text-champagne-deep border-champagne/30' };
    default:
      return { label: 'MILESTONE', style: 'bg-porcelain text-slate-dark border-sand' };
  }
}

function orgMonogram(org: string) {
  if (org.includes('YSInnovation')) return 'YS';
  if (org.includes('QSpiders')) return 'QS';
  if (org.includes('Radiant')) return 'RI';
  if (org.includes('V.S.B')) return 'VSB';
  if (org.includes('Seshasayee')) return 'SIT';
  return org.substring(0, 2).toUpperCase();
}

export default function ExperienceSection() {
  const { reducedMotion } = useExperience();
  const [selectedId, setSelectedId] = useState<string>(PORTFOLIO_DATA.timeline[0].id);
  const railProgressRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const selectedItem = useMemo(
    () =>
      PORTFOLIO_DATA.timeline.find((t) => t.id === selectedId) ||
      PORTFOLIO_DATA.timeline[0],
    [selectedId]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !sectionRef.current || !railProgressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railProgressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 py-12 sm:py-16 lg:py-20 px-6 md:px-12 lg:px-20 border-t border-sand/80 bg-gradient-to-b from-white via-porcelain/30 to-white"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-sand/80">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-champagne-deep animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-champagne-deep font-semibold">
                04 // Career Milestones
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-titanium tracking-tight">
              Experience &amp; <span className="italic luxury-gold-text">Education</span>
            </h2>
            <p className="text-slate-muted text-sm sm:text-base leading-relaxed font-sans">
              Production Shopify engineering at YSInnovation, intensive full-stack internship at QSpiders, and Computer Science academic distinctions.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="px-3.5 py-2 rounded-2xl bg-white border border-sand shadow-pearl-sm flex items-center gap-2">
              <Briefcase size={14} className="text-champagne-deep" />
              <span className="text-titanium font-semibold">Production Full-Stack</span>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-white border border-sand shadow-pearl-sm flex items-center gap-2">
              <GraduationCap size={14} className="text-champagne-deep" />
              <span className="text-titanium font-semibold">8.22 CGPA Distinction</span>
            </div>
          </div>
        </div>

        {/* Main Content: Equal-Height Timeline on Left + Dossier on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Timeline Milestones Rail */}
          <div className="lg:col-span-6 relative pl-7 flex flex-col justify-between gap-4 h-full">
            {/* Golden Animated Timeline Progress Rail */}
            <div
              aria-hidden="true"
              className="absolute left-3 top-3 bottom-3 w-[2px] bg-sand/80 rounded-full overflow-hidden"
            >
              <div
                ref={railProgressRef}
                className="w-full h-full bg-gradient-to-b from-champagne-light via-champagne to-champagne-deep origin-top"
              />
            </div>

            {PORTFOLIO_DATA.timeline.map((item, idx) => {
              const isSelected = item.id === selectedItem?.id;
              const badge = kindBadge(item.kind);
              const monogram = orgMonogram(item.organization);

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className={`relative w-full flex-1 flex flex-col justify-center text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-br from-white via-porcelain to-white border-champagne shadow-gold-glow scale-[1.01] ring-1 ring-champagne/40'
                      : 'bg-white border-sand/80 shadow-pearl-sm hover:border-champagne/60 hover:shadow-pearl-md'
                  }`}
                >
                  {/* Glowing Node Dot on Timeline */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[23px] top-6 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                      isSelected
                        ? 'bg-champagne-deep border-white scale-125 shadow-gold-glow ring-2 ring-champagne/30'
                        : 'bg-white border-sand'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      {/* Monogram Badge */}
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center font-mono text-xs font-bold shrink-0 shadow-xs transition-colors ${
                          isSelected
                            ? 'bg-champagne/20 border-champagne text-champagne-deep'
                            : 'bg-porcelain border-sand text-slate-dark'
                        }`}
                      >
                        {monogram}
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${badge.style}`}
                          >
                            {badge.label}
                          </span>
                          <span className="font-mono text-[10px] text-slate-muted">
                            {item.duration}
                          </span>
                        </div>

                        <h3 className="font-serif text-lg sm:text-xl font-medium text-titanium leading-snug">
                          {item.title}
                        </h3>

                        <div className="text-xs font-mono text-slate-muted truncate">
                          {item.organization} &bull; {item.location}
                        </div>
                      </div>
                    </div>

                    <ChevronRight
                      size={16}
                      className={`shrink-0 mt-1 transition-transform duration-200 ${
                        isSelected
                          ? 'text-champagne-deep translate-x-1'
                          : 'text-slate-300'
                      }`}
                    />
                  </div>

                  {/* Summary Snippet */}
                  <p className="mt-2.5 text-xs text-slate-dark leading-relaxed line-clamp-2 font-sans pl-[54px]">
                    {item.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Right Selected Milestone Dossier (Equal Height Alignment) */}
          <div className="lg:col-span-6 flex">
            <AnimatePresence mode="wait">
              {selectedItem && (
                <motion.div
                  key={selectedItem.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full luxury-surface-white rounded-3xl overflow-hidden shadow-pearl-lg border border-sand flex flex-col justify-between"
                >
                  {/* Photo Banner with Luxury Gradient Overlay */}
                  {selectedItem.image && (
                    <div className="relative w-full aspect-[16/8] border-b border-sand bg-porcelain overflow-hidden">
                      <Image
                        src={selectedItem.image}
                        alt={`${selectedItem.title} at ${selectedItem.organization}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 92vw, 45vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                      <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs font-mono">
                        <span className="text-champagne-deep font-bold bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-sand/80 shadow-xs">
                          {selectedItem.organization}
                        </span>
                        <span className="text-slate-muted bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-sand/80 shadow-xs">
                          {selectedItem.duration}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 sm:p-7 space-y-5">
                    {/* Header Details */}
                    <div className="border-b border-sand pb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            kindBadge(selectedItem.kind).style
                          }`}
                        >
                          {kindBadge(selectedItem.kind).label}
                        </span>
                        <span className="text-xs font-mono text-slate-muted">
                          {selectedItem.duration}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-titanium mt-1">
                        {selectedItem.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-muted mt-1.5">
                        <span className="flex items-center gap-1 text-champagne-deep font-semibold">
                          <Building2 size={13} />
                          <span>{selectedItem.organization}</span>
                        </span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1">
                          <MapPin size={12} />
                          <span>{selectedItem.location}</span>
                        </span>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="text-sm text-slate-dark leading-relaxed font-sans">
                      {selectedItem.summary}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="space-y-2.5 pt-2 border-t border-sand">
                      <h4 className="font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold flex items-center gap-1.5">
                        <CheckCircle2 size={14} />
                        <span>Key Responsibilities &amp; Contributions</span>
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-dark">
                        {selectedItem.responsibilities.slice(0, 5).map((r) => (
                          <li
                            key={r}
                            className="flex items-start gap-2.5 bg-porcelain/60 px-3 py-2 rounded-xl border border-sand/50"
                          >
                            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-champagne-deep shrink-0" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Contributed Projects */}
                    {selectedItem.projects.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-sand">
                        <h4 className="font-mono text-xs uppercase tracking-widest text-slate-muted font-semibold flex items-center gap-1.5">
                          <Layers size={13} className="text-champagne-deep" />
                          <span>Contributed Projects</span>
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedItem.projects.map((p) => (
                            <span
                              key={p}
                              className="px-3 py-1 rounded-xl bg-champagne/15 border border-champagne/30 text-xs font-mono text-champagne-deep font-semibold"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Technologies Applied */}
                    <div className="space-y-2 pt-2 border-t border-sand">
                      <h4 className="font-mono text-xs uppercase tracking-widest text-slate-muted font-semibold">
                        Technologies &amp; Architecture
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedItem.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-white border border-sand text-[11px] font-mono text-titanium shadow-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Verified Achievements */}
                    {selectedItem.achievements.length > 0 && (
                      <div className="pt-3 border-t border-sand space-y-2">
                        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold">
                          <Award size={14} />
                          <span>Verified Impact &amp; Recognition</span>
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-dark">
                          {selectedItem.achievements.map((a) => (
                            <li
                              key={a}
                              className="flex items-center gap-2 text-emerald-800 bg-emerald-50/70 border border-emerald-200/60 px-3 py-1.5 rounded-xl font-medium"
                            >
                              <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
