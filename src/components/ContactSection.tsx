'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Copy,
  Send,
  Mail,
  MapPin,
  AlertCircle,
  Loader2,
  CheckCircle2,
  ExternalLink,
  X,
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';
import MagneticButton from './MagneticButton';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const { navigateToSection, setCursor, resetCursor } = useExperience();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    id: string;
    deliveredVia: string;
  } | null>(null);

  useEffect(() => {
    if (!receipt) return;
    const timer = setTimeout(() => {
      setReceipt(null);
    }, 6000);
    return () => clearTimeout(timer);
  }, [receipt]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMsg('Clipboard access denied. Please copy the email directly.');
    }
  };

  const validateClient = (): string | null => {
    if (form.name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      return 'Please share at least 10 characters in your message.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setReceipt(null);

    const validationError = validateClient();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to submit message. Please try again.');
        return;
      }

      setReceipt({ id: data.id, deliveredVia: data.deliveredVia });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setErrorMsg('Network error occurred while sending your message.');
    } finally {
      setSubmitting(false);
    }
  };

  const channels = [
    {
      name: 'GitHub',
      handle: '@AbineshElangovan',
      href: 'https://github.com/AbineshElangovan',
      icon: FaGithub,
    },
    {
      name: 'LinkedIn',
      handle: 'abinesh-elangovan',
      href: 'https://www.linkedin.com/in/abinesh-elangovan-8535a7235/',
      icon: FaLinkedin,
    },
    {
      name: 'WhatsApp',
      handle: PORTFOLIO_DATA.identity.phone,
      href: PORTFOLIO_DATA.identity.whatsappUrl,
      icon: FaWhatsapp,
    },
    {
      name: 'Email',
      handle: PORTFOLIO_DATA.identity.email,
      href: `mailto:${PORTFOLIO_DATA.identity.email}`,
      icon: Mail,
    },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 py-10 sm:py-12 lg:py-14 px-6 md:px-12 lg:px-20 border-t border-sand/80"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6 sm:mb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-champagne-deep font-semibold">
              06 // Get In Touch
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-titanium tracking-tight">
              Let&apos;s Build <span className="italic luxury-gold-text">Something Together</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Profile & Contact Channels */}
          <div className="lg:col-span-5 luxury-surface-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-8 border border-sand shadow-pearl-lg">
            <div className="flex items-center gap-5">
              <div className="relative w-20 h-20 shrink-0">
                <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-champagne/60 shadow-pearl-md bg-slate-900">
                  <img
                    src={PORTFOLIO_DATA.identity.portrait}
                    alt={PORTFOLIO_DATA.identity.fullName}
                    className="w-full h-full object-cover [object-position:50%_15%]"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                </span>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium text-titanium">
                  {PORTFOLIO_DATA.identity.fullName}
                </h3>
                <p className="text-xs font-mono text-champagne-deep font-semibold mt-0.5">
                  {PORTFOLIO_DATA.identity.primaryTitle}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-muted mt-2">
                  <MapPin size={12} className="text-champagne-deep" />
                  <span>Velayuthampalayam, Karur, TN</span>
                </div>
              </div>
            </div>

            {/* Copy Email Plaque */}
            <div className="p-4 rounded-2xl bg-alabaster border border-sand flex flex-wrap items-center justify-between gap-3 shadow-inner">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-muted">
                  Direct Email
                </div>
                <div className="font-mono text-sm text-titanium font-semibold mt-0.5 break-all">
                  {PORTFOLIO_DATA.identity.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-champagne/40 bg-white text-xs font-mono text-champagne-deep font-semibold hover:bg-champagne/15 transition-colors shadow-pearl-sm"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>

            {/* Contact Channels Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {channels.map((ch) => {
                const Icon = ch.icon;
                return (
                  <motion.a
                    key={ch.name}
                    href={ch.href}
                    target={ch.name === 'Email' ? undefined : '_blank'}
                    rel={ch.name === 'Email' ? undefined : 'noopener noreferrer'}
                    whileHover={{ y: -2 }}
                    onMouseEnter={() => setCursor('pointer', ch.name.toUpperCase())}
                    onMouseLeave={resetCursor}
                    className="p-4 rounded-2xl bg-alabaster border border-sand hover:border-champagne transition-colors flex items-center gap-3.5 shadow-pearl-sm"
                  >
                    <span className="w-10 h-10 rounded-xl bg-white border border-sand flex items-center justify-center text-champagne-deep shrink-0 shadow-sm">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-mono uppercase tracking-wider text-titanium font-semibold">
                        {ch.name}
                      </div>
                      <div className="text-[11px] text-slate-muted truncate">
                        {ch.handle}
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Pinned Geographic Location & Animated Interactive Map Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.35 }}
              className="p-4 rounded-2xl bg-alabaster border border-sand hover:border-champagne/60 shadow-inner space-y-3 transition-colors group"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] uppercase tracking-wider text-titanium font-semibold flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champagne opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-champagne-deep" />
                  </span>
                  <span>Velayuthampalayam, Karur, TN</span>
                </span>
                <a
                  href="https://maps.google.com/?q=Velayuthampalayam,+Karur,+Tamil+Nadu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-champagne-deep bg-champagne/10 px-2.5 py-0.5 rounded-full border border-champagne/20 font-medium inline-flex items-center gap-1 hover:bg-champagne/20 transition-colors"
                >
                  <span>Open Map</span>
                  <ExternalLink size={10} />
                </a>
              </div>

              {/* Animated Embedded Google Map with Pulsing Radar Overlay */}
              <div className="relative w-full h-[165px] rounded-xl overflow-hidden border border-sand bg-white shadow-xs">
                <iframe
                  title="Velayuthampalayam Karur Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15655.488349271616!2d78.0069399!3d11.0543666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baa2619eb6085a7%3A0xe7f9b0aa32e60938!2sVelayuthampalayam%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full filter saturate-[0.88] contrast-[1.03] transition-transform duration-700 group-hover:scale-[1.03]"
                />
                {/* Animated Radar Pulse Beacon */}
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full border border-champagne/50 animate-ping" />
                  <span className="absolute w-6 h-6 rounded-full bg-champagne/20 animate-pulse" />
                </div>
                {/* Live Location Pill */}
                <div className="pointer-events-none absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-sand shadow-xs flex items-center gap-1.5 text-[10px] font-mono text-titanium font-semibold">
                  <MapPin size={11} className="text-champagne-deep animate-bounce" />
                  <span>Karur, India</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-muted">
                <span>11.0544&deg; N, 78.0069&deg; E &bull; PIN: 639117</span>
                <span className="text-champagne-deep font-semibold">IST (UTC+5:30)</span>
              </div>
            </motion.div>
          </div>

          {/* Right Real Contact Form */}
          <div className="lg:col-span-7 luxury-surface-white rounded-3xl p-6 sm:p-8 border border-sand shadow-pearl-lg">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-dark font-semibold mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3.5 rounded-xl bg-alabaster border border-sand text-titanium placeholder:text-slate-muted/50 focus:border-champagne focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-dark font-semibold mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-alabaster border border-sand text-titanium placeholder:text-slate-muted/50 focus:border-champagne focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-dark font-semibold mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Full-Stack / Shopify Inquiry"
                  className="w-full px-4 py-3.5 rounded-xl bg-alabaster border border-sand text-titanium placeholder:text-slate-muted/50 focus:border-champagne focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-dark font-semibold mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project, timeline, or engineering opportunity..."
                  className="w-full px-4 py-3.5 rounded-xl bg-alabaster border border-sand text-titanium placeholder:text-slate-muted/50 focus:border-champagne focus:bg-white focus:outline-none transition-colors resize-none"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex flex-col gap-2.5 p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle size={17} className="shrink-0 mt-0.5 text-red-600" />
                    <span>{errorMsg}</span>
                  </div>
                  <a
                    href={`mailto:${PORTFOLIO_DATA.identity.email}?subject=${encodeURIComponent(
                      form.subject || 'Portfolio Inquiry'
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
                    )}`}
                    className="self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-red-300 text-xs font-mono text-red-700 hover:bg-red-100 transition-colors font-semibold shadow-xs"
                  >
                    <span>Send directly via Email Client &rarr;</span>
                  </a>
                </div>
              )}

              <AnimatePresence>
                {receipt && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    role="status"
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-champagne/15 border border-champagne/40 text-sm text-titanium"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="shrink-0 text-champagne-deep" />
                      <span className="font-semibold text-champagne-deep">
                        Message dispatched successfully!
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      aria-label="Dismiss message"
                      className="w-7 h-7 rounded-full bg-white/80 border border-champagne/30 flex items-center justify-center text-champagne-deep hover:bg-white transition-colors shrink-0"
                    >
                      <X size={14} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] text-slate-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Direct Encrypted Dispatch &bull; Inquiries Active</span>
                </div>

                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  cursorLabel="SEND"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-champagne-light via-champagne to-champagne-deep text-white font-semibold text-sm shadow-gold-glow hover:shadow-[0_8px_30px_rgba(201,166,107,0.4)] disabled:opacity-60 transition-all"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
