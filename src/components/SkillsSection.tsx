'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Cpu, GitBranch, Layers, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA, SkillCategoryId } from '@/data/portfolioData';
import SkillsUniverseScene from './three/SkillsUniverseScene';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('shopify');

  const selectedSkill = useMemo(
    () =>
      PORTFOLIO_DATA.skills.find((s) => s.id === selectedSkillId) ||
      PORTFOLIO_DATA.skills[0],
    [selectedSkillId]
  );

  const filteredSkills = useMemo(
    () =>
      activeCategory === 'all'
        ? PORTFOLIO_DATA.skills
        : PORTFOLIO_DATA.skills.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="skills"
      className="relative z-10 py-10 sm:py-12 lg:py-14 px-6 md:px-12 lg:px-20 border-t border-sand/80"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6 sm:mb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-champagne-deep font-semibold">
              02 // Technical Capabilities
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-titanium tracking-tight">
              Core <span className="italic luxury-gold-text">Engineering Stack</span>
            </h2>
          </div>
          <p className="text-slate-muted text-sm sm:text-base max-w-md leading-relaxed font-sans">
            Hands-on production expertise across custom Shopify storefronts, full-stack Next.js applications, PostgreSQL architectures, and Python.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="flex flex-wrap gap-2 sm:gap-2.5 mb-8"
          role="tablist"
          aria-label="Filter technologies by category"
        >
          {PORTFOLIO_DATA.skillCategories.map((cat) => {
            const active = activeCategory === cat.id;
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
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                  active
                    ? 'bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold shadow-gold-glow'
                    : 'bg-white border border-sand text-slate-dark hover:border-champagne hover:text-titanium shadow-pearl-sm'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 3D Constellation Overview */}
        <div className="mb-8">
          <SkillsUniverseScene
            skills={PORTFOLIO_DATA.skills}
            activeCategory={activeCategory}
            selectedSkillId={selectedSkillId}
            onSelect={setSelectedSkillId}
          />
        </div>

        {/* Clean Interactive Technology Grid & Detailed Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Grid of Known Technologies */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filteredSkills.map((skill) => {
              const isSelected = skill.id === selectedSkillId;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-br from-white via-porcelain to-white border-champagne shadow-gold-glow scale-[1.02]'
                      : 'bg-white border-sand/80 shadow-pearl-sm hover:border-champagne/60 hover:shadow-pearl-md'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                    <span className="text-champagne-deep font-semibold uppercase">
                      {skill.category}
                    </span>
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
                    )}
                  </div>
                  <div className="font-serif text-lg font-medium text-titanium">
                    {skill.name}
                  </div>
                  <div className="font-mono text-[11px] text-slate-muted line-clamp-1 mt-0.5">
                    {skill.tagline}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Selected Technology Inspector Card */}
          <motion.div
            key={selectedSkill.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-5 luxury-surface-white rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-sand pb-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-deep font-semibold">
                  {selectedSkill.categoryLabel}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-titanium mt-1">
                  {selectedSkill.name}
                </h3>
                <p className="font-mono text-xs text-slate-muted mt-1">
                  {selectedSkill.tagline}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-champagne/15 border border-champagne/30 flex items-center justify-center text-champagne-deep shrink-0">
                <Cpu size={22} />
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-dark leading-relaxed">
              {selectedSkill.description}
            </p>

            {/* Applied Projects */}
            <div className="space-y-2.5 pt-2 border-t border-sand">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-titanium font-semibold">
                <Layers size={14} className="text-champagne-deep" />
                <span>Applied In Production Work</span>
              </div>
              <ul className="space-y-2">
                {selectedSkill.usedIn.map((proj) => (
                  <li
                    key={proj}
                    className="flex items-center gap-2 text-sm text-slate-dark"
                  >
                    <CheckCircle2 size={14} className="text-champagne-deep shrink-0" />
                    <span>{proj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connected Architecture Nodes */}
            <div className="space-y-2.5 pt-2 border-t border-sand">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-muted">
                <GitBranch size={13} />
                <span>Connected Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedSkill.connections.map((connId) => {
                  const target = PORTFOLIO_DATA.skills.find((s) => s.id === connId);
                  if (!target) return null;
                  return (
                    <button
                      key={connId}
                      type="button"
                      onClick={() => setSelectedSkillId(target.id)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-sand text-xs font-mono text-titanium hover:border-champagne hover:text-champagne-deep transition-colors shadow-pearl-sm"
                    >
                      &rarr; {target.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
