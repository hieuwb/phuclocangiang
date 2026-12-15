'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function BackToTopButton() {
  const { locale } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 420);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={locale === 'en' ? 'Back to top' : 'Lên đầu trang'}
      className={`fixed right-5 bottom-20 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2EAE3] bg-[#FFFFFF]/95 text-[#1B4D2E] shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A24B] hover:bg-[#FFFFFF] cursor-pointer ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
