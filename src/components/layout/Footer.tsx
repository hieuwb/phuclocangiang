'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, MessageCircle, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { FOOTER_CONTENT } from '@/data/home';
import { PRODUCTS } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { CertificationLogoStrip } from '@/components/ui/CertificationLogoStrip';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function Footer() {
  const { locale, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const customerCareHeading = {
    en: 'Customer Care',
    vi: 'Chăm sóc khách hàng',
  };

  const allProductsLabel = {
    en: 'View All Products',
    vi: 'Xem tất cả sản phẩm',
  };

  return (
    <footer className="border-t-4 border-[#1B4D2E] bg-[#FFFFFF] text-[#14261B]">
      <Container className="py-12 lg:py-16">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Legal Info */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src={COMPANY_INFO.assets.logo}
                alt={t(COMPANY_INFO.brandFull)}
                width={52}
                height={52}
                className="h-13 w-13 shrink-0 object-contain"
                unoptimized
              />
              <div>
                <div className="text-lg font-extrabold text-[#1B4D2E]">
                  {t(COMPANY_INFO.brandName)}
                </div>
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#9E7B2F]">
                  {t(COMPANY_INFO.brandTagline)}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#E2EAE3] bg-[#F8FAF7] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1B4D2E]">
                {t(COMPANY_INFO.legalName)}
              </p>
              <p className="mt-1 text-xs text-[#485C50]">
                {locale === 'en'
                  ? COMPANY_INFO.legalName.vi
                  : COMPANY_INFO.legalName.en}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#485C50]">
              {t(FOOTER_CONTENT.summary)}
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4D2E]">
              {t(FOOTER_CONTENT.headings.navigation)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY_INFO.navigation.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-block font-medium text-[#485C50] transition-all duration-200 hover:translate-x-0.5 hover:text-[#1B4D2E]"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Featured Product Lines */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4D2E]">
              {t(FOOTER_CONTENT.headings.products)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCTS.slice(0, 4).map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-block font-medium text-[#485C50] transition-all duration-200 hover:translate-x-0.5 hover:text-[#1B4D2E]"
                  >
                    {t(product.name)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="inline-block font-bold text-[#1B4D2E] transition-all duration-200 hover:translate-x-0.5 hover:text-[#9E7B2F]"
                >
                  {t(allProductsLabel)} &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Customer Care / Policies */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4D2E]">
              {t(customerCareHeading)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY_INFO.policyLinks.map((policy) => (
                <li key={policy.id}>
                  <Link
                    href={policy.href}
                    className="inline-block font-medium text-[#485C50] transition-all duration-200 hover:translate-x-0.5 hover:text-[#1B4D2E]"
                  >
                    {t(policy.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Factory & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4D2E]">
              {t(FOOTER_CONTENT.headings.contact)}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#485C50]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4D2E]"
                  aria-hidden="true"
                />
                <span>{t(COMPANY_INFO.address)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#1B4D2E]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="font-medium text-[#14261B] hover:text-[#1B4D2E] hover:underline"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </li>
              {COMPANY_INFO.contact.hotlines.map((phone) => (
                <li key={phone.href} className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#1B4D2E]" aria-hidden="true" />
                  <a
                    href={phone.href}
                    className="font-medium text-[#14261B] hover:text-[#1B4D2E] hover:underline"
                  >
                    {t(phone.label)}: {phone.display}
                  </a>
                </li>
              ))}
              {COMPANY_INFO.contact.whatsapps.map((wa) => (
                <li key={wa.href} className="flex items-center gap-2.5">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#1B4D2E]"
                    aria-hidden="true"
                  />
                  <a
                    href={wa.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#14261B] hover:text-[#1B4D2E] hover:underline"
                  >
                    {t(wa.label)}: {wa.display}
                  </a>
                </li>
              ))}
              {COMPANY_INFO.contact.zalos.map((zalo) => (
                <li key={zalo.href} className="flex items-center gap-2.5">
                  <MessageSquare
                    className="h-4 w-4 shrink-0 text-[#1B4D2E]"
                    aria-hidden="true"
                  />
                  <a
                    href={zalo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#14261B] hover:text-[#1B4D2E] hover:underline"
                  >
                    {t(zalo.label)}: {zalo.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </ScrollReveal>

        {/* Certifications Trust Strip */}
        <ScrollReveal delay={90}>
          <div className="mt-10 border-t border-[#E2EAE3] pt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#1B4D2E] shrink-0">
              {t({
                en: 'Food Safety & Standards',
                vi: 'Chứng Nhận & Tiêu Chuẩn',
              })}
            </div>
            <CertificationLogoStrip compact />
          </div>
        </ScrollReveal>
      </Container>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#E2EAE3] bg-[#F8FAF7]">
        <Container className="flex flex-col gap-2 py-4 text-xs text-[#485C50] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {t(COMPANY_INFO.legalName)}.{' '}
            {t(FOOTER_CONTENT.copyright)}
          </p>
          <p className="font-medium text-[#1B4D2E]">
            {t(COMPANY_INFO.brandFull)} &bull; {t(COMPANY_INFO.regionShort)}
          </p>
        </Container>
      </div>
    </footer>
  );
}
