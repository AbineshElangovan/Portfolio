'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Cpu,
  GitBranch,
  Layers,
  CheckCircle2,
  LayoutGrid,
  ShoppingBag,
  Database,
  Cloud,
  ArrowRight,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { PORTFOLIO_DATA, SkillCategoryId, SkillNode } from '@/data/portfolioData';
import SkillsUniverseScene from './three/SkillsUniverseScene';

interface PillarMeta {
  id: Exclude<SkillCategoryId, 'all'>;
  code: string;
  title: string;
  tagline: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const PILLARS: PillarMeta[] = [
  {
    id: 'frontend',
    code: 'PILLAR 01',
    title: 'Frontend Engineering & UI Architecture',
    tagline: 'High-performance user interfaces, type-safe state systems & responsive design tokens',
    icon: LayoutGrid,
  },
  {
    id: 'backend',
    code: 'PILLAR 02',
    title: 'Backend & Shopify Commerce Engine',
    tagline: 'Production Shopify storefronts, GraphQL Admin APIs, Python OOP & asynchronous webhooks',
    icon: ShoppingBag,
  },
  {
    id: 'databases',
    code: 'PILLAR 03',
    title: 'Databases, ORM & Data Architecture',
    tagline: 'PostgreSQL relational schemas, Prisma ORM, Neon serverless DB & ACID transactions',
    icon: Database,
  },
  {
    id: 'cloud',
    code: 'PILLAR 04',
    title: 'Cloud Services & DevOps Infrastructure',
    tagline: 'AWS production services (Amplify, SES, IAM, S3, EC2), Vercel global edge & Git flow',
    icon: Cloud,
  },
  {
    id: 'tools',
    code: 'PILLAR 05',
    title: 'AI & Modern Developer Tools',
    tagline: 'Agentic & AI-accelerated engineering with Google Gemini, Antigravity, Claude & Cursor',
    icon: Sparkles,
  },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('frontend');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('nextjs');

  const selectedSkill = useMemo(
    () =>
      PORTFOLIO_DATA.skills.find((s) => s.id === selectedSkillId) ||
      PORTFOLIO_DATA.skills[0],
    [selectedSkillId]
  );

  const visiblePillars = useMemo(() => {
    if (activeCategory === 'all') return PILLARS;
    return PILLARS.filter((p) => p.id === activeCategory);
  }, [activeCategory]);

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'PRODUCTION':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200/80';
      case 'CERTIFIED':
        return 'bg-amber-50 text-amber-800 border-amber-200/80';
      case 'FRAMEWORK':
        return 'bg-indigo-50 text-indigo-800 border-indigo-200/80';
      case 'CORE':
      default:
        return 'bg-champagne/10 text-champagne-deep border-champagne/30';
    }
  };

  return (
    <section
      id="skills"
      className="relative z-10 py-12 sm:py-16 lg:py-20 px-6 md:px-12 lg:px-20 border-t border-sand/80 bg-gradient-to-b from-white via-porcelain/40 to-white"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Header & Executive Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-sand/80">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-champagne-deep animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-champagne-deep font-semibold">
                02 // Technical Capabilities
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-titanium tracking-tight">
              Engineering <span className="italic luxury-gold-text">Pillars & Stack</span>
            </h2>
            <p className="text-slate-muted text-sm sm:text-base leading-relaxed font-sans">
              Organized across {PILLARS.length} core engineering domains: Custom Shopify Commerce, Modern Next.js Full Stack, Database &amp; ORM Architectures, Cloud Infrastructure, and AI Developer Tools.
            </p>
          </div>

          {/* Quick Metrics Capsule */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="px-3.5 py-2 rounded-2xl bg-white border border-sand shadow-pearl-sm flex items-center gap-2">
              <span className="text-champagne-deep font-bold">{PILLARS.length}</span>
              <span className="text-slate-muted">Engineering Pillars</span>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-white border border-sand shadow-pearl-sm flex items-center gap-2">
              <span className="text-champagne-deep font-bold">{PORTFOLIO_DATA.skills.length}</span>
              <span className="text-slate-muted">Production Tech</span>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-white border border-sand shadow-pearl-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-slate-muted">Production Active</span>
            </div>
          </div>
        </div>

        {/* 3D Interactive Architecture Constellation */}
        <div>
          <SkillsUniverseScene
            skills={PORTFOLIO_DATA.skills}
            activeCategory={activeCategory}
            selectedSkillId={selectedSkillId}
            onSelect={setSelectedSkillId}
          />
        </div>

        {/* Pillar Filter Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div
            className="flex flex-wrap gap-2 sm:gap-2.5"
            role="tablist"
            aria-label="Filter technologies by category"
          >
            {PORTFOLIO_DATA.skillCategories.map((cat) => {
              const active = activeCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? PORTFOLIO_DATA.skills.length
                  : PORTFOLIO_DATA.skills.filter((s) => s.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    const firstInCat =
                      cat.id === 'all'
                        ? PORTFOLIO_DATA.skills[0]
                        : PORTFOLIO_DATA.skills.find((s) => s.category === cat.id);
                    if (firstInCat) setSelectedSkillId(firstInCat.id);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                    active
                      ? 'bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold shadow-gold-glow scale-[1.02]'
                      : 'bg-white border border-sand text-slate-dark hover:border-champagne hover:text-titanium shadow-pearl-sm'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-sand/60 text-slate-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-slate-muted hidden md:flex items-center gap-2">
            <Sparkles size={13} className="text-champagne-deep" />
            <span>Click any technology to inspect production details</span>
          </div>
        </div>

        {/* Main Content: Differentiated Pillars on Left + Sticky Deep Dive Inspector on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Clearly Differentiated Pillars with Headings */}
          <div className="lg:col-span-7 space-y-10">
            {visiblePillars.map((pillar) => {
              const pillarSkills = PORTFOLIO_DATA.skills.filter(
                (s) => s.category === pillar.id
              );
              const PillarIcon = pillar.icon;

              return (
                <div
                  key={pillar.id}
                  className="space-y-4 rounded-3xl p-6 sm:p-7 bg-white/70 border border-sand shadow-pearl-sm backdrop-blur-sm transition-all hover:border-champagne/40"
                >
                  {/* Distinctive Pillar Heading */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sand/80">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-champagne/15 border border-champagne/30 flex items-center justify-center text-champagne-deep shadow-xs shrink-0">
                        <PillarIcon size={22} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-champagne-deep font-bold">
                            {pillar.code}
                          </span>
                          <span className="text-sand-dark">&bull;</span>
                          <span className="font-mono text-[11px] text-slate-muted">
                            {pillarSkills.length} Technologies
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-2xl font-medium text-titanium mt-0.5">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-muted font-sans leading-relaxed">
                    {pillar.tagline}
                  </p>

                  {/* Skills Cards Grid inside this Pillar */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                    {pillarSkills.map((skill) => {
                      const isSelected = skill.id === selectedSkillId;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => setSelectedSkillId(skill.id)}
                          className={`group text-left p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                            isSelected
                              ? 'bg-gradient-to-br from-white via-porcelain to-white border-champagne shadow-gold-glow scale-[1.02] ring-1 ring-champagne/40'
                              : 'bg-white border-sand/80 shadow-pearl-sm hover:border-champagne/60 hover:shadow-pearl-md hover:bg-porcelain/30'
                          }`}
                        >
                          <div>
                            {/* Top row: Badge & status */}
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span
                                className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getBadgeStyle(
                                  skill.badge
                                )}`}
                              >
                                {skill.badge || 'CORE'}
                              </span>
                              {isSelected && (
                                <span className="flex h-2 w-2 relative">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champagne opacity-75" />
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-champagne-deep" />
                                </span>
                              )}
                            </div>

                            {/* Skill Title */}
                            <div className="font-serif text-lg font-medium text-titanium group-hover:text-champagne-deep transition-colors">
                              {skill.name}
                            </div>

                            {/* Tagline */}
                            <div className="font-mono text-[11px] text-slate-muted line-clamp-1 mt-0.5">
                              {skill.tagline}
                            </div>
                          </div>

                          {/* Footer mini-tag */}
                          <div className="mt-3 pt-2 border-t border-sand/50 flex items-center justify-between text-[10px] font-mono text-slate-muted">
                            <span className="truncate max-w-[120px]">
                              {skill.usedIn[0]}
                            </span>
                            <ArrowRight
                              size={11}
                              className={`transition-transform duration-200 ${
                                isSelected
                                  ? 'text-champagne-deep translate-x-0.5'
                                  : 'text-slate-300 group-hover:translate-x-0.5 group-hover:text-champagne-deep'
                              }`}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Deep-Dive Technology Inspector Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="luxury-surface-white rounded-3xl p-6 sm:p-8 space-y-6 border border-sand shadow-pearl-lg backdrop-blur-md"
              >
                {/* Inspector Header */}
                <div className="flex items-start justify-between gap-4 border-b border-sand pb-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-deep font-bold">
                        {selectedSkill.categoryLabel}
                      </span>
                      <span
                        className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getBadgeStyle(
                          selectedSkill.badge
                        )}`}
                      >
                        {selectedSkill.badge || 'CORE'}
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-titanium">
                      {selectedSkill.name}
                    </h3>
                    <p className="font-mono text-xs text-slate-muted">
                      {selectedSkill.tagline}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-champagne/15 border border-champagne/30 flex items-center justify-center text-champagne-deep shrink-0 shadow-pearl-sm">
                    <Cpu size={24} />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-muted font-semibold">
                    Technical Scope
                  </div>
                  <p className="text-sm sm:text-base text-slate-dark leading-relaxed font-sans">
                    {selectedSkill.description}
                  </p>
                </div>

                {/* Applied In Production Work */}
                <div className="space-y-3 pt-3 border-t border-sand">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-titanium font-bold">
                    <Layers size={14} className="text-champagne-deep" />
                    <span>Applied In Production Work</span>
                  </div>
                  <ul className="space-y-2">
                    {selectedSkill.usedIn.map((proj) => (
                      <li
                        key={proj}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-dark bg-porcelain/60 px-3 py-2 rounded-xl border border-sand/60"
                      >
                        <CheckCircle2 size={15} className="text-champagne-deep shrink-0" />
                        <span className="font-medium">{proj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connected Architecture Nodes */}
                <div className="space-y-3 pt-3 border-t border-sand">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-muted font-semibold">
                    <GitBranch size={13} className="text-champagne-deep" />
                    <span>Connected Architecture Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.connections.map((connId) => {
                      const target = PORTFOLIO_DATA.skills.find(
                        (s) => s.id === connId
                      );
                      if (!target) return null;
                      return (
                        <button
                          key={connId}
                          type="button"
                          onClick={() => setSelectedSkillId(target.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sand text-xs font-mono text-titanium hover:border-champagne hover:text-champagne-deep transition-all shadow-pearl-sm hover:scale-[1.03]"
                          title={`Inspect ${target.name}`}
                        >
                          <span>&rarr;</span>
                          <span className="font-medium">{target.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Jump to Projects Link */}
                <div className="pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-2xl bg-gradient-to-r from-porcelain to-white border border-sand hover:border-champagne/80 text-xs font-mono text-slate-dark hover:text-champagne-deep transition-all shadow-pearl-sm group"
                  >
                    <span className="font-semibold">Explore Related Project Case Studies</span>
                    <ExternalLink size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
