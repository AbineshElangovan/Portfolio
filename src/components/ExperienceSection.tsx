'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Wrench, Award, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA, TimelineItem } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';

function kindIcon(kind: TimelineItem['kind']) {
  if (kind === 'work') return Briefcase;
  if (kind === 'education') return GraduationCap;
  return Wrench;
}

export default function ExperienceSection() {
  const { reducedMotion } = useExperience();
  const [selectedId, setSelectedId] = useState<string>(PORTFOLIO_DATA.timeline[0].id);
  const railProgressRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const selectedItem =
    PORTFOLIO_DATA.timeline.find((t) => t.id === selectedId) ||
    PORTFOLIO_DATA.timeline[0];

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
      className="relative z-10 py-10 sm:py-12 lg:py-14 px-6 md:px-12 lg:px-20 border-t border-sand/80"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6 sm:mb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-champagne-deep font-semibold">
              04 // Professional Journey
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-titanium tracking-tight">
              Experience &amp; <span className="italic luxury-gold-text">Milestones</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Timeline Milestones Rail */}
          <div className="lg:col-span-6 relative pl-8 space-y-4 flex flex-col justify-between h-full">
            <div
              aria-hidden="true"
              className="absolute left-3 top-2 bottom-2 w-[2px] bg-sand rounded-full overflow-hidden"
            >
              <div
                ref={railProgressRef}
                className="w-full h-full bg-gradient-to-b from-champagne-light via-champagne to-champagne-deep origin-top"
              />
            </div>

            {PORTFOLIO_DATA.timeline.map((item, idx) => {
              const Icon = kindIcon(item.kind);
              const isSelected = item.id === selectedId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`relative w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-br from-white to-porcelain border-champagne shadow-gold-glow'
                      : 'bg-white border-sand shadow-pearl-sm hover:border-champagne/60 hover:shadow-pearl-md'
                  }`}
                >
                  {/* Node Circle */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] top-6 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                      isSelected
                        ? 'bg-champagne border-white scale-110 shadow-gold-glow'
                        : 'bg-white border-sand'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-champagne-deep font-semibold">
                        <Icon size={12} />
                        <span>{item.duration}</span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-titanium leading-snug">
                        {item.title}
                      </h3>
                      <div className="text-xs font-mono text-slate-muted">
                        {item.organization} &bull; {item.location}
                      </div>
                    </div>
                    <ChevronRight
                      size={18}
                      className={`shrink-0 mt-1 transition-transform ${
                        isSelected ? 'text-champagne-deep translate-x-1' : 'text-slate-muted'
                      }`}
                    />
                  </div>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-dark leading-relaxed line-clamp-2 font-sans">
                    {item.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Right Selected Milestone Dossier */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="luxury-surface-white rounded-3xl overflow-hidden shadow-pearl-lg border border-sand h-full flex flex-col justify-between"
            >
              {selectedItem.image && (
                <div className="relative w-full aspect-[16/9] border-b border-sand bg-porcelain overflow-hidden">
                  <Image
                    src={selectedItem.image}
                    alt={`${selectedItem.title} at ${selectedItem.organization}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 92vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                  <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs font-mono">
                    <span className="text-champagne-deep font-semibold">{selectedItem.organization}</span>
                    <span className="text-slate-muted">{selectedItem.duration}</span>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-champagne-deep font-semibold">
                    Career Milestone
                  </span>
                  <h3 className="font-serif text-3xl font-medium text-titanium mt-1">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-muted mt-1">
                    {selectedItem.organization} &bull; {selectedItem.location} &bull;{' '}
                    {selectedItem.duration}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-dark leading-relaxed">
                  {selectedItem.summary}
                </p>

                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-dark">
                    {selectedItem.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-champagne shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedItem.projects.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-slate-muted">
                      Contributed Projects
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.projects.map((p) => (
                        <span
                          key={p}
                          className="px-3 py-1 rounded-full bg-champagne/15 border border-champagne/30 text-xs font-mono text-champagne-deep font-semibold"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-slate-muted">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white border border-sand text-xs font-mono text-titanium shadow-pearl-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedItem.achievements.length > 0 && (
                  <div className="pt-4 border-t border-sand space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold">
                      <Award size={14} />
                      <span>Key Achievement</span>
                    </div>
                    <ul className="space-y-1.5 text-sm text-slate-dark">
                      {selectedItem.achievements.map((a) => (
                        <li key={a}>&bull; {a}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
