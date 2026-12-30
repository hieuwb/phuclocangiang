'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import type { B2BLandingData } from '@/data/landingPages';
import type { ProductItem } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';
import { CertificationLogoStrip } from '@/components/ui/CertificationLogoStrip';
import { FaqSection } from '@/components/ui/FaqSection';
import { trackCatalogDownload, trackContactClick } from '@/lib/analytics';

interface B2BLandingClientProps {
  data: B2BLandingData;
  products: ProductItem[];
}

export function B2BLandingClient({ data, products }: B2BLandingClientProps) {
  const { t } = useLanguage();

  const relatedProducts = data.relatedProductSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is ProductItem => Boolean(p));

  const primaryZalo = COMPANY_INFO.contact.zalos[0];
  const primaryWhatsApp = COMPANY_INFO.contact.whatsapps[0];

  return (
    <div className="bg-[#FFFFFF] text-[#0E1B33]">
      {/* Breadcrumb + Hero */}
      <section className="border-b border-[#DCE3EE] bg-[#F5F7FB] pt-8 pb-12 sm:pt-10 lg:pb-16">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569]"
          >
            <Link href="/" className="hover:text-[#0B214B] hover:underline">
              {t({ vi: 'Trang chủ', en: 'Home' })}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#0B214B]">
              {t(data.breadcrumbLabel)}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#7D5E18]">
                  <span className="h-0.5 w-6 bg-[#C9A24B]" aria-hidden="true" />
                  <span>{t(data.hero.eyebrow)}</span>
                </div>

                <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0B214B] sm:text-4xl lg:text-[2.75rem]">
                  {t(data.hero.title)}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
                  {t(data.hero.subtitle)}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {data.hero.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0E1B33]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B214B]"
                        aria-hidden="true"
                      />
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary + Secondary CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={data.hero.primaryCtaHref}
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-extrabold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
                  >
                    <span>{t(data.hero.primaryCtaLabel)}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={data.hero.secondaryCtaHref}
                    onClick={() => trackCatalogDownload(`${data.id}_hero`)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0B214B] bg-[#FFFFFF] px-5 py-3.5 text-sm font-bold text-[#0B214B] transition-colors hover:bg-[#0B214B] hover:text-white"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{t(data.hero.secondaryCtaLabel)}</span>
                  </Link>
                </div>

                {/* Direct Zalo / WhatsApp quick actions */}
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#0B214B] sm:text-sm">
                  {primaryZalo ? (
                    <a
                      href={primaryZalo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackContactClick({
                          channel: 'zalo',
                          target: primaryZalo.display,
                          location: 'page_content',
                          pagePath: data.path,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE3EE] bg-[#FFFFFF] px-3 py-1.5 text-[#0B214B] transition-colors hover:border-[#C9A24B] hover:text-[#7D5E18]"
                    >
                      <MessageSquare className="h-4 w-4 text-[#0B214B]" aria-hidden="true" />
                      <span>
                        Zalo: <span className="tabular-nums">{primaryZalo.display}</span>
                      </span>
                    </a>
                  ) : null}
                  {primaryWhatsApp ? (
                    <a
                      href={primaryWhatsApp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackContactClick({
                          channel: 'whatsapp',
                          target: primaryWhatsApp.display,
                          location: 'page_content',
                          pagePath: data.path,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE3EE] bg-[#FFFFFF] px-3 py-1.5 text-[#0B214B] transition-colors hover:border-[#C9A24B] hover:text-[#7D5E18]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#0B214B]" aria-hidden="true" />
                      <span>
                        WhatsApp:{' '}
                        <span className="tabular-nums">{primaryWhatsApp.display}</span>
                      </span>
                    </a>
                  ) : null}
                </div>
              </ScrollReveal>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-5">
              <ScrollReveal delay={100}>
                <div className="overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] shadow-sm">
                  <div className="relative aspect-[4/3] w-full bg-[#F5F7FB]">
                    <FramedImage
                      src={data.hero.image}
                      alt={t(data.hero.imageAlt)}
                      fit={data.hero.imageFit ?? 'cover'}
                      priority
                      sizes="(max-width: 1024px) 100vw, 480px"
                    />
                  </div>
                  <div className="border-t border-[#DCE3EE] bg-[#FFFFFF] px-4 py-3 text-xs font-medium leading-relaxed text-[#475569]">
                    {t(data.hero.imageCaption)}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust Metrics Strip */}
      <section className="border-b border-[#DCE3EE] bg-[#FFFFFF] py-10 lg:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.metrics.map((metric, idx) => (
              <ScrollReveal key={idx} delay={idx * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-5 transition-colors hover:border-[#C9A24B]">
                  <div className="text-2xl font-extrabold tracking-tight text-[#0B214B] tabular-nums sm:text-[1.75rem]">
                    {t(metric.value)}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#7D5E18]">
                    {t(metric.label)}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {t(metric.detail)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Comparison / Specifications Table */}
      <section className="bg-[#FFFFFF] py-14 lg:py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow={t(data.table.eyebrow)}
              title={t(data.table.title)}
              description={t(data.table.description)}
            />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0B214B] text-white">
                      {data.table.columns.map((col, idx) => (
                        <th
                          key={idx}
                          scope="col"
                          className="px-5 py-4 text-xs font-bold uppercase tracking-wider"
                        >
                          {t(col)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE3EE]">
                    {data.table.rows.map((row, rowIdx) => (
                      <tr
                        key={rowIdx}
                        className={
                          row.highlight
                            ? 'bg-[#FDF8EC] transition-colors hover:bg-[#FAF1D8]'
                            : 'bg-[#FFFFFF] transition-colors hover:bg-[#F5F7FB]'
                        }
                      >
                        {row.cells.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className={`px-5 py-4 align-top leading-relaxed ${
                              cellIdx === 0
                                ? 'font-extrabold text-[#0B214B]'
                                : 'text-[#475569]'
                            }`}
                          >
                            {t(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {data.table.footnote ? (
                <div className="border-t border-[#DCE3EE] bg-[#F5F7FB] px-5 py-3.5 text-xs leading-relaxed text-[#475569]">
                  {t(data.table.footnote)}
                </div>
              ) : null}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Workflow Steps */}
      <section className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-14 lg:py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow={t(data.workflow.eyebrow)}
              title={t(data.workflow.title)}
              description={t(data.workflow.description)}
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {data.workflow.steps.map((step, idx) => (
              <ScrollReveal key={step.step} delay={idx * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9A24B] hover:shadow-sm">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B214B] text-sm font-extrabold tabular-nums text-[#F4AF12]">
                    {step.step}
                  </div>
                  <h3 className="mt-4 text-base font-extrabold leading-snug text-[#0B214B]">
                    {t(step.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {t(step.description)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Checklist Grid */}
      <section className="border-t border-[#DCE3EE] bg-[#FFFFFF] py-14 lg:py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow={t(data.checklist.eyebrow)}
              title={t(data.checklist.title)}
              description={t(data.checklist.description)}
            />
          </ScrollReveal>

          <div
            className={`mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
              data.checklist.items.length === 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            }`}
          >
            {data.checklist.items.map((item, idx) => (
              <ScrollReveal key={idx} delay={(idx % 4) * 50}>
                <div className="flex h-full flex-col rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-5 transition-colors hover:border-[#C9A24B]">
                  <div className="flex items-center justify-between gap-2">
                    <ShieldCheck
                      className="h-5 w-5 shrink-0 text-[#0B214B]"
                      aria-hidden="true"
                    />
                    {item.badge ? (
                      <span className="rounded border border-[#C9A24B]/60 bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#7D5E18]">
                        {t(item.badge)}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold leading-snug text-[#0B214B] sm:text-base">
                    {t(item.title)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {t(item.description)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Related Product Cards */}
      {relatedProducts.length > 0 ? (
        <section className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-14 lg:py-20">
          <Container>
            <ScrollReveal>
              <SectionHeading
                eyebrow={t(data.relatedProductsHeading.eyebrow)}
                title={t(data.relatedProductsHeading.title)}
                description={t(data.relatedProductsHeading.description)}
              />
            </ScrollReveal>

            <div
              className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                relatedProducts.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              }`}
            >
              {relatedProducts.map((product, idx) => (
                <ScrollReveal key={product.slug} delay={idx * 60}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]">
                      <FramedImage
                        src={product.image}
                        alt={t(product.imageAlt)}
                        fit={product.imageFit ?? 'contain'}
                        objectPosition={product.imagePosition}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#7D5E18]">
                          {t(product.categoryLabel)}
                        </div>
                        <h3 className="mt-1.5 text-base font-extrabold leading-snug text-[#0B214B] group-hover:underline">
                          {t(product.name)}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                          {t(product.shortDescription)}
                        </p>
                        <p className="mt-3 rounded-lg bg-[#F5F7FB] px-3 py-1.5 text-[11px] font-semibold text-[#0B214B]">
                          MOQ: {t(product.specs.moq)}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B214B] group-hover:text-[#7D5E18] sm:text-sm">
                        <span>{t({ vi: 'Xem thông số chi tiết', en: 'View Full Specs' })}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Certifications Strip */}
      <section className="border-t border-[#DCE3EE] bg-[#FFFFFF] py-14 lg:py-16">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow={t(data.certificationsHeading.eyebrow)}
              title={t(data.certificationsHeading.title)}
              description={t(data.certificationsHeading.description)}
              align="center"
            />
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <div className="mt-8 rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-7 sm:px-8">
              <CertificationLogoStrip />
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Tailored Page FAQ */}
      <FaqSection items={data.faqs} />

      {/* Final Conversion Banner */}
      <section className="border-t border-[#DCE3EE] bg-[#FFFFFF] py-12 lg:py-16">
        <Container>
          <ScrollReveal>
            <div className="rounded-2xl bg-[#0B214B] p-7 text-white shadow-sm sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F4AF12]">
                    <span className="h-0.5 w-6 bg-[#F4AF12]" aria-hidden="true" />
                    <span>{t(data.finalCta.eyebrow)}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {t(data.finalCta.title)}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                    {t(data.finalCta.description)}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={data.finalCta.primaryHref}
                      className="group inline-flex items-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-extrabold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
                    >
                      <span>{t(data.finalCta.primaryLabel)}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={data.finalCta.secondaryHref}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
                    >
                      <span>{t(data.finalCta.secondaryLabel)}</span>
                    </Link>
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-white/15 bg-white/5 p-6 text-sm text-white/95 lg:col-span-5">
                  <div className="border-b border-white/15 pb-3 text-xs font-bold uppercase tracking-wider text-[#F4AF12]">
                    {t(COMPANY_INFO.legalName)} &bull; MST {COMPANY_INFO.taxCode}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#F4AF12]" aria-hidden="true" />
                    <a
                      href={`mailto:${COMPANY_INFO.contact.email}`}
                      onClick={() =>
                        trackContactClick({
                          channel: 'email',
                          target: COMPANY_INFO.contact.email,
                          location: 'page_content',
                          pagePath: data.path,
                        })
                      }
                      className="font-semibold transition-colors hover:text-[#F4AF12] hover:underline"
                    >
                      {COMPANY_INFO.contact.email}
                    </a>
                  </div>
                  {COMPANY_INFO.contact.hotlines.map((phone) => (
                    <div key={phone.href} className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#F4AF12]" aria-hidden="true" />
                      <a
                        href={phone.href}
                        onClick={() =>
                          trackContactClick({
                            channel: 'phone',
                            target: phone.display,
                            location: 'page_content',
                            pagePath: data.path,
                          })
                        }
                        className="font-semibold tabular-nums tracking-wide transition-colors hover:text-[#F4AF12] hover:underline"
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
                        onClick={() =>
                          trackContactClick({
                            channel: 'whatsapp',
                            target: wa.display,
                            location: 'page_content',
                            pagePath: data.path,
                          })
                        }
                        className="font-semibold tabular-nums tracking-wide transition-colors hover:text-[#F4AF12] hover:underline"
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
                        onClick={() =>
                          trackContactClick({
                            channel: 'zalo',
                            target: zalo.display,
                            location: 'page_content',
                            pagePath: data.path,
                          })
                        }
                        className="font-semibold tabular-nums tracking-wide transition-colors hover:text-[#F4AF12] hover:underline"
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
