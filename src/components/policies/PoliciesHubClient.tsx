'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  FileCheck2,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { POLICY_UI_CONTENT, type PolicyDocument, type PolicySlug } from '@/data/policies';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface PoliciesHubClientProps {
  policies: PolicyDocument[];
}

function getPolicyIcon(slug: PolicySlug) {
  switch (slug) {
    case 'terms':
      return FileCheck2;
    case 'privacy':
      return ShieldCheck;
    case 'returns':
      return RotateCcw;
    case 'payment-shipping':
      return Truck;
  }
}

export function PoliciesHubClient({ policies }: PoliciesHubClientProps) {
  const { locale, t } = useLanguage();

  const hubCopy = {
    title: {
      en: 'Customer Care & Trade Policies',
      vi: 'Chăm Sóc Khách Hàng & Chính Sách',
    },
    subtitle: {
      en: 'Clear policies governing ordering, domestic delivery, international shipping, return guarantees, and customer data privacy.',
      vi: 'Thông tin minh bạch về điều khoản mua bán, giao nhận toàn quốc & xuất khẩu, đổi trả chất lượng và bảo mật thông tin khách hàng.',
    },
    readMore: {
      en: 'Read Policy',
      vi: 'Xem Chi Tiết',
    },
    supportCta: {
      en: 'Open Contact Form',
      vi: 'Gửi Yêu Cầu Hỗ Trợ',
    },
  };

  return (
    <div className="bg-[#FFFFFF] text-[#0E1B33]">
      {/* Header */}
      <section className="border-b border-[#DCE3EE] bg-[#F5F7FB] pt-8 pb-12 sm:pt-10 sm:pb-14">
        <Container>
          <ScrollReveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center gap-2 text-xs font-semibold text-[#475569]"
            >
              <Link href="/" className="hover:text-[#0B214B] hover:underline">
                {t(POLICY_UI_CONTENT.breadcrumbHome)}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-bold text-[#0B214B]">
                {t(POLICY_UI_CONTENT.breadcrumbSection)}
              </span>
            </nav>

            <EditorialHeading
              as="h1"
              title={t(hubCopy.title)}
              subtitle={t(hubCopy.subtitle)}
            />
          </ScrollReveal>
        </Container>
      </section>

      {/* 4 Policy Cards Grid */}
      <section className="bg-[#FFFFFF] py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {policies.map((policy, idx) => {
              const Icon = getPolicyIcon(policy.slug);
              return (
                <ScrollReveal key={policy.slug} delay={idx * 80}>
                  <Link
                    href={`/policies/${policy.slug}`}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)] sm:p-8"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B] transition-colors group-hover:bg-[#0B214B] group-hover:text-[#F4AF12]">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <span className="rounded-full border border-[#DCE3EE] bg-[#F5F7FB] px-3 py-1 text-[11px] font-bold text-[#475569]">
                          {locale === 'vi' ? 'Cập nhật: ' : 'Updated: '}
                          {policy.lastUpdated}
                        </span>
                      </div>

                      <h2 className="mt-5 text-xl font-extrabold text-[#0B214B] group-hover:underline">
                        {t(policy.title)}
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {t(policy.subtitle)}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-[#DCE3EE] pt-4 text-sm font-bold text-[#0B214B] group-hover:text-[#9E7B2F]">
                      <span>{t(hubCopy.readMore)}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Direct Support Banner */}
      <section className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-12 lg:py-16">
        <Container>
          <ScrollReveal>
            <div className="rounded-2xl bg-[#0B214B] p-7 text-white sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                    {t(POLICY_UI_CONTENT.supportCardTitle)}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                    {t(POLICY_UI_CONTENT.supportCardBody)}
                  </p>
                  <div className="mt-6">
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
                    >
                      <span>{t(hubCopy.supportCta)}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-white/15 bg-white/5 p-6 text-sm text-white/95 lg:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#F4AF12]" aria-hidden="true" />
                    <a
                      href={`mailto:${COMPANY_INFO.contact.email}`}
                      className="font-semibold hover:text-[#F4AF12] hover:underline"
                    >
                      {COMPANY_INFO.contact.email}
                    </a>
                  </div>
                  {COMPANY_INFO.contact.hotlines.map((phone) => (
                    <div key={phone.href} className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#F4AF12]" aria-hidden="true" />
                      <a
                        href={phone.href}
                        className="font-semibold hover:text-[#F4AF12] hover:underline"
                      >
                        {t(phone.label)}: {phone.display}
                      </a>
                    </div>
                  ))}
                  {COMPANY_INFO.contact.whatsapps.map((wa) => (
                    <div key={wa.href} className="flex items-center gap-2.5">
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-[#F4AF12]"
                        aria-hidden="true"
                      />
                      <a
                        href={wa.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold hover:text-[#F4AF12] hover:underline"
                      >
                        {t(wa.label)}: {wa.display}
                      </a>
                    </div>
                  ))}
                  {COMPANY_INFO.contact.zalos.map((zalo) => (
                    <div key={zalo.href} className="flex items-center gap-2.5">
                      <MessageSquare
                        className="h-4 w-4 shrink-0 text-[#F4AF12]"
                        aria-hidden="true"
                      />
                      <a
                        href={zalo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold hover:text-[#F4AF12] hover:underline"
                      >
                        {t(zalo.label)}: {zalo.display}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
