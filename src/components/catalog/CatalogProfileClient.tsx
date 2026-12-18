'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Download,
  FileCheck2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, CERTIFICATION_LOGOS } from '@/data/company';
import { CERTIFICATIONS_CONTENT, STORY_CONTENT } from '@/data/about';
import { FACTORY_METRICS, FACTORY_PROCESS_CONTENT } from '@/data/factory';
import type { ProductItem } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { trackCatalogDownload } from '@/lib/analytics';

const PDF_DOWNLOAD_PATH =
  '/downloads/Phuc-Loc-An-Giang-Company-Profile-Catalog-2026.pdf';

interface CatalogProfileClientProps {
  products: ProductItem[];
}

function PageHeader({
  sectionVi,
  sectionEn,
  pageNumber,
}: {
  sectionVi: string;
  sectionEn: string;
  pageNumber: string;
}) {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-[#DCE3EE] pb-2.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <Image
          src={COMPANY_INFO.assets.logo}
          alt="Phúc Lộc An Giang"
          width={26}
          height={26}
          className="h-6.5 w-6.5 shrink-0 object-contain"
          unoptimized
          priority
        />
        <div className="min-w-0 leading-tight">
          <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0B214B]">
            {COMPANY_INFO.brandName.vi}{' '}
            <span className="font-semibold text-[#9E7B2F]">• B2B Profile 2026</span>
          </div>
          <div className="text-[9px] font-semibold text-[#475569]">
            {sectionVi} / {sectionEn}
          </div>
        </div>
      </div>
      <div className="shrink-0 whitespace-nowrap rounded-md border border-[#DCE3EE] bg-[#F5F7FB] px-2.5 py-1 text-[9.5px] font-extrabold tabular-nums text-[#0B214B]">
        {pageNumber} / 06
      </div>
    </header>
  );
}

function PageFooter() {
  return (
    <footer className="mt-auto flex items-center justify-between border-t border-[#DCE3EE] pt-2 text-[8.5px] text-[#475569]">
      <div>
        <span className="font-bold text-[#0B214B]">
          {COMPANY_INFO.legalName.vi}
        </span>{' '}
        • MST / Tax ID: {COMPANY_INFO.taxCode}
      </div>
      <div className="font-semibold text-[#0B214B]">
        phuclocangiang.com • {COMPANY_INFO.contact.email} • {COMPANY_INFO.contact.hotlines[0].display}
      </div>
    </footer>
  );
}

function CatalogProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="grid grid-cols-12 gap-3.5 rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-3">
      <div className="col-span-4 flex flex-col justify-between">
        <div className="relative h-[116px] w-full overflow-hidden rounded-lg border border-[#DCE3EE] bg-[#F5F7FB]">
          <Image
            src={product.image}
            alt={product.imageAlt.en}
            fill
            className="object-contain p-1"
            unoptimized
            priority
          />
          <span className="absolute top-1.5 left-1.5 rounded bg-[#0B214B] px-1.5 py-0.5 text-[7.5px] font-bold uppercase tracking-wider text-[#F4AF12]">
            {product.categoryLabel.vi}
          </span>
        </div>
        <div className="mt-1.5 rounded-md bg-[#F5F7FB] px-2 py-1 text-[8px] leading-snug text-[#475569]">
          <span className="font-bold text-[#0B214B]">Cut / Cắt:</span>{' '}
          {product.cutStyle.vi} ({product.cutStyle.en})
        </div>
      </div>

      <div className="col-span-8 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[12px] font-extrabold leading-tight text-[#0B214B]">
                {product.name.vi}
              </h3>
              <p className="text-[10px] font-bold text-[#9E7B2F]">
                {product.name.en}
              </p>
            </div>
            {product.tcbspCode ? (
              <span className="shrink-0 rounded border border-[#C9A24B]/60 bg-[#F5F7FB] px-1.5 py-0.5 text-[7.5px] font-bold text-[#0B214B]">
                TCBSP: {product.tcbspCode}
              </span>
            ) : null}
          </div>

          <p className="mt-1 text-[8.8px] leading-snug text-[#0E1B33]">
            {product.shortDescription.vi}
          </p>
          <p className="mt-0.5 text-[8.5px] italic leading-snug text-[#475569]">
            {product.shortDescription.en}
          </p>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 border-t border-[#DCE3EE] pt-1.5 text-[8.3px] leading-snug">
          <div>
            <span className="font-bold text-[#0B214B]">Độ ẩm / Moisture:</span>{' '}
            <span className="text-[#0E1B33]">{product.specs.moisture.en}</span>
          </div>
          <div>
            <span className="font-bold text-[#0B214B]">Độ Brix:</span>{' '}
            <span className="text-[#0E1B33]">{product.specs.brix.vi}</span>
          </div>
          <div>
            <span className="font-bold text-[#0B214B]">Hạn dùng / Shelf Life:</span>{' '}
            <span className="text-[#0E1B33]">
              {product.specs.shelfLife.vi} / {product.specs.shelfLife.en}
            </span>
          </div>
          <div>
            <span className="font-bold text-[#0B214B]">MOQ:</span>{' '}
            <span className="text-[#0E1B33]">{product.specs.moq.vi}</span>
          </div>
          <div className="col-span-2">
            <span className="font-bold text-[#0B214B]">Đóng gói / Packaging:</span>{' '}
            <span className="text-[#0E1B33]">{product.specs.packaging.vi}</span>
          </div>
          <div className="col-span-2">
            <span className="font-bold text-[#0B214B]">Thành phần / Ingredients:</span>{' '}
            <span className="text-[#475569]">{product.specs.ingredients.vi}</span>
          </div>
          {product.nutritionPer100g ? (
            <div className="col-span-2 rounded bg-[#F5F7FB] px-2 py-0.5 text-[8px] font-semibold text-[#0B214B]">
              Dinh dưỡng / Nutrition (100g): {product.nutritionPer100g.vi}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function CatalogProfileClient({ products }: CatalogProfileClientProps) {
  const { locale } = useLanguage();

  const part1Products = products.slice(0, 3);
  const part2Products = products.slice(3, 6);

  const exportDocs = [
    {
      code: 'ISO 22000:2018',
      labelVi: 'Chứng nhận Hệ thống An toàn Thực phẩm (Số 10282026CN)',
      labelEn: 'Certified by SAINCO • IAF & BoA VICAS 096-FSMS',
    },
    {
      code: 'HACCP & FDA',
      labelVi: 'Kiểm soát mối nguy HACCP & Sẵn sàng xuất khẩu FDA Hoa Kỳ',
      labelEn: 'Preventive CCP control & US Nutrition Facts readiness',
    },
    {
      code: 'COA & TCBSP',
      labelVi: 'Phiếu kiểm nghiệm COA theo mã lô & Hồ sơ Tự công bố sản phẩm',
      labelEn: 'Batch Certificate of Analysis & Vietnam product declarations',
    },
    {
      code: 'C/O & Phyto',
      labelVi: 'Chứng nhận xuất xứ (C/O), Kiểm dịch thực vật & Chứng thư Y tế',
      labelEn: 'Certificate of Origin, Phytosanitary & Health Certificate',
    },
  ];

  const orderSteps = [
    {
      step: '01',
      vi: 'Gửi yêu cầu & chọn quy cách',
      en: 'Share SKU, packaging format & estimated quantity',
    },
    {
      step: '02',
      vi: 'Nhận mẫu thử & báo giá tận xưởng',
      en: 'Receive evaluation samples & direct factory quote within 24h',
    },
    {
      step: '03',
      vi: 'Chốt hợp đồng, bao bì & lịch sấy',
      en: 'Confirm PO, OEM artwork/label & chamber production schedule',
    },
    {
      step: '04',
      vi: 'Kiểm định QA, cấp chứng từ & giao hàng',
      en: 'Batch moisture/COA release, export paperwork & dispatch',
    },
  ];

  return (
    <div className="min-h-screen bg-[#E8EEF6] pb-12 print:min-h-0 print:bg-[#FFFFFF] print:pb-0">
      {/* Sticky Interactive Toolbar (Hidden in Print / PDF) */}
      <div className="print:hidden sticky top-16 z-30 border-b border-[#DCE3EE] bg-[#FFFFFF]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#9E7B2F]">
              {locale === 'vi'
                ? 'Hồ Sơ Năng Lực & Catalog B2B Song Ngữ (6 Trang A4)'
                : 'Bilingual Company Profile & B2B Catalog (6 A4 Pages)'}
            </div>
            <p className="text-xs text-[#475569]">
              {locale === 'vi'
                ? 'Tải file PDF chuẩn A4 gửi trực tiếp qua Zalo, WhatsApp hoặc Email cho đối tác.'
                : 'Download print-ready A4 PDF for Zalo, WhatsApp, or Email buyer outreach.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PDF_DOWNLOAD_PATH}
              download="Phuc-Loc-An-Giang-Company-Profile-Catalog-2026.pdf"
              onClick={() => trackCatalogDownload('catalog_toolbar')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F4AF12] px-4 py-2 text-xs font-extrabold text-[#0B214B] shadow-sm transition-all hover:bg-[#D9990C]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === 'vi' ? 'Tải PDF (6 Trang A4)' : 'Download PDF (6 Pages)'}
              </span>
            </a>

            <button
              type="button"
              onClick={() => {
                trackCatalogDownload('catalog_print_dialog');
                window.print();
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#0B214B] bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#0B214B] transition-colors hover:bg-[#F5F7FB] cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'vi' ? 'In / Lưu PDF' : 'Print / Save PDF'}</span>
            </button>

            <Link
              href="/contact#quote-form"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B214B] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#071633]"
            >
              <span>{locale === 'vi' ? 'Nhận Báo Giá' : 'Request Quote'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 6 A4 Print-Ready Brochure Pages */}
      <div className="mx-auto flex max-w-[210mm] flex-col gap-8 pt-6 print:max-w-none print:gap-0 print:pt-0">
        {/* ================= PAGE 1: EXECUTIVE COVER ================= */}
        <section className="catalog-page relative flex h-[297mm] w-full flex-col overflow-hidden bg-[#0B214B] text-white shadow-xl print:shadow-none">
          {/* Top Gold Accent Bar */}
          <div className="h-2.5 w-full bg-[#F4AF12]" />

          <div className="flex flex-1 flex-col justify-between px-10 py-8">
            {/* Brand Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] p-2">
                  <Image
                    src={COMPANY_INFO.assets.logo}
                    alt={COMPANY_INFO.brandFull.en}
                    width={52}
                    height={52}
                    className="h-full w-full object-contain"
                    unoptimized
                    priority
                  />
                </div>
                <div>
                  <div className="text-lg font-extrabold tracking-wide text-white">
                    {COMPANY_INFO.legalName.vi}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#F4AF12]">
                    {COMPANY_INFO.legalName.en}
                  </div>
                  <div className="mt-1 text-[10.5px] text-white/80">
                    MST / Tax Code: <strong className="text-white">{COMPANY_INFO.taxCode}</strong> •{' '}
                    An Giang, Vietnam
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#F4AF12]/50 bg-[#071633] px-3.5 py-2 text-right">
                <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#F4AF12]">
                  B2B Edition
                </div>
                <div className="text-base font-extrabold text-white">2026</div>
              </div>
            </div>

            {/* Cover Title & Hero Photo */}
            <div className="my-auto grid grid-cols-12 items-center gap-6 py-4">
              <div className="col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F4AF12]/40 bg-[#071633] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F4AF12]">
                  Direct Cold-Drying Manufacturer • Domestic &amp; Export
                </div>

                <h1 className="text-[28px] font-extrabold leading-[1.18] tracking-tight text-white">
                  HỒ SƠ NĂNG LỰC &amp; DANH MỤC SẢN PHẨM B2B
                </h1>
                <div className="text-[19px] font-bold leading-snug text-[#F4AF12]">
                  COMPANY PROFILE &amp; B2B PRODUCT CATALOG
                </div>

                <p className="text-[11.5px] leading-relaxed text-white/90">
                  Nhà máy sản xuất xoài sấy dẻo công nghệ sấy lạnh khép kín tại Rạch Giá,
                  tỉnh An Giang — chuyên cung ứng túi bán lẻ 100g–500g, thùng sỉ 5kg–10kg và
                  gia công nhãn riêng OEM cho thị trường nội địa và xuất khẩu.
                </p>
                <p className="text-[10.5px] italic leading-relaxed text-white/75">
                  Direct cold-dried soft mango factory in An Giang, Vietnam — supplying retail
                  zipper pouches, 5kg–10kg bulk export cartons, and turnkey OEM private label
                  solutions.
                </p>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  <div className="rounded-lg border border-white/15 bg-[#071633]/80 p-2.5">
                    <div className="text-sm font-extrabold text-[#F4AF12]">8+ Buồng</div>
                    <div className="text-[9px] text-white/80">
                      Sấy lạnh khép kín / Cold-drying chambers
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/15 bg-[#071633]/80 p-2.5">
                    <div className="text-sm font-extrabold text-[#F4AF12]">14%–18%</div>
                    <div className="text-[9px] text-white/80">
                      Kiểm soát độ ẩm / Moisture control
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/15 bg-[#071633]/80 p-2.5">
                    <div className="text-sm font-extrabold text-[#F4AF12]">ISO • FDA</div>
                    <div className="text-[9px] text-white/80">
                      ISO 22000, HACCP &amp; FDA ready
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-5">
                <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border-2 border-[#C9A24B]/70 bg-[#071633]">
                  <Image
                    src="/images/01_Xoai_say_deo_5_duong/fx03_01-hero-golden-mango.webp"
                    alt="Golden soft-dried An Giang mango"
                    fill
                    className="object-cover"
                    unoptimized
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#071633]/90 px-3.5 py-2.5">
                    <div className="text-[10px] font-extrabold text-[#F4AF12]">
                      Xoài Sấy Dẻo An Giang Tự Nhiên
                    </div>
                    <div className="text-[9px] text-white/85">
                      5% Đường • 100% Không Đường • Muối Ớt • OEM • Hàng Xá
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cover Bottom Bar: Certifications + QR Website */}
            <div className="grid grid-cols-12 items-center gap-4 rounded-xl border border-white/15 bg-[#FFFFFF] p-4 text-[#0E1B33]">
              <div className="col-span-8 space-y-2">
                <div className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#9E7B2F]">
                  Chứng Nhận Chất Lượng &amp; Tiêu Chuẩn Xuất Khẩu / Quality &amp; Export Standards
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {CERTIFICATION_LOGOS.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex flex-col items-center rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-1.5 py-2 text-center"
                    >
                      <Image
                        src={cert.src}
                        alt={cert.name.en}
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                        unoptimized
                        priority
                      />
                      <div className="mt-1 text-[8.5px] font-extrabold text-[#0B214B]">
                        {cert.name.en}
                      </div>
                      <div className="text-[7.5px] text-[#475569]">
                        {cert.sublabel.en}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-[9px] text-[#475569]">
                  <span>
                    <strong className="text-[#0B214B]">Web:</strong> phuclocangiang.com
                  </span>
                  <span>
                    <strong className="text-[#0B214B]">Email:</strong> {COMPANY_INFO.contact.email}
                  </span>
                  <span>
                    <strong className="text-[#0B214B]">Hotline/WhatsApp:</strong>{' '}
                    {COMPANY_INFO.contact.hotlines[0].display}
                  </span>
                </div>
              </div>

              <div className="col-span-4 flex items-center justify-end gap-3 border-l border-[#DCE3EE] pl-4">
                <div className="text-right">
                  <div className="text-[9.5px] font-extrabold text-[#0B214B]">
                    Quét Xem Website
                  </div>
                  <div className="text-[8.5px] font-semibold text-[#9E7B2F]">
                    Scan for Live Catalog
                  </div>
                  <div className="mt-1 text-[8px] text-[#475569]">
                    phuclocangiang.com
                  </div>
                </div>
                <div className="shrink-0 rounded-lg border border-[#DCE3EE] bg-[#FFFFFF] p-1">
                  <Image
                    src="/images/qr/qr-website.svg"
                    alt="QR Website phuclocangiang.com"
                    width={72}
                    height={72}
                    className="h-[72px] w-[72px]"
                    unoptimized
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PAGE 2: COMPANY OVERVIEW, CAPACITY & CERTIFICATIONS ================= */}
        <section className="catalog-page flex h-[297mm] w-full flex-col bg-[#FFFFFF] px-9 py-7 text-[#0E1B33] shadow-xl print:shadow-none">
          <PageHeader
            sectionVi="Giới Thiệu Doanh Nghiệp, Năng Lực & Chứng Nhận"
            sectionEn="Company Overview, Capacity & Certifications"
            pageNumber="02"
          />

          <div className="mt-4 flex flex-1 flex-col justify-between gap-3.5">
            {/* Story + Photos */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 space-y-2">
                <h2 className="text-[16px] font-extrabold leading-tight text-[#0B214B]">
                  {STORY_CONTENT.title.vi}
                </h2>
                <div className="text-[11px] font-bold text-[#9E7B2F]">
                  {STORY_CONTENT.title.en}
                </div>
                <p className="text-[9.3px] leading-relaxed text-[#0E1B33]">
                  {STORY_CONTENT.paragraphs[0].vi}
                </p>
                <p className="text-[9px] italic leading-relaxed text-[#475569]">
                  {STORY_CONTENT.paragraphs[0].en}
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {STORY_CONTENT.visionMission.map((vm) => (
                    <div
                      key={vm.id}
                      className="rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] p-2.5"
                    >
                      <div className="text-[9.5px] font-extrabold text-[#0B214B]">
                        {vm.title.vi} / {vm.title.en}
                      </div>
                      <p className="mt-1 text-[8.3px] leading-snug text-[#0E1B33]">
                        {vm.description.vi}
                      </p>
                      <p className="mt-0.5 text-[8px] italic leading-snug text-[#475569]">
                        {vm.description.en}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-2.5">
                <div className="relative h-[126px] w-full overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F5F7FB]">
                  <Image
                    src="/images/factory-entrance.webp"
                    alt="Phuc Loc An Giang Factory Entrance"
                    fill
                    className="object-cover object-top"
                    unoptimized
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#0B214B]/85 px-2.5 py-1 text-[8px] font-semibold text-white">
                    Nhà xưởng Rạch Giá • 397 170, Rạch Giá, An Giang
                  </div>
                </div>
                <div className="relative h-[126px] w-full overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F5F7FB]">
                  <Image
                    src="/images/drying-corridor-01.webp"
                    alt="Closed-loop cold-drying corridor"
                    fill
                    className="object-cover"
                    unoptimized
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#0B214B]/85 px-2.5 py-1 text-[8px] font-semibold text-white">
                    Hành lang 8+ buồng sấy lạnh khép kín / Cold-drying corridor
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Capacity Metrics */}
            <div className="grid grid-cols-4 gap-2.5">
              {FACTORY_METRICS.map((metric, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] p-2.5"
                >
                  <div className="text-[13px] font-extrabold text-[#0B214B]">
                    {metric.value.vi}
                  </div>
                  <div className="text-[8.5px] font-bold text-[#9E7B2F]">
                    {metric.value.en} • {metric.label.vi}
                  </div>
                  <p className="mt-1 text-[8px] leading-snug text-[#475569]">
                    {metric.detail.vi}
                  </p>
                </div>
              ))}
            </div>

            {/* Legal & Factory Snapshot Strip */}
            <div className="grid grid-cols-3 gap-3 rounded-xl border border-[#C9A24B]/50 bg-[#0B214B] px-4 py-2.5 text-white">
              <div>
                <div className="text-[8px] font-bold uppercase tracking-wider text-[#F4AF12]">
                  Trụ sở / Legal Headquarters
                </div>
                <div className="mt-0.5 text-[8.5px] leading-snug text-white/95">
                  {COMPANY_INFO.address.vi}
                </div>
              </div>
              <div>
                <div className="text-[8px] font-bold uppercase tracking-wider text-[#F4AF12]">
                  Nhà xưởng / Processing Plant
                </div>
                <div className="mt-0.5 text-[8.5px] leading-snug text-white/95">
                  {COMPANY_INFO.factoryAddress.vi}
                </div>
              </div>
              <div>
                <div className="text-[8px] font-bold uppercase tracking-wider text-[#F4AF12]">
                  Thị trường / Markets &amp; Formats
                </div>
                <div className="mt-0.5 text-[8.5px] leading-snug text-white/95">
                  Nội địa Việt Nam &amp; Xuất khẩu • Túi 100g–500g / Thùng 5kg–10kg / OEM
                </div>
              </div>
            </div>

            {/* Certifications Grid */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-[12.5px] font-extrabold text-[#0B214B]">
                  {CERTIFICATIONS_CONTENT.title.vi} /{' '}
                  <span className="text-[#9E7B2F]">{CERTIFICATIONS_CONTENT.title.en}</span>
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {CERTIFICATIONS_CONTENT.cards.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex gap-3 rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-3"
                  >
                    <Image
                      src={cert.logo}
                      alt={cert.title.en}
                      width={44}
                      height={44}
                      className="h-11 w-11 shrink-0 object-contain"
                      unoptimized
                      priority
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold text-[#0B214B]">
                        {cert.title.vi}
                      </div>
                      <div className="text-[8.5px] font-bold text-[#9E7B2F]">
                        {cert.certCode ? cert.certCode.vi : cert.issuerScope.en}
                      </div>
                      <p className="mt-1 text-[8.2px] leading-snug text-[#475569]">
                        {cert.description.vi}
                      </p>
                      <p className="mt-0.5 text-[7.8px] italic leading-snug text-[#475569]">
                        {cert.description.en}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PageFooter />
        </section>

        {/* ================= PAGE 3: 6-STAGE COLD-DRYING PROCESS ================= */}
        <section className="catalog-page flex h-[297mm] w-full flex-col bg-[#FFFFFF] px-9 py-7 text-[#0E1B33] shadow-xl print:shadow-none">
          <PageHeader
            sectionVi="Quy Trình Sản Xuất Sấy Lạnh 6 Công Đoạn & Kiểm Soát QC"
            sectionEn="6-Stage Cold-Drying Manufacturing Workflow & Quality Control"
            pageNumber="03"
          />

          <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-extrabold text-[#0B214B]">
                {FACTORY_PROCESS_CONTENT.title.vi}
              </h2>
              <div className="text-[11px] font-bold text-[#9E7B2F]">
                {FACTORY_PROCESS_CONTENT.title.en}
              </div>
              <p className="mt-1 text-[9.2px] leading-relaxed text-[#475569]">
                {FACTORY_PROCESS_CONTENT.description.vi}{' '}
                <span className="italic">{FACTORY_PROCESS_CONTENT.description.en}</span>
              </p>
            </div>

            {/* 6-Stage Grid (2 cols x 3 rows) */}
            <div className="grid grid-cols-2 gap-3.5">
              {FACTORY_PROCESS_CONTENT.steps.map((step) => (
                <article
                  key={step.step}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#FFFFFF]"
                >
                  <div className="relative h-[112px] w-full bg-[#F5F7FB]">
                    <Image
                      src={step.image}
                      alt={step.imageAlt.en}
                      fill
                      className="object-cover"
                      unoptimized
                      priority
                    />
                    <span className="absolute top-2 left-2 rounded-md bg-[#0B214B] px-2 py-0.5 text-[9px] font-extrabold text-[#F4AF12]">
                      STEP {step.step}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-2.5">
                    <div>
                      <h3 className="text-[10.5px] font-extrabold text-[#0B214B]">
                        {step.title.vi}{' '}
                        <span className="font-semibold text-[#9E7B2F]">
                          • {step.title.en}
                        </span>
                      </h3>
                      <p className="mt-1 text-[8.4px] leading-snug text-[#0E1B33]">
                        {step.description.vi}
                      </p>
                      <p className="mt-0.5 text-[8px] italic leading-snug text-[#475569]">
                        {step.description.en}
                      </p>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 rounded bg-[#F5F7FB] px-2 py-1 text-[8px] font-bold text-[#0B214B]">
                      <ShieldCheck
                        className="h-3 w-3 shrink-0 text-[#9E7B2F]"
                        aria-hidden="true"
                      />
                      <span>{step.controlPoint.vi}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Cold-Drying Advantage Summary Box */}
            <div className="grid grid-cols-12 items-center gap-4 rounded-xl border border-[#C9A24B]/60 bg-[#F5F7FB] p-3.5">
              <div className="col-span-8 space-y-1">
                <div className="text-[10.5px] font-extrabold text-[#0B214B]">
                  Ưu Thế Công Nghệ Sấy Lạnh Khép Kín / Why Closed-Loop Cold Drying Wins
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[8.5px] text-[#0E1B33]">
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#0B214B]" />
                    <span>Không cháy cạnh, giữ màu vàng tự nhiên không phẩm màu</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#0B214B]" />
                    <span>Tách ẩm dịu nhẹ 14%–18%, thớ dẻo mềm &amp; ráo tay</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#0B214B]" />
                    <span>Natural carotenoid hue &amp; aroma without scorching</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#0B214B]" />
                    <span>Consistent 12-month shelf stability across every batch</span>
                  </div>
                </div>
              </div>
              <div className="col-span-4 rounded-lg bg-[#0B214B] p-2.5 text-center text-white">
                <div className="text-[8px] font-bold uppercase tracking-wider text-[#F4AF12]">
                  Chuyền Sơ Chế Sạch
                </div>
                <div className="mt-0.5 text-[12px] font-extrabold">
                  100% Inox 304
                </div>
                <div className="text-[8px] text-white/80">
                  Phân luồng một chiều &amp; phòng đóng gói bảo hộ
                </div>
              </div>
            </div>
          </div>

          <PageFooter />
        </section>

        {/* ================= PAGE 4: PRODUCT CATALOG (PART 1) ================= */}
        <section className="catalog-page flex h-[297mm] w-full flex-col bg-[#FFFFFF] px-9 py-7 text-[#0E1B33] shadow-xl print:shadow-none">
          <PageHeader
            sectionVi="Danh Mục Sản Phẩm B2B — Phần 1: Các Dòng Xoài Sấy Dẻo Chủ Lực"
            sectionEn="B2B Product Catalog — Part 1: Core Soft-Dried Mango Lines"
            pageNumber="04"
          />

          <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
            <div className="flex items-end justify-between border-b border-[#DCE3EE] pb-2">
              <div>
                <h2 className="text-[15px] font-extrabold text-[#0B214B]">
                  Danh Mục Xoài Sấy Dẻo Chủ Lực (Phần 1 / 2)
                </h2>
                <p className="text-[9.5px] font-semibold text-[#9E7B2F]">
                  Core Formulations: 5% Sugar • 100% Pure No Added Sugar • Chili &amp; Salt
                </p>
              </div>
              <div className="text-right text-[8.5px] text-[#475569]">
                Xuất xứ / Origin: <strong className="text-[#0B214B]">An Giang, Vietnam</strong>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-evenly gap-3">
              {part1Products.map((product) => (
                <CatalogProductCard key={product.slug} product={product} />
              ))}
            </div>

            <div className="rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-3.5 py-2 text-[8.5px] text-[#475569]">
              <strong className="text-[#0B214B]">Lưu ý tùy chỉnh / Custom Formulation:</strong>{' '}
              Nhà máy nhận điều chỉnh công thức không chất bảo quản sulfite (INS 223) và độ ẩm mục
              tiêu theo quy định nhập khẩu của từng quốc gia (US, EU, Japan, Korea).
            </div>
          </div>

          <PageFooter />
        </section>

        {/* ================= PAGE 5: PRODUCT CATALOG (PART 2) + COMPARISON TABLE ================= */}
        <section className="catalog-page flex h-[297mm] w-full flex-col bg-[#FFFFFF] px-9 py-7 text-[#0E1B33] shadow-xl print:shadow-none">
          <PageHeader
            sectionVi="Danh Mục Sản Phẩm B2B — Phần 2: OEM, Thùng Sỉ & Nguyên Liệu F&B"
            sectionEn="B2B Product Catalog — Part 2: OEM, Bulk Cartons & Comparison Matrix"
            pageNumber="05"
          />

          <div className="mt-4 flex flex-1 flex-col justify-between gap-2.5">
            <div className="flex flex-col gap-2.5">
              {part2Products.map((product) => (
                <CatalogProductCard key={product.slug} product={product} />
              ))}
            </div>

            {/* 6-SKU B2B Specification Comparison Matrix */}
            <div className="rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-2.5">
              <div className="mb-1.5 text-[10px] font-extrabold text-[#0B214B]">
                Bảng Tổng Hợp Thông Số B2B (6 Dòng Sản Phẩm) / B2B Quick Comparison Matrix
              </div>
              <table className="w-full border-collapse text-left text-[8px]">
                <thead>
                  <tr className="bg-[#0B214B] text-white">
                    <th className="px-2 py-1 font-bold">Dòng Sản Phẩm / SKU</th>
                    <th className="px-2 py-1 font-bold">Độ ẩm / Moisture</th>
                    <th className="px-2 py-1 font-bold">Brix</th>
                    <th className="px-2 py-1 font-bold">Đóng gói / Packing</th>
                    <th className="px-2 py-1 font-bold">MOQ</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, idx) => (
                    <tr
                      key={p.slug}
                      className={idx % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#F5F7FB]'}
                    >
                      <td className="border-t border-[#DCE3EE] px-2 py-1 font-bold text-[#0B214B]">
                        {p.name.vi}
                      </td>
                      <td className="border-t border-[#DCE3EE] px-2 py-1 text-[#0E1B33]">
                        {p.specs.moisture.en}
                      </td>
                      <td className="border-t border-[#DCE3EE] px-2 py-1 text-[#0E1B33]">
                        {p.specs.brix.en.replace(' (finished slice)', '').replace(' (natural fruit sugars)', '').replace(' (sweet-tangy base)', '').replace(' (depending on formulation)', '')}
                      </td>
                      <td className="border-t border-[#DCE3EE] px-2 py-1 text-[#475569]">
                        {p.specs.packaging.vi}
                      </td>
                      <td className="border-t border-[#DCE3EE] px-2 py-1 font-semibold text-[#0B214B]">
                        {p.specs.moq.vi}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <PageFooter />
        </section>

        {/* ================= PAGE 6: ORDERING WORKFLOW, EXPORT DOCS & CONTACT QR HUB ================= */}
        <section className="catalog-page flex h-[297mm] w-full flex-col bg-[#FFFFFF] px-9 py-7 text-[#0E1B33] shadow-xl print:shadow-none">
          <PageHeader
            sectionVi="Quy Trình Đặt Hàng, Chứng Từ Xuất Khẩu & Liên Hệ Trực Tiếp"
            sectionEn="Ordering Workflow, Export Documentation & Direct Contact QR Hub"
            pageNumber="06"
          />

          <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
            {/* 4-Step Ordering Workflow */}
            <div>
              <h2 className="text-[15px] font-extrabold text-[#0B214B]">
                Quy Trình Hợp Tác &amp; Đặt Hàng Tại Xưởng / 4-Step B2B Ordering Workflow
              </h2>
              <div className="mt-2.5 grid grid-cols-4 gap-3">
                {orderSteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] p-3"
                  >
                    <div className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0B214B] text-[10px] font-extrabold text-[#F4AF12]">
                      {s.step}
                    </div>
                    <div className="mt-2 text-[9.5px] font-extrabold leading-snug text-[#0B214B]">
                      {s.vi}
                    </div>
                    <p className="mt-1 text-[8.2px] italic leading-snug text-[#475569]">
                      {s.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Export Documentation & Trade Terms */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-3.5">
                <div className="flex items-center gap-2 text-[11px] font-extrabold text-[#0B214B]">
                  <FileCheck2 className="h-4 w-4 text-[#9E7B2F]" aria-hidden="true" />
                  <span>
                    Bộ Hồ Sơ Pháp Lý &amp; Xuất Khẩu Sẵn Sàng / Shipment Documentation
                  </span>
                </div>
                <div className="mt-2.5 space-y-2">
                  {exportDocs.map((doc) => (
                    <div
                      key={doc.code}
                      className="flex items-start gap-2.5 rounded-lg bg-[#F5F7FB] px-3 py-2"
                    >
                      <span className="shrink-0 rounded bg-[#0B214B] px-2 py-0.5 text-[8px] font-extrabold text-[#F4AF12]">
                        {doc.code}
                      </span>
                      <div>
                        <div className="text-[8.8px] font-bold text-[#0B214B]">
                          {doc.labelVi}
                        </div>
                        <div className="text-[8px] italic text-[#475569]">
                          {doc.labelEn}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#C9A24B]/60 bg-[#0B214B] p-4 text-white">
                <div>
                  <div className="text-[9px] font-bold uppercase tracking-wider text-[#F4AF12]">
                    Điều Kiện Giao Thương / Trade Terms
                  </div>
                  <h3 className="mt-1 text-[13px] font-extrabold text-white">
                    Nội Địa Toàn Quốc &amp; Xuất Khẩu
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-[8.8px] text-white/90">
                    <li>
                      • <strong className="text-[#F4AF12]">Nội địa VN:</strong> Giao chành xe /
                      vận tải lạnh-khô toàn quốc từ 100 kg
                    </li>
                    <li>
                      • <strong className="text-[#F4AF12]">Xuất khẩu:</strong> EXW Xưởng An Giang /
                      FOB Cảng Cát Lái / CIF cảng đích
                    </li>
                    <li>
                      • <strong className="text-[#F4AF12]">Quy mô:</strong> Hàng ghép LCL (500–1.000
                      kg) đến nguyên Container 20ft / 40ft
                    </li>
                    <li>
                      • <strong className="text-[#F4AF12]">Thanh toán:</strong> Chuyển khoản nội
                      địa / T/T hoặc L/C theo thỏa thuận
                    </li>
                  </ul>
                </div>

                <div className="mt-3 rounded-lg border border-white/15 bg-[#071633] px-3 py-2 text-[8.5px]">
                  <div className="font-bold text-[#F4AF12]">Giờ làm việc / Working Hours</div>
                  <div className="mt-0.5 text-white/90">
                    Thứ 2 – Thứ 7: 07:30 – 17:00 (GMT+7)
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Card + 3 Scannable QR Hub */}
            <div className="rounded-2xl border-2 border-[#0B214B] bg-[#F5F7FB] p-4">
              <div className="grid grid-cols-12 items-center gap-4">
                <div className="col-span-6 space-y-2">
                  <div className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#9E7B2F]">
                    Liên Hệ Trực Tiếp Nhà Máy / Direct Factory Contact
                  </div>
                  <div className="text-[13px] font-extrabold text-[#0B214B]">
                    {COMPANY_INFO.legalName.vi}
                  </div>
                  <div className="space-y-1.5 text-[9px] text-[#0E1B33]">
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B214B]" />
                      <span>
                        <strong>Trụ sở / HQ:</strong> {COMPANY_INFO.address.vi}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B214B]" />
                      <span>
                        <strong>Nhà xưởng / Plant:</strong> {COMPANY_INFO.factoryAddress.vi}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#0B214B]" />
                      <span>
                        <strong>Email:</strong> {COMPANY_INFO.contact.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#0B214B]" />
                      <span>
                        <strong>Hotline:</strong> {COMPANY_INFO.contact.hotlines[0].display} •{' '}
                        {COMPANY_INFO.contact.hotlines[1].display}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#0B214B]" />
                      <span>
                        <strong>Zalo:</strong> {COMPANY_INFO.contact.zalos[0].display} •{' '}
                        {COMPANY_INFO.contact.zalos[1].display}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#0B214B]" />
                      <span>
                        <strong>WhatsApp:</strong> {COMPANY_INFO.contact.whatsapps[0].display} •{' '}
                        {COMPANY_INFO.contact.whatsapps[1].display}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 shrink-0 text-[#0B214B]" />
                      <span>
                        <strong>Website:</strong> https://phuclocangiang.com
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3 Scannable QR Cards */}
                <div className="col-span-6 grid grid-cols-3 gap-2.5">
                  <div className="flex flex-col items-center rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-2.5 text-center">
                    <Image
                      src="/images/qr/qr-quote.svg"
                      alt="QR Request Quote Form"
                      width={82}
                      height={82}
                      className="h-[82px] w-[82px]"
                      unoptimized
                      priority
                    />
                    <div className="mt-1.5 text-[8.8px] font-extrabold text-[#0B214B]">
                      Nhận Báo Giá
                    </div>
                    <div className="text-[7.5px] font-semibold text-[#9E7B2F]">
                      Online Quote Form
                    </div>
                  </div>

                  <div className="flex flex-col items-center rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-2.5 text-center">
                    <Image
                      src="/images/qr/qr-zalo.svg"
                      alt="QR Zalo Hotline 1"
                      width={82}
                      height={82}
                      className="h-[82px] w-[82px]"
                      unoptimized
                      priority
                    />
                    <div className="mt-1.5 text-[8.8px] font-extrabold text-[#0B214B]">
                      Chat Zalo Ngay
                    </div>
                    <div className="text-[7.5px] font-semibold text-[#9E7B2F]">
                      0378 763 462
                    </div>
                  </div>

                  <div className="flex flex-col items-center rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-2.5 text-center">
                    <Image
                      src="/images/qr/qr-whatsapp.svg"
                      alt="QR WhatsApp Sales"
                      width={82}
                      height={82}
                      className="h-[82px] w-[82px]"
                      unoptimized
                      priority
                    />
                    <div className="mt-1.5 text-[8.8px] font-extrabold text-[#0B214B]">
                      WhatsApp B2B
                    </div>
                    <div className="text-[7.5px] font-semibold text-[#9E7B2F]">
                      +84 378 763 462
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PageFooter />
        </section>
      </div>
    </div>
  );
}
