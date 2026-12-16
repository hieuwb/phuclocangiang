'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, MessageCircle, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function HomeContactBanner() {
  const { t } = useLanguage();

  const bannerCopy = {
    title: {
      en: 'Ready to Order Samples or Request Direct Pricing?',
      vi: 'Sẵn Sàng Đặt Mẫu Thử Hoặc Nhận Báo Giá Tận Xưởng?',
    },
    subtitle: {
      en: 'Reach our An Giang sales team for retail packs, wholesale 5kg–10kg cartons, or OEM private label orders.',
      vi: 'Liên hệ đội ngũ Phúc Lộc An Giang để nhận báo giá túi bán lẻ, thùng sỉ 5kg–10kg hoặc đơn hàng gia công OEM.',
    },
    button: {
      en: 'Contact & Request Quote',
      vi: 'Liên Hệ & Nhận Báo Giá',
    },
  };

  return (
    <section className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-12 lg:py-16">
      <Container>
        <ScrollReveal direction="up">
          <div className="rounded-2xl bg-[#0B214B] p-7 text-white shadow-sm sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  {t(bannerCopy.title)}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                  {t(bannerCopy.subtitle)}
                </p>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md sm:text-base"
                  >
                    <span>{t(bannerCopy.button)}</span>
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
  );
}
