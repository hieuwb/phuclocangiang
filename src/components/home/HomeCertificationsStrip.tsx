'use client';

import React from 'react';
import Image from 'next/image';
import { CERTIFICATION_LOGOS } from '@/data/company';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function HomeCertificationsStrip() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-[#E2EAE3] bg-[#F8FAF7] py-14 lg:py-18">
      <Container>
        <ScrollReveal>
          <EditorialHeading
            title={t({
              en: 'Quality Standards',
              vi: 'Tiêu Chuẩn Chất Lượng',
            })}
          />
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {CERTIFICATION_LOGOS.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 90}>
              <div className="flex flex-col items-center rounded-2xl border border-[#E2EAE3]/80 bg-[#FFFFFF] px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_12px_28px_-12px_rgba(27,77,46,0.16)]">
                <Image
                  src={item.src}
                  alt={t(item.name)}
                  width={68}
                  height={68}
                  className="h-16 w-16 shrink-0"
                  unoptimized
                />
                <div className="mt-4 text-sm font-extrabold text-[#1B4D2E]">
                  {t(item.name)}
                </div>
                <div className="mt-1 text-xs font-medium text-[#9E7B2F]">
                  {t(item.sublabel)}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
