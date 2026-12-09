'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Download,
  Maximize2,
  X,
  FileText,
  GraduationCap,
  Award,
  Eye,
  Check,
  Copy,
  ExternalLink,
  Sparkles,
  BookOpen,
  Briefcase,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { PORTFOLIO_DATA, CertificateItem } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';
import MagneticButton from './MagneticButton';
import CertificateModal from './CertificateModal';

export default function ResumeSection() {
  const { setModalState } = useExperience();
  const [expandedPdf, setExpandedPdf] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [activeResumeTab, setActiveResumeTab] = useState<'summary' | 'experience' | 'education'>('summary');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setModalState('resume-pdf', expandedPdf);
    return () => setModalState('resume-pdf', false);
  }, [expandedPdf, setModalState]);

  useEffect(() => {
    if (!expandedPdf) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedPdf(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedPdf]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section
      id="resume"
      className="relative z-10 py-10 sm:py-12 lg:py-14 px-6 md:px-12 lg:px-20 border-t border-sand/80"
    >
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-champagne-deep font-semibold">
              05 // Credentials &amp; Qualifications
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-titanium tracking-tight">
              Curriculum Vitae &amp; <span className="italic luxury-gold-text">Certifications</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={() => setExpandedPdf(true)}
              cursorLabel="READ"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-sand bg-white text-titanium text-sm font-medium shadow-pearl-sm hover:border-champagne hover:text-champagne-deep transition-all"
            >
              <Maximize2 size={16} className="text-champagne-deep" />
              <span>Expand Document Reader</span>
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.identity.resumePath}
              download="Abinesh_Elangovan_Resume.pdf"
              cursorLabel="PDF"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold text-sm shadow-gold-glow hover:shadow-[0_8px_30px_rgba(201,166,107,0.4)] transition-all"
            >
              <Download size={16} />
              <span>Download Résumé</span>
            </MagneticButton>
          </div>
        </div>

        {/* Innovative Interactive CV Sheet & Education Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Document Sheet Preview */}
          <div className="lg:col-span-6 flex">
            <div className="w-full h-full luxury-surface-white rounded-3xl p-6 sm:p-7 space-y-4 border border-sand shadow-pearl-lg flex flex-col justify-between">
              {/* Document Header Bar */}
              <div className="flex items-center justify-between border-b border-sand pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-champagne/15 border border-champagne/30 flex items-center justify-center text-champagne-deep shadow-xs">
                    <FileText size={16} />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-titanium font-semibold block">
                      Official Curriculum Vitae
                    </span>
                    <span className="text-[10px] font-mono text-slate-muted">
                      2-Page Document &bull; Abinesh_Elangovan_Resume.pdf
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedPdf(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-alabaster border border-sand text-xs font-mono text-champagne-deep font-semibold hover:border-champagne transition-colors"
                >
                  <Eye size={13} />
                  <span>Interactive Reader</span>
                </button>
              </div>

              {/* Innovative Quick-Switch Tabs inside Document */}
              <div className="flex items-center gap-2 border-b border-sand/60 pb-2">
                {[
                  { id: 'summary' as const, label: 'Executive Summary', icon: Sparkles },
                  { id: 'experience' as const, label: 'Industry Role', icon: Briefcase },
                  { id: 'education' as const, label: 'Academic Honours', icon: GraduationCap },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeResumeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveResumeTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                        active
                          ? 'bg-titanium text-white shadow-xs font-semibold'
                          : 'bg-alabaster text-slate-muted hover:text-slate-dark border border-sand/80'
                      }`}
                    >
                      <Icon size={12} className={active ? 'text-champagne' : 'text-slate-muted'} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Interactive Document Surface */}
              <div className="rounded-2xl bg-alabaster border border-sand p-5 shadow-inner space-y-3.5 text-left min-h-[220px]">
                <div className="border-b border-sand/80 pb-3 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-serif text-2xl font-bold tracking-tight text-titanium">
                      {PORTFOLIO_DATA.identity.fullName.toUpperCase()}
                    </div>
                    <div className="text-xs text-slate-dark mt-0.5 font-medium">
                      Full Stack Developer &bull; Next.js &bull; Shopify &bull; PostgreSQL
                    </div>
                    <div className="text-[11px] font-mono text-slate-muted mt-1.5">
                      {PORTFOLIO_DATA.identity.location}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-1 text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Ready to Join</span>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {activeResumeTab === 'summary' && (
                    <motion.div
                      key="summary"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2"
                    >
                      <div className="text-[10px] font-mono uppercase tracking-widest font-bold text-champagne-deep">
                        Professional Abstraction
                      </div>
                      <p className="text-xs leading-relaxed text-slate-dark font-sans">
                        {PORTFOLIO_DATA.identity.tagline}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {['Next.js', 'React.js', 'TypeScript', 'Shopify GraphQL', 'Prisma ORM', 'PostgreSQL', 'Neon DB', 'AWS'].map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-white border border-sand/90 text-[10px] font-mono text-slate-dark"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeResumeTab === 'experience' && (
                    <motion.div
                      key="experience"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-titanium">YSInnovation, Coimbatore</span>
                        <span className="font-mono text-[10px] text-champagne-deep font-bold">June 2024 – Present</span>
                      </div>
                      <p className="text-slate-dark leading-relaxed font-sans text-[11px]">
                        Engineering Shopify inventory management solutions, multi-store product and stock synchronization, automated SKU generation algorithms, and AWS integrations using Next.js and Prisma ORM.
                      </p>
                      <div className="text-[10px] font-mono text-slate-muted">
                        Internships: QSpiders (1 Year Python Full Stack) &bull; Radiant IT Solutions
                      </div>
                    </motion.div>
                  )}

                  {activeResumeTab === 'education' && (
                    <motion.div
                      key="education"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2.5 text-xs"
                    >
                      <div className="p-2.5 rounded-xl bg-white border border-sand/80 flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-titanium text-[11px]">B.E. Computer Science and Engineering</div>
                          <div className="text-[10px] text-slate-muted">V.S.B Engineering College, Karur (2022 – 2025)</div>
                        </div>
                        <span className="font-mono text-[10px] text-champagne-deep font-bold px-2 py-0.5 rounded bg-champagne/10">
                          CGPA 8.22
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white border border-sand/80 flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-titanium text-[11px]">Diploma in Paper Technology (Autonomous)</div>
                          <div className="text-[10px] text-slate-muted">Seshasayee Institute of Technology, Trichy (2016 – 2019)</div>
                        </div>
                        <span className="font-mono text-[10px] text-champagne-deep font-bold px-2 py-0.5 rounded bg-champagne/10">
                          79.36%
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Quick-Actions Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-sand/80 text-xs font-mono text-slate-muted">
                <div className="flex items-center gap-2">
                  <span className="text-slate-dark">{PORTFOLIO_DATA.identity.email}</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(PORTFOLIO_DATA.identity.email, 'email')}
                    aria-label="Copy email address"
                    className="p-1 rounded hover:bg-porcelain text-slate-muted hover:text-champagne-deep transition-colors"
                  >
                    {copiedId === 'email' ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedPdf(true)}
                  className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-champagne/15 border border-champagne/40 text-xs sm:text-sm font-mono font-semibold text-champagne-deep hover:bg-gradient-to-r hover:from-champagne-light hover:via-champagne hover:to-champagne-deep hover:text-white transition-all shadow-pearl-sm"
                >
                  <span>Open Interactive PDF</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Academic Distinctions & Institutional Dossier */}
          <div className="lg:col-span-6 flex">
            <div className="w-full h-full luxury-surface-white rounded-3xl p-6 sm:p-7 space-y-4 border border-sand shadow-pearl-sm flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-sand pb-3.5">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-champagne-deep font-semibold">
                  <GraduationCap size={18} />
                  <span>Academic Honors &amp; Degree Foundations</span>
                </div>
              </div>

              <div className="space-y-4">
                {PORTFOLIO_DATA.educationSummary.map((edu, idx) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.1 }}
                    className="p-4 rounded-2xl bg-alabaster border border-sand space-y-2.5 shadow-inner hover:border-champagne/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-champagne-deep font-semibold">
                        {edu.period}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-champagne/15 text-champagne-deep font-mono text-xs font-bold border border-champagne/30 shadow-xs">
                        {edu.score}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-medium text-titanium leading-snug">
                      {edu.degree}
                    </h3>

                    <p className="text-xs text-slate-dark font-sans flex items-center justify-between">
                      <span>{edu.institution}</span>
                      <span className="font-mono text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Distinction
                      </span>
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Innovation Pill Box */}
              <div className="p-3.5 rounded-2xl bg-porcelain border border-sand/80 flex items-center justify-between text-xs font-mono text-slate-muted">
                <div className="flex items-center gap-2">
                  <BookOpen size={14} className="text-champagne-deep" />
                  <span>B.E. CSE from Anna University Affiliated Institution</span>
                </div>
                <span className="text-champagne-deep font-semibold">Karur &bull; Trichy</span>
              </div>
            </div>
          </div>
        </div>

        {/* FULL-WIDTH SINGLE LINE (1 2 3 4) CERTIFICATIONS RIBBON */}
        <div className="luxury-surface-white rounded-3xl p-5 sm:p-7 space-y-4 border border-sand shadow-pearl-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-champagne-deep font-semibold">
              <Award size={16} />
              <span>Professional Certifications &amp; Accreditations</span>
            </div>
          </div>

          {/* Single Line (1 2 3 4) Animated Grid across full width with equal height cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {PORTFOLIO_DATA.certificates.map((cert, idx) => (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group text-left p-3.5 rounded-2xl bg-alabaster border border-sand/90 hover:border-champagne transition-all space-y-2.5 shadow-pearl-sm hover:shadow-gold-glow flex flex-col justify-between h-full"
              >
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white border border-sand/80">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 45vw, 240px"
                  />
                  <div className="absolute inset-0 bg-titanium/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-titanium text-[10px] font-mono font-semibold shadow-md">
                      <Eye size={11} className="text-champagne-deep" />
                      Inspect
                    </span>
                  </div>
                  <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-white/90 border border-sand/60 font-mono text-[10px] font-bold text-champagne-deep">
                    0{idx + 1}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="font-mono text-[10px] text-champagne-deep font-bold uppercase tracking-wider truncate">
                    {cert.issuer}
                  </div>
                  <div className="text-xs font-semibold text-titanium line-clamp-2 group-hover:text-champagne-deep transition-colors leading-snug">
                    {cert.title}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-sand/60 flex items-center justify-between text-xs font-mono text-slate-muted">
                  <span>{cert.date}</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne/15 border border-champagne/35 text-champagne-deep font-semibold text-xs group-hover:bg-gradient-to-r group-hover:from-champagne-light group-hover:via-champagne group-hover:to-champagne-deep group-hover:text-white transition-all shadow-xs">
                    <span>View</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Expanded Interactive PDF Reader Modal */}
      <AnimatePresence>
        {expandedPdf && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedPdf(false)}
            data-lenis-prevent
            className="fixed inset-0 z-[1100] bg-titanium/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Resume PDF Reader"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full h-[88vh] rounded-3xl bg-white border border-sand shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-sand bg-alabaster">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-champagne-deep" />
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-titanium font-semibold block">
                      Abinesh Elangovan &mdash; Curriculum Vitae
                    </span>
                    <span className="text-[10px] font-mono text-slate-muted">
                      Official Document (2 Pages &bull; 224 KB)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={PORTFOLIO_DATA.identity.resumePath}
                    download="Abinesh_Elangovan_Resume.pdf"
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white text-xs font-semibold shadow-gold-glow hover:shadow-[0_4px_16px_rgba(201,166,107,0.4)] transition-all"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setExpandedPdf(false)}
                    aria-label="Close resume viewer"
                    className="w-9 h-9 rounded-full border border-sand bg-white flex items-center justify-center text-titanium hover:border-champagne transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <iframe
                src={PORTFOLIO_DATA.identity.resumePath}
                title="Abinesh Elangovan Resume PDF"
                className="w-full flex-1 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
