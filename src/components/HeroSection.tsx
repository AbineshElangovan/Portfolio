'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Download, Mail, ArrowUpRight, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';
import MagneticButton from './MagneticButton';
import ScrollWalkingCharacterScene from './three/ScrollWalkingCharacterScene';
import Typewriter from './Typewriter';

export default function HeroSection() {
  const { navigateToSection } = useExperience();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-14 sm:pt-28 sm:pb-16 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 space-y-6"
        >
          {/* Oversized High-Fashion Editorial Headline */}
          <div className="space-y-3">
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl xl:text-[5.4rem] font-medium leading-[0.98] tracking-tight text-titanium">
              {PORTFOLIO_DATA.identity.firstName}{' '}
              <span className="italic luxury-gold-text">
                {PORTFOLIO_DATA.identity.lastName}
              </span>
            </h1>
            <div className="pt-1 flex flex-wrap items-center gap-2 text-base sm:text-lg lg:text-xl text-slate-muted font-light">
              <span className="font-mono uppercase tracking-wider text-xs sm:text-sm text-champagne-deep font-bold">
                Full-Stack Developer &bull; Shopify Engineer
              </span>
              <span className="text-slate-300 hidden sm:inline">&mdash;</span>
              <span className="font-mono text-xs sm:text-sm text-titanium font-semibold tracking-tight">
                <Typewriter words={PORTFOLIO_DATA.identity.roles} className="text-titanium font-semibold" />
              </span>
            </div>
          </div>

          {/* Concise Personal Introduction */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-dark leading-relaxed max-w-3xl font-normal font-sans">
            {PORTFOLIO_DATA.identity.heroIntro}
          </p>

          {/* Editorial Hairline Specification Strip (No Cards — Direct on Ivory Canvas) */}
          <div className="border-y border-sand/90 py-5 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-0 md:divide-x divide-sand/80">
            <button
              type="button"
              onClick={() => navigateToSection('experience')}
              className="md:col-span-4 group relative text-left md:pr-5 space-y-1.5 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-deep font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase size={13} />
                    <span>01 // Experience</span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <div className="font-serif text-lg sm:text-xl font-medium text-titanium group-hover:text-champagne-deep transition-colors leading-snug">
                  YSInnovation &bull; QSpiders
                </div>
                <p className="text-xs sm:text-sm text-slate-dark leading-relaxed">
                  <span className="font-semibold text-titanium">YSInnovation:</span> Full Stack &amp; Shopify Developer (Multi-Store Sync, Pre-Orders, Webhooks).
                  <br />
                  <span className="font-semibold text-titanium">QSpiders:</span> Python Full Stack Intern (Django, React, REST API, Oracle SQL).
                </p>
              </div>
              <span className="block h-[1.5px] w-0 group-hover:w-full bg-champagne transition-all duration-300 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => navigateToSection('resume')}
              className="md:col-span-3 group relative text-left pt-4 md:pt-0 md:px-5 space-y-1.5 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-deep font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap size={13} />
                    <span>02 // Education</span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <div className="font-serif text-lg sm:text-xl font-medium text-titanium group-hover:text-champagne-deep transition-colors leading-snug">
                  B.E. Computer Science &amp; Engineering
                </div>
                <p className="text-xs sm:text-sm text-slate-dark leading-relaxed">
                  V.S.B Engineering College, Karur &bull; <span className="font-semibold text-titanium">8.22 CGPA</span> (2022&ndash;2025)
                </p>
              </div>
              <span className="block h-[1.5px] w-0 group-hover:w-full bg-champagne transition-all duration-300 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => navigateToSection('skills')}
              className="md:col-span-5 group relative text-left pt-4 md:pt-0 md:pl-5 space-y-1.5 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-deep font-semibold">
                  <span>03 // Complete Stack</span>
                  <ArrowUpRight
                    size={14}
                    className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <div className="font-serif text-lg sm:text-xl font-medium text-titanium group-hover:text-champagne-deep transition-colors leading-snug">
                  Full-Stack, Commerce &amp; Cloud
                </div>
                <div className="space-y-1 text-xs sm:text-sm text-slate-dark leading-snug">
                  <div>
                    <span className="font-semibold text-titanium">Frontend:</span> Next.js, React.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS
                  </div>
                  <div>
                    <span className="font-semibold text-titanium">Backend &amp; Shopify:</span> Shopify GraphQL &amp; Admin API, Python (OOP), Django, REST APIs
                  </div>
                  <div>
                    <span className="font-semibold text-titanium">Databases:</span> PostgreSQL, Prisma ORM, Neon DB, Oracle SQL, SQLite
                  </div>
                  <div>
                    <span className="font-semibold text-titanium">Cloud:</span> AWS (Amplify, SES, IAM, S3, SQS, EC2), Vercel &amp; Git
                  </div>
                  <div>
                    <span className="font-semibold text-titanium">AI &amp; Tools:</span> Google Gemini, Antigravity, Claude, Cursor, VS Code &amp; Postman
                  </div>
                </div>
              </div>
              <span className="block h-[1.5px] w-0 group-hover:w-full bg-champagne transition-all duration-300 mt-1" />
            </button>
          </div>

          {/* Primary Action Bar */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            <MagneticButton
              onClick={() => navigateToSection('projects')}
              cursorLabel="EXPLORE"
              className="group inline-flex items-center gap-2.5 px-5 sm:px-7 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold text-xs sm:text-sm md:text-base shadow-gold-glow hover:shadow-[0_12px_45px_rgba(201,166,107,0.45)] transition-all"
            >
              <span>Explore My Work</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.identity.resumePath}
              download="Abinesh_Elangovan_Resume.pdf"
              cursorLabel="PDF"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-full border border-sand bg-white text-titanium text-xs sm:text-sm md:text-base font-medium shadow-pearl-sm hover:border-champagne hover:text-champagne-deep transition-all"
            >
              <Download size={15} className="text-champagne-deep" />
              <span>Download Résumé</span>
            </MagneticButton>

            <MagneticButton
              onClick={() => navigateToSection('contact')}
              cursorLabel="CONNECT"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-3.5 sm:py-4 rounded-full border border-sand/80 text-slate-dark hover:text-titanium hover:border-champagne/60 text-xs sm:text-sm md:text-base transition-colors"
            >
              <Mail size={15} className="text-champagne-deep" />
              <span>Contact Me</span>
            </MagneticButton>
          </div>

          {/* Direct Channels & Location */}
          <div className="pt-5 border-t border-sand/80 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/AbineshElangovan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 rounded-full border border-sand bg-white shadow-pearl-sm flex items-center justify-center text-slate-dark hover:text-champagne-deep hover:border-champagne transition-all"
              >
                <FaGithub size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/abinesh-elangovan-8535a7235/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 rounded-full border border-sand bg-white shadow-pearl-sm flex items-center justify-center text-slate-dark hover:text-champagne-deep hover:border-champagne transition-all"
              >
                <FaLinkedin size={17} />
              </a>
              <a
                href={PORTFOLIO_DATA.identity.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp contact"
                className="w-10 h-10 rounded-full border border-sand bg-white shadow-pearl-sm flex items-center justify-center text-slate-dark hover:text-champagne-deep hover:border-champagne transition-all"
              >
                <FaWhatsapp size={17} />
              </a>
              <a
                href={`mailto:${PORTFOLIO_DATA.identity.email}`}
                className="inline-flex items-center gap-1.5 ml-2 text-xs font-mono text-slate-muted hover:text-champagne-deep transition-colors"
              >
                <span>{PORTFOLIO_DATA.identity.email}</span>
                <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-muted">
              <MapPin size={13} className="text-champagne-deep" />
              <span>Karur, Tamil Nadu, India</span>
            </div>
          </div>
        </motion.div>

        {/* Right Interactive 3D Scroll-Walking Avatar Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 flex flex-col items-center gap-3"
        >
          {/* Status Plaque above Animated Character */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full border border-sand bg-white/90 shadow-pearl-sm backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champagne opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-champagne" />
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-champagne-deep font-semibold whitespace-nowrap">
              {PORTFOLIO_DATA.identity.availability}
            </span>
          </div>

          <ScrollWalkingCharacterScene />
        </motion.div>
      </div>
    </section>
  );
}
