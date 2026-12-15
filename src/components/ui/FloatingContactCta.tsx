'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FileText, Mail, MessageCircle, MessageSquare, X } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { FLOATING_CTA_CONTENT } from '@/data/contact';
import { useLanguage } from '@/context/LanguageContext';

export function FloatingContactCta() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3"
    >
      {isOpen ? (
        <div
          id="floating-contact-popover"
          role="dialog"
          aria-label={t(FLOATING_CTA_CONTENT.popoverTitle)}
          className="animate-fade-up w-72 rounded-2xl border border-[#E2EAE3] bg-[#FFFFFF] p-4 shadow-xl sm:w-80"
        >
          <div className="flex items-start justify-between gap-3 border-b border-[#E2EAE3] pb-3">
            <div>
              <div className="text-sm font-extrabold text-[#1B4D2E]">
                {t(FLOATING_CTA_CONTENT.popoverTitle)}
              </div>
              <p className="mt-0.5 text-xs text-[#485C50]">
                {t(FLOATING_CTA_CONTENT.popoverSubtitle)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t(FLOATING_CTA_CONTENT.closeAria)}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E2EAE3] bg-[#F8FAF7] text-[#485C50] transition-colors hover:text-[#1B4D2E] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {COMPANY_INFO.contact.whatsapps.map((wa) => (
              <a
                key={wa.href}
                href={wa.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-[#E2EAE3] bg-[#F8FAF7] px-3.5 py-2.5 text-left transition-colors hover:border-[#1B4D2E] hover:bg-[#FFFFFF]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1B4D2E] text-[#F4A922]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-[#1B4D2E]">
                      {t(wa.label)}
                    </span>
                    <span className="block text-xs font-medium text-[#485C50]">
                      {wa.display}
                    </span>
                  </span>
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                  Chat
                </span>
              </a>
            ))}

            {COMPANY_INFO.contact.zalos.map((zalo) => (
              <a
                key={zalo.href}
                href={zalo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-[#E2EAE3] bg-[#F8FAF7] px-3.5 py-2.5 text-left transition-colors hover:border-[#1B4D2E] hover:bg-[#FFFFFF]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1B4D2E] text-[#F4A922]">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-[#1B4D2E]">
                      {t(zalo.label)}
                    </span>
                    <span className="block text-xs font-medium text-[#485C50]">
                      {zalo.display}
                    </span>
                  </span>
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                  Zalo
                </span>
              </a>
            ))}

            <a
              href={`mailto:${COMPANY_INFO.contact.email}`}
              className="flex items-center gap-2.5 rounded-xl border border-[#E2EAE3] bg-[#F8FAF7] px-3.5 py-2.5 transition-colors hover:border-[#1B4D2E] hover:bg-[#FFFFFF]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2EAE3] bg-[#FFFFFF] text-[#1B4D2E]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-[#1B4D2E]">
                  {t(FLOATING_CTA_CONTENT.emailLabel)}
                </span>
                <span className="block truncate text-xs font-medium text-[#485C50]">
                  {COMPANY_INFO.contact.email}
                </span>
              </span>
            </a>

            <Link
              href="/contact#quote-form"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4A922] px-4 py-2.5 text-xs font-bold text-[#1B4D2E] transition-colors hover:bg-[#DE9516]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{t(FLOATING_CTA_CONTENT.quoteLinkLabel)}</span>
            </Link>
          </div>
        </div>
      ) : null}

      <div className="relative">
        {!isOpen ? (
          <span
            aria-hidden="true"
            className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#F4A922]"
          />
        ) : null}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="floating-contact-popover"
          aria-label={t(FLOATING_CTA_CONTENT.triggerLabel)}
          className="relative inline-flex items-center gap-2.5 rounded-full border border-[#C9A24B]/50 bg-[#1B4D2E] px-4 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#143A22] cursor-pointer"
        >
          {isOpen ? (
            <X className="h-5 w-5 text-[#F4A922]" aria-hidden="true" />
          ) : (
            <MessageCircle className="h-5 w-5 text-[#F4A922]" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {t(FLOATING_CTA_CONTENT.triggerLabel)}
          </span>
        </button>
      </div>
    </div>
  );
}

export default FloatingContactCta;
