'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import {
  CONTACT_PAGE_CONTENT,
  PRODUCT_INQUIRY_OPTIONS,
} from '@/data/contact';
import { useLanguage } from '@/context/LanguageContext';
import { trackLeadSubmission } from '@/lib/analytics';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface FormState {
  name: string;
  company: string;
  countryOrProvince: string;
  email: string;
  phone: string;
  product: string;
  estimatedQuantity: string;
  message: string;
  websiteUrl: string;
}

const VALID_PRODUCT_VALUES = new Set(
  PRODUCT_INQUIRY_OPTIONS.map((option) => option.value),
);

function createInitialFormState(initialProduct = 'general'): FormState {
  return {
    name: '',
    company: '',
    countryOrProvince: '',
    email: '',
    phone: '',
    product: initialProduct,
    estimatedQuantity: '',
    message: '',
    websiteUrl: '',
  };
}

function QuoteFormInner() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product')?.trim() ?? '';
  const initialProduct =
    productParam && VALID_PRODUCT_VALUES.has(productParam)
      ? productParam
      : 'general';

  return (
    <QuoteFormFields key={initialProduct} initialProduct={initialProduct} />
  );
}

function QuoteFormFields({ initialProduct }: { initialProduct: string }) {
  const { locale, t } = useLanguage();

  const [form, setForm] = useState<FormState>(() =>
    createInitialFormState(initialProduct),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFieldChange = (
    field: keyof FormState,
    value: string,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMessage(null);
    setForm(createInitialFormState(initialProduct));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !form.name.trim() ||
      !form.countryOrProvince.trim() ||
      !form.email.trim()
    ) {
      setErrorMessage(t(CONTACT_PAGE_CONTENT.form.errors.validationFallback));
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          company: form.company.trim(),
          countryOrProvince: form.countryOrProvince.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          product: form.product,
          estimatedQuantity: form.estimatedQuantity.trim(),
          message: form.message.trim(),
          websiteUrl: form.websiteUrl,
          locale,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setErrorMessage(
          data?.error || t(CONTACT_PAGE_CONTENT.form.errors.networkError),
        );
        return;
      }

      trackLeadSubmission({
        product: form.product,
        locale,
        pagePath: '/contact',
      });
      setSubmitted(true);
    } catch {
      setErrorMessage(t(CONTACT_PAGE_CONTENT.form.errors.networkError));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="animate-fade-up mt-6 rounded-xl border border-[#C9A24B]/60 bg-[#F5F7FB] p-6 sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B214B] text-white">
          <CheckCircle2 className="h-6 w-6 text-[#F4AF12]" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-extrabold text-[#0B214B]">
          {t(CONTACT_PAGE_CONTENT.form.success.title)}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
          {t(CONTACT_PAGE_CONTENT.form.success.body)}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg bg-[#0B214B] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#071633] cursor-pointer"
          >
            {t(CONTACT_PAGE_CONTENT.form.success.resetButton)}
          </button>
          <a
            href={COMPANY_INFO.contact.whatsapps[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#F4AF12] px-5 py-2.5 text-sm font-bold text-[#0B214B] transition-colors hover:bg-[#D9990C]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t(COMPANY_INFO.contact.whatsapps[0].label)}</span>
          </a>
          <a
            href={COMPANY_INFO.contact.zalos[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#0B214B] bg-[#FFFFFF] px-4 py-2.5 text-sm font-bold text-[#0B214B] transition-colors hover:bg-[#F5F7FB]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>{t(COMPANY_INFO.contact.zalos[0].label)}</span>
          </a>
          <a
            href={`mailto:${COMPANY_INFO.contact.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCE3EE] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#0B214B] transition-colors hover:bg-[#F5F7FB]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{COMPANY_INFO.contact.email}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative mt-6 space-y-5" noValidate>
      {/* Honeypot anti-spam field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="contact-website-url">Website URL</label>
        <input
          id="contact-website-url"
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={form.websiteUrl}
          onChange={(e) => handleFieldChange('websiteUrl', e.target.value)}
        />
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs font-bold uppercase tracking-wider text-[#0B214B]"
          >
            {t(CONTACT_PAGE_CONTENT.form.fields.name.label)}{' '}
            <span className="text-[#9E7B2F]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            required
            maxLength={120}
            value={form.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            placeholder={t(CONTACT_PAGE_CONTENT.form.fields.name.placeholder)}
            className="mt-1.5 w-full rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-2.5 text-sm text-[#0E1B33] placeholder:text-[#475569]/65 focus:border-[#0B214B] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-company"
            className="block text-xs font-bold uppercase tracking-wider text-[#0B214B]"
          >
            {t(CONTACT_PAGE_CONTENT.form.fields.company.label)}
          </label>
          <input
            id="quote-company"
            name="company"
            type="text"
            maxLength={160}
            value={form.company}
            onChange={(e) => handleFieldChange('company', e.target.value)}
            placeholder={t(CONTACT_PAGE_CONTENT.form.fields.company.placeholder)}
            className="mt-1.5 w-full rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-2.5 text-sm text-[#0E1B33] placeholder:text-[#475569]/65 focus:border-[#0B214B] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-country"
            className="block text-xs font-bold uppercase tracking-wider text-[#0B214B]"
          >
            {t(CONTACT_PAGE_CONTENT.form.fields.countryOrProvince.label)}{' '}
            <span className="text-[#9E7B2F]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="quote-country"
            name="countryOrProvince"
            type="text"
            required
            maxLength={120}
            value={form.countryOrProvince}
            onChange={(e) =>
              handleFieldChange('countryOrProvince', e.target.value)
            }
            placeholder={t(
              CONTACT_PAGE_CONTENT.form.fields.countryOrProvince.placeholder,
            )}
            className="mt-1.5 w-full rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-2.5 text-sm text-[#0E1B33] placeholder:text-[#475569]/65 focus:border-[#0B214B] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-email"
            className="block text-xs font-bold uppercase tracking-wider text-[#0B214B]"
          >
            {t(CONTACT_PAGE_CONTENT.form.fields.email.label)}{' '}
            <span className="text-[#9E7B2F]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            required
            maxLength={180}
            value={form.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            placeholder={t(CONTACT_PAGE_CONTENT.form.fields.email.placeholder)}
            className="mt-1.5 w-full rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-2.5 text-sm text-[#0E1B33] placeholder:text-[#475569]/65 focus:border-[#0B214B] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-phone"
            className="block text-xs font-bold uppercase tracking-wider text-[#0B214B]"
          >
            {t(CONTACT_PAGE_CONTENT.form.fields.phone.label)}
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            maxLength={60}
            value={form.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            placeholder={t(CONTACT_PAGE_CONTENT.form.fields.phone.placeholder)}
            className="mt-1.5 w-full rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-2.5 text-sm text-[#0E1B33] placeholder:text-[#475569]/65 focus:border-[#0B214B] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-quantity"
            className="block text-xs font-bold uppercase tracking-wider text-[#0B214B]"
          >
            {t(CONTACT_PAGE_CONTENT.form.fields.estimatedQuantity.label)}
          </label>
          <input
            id="quote-quantity"
            name="estimatedQuantity"
            type="text"
            maxLength={160}
            value={form.estimatedQuantity}
            onChange={(e) =>
              handleFieldChange('estimatedQuantity', e.target.value)
            }
            placeholder={t(
              CONTACT_PAGE_CONTENT.form.fields.estimatedQuantity.placeholder,
            )}
            className="mt-1.5 w-full rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-2.5 text-sm text-[#0E1B33] placeholder:text-[#475569]/65 focus:border-[#0B214B] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-product"
          className="block text-xs font-bold uppercase tracking-wider text-[#0B214B]"
        >
          {t(CONTACT_PAGE_CONTENT.form.fields.product.label)}
        </label>
        <select
          id="quote-product"
          name="product"
          value={form.product}
          onChange={(e) => handleFieldChange('product', e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-2.5 text-sm font-medium text-[#0E1B33] focus:border-[#0B214B] focus:bg-[#FFFFFF] focus:outline-none"
        >
          {PRODUCT_INQUIRY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {t(option.label)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="quote-message"
          className="block text-xs font-bold uppercase tracking-wider text-[#0B214B]"
        >
          {t(CONTACT_PAGE_CONTENT.form.fields.message.label)}
        </label>
        <textarea
          id="quote-message"
          name="message"
          rows={4}
          maxLength={3000}
          value={form.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          placeholder={t(CONTACT_PAGE_CONTENT.form.fields.message.placeholder)}
          className="mt-1.5 w-full rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-2.5 text-sm text-[#0E1B33] placeholder:text-[#475569]/65 focus:border-[#0B214B] focus:bg-[#FFFFFF] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-base cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{t(CONTACT_PAGE_CONTENT.form.submittingLabel)}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t(CONTACT_PAGE_CONTENT.form.submitLabel)}</span>
            </>
          )}
        </button>

        <p className="text-xs text-[#475569]">
          {t(CONTACT_PAGE_CONTENT.form.requiredNote)}
        </p>
      </div>
    </form>
  );
}

function QuoteFormFallback() {
  return (
    <div className="mt-6 space-y-4 animate-pulse" aria-hidden="true">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-11 rounded-lg bg-[#F5F7FB] border border-[#DCE3EE]" />
        <div className="h-11 rounded-lg bg-[#F5F7FB] border border-[#DCE3EE]" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-11 rounded-lg bg-[#F5F7FB] border border-[#DCE3EE]" />
        <div className="h-11 rounded-lg bg-[#F5F7FB] border border-[#DCE3EE]" />
      </div>
      <div className="h-11 rounded-lg bg-[#F5F7FB] border border-[#DCE3EE]" />
      <div className="h-28 rounded-lg bg-[#F5F7FB] border border-[#DCE3EE]" />
    </div>
  );
}

export function ContactPageClient() {
  const { locale, t } = useLanguage();

  return (
    <div className="bg-[#FFFFFF]">
      {/* Page Header */}
      <section className="border-b border-[#DCE3EE] bg-[#F5F7FB] py-12 lg:py-16">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow={t(CONTACT_PAGE_CONTENT.header.eyebrow)}
              title={t(CONTACT_PAGE_CONTENT.header.title)}
              description={t(CONTACT_PAGE_CONTENT.header.description)}
            />

            <div className="mt-7 flex flex-wrap gap-3">
              {CONTACT_PAGE_CONTENT.header.badges.map((badge, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EE] bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold text-[#0B214B]"
                >
                  <span
                    className="h-2 w-2 rounded-full bg-[#C9A24B]"
                    aria-hidden="true"
                  />
                  {t(badge)}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Main Content: Direct Contact Details + Map & Request Quote Form */}
      <section className="overflow-x-hidden bg-[#FFFFFF] py-12 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Contact Details & Google Map */}
            <ScrollReveal direction="left" className="space-y-6 lg:col-span-5">
              {/* Direct Contact Details Card */}
              <div className="rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9E7B2F]">
                  <span className="h-0.5 w-5 bg-[#C9A24B]" aria-hidden="true" />
                  <span>{t(CONTACT_PAGE_CONTENT.directCard.eyebrow)}</span>
                </div>

                <h2 className="mt-3 text-xl font-extrabold text-[#0B214B] sm:text-2xl">
                  {t(CONTACT_PAGE_CONTENT.directCard.title)}
                </h2>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                  {t(COMPANY_INFO.legalName)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {t(CONTACT_PAGE_CONTENT.directCard.subtitle)}
                </p>

                <dl className="mt-6 space-y-5 border-t border-[#DCE3EE] pt-6">
                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(CONTACT_PAGE_CONTENT.directCard.labels.email)}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${COMPANY_INFO.contact.email}`}
                          className="break-all text-sm font-bold text-[#0B214B] hover:underline"
                        >
                          {COMPANY_INFO.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  {/* Both Hotlines */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(CONTACT_PAGE_CONTENT.directCard.labels.hotlines)}
                      </dt>
                      <dd className="mt-1.5 space-y-2">
                        {COMPANY_INFO.contact.hotlines.map((hotline) => (
                          <div key={hotline.href} className="text-sm">
                            <span className="font-semibold text-[#475569]">
                              {t(hotline.label)}:{' '}
                            </span>
                            <a
                              href={hotline.href}
                              className="font-bold tabular-nums tracking-wide text-[#0B214B] hover:underline"
                            >
                              {hotline.display}
                            </a>
                          </div>
                        ))}
                      </dd>
                    </div>
                  </div>

                  {/* Both WhatsApp Numbers */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(CONTACT_PAGE_CONTENT.directCard.labels.whatsapps)}
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-2.5">
                        {COMPANY_INFO.contact.whatsapps.map((wa) => (
                          <a
                            key={wa.href}
                            href={wa.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-3.5 py-2 text-xs font-bold tabular-nums tracking-wide text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B214B] hover:bg-[#FFFFFF]"
                          >
                            <MessageCircle
                              className="h-3.5 w-3.5 text-[#0B214B]"
                              aria-hidden="true"
                            />
                            <span>
                              {t(wa.label)}: {wa.display}
                            </span>
                          </a>
                        ))}
                      </dd>
                    </div>
                  </div>

                  {/* Both Zalo Numbers */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B]">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(CONTACT_PAGE_CONTENT.directCard.labels.zalos)}
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-2.5">
                        {COMPANY_INFO.contact.zalos.map((zalo) => (
                          <a
                            key={zalo.href}
                            href={zalo.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-3.5 py-2 text-xs font-bold tabular-nums tracking-wide text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B214B] hover:bg-[#FFFFFF]"
                          >
                            <MessageSquare
                              className="h-3.5 w-3.5 text-[#0B214B]"
                              aria-hidden="true"
                            />
                            <span>
                              {t(zalo.label)}: {zalo.display}
                            </span>
                          </a>
                        ))}
                      </dd>
                    </div>
                  </div>

                  {/* Company Headquarters Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(CONTACT_PAGE_CONTENT.directCard.labels.address)}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold leading-relaxed text-[#0E1B33]">
                        {COMPANY_INFO.address.vi}
                        {locale === 'en' ? (
                          <span className="mt-1 block text-xs font-normal text-[#475569]">
                            ({COMPANY_INFO.address.en})
                          </span>
                        ) : null}
                      </dd>
                    </div>
                  </div>

                  {/* Processing Plant (Factory) Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(CONTACT_PAGE_CONTENT.directCard.labels.factoryAddress)}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold leading-relaxed text-[#0E1B33]">
                        <a
                          href={COMPANY_INFO.factoryMapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0B214B] hover:underline"
                        >
                          {t(COMPANY_INFO.factoryAddress)}
                        </a>
                      </dd>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] text-[#0B214B]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(CONTACT_PAGE_CONTENT.directCard.labels.hours)}
                      </dt>
                      <dd className="mt-0.5 text-sm font-bold text-[#0B214B]">
                        {t(CONTACT_PAGE_CONTENT.directCard.workingHours)}
                      </dd>
                      <dd className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {t(CONTACT_PAGE_CONTENT.directCard.workingHoursNote)}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Embedded Google Map Card */}
              <div className="rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#9E7B2F]">
                      {t(CONTACT_PAGE_CONTENT.mapCard.eyebrow)}
                    </div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0B214B]">
                      {t(CONTACT_PAGE_CONTENT.mapCard.title)}
                    </h3>
                  </div>
                  <a
                    href={CONTACT_PAGE_CONTENT.mapCard.openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B214B] bg-[#FFFFFF] px-3 py-1.5 text-xs font-bold text-[#0B214B] transition-colors hover:bg-[#0B214B] hover:text-white"
                  >
                    <span>{t(CONTACT_PAGE_CONTENT.mapCard.openButton)}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {t(CONTACT_PAGE_CONTENT.mapCard.subtitle)}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-[#DCE3EE] bg-[#FFFFFF] px-3 py-2 text-xs text-[#475569]">
                  <span>
                    <strong className="text-[#0B214B]">GPS:</strong>{' '}
                    <span className="font-mono tabular-nums text-[#0E1B33]">
                      {CONTACT_PAGE_CONTENT.mapCard.gpsCoordinates}
                    </span>
                  </span>
                  <span>
                    <strong className="text-[#0B214B]">Plus Code:</strong>{' '}
                    <span className="text-[#0E1B33]">
                      {CONTACT_PAGE_CONTENT.mapCard.plusCode}
                    </span>
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#FFFFFF]">
                  <iframe
                    src={CONTACT_PAGE_CONTENT.mapCard.embedUrl}
                    title={t(CONTACT_PAGE_CONTENT.mapCard.iframeTitle)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full border-0"
                  />
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Request Quote Form */}
            <ScrollReveal
              direction="right"
              delay={80}
              className="lg:col-span-7"
            >
              <div
                id="quote-form"
                className="scroll-mt-24 rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10"
              >
                <div className="border-b border-[#DCE3EE] pb-5">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9E7B2F]">
                    <span className="h-0.5 w-5 bg-[#C9A24B]" aria-hidden="true" />
                    <span>{t(CONTACT_PAGE_CONTENT.form.eyebrow)}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold text-[#0B214B] sm:text-3xl">
                    {t(CONTACT_PAGE_CONTENT.form.heading)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {t(CONTACT_PAGE_CONTENT.form.subHeading)}
                  </p>
                </div>

                <Suspense fallback={<QuoteFormFallback />}>
                  <QuoteFormInner />
                </Suspense>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
