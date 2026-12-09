'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  Sliders,
} from 'lucide-react';
import { PORTFOLIO_DATA, ProjectCaseStudy } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';
import ProjectShowroomCanvas from './three/ProjectShowroomCanvas';
import MagneticButton from './MagneticButton';

function InteractiveDemoWidget({ demoType }: { demoType: ProjectCaseStudy['demoType'] }) {
  const [shopifyStock, setShopifyStock] = useState(100);
  const [emsRole, setEmsRole] = useState<'Admin' | 'Manager' | 'Developer'>('Developer');
  const [ecomCategory, setEcomCategory] = useState<'Electronics' | 'Fashion' | 'Audio'>('Electronics');
  const [ecomQty, setEcomQty] = useState(1);
  const [productItems, setProductItems] = useState([
    { id: 1, name: 'Wireless Ergonomic Keyboard', price: 89, stock: 45, status: 'Active' },
    { id: 2, name: 'Ultra-HD Curved Monitor 34"', price: 549, stock: 12, status: 'Active' },
    { id: 3, name: 'Studio USB-C Microphone', price: 129, stock: 28, status: 'Active' },
  ]);
  const [keyCipherMode, setKeyCipherMode] = useState<'encrypted' | 'decrypted'>('encrypted');
  const [keyBuffer] = useState<string>('USER_AUTH_SESSION_INIT :: PWD#92841_SEC');
  const [smtpStatus, setSmtpStatus] = useState<string>('Daemon Idle • Listening to OS Hook');

  return (
    <div className="rounded-2xl bg-white border border-sand p-5 space-y-4 shadow-pearl-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-champagne-deep font-semibold">
          <Sliders size={13} />
          <span>Interactive Feature Simulator</span>
        </div>
        <span className="font-mono text-[10px] text-slate-muted">Live Preview</span>
      </div>

      {demoType === 'shopify' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <span className="text-titanium">SKU: CS-HOODIE-09 &bull; GraphQL Storefront Sync</span>
            <span
              className={`px-2.5 py-0.5 rounded-full border ${
                shopifyStock > 15
                  ? 'border-champagne/40 bg-champagne/15 text-champagne-deep font-semibold'
                  : 'border-red-400/40 bg-red-50 text-red-600'
              }`}
            >
              Stock: {shopifyStock} units
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShopifyStock((s) => Math.max(0, s - 12))}
              className="px-3 py-1.5 rounded-lg bg-porcelain border border-sand text-xs font-mono text-titanium hover:border-champagne"
            >
              Simulate Order (-12)
            </button>
            <button
              type="button"
              onClick={() => setShopifyStock(100)}
              className="px-3 py-1.5 rounded-lg bg-porcelain border border-sand text-xs font-mono text-slate-dark hover:text-titanium"
            >
              Restock Prisma Sync
            </button>
          </div>
        </div>
      )}

      {demoType === 'ems' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {(['Admin', 'Manager', 'Developer'] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setEmsRole(role)}
                className={`px-3 py-1 rounded-full text-xs font-mono border ${
                  emsRole === role
                    ? 'bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold'
                    : 'bg-white text-slate-dark border-sand'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
          <div className="text-xs font-mono text-slate-dark bg-porcelain rounded-xl p-3 border border-sand/80">
            {emsRole === 'Admin' && 'Permissions: Read/Write Directory, Role Matrix, Attendance Exports'}
            {emsRole === 'Manager' && 'Permissions: Team Attendance Approval, Sprint Allocation'}
            {emsRole === 'Developer' && 'Permissions: Profile Self-Service, Attendance Log, Team Roster'}
          </div>
        </div>
      )}

      {demoType === 'ecommerce-react' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(['Electronics', 'Fashion', 'Audio'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setEcomCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-mono border transition-all ${
                    ecomCategory === cat
                      ? 'bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold'
                      : 'bg-white text-slate-dark border-sand hover:border-champagne'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-titanium">
              <button
                type="button"
                onClick={() => setEcomQty((q) => Math.max(1, q - 1))}
                className="w-6 h-6 rounded border border-sand bg-porcelain flex items-center justify-center font-bold hover:border-champagne"
              >
                -
              </button>
              <span>Qty: {ecomQty}</span>
              <button
                type="button"
                onClick={() => setEcomQty((q) => q + 1)}
                className="w-6 h-6 rounded border border-sand bg-porcelain flex items-center justify-center font-bold hover:border-champagne"
              >
                +
              </button>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-porcelain border border-sand/80 flex items-center justify-between font-mono text-xs">
            <div>
              <span className="text-slate-muted">React &amp; SQLite REST Query: </span>
              <span className="text-titanium font-semibold">{ecomCategory} Item</span>
            </div>
            <div className="text-champagne-deep font-bold text-sm">
              ${(ecomCategory === 'Electronics' ? 149 : ecomCategory === 'Fashion' ? 89 : 199) * ecomQty}.00
            </div>
          </div>
        </div>
      )}

      {demoType === 'product-mgmt' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const newId = productItems.length + 1;
                  setProductItems((prev) => [
                    ...prev,
                    {
                      id: newId,
                      name: `New Component Model #${newId}`,
                      price: Math.floor(Math.random() * 80 + 30),
                      stock: Math.floor(Math.random() * 50 + 10),
                      status: 'Active',
                    },
                  ]);
                }}
                className="px-3 py-1 rounded-full text-xs font-mono border bg-white border-sand hover:border-champagne text-titanium"
              >
                + Add Product (INSERT)
              </button>
              <button
                type="button"
                onClick={() => {
                  if (productItems.length > 1) {
                    setProductItems((prev) => prev.slice(0, prev.length - 1));
                  }
                }}
                className="px-3 py-1 rounded-full text-xs font-mono border bg-white border-sand hover:border-champagne text-slate-dark"
              >
                Delete (DELETE)
              </button>
            </div>
            <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold">
              SQLite Connected &bull; {productItems.length} Records
            </span>
          </div>
          <div className="p-3 rounded-xl bg-alabaster border border-sand space-y-1.5 text-xs font-mono">
            <div className="text-slate-muted text-[10px] pb-1 border-b border-sand/60 flex justify-between">
              <span>SQL: SELECT id, name, price, stock FROM products</span>
              <span className="text-champagne-deep">ACID-Safe</span>
            </div>
            {productItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex justify-between items-center text-slate-dark text-[11px]">
                <span className="truncate max-w-[200px]">{item.name}</span>
                <span className="text-champagne-deep font-semibold">${item.price} &bull; {item.stock} in stock</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {demoType === 'keylogger' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setKeyCipherMode((m) => (m === 'encrypted' ? 'decrypted' : 'encrypted'))}
                className="px-3 py-1 rounded-full text-xs font-mono border bg-white border-sand hover:border-champagne text-titanium transition-colors"
              >
                {keyCipherMode === 'encrypted' ? 'View Decrypted Buffer' : 'View AES-256 Ciphertext'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSmtpStatus('TLS 1.3 Handshake -> Encrypted Dispatch Sent via SMTP');
                  setTimeout(() => setSmtpStatus('Daemon Idle • Listening to OS Hook'), 3000);
                }}
                className="px-3 py-1 rounded-full text-xs font-mono border bg-champagne/15 border-champagne/40 text-champagne-deep font-semibold hover:bg-champagne/25 transition-colors"
              >
                Simulate SMTP Dispatch
              </button>
            </div>
            <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold">
              OS Hook Active &bull; PID 4821
            </span>
          </div>

          <div className="p-3 rounded-xl bg-alabaster border border-sand space-y-1.5 text-xs font-mono">
            <div className="text-slate-muted text-[10px] pb-1 border-b border-sand/60 flex justify-between">
              <span>Mode: {keyCipherMode.toUpperCase()} (Fernet / AES-256)</span>
              <span className="text-champagne-deep">Pynput Thread Active</span>
            </div>
            <div className="p-2.5 bg-porcelain rounded-lg text-slate-dark text-[11px] font-mono break-all border border-sand/60">
              {keyCipherMode === 'encrypted'
                ? 'gAAAAABm2vX8qKp9Lk7Z10294_ae9x01FernetCipherPayload77x0419='
                : keyBuffer}
            </div>
            <div className="text-[10px] text-slate-muted pt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Status: {smtpStatus}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const { setModalState } = useExperience();
  const projects = PORTFOLIO_DATA.projects;
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProjectIndex, setModalProjectIndex] = useState<number | null>(null);
  const [shotIndex, setShotIndex] = useState(0);
  const [zoom, setZoom] = useState(1);

  const activeProject = projects[activeIndex];
  const modalProject = modalProjectIndex !== null ? projects[modalProjectIndex] : null;

  useEffect(() => {
    setModalState('project-case-study', modalProjectIndex !== null);
    return () => setModalState('project-case-study', false);
  }, [modalProjectIndex, setModalState]);

  useEffect(() => {
    if (modalProjectIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalProjectIndex(null);
      } else if (e.key === 'ArrowRight') {
        switchCaseStudy((modalProjectIndex + 1) % projects.length);
      } else if (e.key === 'ArrowLeft') {
        switchCaseStudy((modalProjectIndex - 1 + projects.length) % projects.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalProjectIndex, projects.length]);

  const openCaseStudy = (idx: number) => {
    setModalProjectIndex(idx);
    setShotIndex(0);
    setZoom(1);
  };

  const switchCaseStudy = (idx: number) => {
    setActiveIndex(idx);
    setModalProjectIndex(idx);
    setShotIndex(0);
    setZoom(1);
  };

  return (
    <section
      id="projects"
      className="relative z-10 py-10 sm:py-12 lg:py-14 px-6 md:px-12 lg:px-20 border-t border-sand/80"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6 sm:mb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-champagne-deep font-semibold">
              03 // Featured Works
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-titanium tracking-tight">
              Selected <span className="italic luxury-gold-text">Engineering Projects</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length)
              }
              aria-label="Previous project"
              className="w-11 h-11 rounded-full border border-sand bg-white shadow-pearl-sm flex items-center justify-center text-titanium hover:border-champagne hover:text-champagne-deep transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <span className="font-mono text-xs text-slate-muted px-2">
              0{activeIndex + 1} / 0{projects.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % projects.length)}
              aria-label="Next project"
              className="w-11 h-11 rounded-full border border-sand bg-white shadow-pearl-sm flex items-center justify-center text-titanium hover:border-champagne hover:text-champagne-deep transition-colors"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Main Showroom Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-7">
            <ProjectShowroomCanvas
              project={activeProject}
              onInspect={() => openCaseStudy(activeIndex)}
            />
          </div>

          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 luxury-surface-white rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-champagne-deep font-semibold">
                {activeProject.category}
              </span>
              <span className="font-mono text-xs text-slate-muted">
                {activeProject.duration}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-titanium leading-tight">
                {activeProject.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-dark leading-relaxed">
                {activeProject.shortDescription}
              </p>
            </div>

            <div className="text-xs font-mono text-champagne-deep font-semibold">
              Role: <span className="text-titanium font-normal">{activeProject.role}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white border border-sand text-xs font-mono text-titanium shadow-pearl-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => openCaseStudy(activeIndex)}
                cursorLabel="DETAILS"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold text-sm shadow-gold-glow hover:shadow-[0_8px_30px_rgba(201,166,107,0.4)] transition-all"
              >
                <Maximize2 size={15} />
                <span>View Case Study</span>
              </MagneticButton>

              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-sand bg-white text-xs font-mono uppercase tracking-wider text-titanium shadow-pearl-sm hover:border-champagne hover:text-champagne-deep transition-colors"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
              )}

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-champagne/40 bg-champagne/15 text-xs font-mono uppercase tracking-wider text-champagne-deep font-semibold hover:bg-champagne/25 transition-colors"
                >
                  <ExternalLink size={15} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Exhibition Selector Rail */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
          role="tablist"
          aria-label="Select project exhibition"
        >
          {projects.map((proj, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`group text-left p-4 rounded-2xl border transition-all duration-300 ${
                  isSelected
                    ? 'border-champagne bg-gradient-to-br from-white to-porcelain shadow-gold-glow scale-[1.02]'
                    : 'border-sand bg-white shadow-pearl-sm hover:border-champagne/60 hover:shadow-pearl-md'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-champagne-deep font-semibold mb-1.5">
                  <span>0{idx + 1}</span>
                  <ArrowUpRight
                    size={13}
                    className={isSelected ? 'text-champagne-deep' : 'text-slate-muted'}
                  />
                </div>
                <div className="font-serif text-base sm:text-lg font-medium text-titanium line-clamp-1">
                  {proj.title}
                </div>
                <div className="font-mono text-[10px] text-slate-muted mt-1 line-clamp-1">
                  {proj.category}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {modalProject && modalProjectIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProjectIndex(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[1100] bg-titanium/80 backdrop-blur-xl overflow-y-auto p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} Case Study`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl mx-auto rounded-3xl bg-white border border-sand shadow-2xl overflow-hidden my-4"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-sand bg-alabaster">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-champagne-deep font-semibold">
                    {modalProject.code}
                  </span>
                  <span className="text-slate-muted/40">|</span>
                  <span className="font-mono text-xs text-slate-dark">{modalProject.category}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      switchCaseStudy(
                        (modalProjectIndex - 1 + projects.length) % projects.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sand bg-white text-xs font-mono text-slate-dark hover:border-champagne"
                  >
                    <ArrowLeft size={14} />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      switchCaseStudy((modalProjectIndex + 1) % projects.length)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sand bg-white text-xs font-mono text-slate-dark hover:border-champagne"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalProjectIndex(null)}
                    aria-label="Close case study"
                    className="ml-2 w-9 h-9 rounded-full border border-sand bg-white flex items-center justify-center text-titanium hover:border-champagne"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                {/* Screenshot Display */}
                <div className="relative w-full aspect-[16/9] max-h-[460px] rounded-2xl overflow-hidden border border-sand bg-porcelain">
                  <Image
                    src={modalProject.screenshots[shotIndex]?.src || modalProject.screenshots[0].src}
                    alt={modalProject.screenshots[shotIndex]?.caption || modalProject.title}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 1200px) 92vw, 1000px"
                  />
                  <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-white/90 border border-sand text-[11px] font-mono text-slate-dark shadow-pearl-sm">
                    {modalProject.screenshots[shotIndex]?.caption}
                  </div>
                </div>

                {/* Case Study Details */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h3 className="font-serif text-3xl sm:text-4xl font-medium text-titanium">
                        {modalProject.title}
                      </h3>
                      <p className="mt-3 text-slate-dark leading-relaxed">
                        {modalProject.fullDescription}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-alabaster border border-sand space-y-2.5">
                        <h4 className="font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold">
                          Technical Challenges
                        </h4>
                        <ul className="space-y-2 text-sm text-slate-dark">
                          {modalProject.challenges.map((c) => (
                            <li key={c} className="flex items-start gap-2">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-muted shrink-0" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-5 rounded-2xl bg-alabaster border border-sand space-y-2.5">
                        <h4 className="font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold">
                          Solutions Implemented
                        </h4>
                        <ul className="space-y-2 text-sm text-slate-dark">
                          {modalProject.solutions.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <CheckCircle2
                                size={14}
                                className="mt-1 text-champagne-deep shrink-0"
                              />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <InteractiveDemoWidget demoType={modalProject.demoType} />
                  </div>

                  <div className="lg:col-span-5 space-y-6">
                    <div className="p-5 rounded-2xl bg-alabaster border border-sand space-y-4">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-slate-muted">
                          Role & Ownership
                        </div>
                        <div className="text-sm font-semibold text-titanium mt-1">
                          {modalProject.role}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-slate-muted">
                          Timeline
                        </div>
                        <div className="text-sm font-mono text-champagne-deep mt-1 font-semibold">
                          {modalProject.duration}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-slate-muted mb-2">
                          Technology Stack
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {modalProject.techStack.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-full bg-white border border-sand text-xs font-mono text-titanium shadow-pearl-sm"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-alabaster border border-sand space-y-3">
                      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-champagne-deep font-bold">
                        <Layers size={14} />
                        <span>Key Features</span>
                      </div>
                      <ul className="space-y-2 text-sm text-slate-dark">
                        {modalProject.keyFeatures.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-champagne-deep shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {modalProject.githubUrl && (
                        <a
                          href={modalProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-sand bg-white text-xs font-mono uppercase tracking-wider text-titanium shadow-pearl-sm hover:border-champagne transition-colors"
                        >
                          <Github size={15} />
                          <span>Repository</span>
                        </a>
                      )}
                      {modalProject.liveUrl && (
                        <a
                          href={modalProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold text-xs font-mono uppercase tracking-wider shadow-gold-glow transition-all"
                        >
                          <ExternalLink size={15} />
                          <span>Launch Live</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
