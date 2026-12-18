'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingContactCta } from '@/components/ui/FloatingContactCta';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { BackToTopButton } from '@/components/ui/BackToTopButton';
import { PageTransition } from '@/components/ui/PageTransition';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith('/studio') ?? false;

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <div className="print:hidden">
        <ScrollProgressBar />
        <Navbar />
      </div>
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <div className="print:hidden">
        <Footer />
        <BackToTopButton />
        <FloatingContactCta />
      </div>
    </>
  );
}
