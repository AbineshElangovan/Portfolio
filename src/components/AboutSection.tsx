'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Sparkles,
  Layers,
  Award,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<'journey' | 'philosophy' | 'strengths'>('journey');

  return (
    <section
      id="about"
      className="relative z-10 py-10 sm:py-12 lg:py-14 px-6 md:px-12 lg:px-20 border-t border-sand/80"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6 sm:mb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-champagne-deep font-semibold">
              01 // Professional Background
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-titanium tracking-tight">
              About <span className="italic luxury-gold-text">Abinesh Elangovan</span>
            </h2>
          </div>
          <p className="text-slate-muted text-sm sm:text-base max-w-md leading-relaxed font-sans">
            {PORTFOLIO_DATA.about.headline}
          </p>
        </div>

        {/* Top Aligned Grid: Executive Profile Dossier + Narrative Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Executive Developer Identity Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full h-full rounded-3xl border border-sand bg-white p-6 sm:p-7 shadow-pearl-lg flex flex-col justify-between space-y-5 transition-transform duration-300 hover:shadow-xl">
              {/* Identity Photo & Core Information */}
              <div className="flex items-center gap-4">
                {/* Official Portrait Photo with Active Online Indicator */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                  <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-champagne/60 shadow-pearl-md bg-slate-900">
                    <img
                      src={PORTFOLIO_DATA.identity.portrait}
                      alt="Abinesh Elangovan — Official Developer Identity"
                      className="w-full h-full object-cover [object-position:50%_15%]"
                    />
                  </div>
                  {/* Green Active Online Status Indicator */}
                  <span
                    className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-500 border-2 border-white shadow-xs"
                    title="Active & Ready to Join"
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-titanium leading-tight">
                    {PORTFOLIO_DATA.identity.fullName}
                  </h3>
                  <p className="text-xs font-mono text-champagne-deep font-semibold">
                    {PORTFOLIO_DATA.identity.primaryTitle}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-slate-muted pt-0.5">
                    <MapPin size={12} className="text-champagne-deep shrink-0" />
                    <span className="truncate">Velayuthampalayam, Karur, TN</span>
                  </div>
                  <div className="pt-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-porcelain border border-sand text-[9px] font-mono text-slate-muted font-medium">
                      YS Innovation &bull; Engineering
                    </span>
                  </div>
                </div>
              </div>

              {/* Credentials & Background */}
              <div className="p-4 rounded-2xl bg-alabaster border border-sand space-y-3 shadow-inner">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-muted uppercase tracking-wider">
                  <span className="flex items-center gap-1.5 text-champagne-deep font-semibold">
                    <Award size={14} />
                    <span>Credentials &amp; Background</span>
                  </span>
                  <span className="text-emerald-600 font-bold">Active &amp; Ready</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2 text-slate-dark">
                    <span className="flex items-center gap-2">
                      <Briefcase size={13} className="text-champagne-deep shrink-0" />
                      <span>YSInnovation</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-muted font-medium">
                      Shopify &bull; Full Stack
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-slate-dark">
                    <span className="flex items-center gap-2">
                      <GraduationCap size={13} className="text-champagne-deep shrink-0" />
                      <span>VSB Engineering College</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-muted font-medium">
                      B.E. CSE &bull; 8.22 CGPA
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-slate-dark">
                    <span className="flex items-center gap-2">
                      <Award size={13} className="text-champagne-deep shrink-0" />
                      <span>QSpiders &bull; Radiant IT</span>
                    </span>
                    <span className="font-mono text-[11px] text-emerald-600 font-bold">
                      Internships
                    </span>
                  </div>
                </div>
              </div>

              {/* Key Competency Summary */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-porcelain border border-sand/80 shadow-xs">
                  <div className="font-serif text-xl sm:text-2xl font-bold text-titanium">Next.js</div>
                  <div className="font-mono text-[10px] text-slate-muted uppercase tracking-wider mt-0.5">
                    Full-Stack &amp; React
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-porcelain border border-sand/80 shadow-xs">
                  <div className="font-serif text-xl sm:text-2xl font-bold text-titanium">Shopify</div>
                  <div className="font-mono text-[10px] text-slate-muted uppercase tracking-wider mt-0.5">
                    GraphQL &amp; Storefronts
                  </div>
                </div>
              </div>

              {/* Card Footer: Ready Status */}
              <div className="pt-3 border-t border-sand/80 flex items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-muted">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px]">Ready to Join &bull; Full-Time</span>
                </div>
                <span className="text-[11px] text-champagne-deep font-semibold">
                  Tamil Nadu, India
                </span>
              </div>
            </div>
          </div>

          {/* Right: Narrative Content Pillars Card */}
          <div className="lg:col-span-7 flex">
            <div className="w-full h-full luxury-surface-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              {/* Tab Switcher */}
              <div className="flex flex-wrap gap-2 border-b border-sand pb-4">
                {[
                  { id: 'journey' as const, label: 'Career Journey', icon: Compass },
                  { id: 'philosophy' as const, label: 'Development Philosophy', icon: Sparkles },
                  { id: 'strengths' as const, label: 'Technical Strengths', icon: Layers },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                        active
                          ? 'bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold shadow-gold-glow'
                          : 'bg-white text-slate-dark border border-sand hover:border-champagne hover:text-titanium'
                      }`}
                    >
                      <Icon size={13} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="flex-1 flex flex-col justify-center py-2">
                <AnimatePresence mode="wait">
                  {activeTab === 'journey' && (
                    <motion.div
                      key="journey"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <h3 className="font-serif text-2xl sm:text-3xl text-titanium">
                        Shopify Development &amp; Full-Stack Engineering
                      </h3>
                      <p className="text-slate-dark leading-relaxed text-sm sm:text-base font-sans">
                        {PORTFOLIO_DATA.about.careerJourney}
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'philosophy' && (
                    <motion.div
                      key="philosophy"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <h3 className="font-serif text-2xl sm:text-3xl text-titanium">
                        Purposeful Code &amp; User Respect
                      </h3>
                      <p className="text-slate-dark leading-relaxed text-sm sm:text-base font-sans">
                        {PORTFOLIO_DATA.about.philosophy}
                      </p>
                      <div className="pt-2 flex flex-wrap gap-2">
                        {PORTFOLIO_DATA.softSkills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 rounded-full bg-champagne/15 border border-champagne/30 text-xs font-mono text-champagne-deep font-semibold"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'strengths' && (
                    <motion.div
                      key="strengths"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold mb-3">
                          Technical Strengths
                        </h4>
                        <ul className="space-y-2.5 text-sm text-slate-dark font-sans">
                          {PORTFOLIO_DATA.about.technicalStrengths.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CheckCircle2 size={14} className="mt-0.5 text-champagne-deep shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold mb-3">
                          Core Interests
                        </h4>
                        <ul className="space-y-2.5 text-sm text-slate-dark font-sans">
                          {PORTFOLIO_DATA.about.interests.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-champagne shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Plaque — Single Line (01 02 03 04) Full Width Ribbon */}
        <div className="mt-6 sm:mt-8 luxury-surface-white rounded-3xl p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-titanium font-semibold">
              <div className="w-8 h-8 rounded-xl bg-champagne/15 border border-champagne/30 flex items-center justify-center text-champagne-deep shadow-xs">
                <Award size={16} />
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-champagne-deep font-bold block">
                  Key Qualifications &amp; Milestones
                </span>
                <span className="text-[11px] text-slate-muted font-normal">
                  Full-Stack &bull; Shopify &bull; Data &bull; Network
                </span>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne/10 border border-champagne/20 text-[10px] font-mono text-champagne-deep font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>4 Core Milestones</span>
            </div>
          </div>

          {/* Single Line (01 02 03 04) Grid with Matching Starting and Ending Heights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
            {PORTFOLIO_DATA.about.achievements.map((ach, idx) => (
              <motion.div
                key={ach}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className="group p-4 rounded-2xl bg-white border border-sand/90 hover:border-champagne shadow-pearl-sm hover:shadow-gold-glow transition-all flex flex-col justify-between gap-3 text-xs text-slate-dark font-medium leading-relaxed h-full"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-champagne-deep px-2 py-0.5 rounded-md bg-champagne/10 border border-champagne/25">
                    0{idx + 1}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-champagne/30 group-hover:bg-champagne transition-colors" />
                </div>
                <p className="text-slate-dark leading-relaxed font-sans">
                  {ach}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
