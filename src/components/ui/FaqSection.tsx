'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, FileText } from 'lucide-react';
import {
  B2B_FAQ_CONTENT,
  B2B_FAQ_ITEMS,
  type FaqItem,
} from '@/data/faq';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface FaqSectionProps {
  items?: FaqItem[];
}

export function FaqSection({ items = B2B_FAQ_ITEMS }: FaqSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="faq"
      className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-16 lg:py-24"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            eyebrow={t(B2B_FAQ_CONTENT.eyebrow)}
            title={t(B2B_FAQ_CONTENT.title)}
            description={t(B2B_FAQ_CONTENT.subtitle)}
          />
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {items.map((item, idx) => (
            <ScrollReveal key={item.id} delay={(idx % 4) * 60}>
              <details
                open={idx < 2}
                className="group rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-colors duration-200 open:border-[#C9A24B] open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold leading-snug text-[#0B214B] transition-colors hover:text-[#9E7B2F] sm:px-6 sm:py-5 sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>{t(item.question)}</span>
                  <ChevronDown
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7B2F] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-[#DCE3EE] px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#475569] sm:px-6">
                  {t(item.answer)}
                </div>
              </details>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] px-6 py-5">
            <p className="text-sm font-semibold text-[#0B214B]">
              {t({
                en: 'Need custom moisture specs, OEM artwork templates, or a direct quotation?',
                vi: 'Cần thông số độ ẩm riêng, mẫu bao bì OEM hoặc bảng báo giá sỉ trực tiếp?',
              })}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-lg border border-[#0B214B] bg-[#F5F7FB] px-4 py-2.5 text-xs font-bold text-[#0B214B] transition-colors hover:bg-[#0B214B] hover:text-white sm:text-sm"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{t(B2B_FAQ_CONTENT.catalogCta)}</span>
              </Link>
              <Link
                href="/contact#quote-form"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#F4AF12] px-5 py-2.5 text-xs font-extrabold text-[#0B214B] transition-all duration-200 hover:bg-[#D9990C] sm:text-sm"
              >
                <span>{t(B2B_FAQ_CONTENT.contactCta)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
