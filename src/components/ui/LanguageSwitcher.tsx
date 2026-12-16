'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { Locale } from '@/types/i18n';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLanguage();

  const handleSelect = (next: Locale) => {
    setLocale(next);
  };

  return (
    <div
      className="inline-flex items-center rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] p-0.5"
      role="group"
      aria-label="Language switcher"
    >
      {!compact ? (
        <span
          className="hidden sm:inline-flex items-center pl-2 pr-1 text-[#475569]"
          aria-hidden="true"
        >
          <Globe className="h-3.5 w-3.5" />
        </span>
      ) : null}
      <button
        type="button"
        onClick={() => handleSelect('vi')}
        aria-pressed={locale === 'vi'}
        className={`rounded-md px-2.5 py-1 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
          locale === 'vi'
            ? 'bg-[#0B214B] text-white'
            : 'text-[#475569] hover:text-[#0B214B]'
        }`}
      >
        VI
      </button>
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-pressed={locale === 'en'}
        className={`rounded-md px-2.5 py-1 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
          locale === 'en'
            ? 'bg-[#0B214B] text-white'
            : 'text-[#475569] hover:text-[#0B214B]'
        }`}
      >
        EN
      </button>
    </div>
  );
}
