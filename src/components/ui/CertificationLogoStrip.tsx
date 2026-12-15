'use client';

import React from 'react';
import Image from 'next/image';
import { CERTIFICATION_LOGOS } from '@/data/company';
import { useLanguage } from '@/context/LanguageContext';

interface CertificationLogoStripProps {
  compact?: boolean;
}

export function CertificationLogoStrip({
  compact = false,
}: CertificationLogoStripProps) {
  const { t } = useLanguage();

  if (compact) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        {CERTIFICATION_LOGOS.map((item) => (
          <div key={item.id} className="inline-flex items-center gap-2.5">
            <Image
              src={item.src}
              alt={t(item.name)}
              width={40}
              height={40}
              className="h-10 w-10 shrink-0"
              unoptimized
            />
            <div className="leading-tight">
              <div className="text-xs font-extrabold text-[#0B214B]">
                {t(item.name)}
              </div>
              <div className="text-[11px] font-medium text-[#475569]">
                {t(item.sublabel)}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {CERTIFICATION_LOGOS.map((item) => (
        <div
          key={item.id}
          className="flex flex-col items-center px-3 py-2 text-center"
        >
          <Image
            src={item.src}
            alt={t(item.name)}
            width={64}
            height={64}
            className="h-16 w-16 shrink-0"
            unoptimized
          />
          <div className="mt-3 text-xs font-extrabold text-[#0B214B]">
            {t(item.name)}
          </div>
          <div className="mt-0.5 text-[11px] font-medium text-[#9E7B2F]">
            {t(item.sublabel)}
          </div>
        </div>
      ))}
    </div>
  );
}
