'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, Award } from 'lucide-react';
import { CertificateItem } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export default function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const { setModalState } = useExperience();

  useEffect(() => {
    setModalState('certificate', Boolean(certificate));
    return () => setModalState('certificate', false);
  }, [certificate, setModalState]);

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[1100] bg-obsidian/92 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full rounded-3xl luxury-surface overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-ivory/10 bg-obsidian/70">
          <div className="flex items-center gap-2.5">
            <Award size={16} className="text-champagne" />
            <span className="font-mono text-xs uppercase tracking-wider text-champagne-light">
              {certificate.issuer} &bull; {certificate.date}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="w-9 h-9 rounded-full border border-ivory/15 bg-charcoal flex items-center justify-center text-ivory hover:border-champagne"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative w-full aspect-[16/10] bg-obsidian">
          <Image
            src={certificate.image}
            alt={certificate.title}
            fill
            className="object-contain p-4"
            sizes="(max-width: 1024px) 92vw, 900px"
          />
        </div>

        <div className="px-6 py-4 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl text-ivory">{certificate.title}</h3>
            {certificate.credentialId && (
              <p className="font-mono text-xs text-silver-muted mt-0.5">
                Credential ID: {certificate.credentialId}
              </p>
            )}
          </div>
          {certificate.validUntil && (
            <span className="px-3 py-1 rounded-full bg-champagne/15 border border-champagne/30 font-mono text-xs text-champagne-light">
              Valid Until {certificate.validUntil}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
