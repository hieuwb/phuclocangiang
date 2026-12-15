'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileText, Mail, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import {
  POLICY_LIST,
  POLICY_UI_CONTENT,
  type PolicyDocument,
} from '@/data/policies';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { RichText } from '@/components/ui/RichText';

interface PolicyPageClientProps {
  policy: PolicyDocument;
}

export function PolicyPageClient({ policy }: PolicyPageClientProps) {
  const { locale, t } = useLanguage();

  return (
    <div className="bg-[#FFFFFF] text-[#14261B]">
      {/* Header Banner */}
      <section className="border-b border-[#E2EAE3] bg-[#F8FAF7] pt-8 pb-10 sm:pt-10 sm:pb-12">
        <Container>
          <ScrollReveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#485C50]"
            >
              <Link href="/" className="hover:text-[#1B4D2E] hover:underline">
                {t(POLICY_UI_CONTENT.breadcrumbHome)}
              </Link>
              <span aria-hidden="true">/</span>
              <span>{t(POLICY_UI_CONTENT.breadcrumbSection)}</span>
              <span aria-hidden="true">/</span>
              <span className="font-bold text-[#1B4D2E]">{t(policy.shortTitle)}</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9E7B2F]">
                <span className="h-0.5 w-6 bg-[#C9A24B]" aria-hidden="true" />
                <span>{t(POLICY_UI_CONTENT.breadcrumbSection)}</span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1B4D2E] sm:text-4xl">
                {t(policy.title)}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#485C50]">
                {t(policy.subtitle)}
              </p>
              <p className="mt-3 text-xs font-semibold text-[#485C50]">
                {t(POLICY_UI_CONTENT.lastUpdatedLabel)} {policy.lastUpdated}
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Main Content + Policy Sidebar */}
      <section className="overflow-x-hidden py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Sidebar Navigation across all 4 policies */}
            <ScrollReveal direction="left" className="lg:col-span-4 space-y-6">
              <aside className="space-y-6">
                <div className="rounded-2xl border border-[#E2EAE3] bg-[#F8FAF7] p-5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1B4D2E]">
                    <FileText className="h-4 w-4 text-[#C9A24B]" aria-hidden="true" />
                    <span>{t(POLICY_UI_CONTENT.sidebarTitle)}</span>
                  </div>
                  <nav aria-label="Customer care policies" className="mt-4 space-y-1.5">
                    {POLICY_LIST.map((item) => {
                      const active = item.slug === policy.slug;
                      return (
                        <Link
                          key={item.slug}
                          href={`/policies/${item.slug}`}
                          aria-current={active ? 'page' : undefined}
                          className={`block rounded-lg px-3.5 py-2.5 text-sm transition-all duration-200 hover:translate-x-1 ${
                            active
                              ? 'border-l-[3px] border-[#C9A24B] bg-[#FFFFFF] font-bold text-[#1B4D2E]'
                              : 'font-semibold text-[#485C50] hover:bg-[#FFFFFF] hover:text-[#1B4D2E]'
                          }`}
                        >
                          {t(item.shortTitle)}
                        </Link>
                      );
                    })}
                  </nav>
                </div>

                <div className="rounded-2xl bg-[#1B4D2E] p-6 text-white">
                  <h2 className="text-base font-extrabold text-white">
                    {t(POLICY_UI_CONTENT.supportCardTitle)}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                    {t(POLICY_UI_CONTENT.supportCardBody)}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-white/15 pt-4 text-xs text-white/90">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-[#F4A922]" aria-hidden="true" />
                      <a
                        href={`mailto:${COMPANY_INFO.contact.email}`}
                        className="font-semibold hover:text-[#F4A922] hover:underline"
                      >
                        {COMPANY_INFO.contact.email}
                      </a>
                    </div>
                    {COMPANY_INFO.contact.hotlines.map((phone) => (
                      <div key={phone.href} className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-[#F4A922]" aria-hidden="true" />
                        <a
                          href={phone.href}
                          className="font-semibold hover:text-[#F4A922] hover:underline"
                        >
                          {t(phone.label)}: {phone.display}
                        </a>
                      </div>
                    ))}
                    {COMPANY_INFO.contact.zalos.map((zalo) => (
                      <div key={zalo.href} className="flex items-center gap-2">
                        <MessageSquare className="h-3.5 w-3.5 text-[#F4A922]" aria-hidden="true" />
                        <a
                          href={zalo.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold hover:text-[#F4A922] hover:underline"
                        >
                          {t(zalo.label)}: {zalo.display}
                        </a>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4A922] px-4 py-2.5 text-xs font-bold text-[#1B4D2E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DE9516] hover:shadow-md"
                  >
                    <span>{t(POLICY_UI_CONTENT.contactButton)}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </aside>
            </ScrollReveal>

            {/* Policy Document Body */}
            <ScrollReveal direction="right" delay={80} className="lg:col-span-8">
              <div className="space-y-8 rounded-2xl border border-[#E2EAE3] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10">
                {policy.body && policy.body[locale]?.length > 0 ? (
                  <RichText value={policy.body[locale]} />
                ) : (
                  policy.sections.map((section, idx) => (
                    <section
                      key={idx}
                      className={idx > 0 ? 'border-t border-[#E2EAE3] pt-7' : ''}
                    >
                      <h2 className="text-lg font-extrabold text-[#1B4D2E] sm:text-xl">
                        {t(section.heading)}
                      </h2>
                      <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#485C50] sm:text-base">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{t(paragraph)}</p>
                        ))}
                      </div>
                      {section.bullets && section.bullets.length > 0 ? (
                        <ul className="mt-4 space-y-2 rounded-xl border border-[#E2EAE3] bg-[#F8FAF7] p-4 sm:p-5">
                          {section.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-sm text-[#14261B]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4D2E]"
                                aria-hidden="true"
                              />
                              <span>{t(bullet)}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  ))
                )}
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
