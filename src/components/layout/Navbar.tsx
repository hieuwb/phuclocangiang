'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

export function Navbar() {
  const { locale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cskhOpen, setCskhOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const quoteCtaLabel = locale === 'en' ? 'Request Quote' : 'Nhận Báo Giá';
  const cskhLabel = locale === 'en' ? 'Customer Care' : 'CSKH';
  const cskhAllLabel =
    locale === 'en' ? 'All Customer Care Policies' : 'Tất cả chính sách CSKH';
  const cskhActive = pathname === '/policies' || pathname.startsWith('/policies/');

  const isActive = (href: string): boolean => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !cskhOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setCskhOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, cskhOpen]);

  const primaryNavBeforeContact = COMPANY_INFO.navigation.filter(
    (item) => item.id !== 'contact',
  );
  const contactNavItem = COMPANY_INFO.navigation.find(
    (item) => item.id === 'contact',
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF]">
      {/* Slim Utility Bar */}
      <div className="hidden md:block bg-[#0B214B] text-white">
        <Container className="flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-white/90">
            <MapPin className="h-3.5 w-3.5 text-[#C9A24B]" aria-hidden="true" />
            <span>{t(COMPANY_INFO.regionShort)}</span>
            <span className="mx-1.5 text-white/30" aria-hidden="true">
              |
            </span>
            <span className="font-medium text-white/95">
              {t(COMPANY_INFO.legalName)}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${COMPANY_INFO.contact.email}`}
              className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-[#F4AF12]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C9A24B]" aria-hidden="true" />
              <span>{COMPANY_INFO.contact.email}</span>
            </a>
            <div className="inline-flex items-center gap-2 text-white/90">
              <Phone className="h-3.5 w-3.5 text-[#C9A24B]" aria-hidden="true" />
              {COMPANY_INFO.contact.hotlines.map((phone, idx) => (
                <React.Fragment key={phone.href}>
                  {idx > 0 ? (
                    <span className="mx-1 text-white/40" aria-hidden="true">
                      /
                    </span>
                  ) : null}
                  <a
                    href={phone.href}
                    className="tabular-nums tracking-wide transition-colors hover:text-[#F4AF12] whitespace-nowrap"
                  >
                    {phone.display}
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Main Sticky Navigation */}
      <div
        className={`border-b border-[#DCE3EE] bg-[#FFFFFF]/95 backdrop-blur-sm transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_8px_28px_-14px_rgba(11,33,75,0.22)]' : ''
        }`}
      >
        <Container className="flex h-[74px] items-center justify-between gap-3">
          {/* Brand Lockup */}
          <Link
            href="/"
            className="flex min-w-0 max-w-[235px] sm:max-w-[280px] lg:max-w-[230px] xl:max-w-[285px] items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B214B] rounded-lg"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src={COMPANY_INFO.assets.logo}
              alt={t(COMPANY_INFO.brandFull)}
              width={48}
              height={48}
              className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
              priority
              unoptimized
            />
            <div className="min-w-0">
              <div className="truncate text-base font-extrabold tracking-tight text-[#0B214B] sm:text-lg">
                {t(COMPANY_INFO.brandName)}
              </div>
              <div className="text-[10px] font-bold leading-snug text-[#9E7B2F] sm:text-[11px]">
                {t(COMPANY_INFO.brandTagline)}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-5"
          >
            {primaryNavBeforeContact.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-sm transition-colors whitespace-nowrap after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#C9A24B] after:origin-left after:transition-transform after:duration-300 ${
                    active
                      ? 'font-bold text-[#0B214B] after:scale-x-100'
                      : 'font-semibold text-[#475569] hover:text-[#0B214B] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}

            {/* Customer Care (CSKH) Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCskhOpen(true)}
              onMouseLeave={() => setCskhOpen(false)}
            >
              <div className="flex items-center gap-0.5">
                <Link
                  href="/policies"
                  aria-current={cskhActive ? 'page' : undefined}
                  className={`relative py-2 text-sm transition-colors whitespace-nowrap after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#C9A24B] after:origin-left after:transition-transform after:duration-300 ${
                    cskhActive
                      ? 'font-bold text-[#0B214B] after:scale-x-100'
                      : 'font-semibold text-[#475569] hover:text-[#0B214B] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {cskhLabel}
                </Link>
                <button
                  type="button"
                  aria-expanded={cskhOpen}
                  aria-label={cskhLabel}
                  onClick={() => setCskhOpen((prev) => !prev)}
                  className="inline-flex h-6 w-5 items-center justify-center rounded text-[#475569] transition-colors hover:text-[#0B214B] cursor-pointer"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      cskhOpen ? 'rotate-180 text-[#0B214B]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {cskhOpen ? (
                <div className="animate-fade-up absolute top-full left-0 z-50 w-72 pt-2">
                  <div className="rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-2 shadow-xl">
                    <Link
                      href="/policies"
                      onClick={() => setCskhOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors ${
                        pathname === '/policies'
                          ? 'bg-[#F5F7FB] text-[#0B214B]'
                          : 'text-[#9E7B2F] hover:bg-[#F5F7FB] hover:text-[#0B214B]'
                      }`}
                    >
                      {cskhAllLabel}
                    </Link>
                    <div className="my-1.5 border-t border-[#DCE3EE]" />
                    <div className="space-y-0.5">
                      {COMPANY_INFO.policyLinks.map((policy) => {
                        const activePolicy = pathname === policy.href;
                        return (
                          <Link
                            key={policy.id}
                            href={policy.href}
                            onClick={() => setCskhOpen(false)}
                            className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                              activePolicy
                                ? 'bg-[#F5F7FB] font-bold text-[#0B214B]'
                                : 'font-medium text-[#475569] hover:bg-[#F5F7FB] hover:text-[#0B214B]'
                            }`}
                          >
                            {t(policy.label)}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {contactNavItem ? (
              <Link
                href={contactNavItem.href}
                aria-current={isActive(contactNavItem.href) ? 'page' : undefined}
                className={`relative py-2 text-sm transition-colors whitespace-nowrap after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#C9A24B] after:origin-left after:transition-transform after:duration-300 ${
                  isActive(contactNavItem.href)
                    ? 'font-bold text-[#0B214B] after:scale-x-100'
                    : 'font-semibold text-[#475569] hover:text-[#0B214B] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {t(contactNavItem.label)}
              </Link>
            ) : null}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <LanguageSwitcher />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#F4AF12] px-4 py-2.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md whitespace-nowrap"
            >
              {quoteCtaLabel}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B] transition-colors hover:bg-[#DCE3EE]/60 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>

        {/* Mobile Hamburger Drawer */}
        {mobileOpen ? (
          <div className="border-t border-[#DCE3EE] bg-[#FFFFFF] lg:hidden">
            <Container className="py-5 space-y-4">
              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {COMPANY_INFO.navigation.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`rounded-lg px-3.5 py-2.5 text-base transition-colors ${
                        active
                          ? 'border-l-[3px] border-[#C9A24B] bg-[#F5F7FB] font-bold text-[#0B214B]'
                          : 'font-semibold text-[#0E1B33] hover:bg-[#F5F7FB] hover:text-[#0B214B]'
                      }`}
                    >
                      {t(item.label)}
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile CSKH Section */}
              <div className="border-t border-[#DCE3EE] pt-3">
                <Link
                  href="/policies"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 pb-1.5 text-xs font-extrabold uppercase tracking-wider text-[#9E7B2F] hover:text-[#0B214B]"
                >
                  {cskhLabel}
                </Link>
                <div className="space-y-1">
                  {COMPANY_INFO.policyLinks.map((policy) => {
                    const activePolicy = pathname === policy.href;
                    return (
                      <Link
                        key={policy.id}
                        href={policy.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-lg px-3.5 py-2 text-sm transition-colors ${
                          activePolicy
                            ? 'border-l-[3px] border-[#C9A24B] bg-[#F5F7FB] font-bold text-[#0B214B]'
                            : 'font-medium text-[#475569] hover:bg-[#F5F7FB] hover:text-[#0B214B]'
                        }`}
                      >
                        {t(policy.label)}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#DCE3EE] pt-4 space-y-2.5 text-xs text-[#475569]">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#0B214B]" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.contact.email}`}
                    className="font-medium text-[#0E1B33] hover:underline"
                  >
                    {COMPANY_INFO.contact.email}
                  </a>
                </div>
                {COMPANY_INFO.contact.hotlines.map((phone) => (
                  <div key={phone.href} className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-[#0B214B]" aria-hidden="true" />
                    <a
                      href={phone.href}
                      className="font-medium tabular-nums tracking-wide text-[#0E1B33] hover:underline"
                    >
                      {t(phone.label)}: {phone.display}
                    </a>
                  </div>
                ))}
                {COMPANY_INFO.contact.whatsapps.map((wa) => (
                  <div key={wa.href} className="flex items-center gap-2">
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-[#0B214B]"
                      aria-hidden="true"
                    />
                    <a
                      href={wa.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium tabular-nums tracking-wide text-[#0E1B33] hover:underline"
                    >
                      {t(wa.label)}: {wa.display}
                    </a>
                  </div>
                ))}
                {COMPANY_INFO.contact.zalos.map((zalo) => (
                  <div key={zalo.href} className="flex items-center gap-2">
                    <MessageSquare
                      className="h-4 w-4 shrink-0 text-[#0B214B]"
                      aria-hidden="true"
                    />
                    <a
                      href={zalo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium tabular-nums tracking-wide text-[#0E1B33] hover:underline"
                    >
                      {t(zalo.label)}: {zalo.display}
                    </a>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-[#F4AF12] px-5 py-3 text-sm font-bold text-[#0B214B] transition-colors hover:bg-[#D9990C]"
              >
                {quoteCtaLabel}
              </Link>
            </Container>
          </div>
        ) : null}
      </div>
    </header>
  );
}
