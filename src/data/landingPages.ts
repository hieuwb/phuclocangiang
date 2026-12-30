import type { FaqItem } from '@/data/faq';
import type { LocalizedText } from '@/types/i18n';

export interface LandingMetric {
  value: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface LandingTableRow {
  cells: LocalizedText[];
  highlight?: boolean;
}

export interface LandingTable {
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  columns: LocalizedText[];
  rows: LandingTableRow[];
  footnote?: LocalizedText;
}

export interface LandingStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface LandingChecklistItem {
  badge?: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface LandingChecklist {
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  items: LandingChecklistItem[];
}

export interface B2BLandingData {
  id: 'oem-private-label' | 'wholesale-export';
  path: string;
  breadcrumbLabel: LocalizedText;
  hero: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    image: string;
    imageAlt: LocalizedText;
    imageCaption: LocalizedText;
    imageFit?: 'cover' | 'contain';
    highlights: LocalizedText[];
    primaryCtaLabel: LocalizedText;
    primaryCtaHref: string;
    secondaryCtaLabel: LocalizedText;
    secondaryCtaHref: string;
  };
  metrics: LandingMetric[];
  table: LandingTable;
  workflow: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
    steps: LandingStep[];
  };
  checklist: LandingChecklist;
  relatedProductsHeading: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
  };
  relatedProductSlugs: string[];
  certificationsHeading: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
  };
  faqs: FaqItem[];
  finalCta: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
    primaryLabel: LocalizedText;
    primaryHref: string;
    secondaryLabel: LocalizedText;
    secondaryHref: string;
  };
}

export const OEM_LANDING_DATA: B2BLandingData = {
  id: 'oem-private-label',
  path: '/oem-private-label',
  breadcrumbLabel: {
    vi: 'Gia công OEM & Nhãn riêng',
    en: 'OEM & Private Label',
  },
  hero: {
    eyebrow: {
      vi: 'Dịch Vụ Gia Công Nhãn Riêng Trực Tiếp Tại Xưởng',
      en: 'Direct Factory OEM & Private Label Manufacturing',
    },
    title: {
      vi: 'Gia Công Xoài Sấy Dẻo OEM & Nhãn Riêng Trọn Gói Từ An Giang',
      en: 'Turnkey OEM & Private Label Soft-Dried Mango From An Giang',
    },
    subtitle: {
      vi: 'Từ tùy chỉnh công thức (5% đường, 100% không đường, muối ớt) đến đóng gói túi zipper đứng, hộp quà, mã vạch và nhãn dinh dưỡng đa ngôn ngữ Việt – Anh – Nhật – Hàn. MOQ linh hoạt từ 500 túi dán nhãn decal.',
      en: 'From tailored recipes (5% sugar, 100% no added sugar, chili-salt) to stand-up zipper pouches, gift jars, barcodes, and multilingual VI–EN–JP–KR nutrition panels. Flexible MOQ starting at 500 decal-labeled pouches.',
    },
    image: '/images/retail-mango-rose-jar.webp',
    imageAlt: {
      vi: 'Hũ trưng bày xoài sấy dẻo vàng tự nhiên đóng gói theo chuẩn bán lẻ và gia công OEM Phúc Lộc An Giang',
      en: 'Clear retail flower jar packed with golden soft-dried mango slices for OEM and private-label programs',
    },
    imageCaption: {
      vi: 'Bao bì bán lẻ & gia công nhãn riêng trực tiếp từ dây chuyền đóng gói tại Rạch Giá, An Giang.',
      en: 'Retail-ready and private-label packing directly from our Rach Gia, An Giang production line.',
    },
    imageFit: 'cover',
    highlights: [
      {
        vi: 'Không qua trung gian — làm việc trực tiếp với nhà máy ISO 22000:2018',
        en: 'Direct manufacturer — work straight with our ISO 22000:2018 plant',
      },
      {
        vi: 'Hỗ trợ thiết kế nhãn, mã vạch EAN-13/UPC & bảng Nutrition Facts',
        en: 'Label layout, EAN-13/UPC barcode & Nutrition Facts support',
      },
      {
        vi: 'Tùy chọn công thức không chất bảo quản sulfite (INS 223)',
        en: 'Sulfite-free (zero INS 223) export formulations available',
      },
    ],
    primaryCtaLabel: {
      vi: 'Nhận Báo Giá Gia Công OEM',
      en: 'Request OEM Quote & Samples',
    },
    primaryCtaHref: '/contact?product=retail-oem-dried-mango-pouch#quote-form',
    secondaryCtaLabel: {
      vi: 'Tải Catalog B2B (PDF)',
      en: 'Download B2B Catalog PDF',
    },
    secondaryCtaHref: '/catalog',
  },
  metrics: [
    {
      value: { vi: '8+', en: '8+' },
      label: { vi: 'Buồng sấy lạnh khép kín', en: 'Closed-loop cold-drying chambers' },
      detail: {
        vi: 'Giữ màu vàng carotenoid tự nhiên, dẻo mềm đồng đều và ổn định độ ẩm 14%–18%.',
        en: 'Preserves golden carotenoid color, supple chewiness, and 14%–18% target moisture.',
      },
    },
    {
      value: { vi: '500 / 5.000', en: '500 / 5,000' },
      label: { vi: 'MOQ túi decal / in trục đồng', en: 'MOQ decal / printed pouches' },
      detail: {
        vi: 'Khởi chạy thử nghiệm nhanh từ 500 túi dán decal hoặc 5.000 túi màng ghép in riêng.',
        en: 'Test your market fast from 500 sticker-label pouches or 5,000 custom gravure bags.',
      },
    },
    {
      value: { vi: 'ISO 22000', en: 'ISO 22000' },
      label: { vi: 'ISO 22000:2018 & HACCP', en: 'ISO 22000:2018 & HACCP' },
      detail: {
        vi: 'Số GCN 10282026CN (SAINCO), công nhận IAF & BoA mã VICAS 096-FSMS.',
        en: 'Cert No. 10282026CN (SAINCO), accredited via IAF & BoA VICAS 096-FSMS.',
      },
    },
    {
      value: { vi: '24h', en: '24h' },
      label: { vi: 'Phản hồi báo giá & mẫu thử', en: 'Quote & sample response' },
      detail: {
        vi: 'Gửi mẫu đối chiếu độ dẻo, màu sắc, độ ngọt và bảng báo giá trong 24 giờ làm việc.',
        en: 'Sample dispatch coordination and direct factory pricing within 24 business hours.',
      },
    },
  ],
  table: {
    eyebrow: {
      vi: 'Tùy Chọn Bao Bì & Công Thức',
      en: 'Packaging & Recipe Options',
    },
    title: {
      vi: '4 Phương Án Gia Công OEM & Nhãn Riêng Linh Hoạt',
      en: '4 Flexible OEM & Private Label Manufacturing Options',
    },
    description: {
      vi: 'Chọn cấu hình phù hợp với giai đoạn phát triển thương hiệu: từ lô thử nghiệm thị trường đến sản xuất định kỳ cho chuỗi siêu thị và xuất khẩu.',
      en: 'Select the specification matching your launch stage, from low-barrier market validation to recurring supermarket and export programs.',
    },
    columns: [
      { vi: 'Phương án bao bì', en: 'Packaging Option' },
      { vi: 'Trọng lượng & Kiểu cắt', en: 'Weights & Cut Format' },
      { vi: 'Công thức xoài tùy chọn', en: 'Recipe Customization' },
      { vi: 'MOQ tối thiểu', en: 'Minimum Order (MOQ)' },
      { vi: 'Kênh phân phối phù hợp', en: 'Best-Fit Channels' },
    ],
    rows: [
      {
        highlight: true,
        cells: [
          {
            vi: 'Túi zipper đứng dán nhãn decal',
            en: 'Stand-up zipper pouch + decal label',
          },
          {
            vi: '100g / 150g / 200g / 250g / 500g; lát má xoài hoặc thanh dài',
            en: '100g / 150g / 200g / 250g / 500g; cheek slices or strips',
          },
          {
            vi: '5% đường, 100% không đường hoặc muối ớt (chỉnh độ cay)',
            en: '5% sugar, 100% no added sugar, or chili-salt (heat tuned)',
          },
          {
            vi: '500 túi / SKU',
            en: '500 pouches / SKU',
          },
          {
            vi: 'Test thị trường, thương hiệu mới, cửa hàng đặc sản & TMĐT',
            en: 'Market testing, new brands, specialty stores & e-commerce',
          },
        ],
      },
      {
        cells: [
          {
            vi: 'Túi màng ghép in trục đồng riêng',
            en: 'Custom rotogravure laminated pouch',
          },
          {
            vi: '100g–500g (Kraft cửa sổ, mờ zipper, PET/PE cản ẩm cao)',
            en: '100g–500g (Kraft window, matte zip, high-barrier PET/PE)',
          },
          {
            vi: 'Chỉnh độ ẩm 14%–18%, tùy chọn sulfite-free (không INS 223)',
            en: 'Moisture 14%–18%, sulfite-free (no INS 223) export option',
          },
          {
            vi: '5.000 túi / mẫu in',
            en: '5,000 pouches / design',
          },
          {
            vi: 'Chuỗi siêu thị, nhãn hàng riêng (Private Label) & xuất khẩu',
            en: 'Supermarkets, private-label programs & overseas retail',
          },
        ],
      },
      {
        cells: [
          {
            vi: 'Hộp quà & Hũ PET trong trưng bày',
            en: 'Gift box & clear PET display jar',
          },
          {
            vi: '150g–500g; lát má xoài tuyển hạng A xếp tạo hình',
            en: '150g–500g; Grade A hand-arranged cheek slices',
          },
          {
            vi: '5% đường truyền thống, không đường hoặc mix 2–3 vị',
            en: 'Traditional 5% sugar, no added sugar, or assorted pack',
          },
          {
            vi: 'Từ 100 kg thành phẩm',
            en: 'From 100 kg finished weight',
          },
          {
            vi: 'Quà tặng doanh nghiệp, du lịch, cửa hàng sân bay & duty-free',
            en: 'Corporate gifting, tourism retail, airport & duty-free',
          },
        ],
      },
      {
        cells: [
          {
            vi: 'Túi lớn F&B & Bán thành phẩm đóng lại',
            en: 'F&B bulk pouch & repacking master',
          },
          {
            vi: '500g / 1kg hoặc thùng 5kg–10kg; hạt lựu 6–10mm / sợi 4–6mm',
            en: '500g / 1kg or 5kg–10kg carton; 6–10mm dice / 4–6mm strips',
          },
          {
            vi: 'Độ ẩm thấp 12%–16% (không dính khi trộn bánh & granola)',
            en: 'Lower moisture 12%–16% (free-flowing for bakery & granola)',
          },
          {
            vi: '100 kg nội địa / 500 kg XK',
            en: '100 kg domestic / 500 kg export',
          },
          {
            vi: 'Chuỗi trà trái cây, xưởng bánh, granola & đơn vị đóng gói lại',
            en: 'Fruit tea chains, bakeries, granola brands & repackers',
          },
        ],
      },
    ],
    footnote: {
      vi: 'Lưu ý: Báo giá gia công OEM phụ thuộc vào mùa vụ xoài tươi, công thức đường/gia vị, chất liệu bao bì và sản lượng đặt hàng. Liên hệ để nhận bảng giá trực tiếp từ xưởng trong 24 giờ làm việc.',
      en: 'Note: OEM quotations depend on seasonal fresh mango pricing, recipe profile, packaging material, and order volume. Contact us for a direct factory quotation within 24 business hours.',
    },
  },
  workflow: {
    eyebrow: {
      vi: 'Quy Trình Hợp Tác OEM',
      en: 'OEM Workflow',
    },
    title: {
      vi: '5 Bước Từ Ý Tưởng Đến Thành Phẩm Lên Kệ',
      en: '5 Steps From Brief to Shelf-Ready Stock',
    },
    description: {
      vi: 'Quy trình rõ ràng giúp rút ngắn thời gian ra mắt sản phẩm, kiểm soát chặt chẽ cảm quan và hồ sơ pháp lý trước khi sản xuất hàng loạt.',
      en: 'A transparent production sequence that keeps launch timelines predictable and validates taste, moisture, and labeling before full-scale runs.',
    },
    steps: [
      {
        step: '01',
        title: {
          vi: 'Tư vấn công thức & quy cách',
          en: 'Recipe & Spec Consultation',
        },
        description: {
          vi: 'Thống nhất thị trường mục tiêu, vị (5% đường / không đường / muối ớt), kiểu cắt, độ ẩm, trọng lượng túi và số lượng dự kiến.',
          en: 'Align on target market, flavor (5% sugar / no added sugar / chili-salt), cut style, moisture range, pack weight, and volume.',
        },
      },
      {
        step: '02',
        title: {
          vi: 'Gửi mẫu thử đối chiếu',
          en: 'Sample Dispatch & Tasting',
        },
        description: {
          vi: 'Chuẩn bị và gửi mẫu trong 24 giờ làm việc để quý đối tác kiểm tra thực tế màu sắc, độ dẻo, độ ráo tay và hậu vị.',
          en: 'Coordinate sample dispatch within 24 business hours so your team can approve color, chewiness, surface dryness, and flavor.',
        },
      },
      {
        step: '03',
        title: {
          vi: 'Thiết kế & duyệt nhãn',
          en: 'Artwork & Label Approval',
        },
        description: {
          vi: 'Phối hợp chuẩn hóa file in/decal đa ngôn ngữ (VI/EN/JP/KR), mã vạch EAN-13/UPC, mã QR truy xuất và bảng Nutrition Facts.',
          en: 'Finalize print or decal artwork with multilingual panels (VI/EN/JP/KR), EAN-13/UPC barcodes, QR traceability, and Nutrition Facts.',
        },
      },
      {
        step: '04',
        title: {
          vi: 'Sản xuất sấy lạnh & QC',
          en: 'Cold-Drying & Batch QC',
        },
        description: {
          vi: 'Vận hành trên 8+ buồng sấy lạnh khép kín và bàn inox 304; phân loại thủ công loại bỏ lát lỗi, kiểm tra độ ẩm và niêm phong.',
          en: 'Run batches through 8+ closed-loop cold-drying chambers and 304 stainless sorting tables with moisture checks and airtight sealing.',
        },
      },
      {
        step: '05',
        title: {
          vi: 'Giao hàng & bàn giao hồ sơ',
          en: 'Delivery & Documentation',
        },
        description: {
          vi: 'Đóng thùng 5 lớp giao toàn quốc (xuất hóa đơn VAT) hoặc xuất khẩu EXW/FOB Cát Lái/CIF kèm COA, C/O, Phytosanitary và chứng nhận.',
          en: 'Pack in 5-ply cartons for nationwide Vietnam delivery (with VAT) or EXW/FOB Cat Lai/CIF export with full compliance dossier.',
        },
      },
    ],
  },
  checklist: {
    eyebrow: {
      vi: 'Năng Lực & Pháp Lý OEM',
      en: 'Compliance & Capability',
    },
    title: {
      vi: 'Đầy Đủ Tiêu Chuẩn An Toàn Thực Phẩm Để Vào Siêu Thị & Xuất Khẩu',
      en: 'Certified Food Safety & Documentation for Retail & Export',
    },
    description: {
      vi: 'Mỗi lô hàng gia công đều sản xuất tại nhà xưởng của CÔNG TY TNHH MTV PHÚC LỘC AN GIANG (MST: 1702360950) với đầy đủ hồ sơ truy xuất.',
      en: 'Every OEM run is produced inside the Rạch Giá facility of PHUC LOC AN GIANG ONE MEMBER CO., LTD (Tax ID: 1702360950) with batch traceability.',
    },
    items: [
      {
        badge: { vi: 'ISO 22000:2018', en: 'ISO 22000:2018' },
        title: {
          vi: 'Chứng nhận Số 10282026CN (SAINCO)',
          en: 'Certificate No. 10282026CN (SAINCO)',
        },
        description: {
          vi: 'Được công nhận đa phương quốc tế qua IAF và BoA (VICAS 096-FSMS) cho chế biến trái cây sấy.',
          en: 'Internationally accredited under IAF and BoA (VICAS 096-FSMS) for dried fruit processing.',
        },
      },
      {
        badge: { vi: 'HACCP', en: 'HACCP' },
        title: {
          vi: 'Kiểm soát mối nguy & Phòng sạch Inox 304',
          en: 'HACCP Controls & 304 Stainless Lines',
        },
        description: {
          vi: 'Quy trình một chiều khép kín từ sơ chế, sấy lạnh đến phân loại và hàn miệng túi.',
          en: 'One-way hygienic workflow across peeling, cold dehydration, sorting, and pouch sealing.',
        },
      },
      {
        badge: { vi: 'FDA Ready', en: 'FDA Ready' },
        title: {
          vi: 'Sẵn sàng xuất khẩu thị trường Hoa Kỳ',
          en: 'FDA Export Readiness',
        },
        description: {
          vi: 'Hỗ trợ chuẩn hóa bảng Nutrition Facts và điều kiện vệ sinh nhà xưởng theo yêu cầu FDA.',
          en: 'Supports US Nutrition Facts formatting and facility sanitation aligned with FDA readiness.',
        },
      },
      {
        badge: { vi: 'TCBSP 2026', en: 'TCBSP 2026' },
        title: {
          vi: 'Hồ sơ Tự công bố sản phẩm Việt Nam',
          en: 'Vietnam Product Declarations',
        },
        description: {
          vi: 'Sẵn có TCBSP 01/PHÚC LỘC AG/2026 (Muối ớt) và 02/PHÚC LỘC AG/2026 (5% đường).',
          en: 'Verified declarations 01/PHÚC LỘC AG/2026 (Chili-Salt) & 02/PHÚC LỘC AG/2026 (5% Sugar).',
        },
      },
      {
        badge: { vi: 'Clean Label', en: 'Clean Label' },
        title: {
          vi: 'Tùy chọn Không đường & Không Sulfite',
          en: 'No-Added-Sugar & Sulfite-Free Option',
        },
        description: {
          vi: 'Chế biến công thức sạch không sử dụng INS 223 phục vụ EU, Nhật Bản, Hàn Quốc và kênh organic.',
          en: 'Zero INS 223 sulfite-free formulations tailored to EU, Japan, Korea, and clean-label retail.',
        },
      },
      {
        badge: { vi: 'Batch COA', en: 'Batch COA' },
        title: {
          vi: 'COA theo lô, C/O & Kiểm dịch thực vật',
          en: 'Batch COA, C/O & Phytosanitary',
        },
        description: {
          vi: 'Đồng bộ chứng từ thông quan xuất khẩu và kiểm soát chất lượng giữa các lô sản xuất.',
          en: 'Consistent quality records and clearance documentation for domestic and sea-freight orders.',
        },
      },
    ],
  },
  relatedProductsHeading: {
    eyebrow: {
      vi: 'Dòng Sản Phẩm OEM Nền',
      en: 'Core OEM Base SKUs',
    },
    title: {
      vi: 'Các Dòng Xoài Sấy Dẻo Phổ Biến Cho Nhãn Riêng',
      en: 'Popular Base Products for Private Label',
    },
    description: {
      vi: 'Quý đối tác có thể chọn trực tiếp một trong các công thức chuẩn sẵn có của nhà máy hoặc điều chỉnh nhẹ theo thị hiếu khách hàng mục tiêu.',
      en: 'Start with any of our proven factory recipes below or fine-tune sweetness, cut style, and barrier packaging for your buyers.',
    },
  },
  relatedProductSlugs: [
    'retail-oem-dried-mango-pouch',
    'soft-dried-mango-low-sugar',
    'soft-dried-mango-no-sugar',
  ],
  certificationsHeading: {
    eyebrow: {
      vi: 'Hệ Thống Chứng Nhận',
      en: 'Verified Certifications',
    },
    title: {
      vi: 'Bảo Chứng Chất Lượng Cho Thương Hiệu Của Bạn',
      en: 'Quality Standards Backing Your Brand',
    },
    description: {
      vi: 'Đáp ứng tiêu chuẩn vào hệ thống siêu thị nội địa và quy định kiểm soát chất lượng khi xuất khẩu sang thị trường quốc tế.',
      en: 'Built to satisfy domestic supermarket onboarding and international import quality compliance.',
    },
  },
  faqs: [
    {
      id: 'oem-moq-options',
      question: {
        vi: 'MOQ tối thiểu để đặt gia công xoài sấy dẻo nhãn riêng (OEM) là bao nhiêu?',
        en: 'What is the minimum order quantity (MOQ) for OEM private-label dried mango?',
      },
      answer: {
        vi: 'Nhà máy áp dụng 2 mức MOQ linh hoạt: từ 500 túi đối với phương án đóng túi zipper trơn dán nhãn decal thương hiệu riêng (phù hợp test thị trường), và từ 5.000 túi đối với phương án in túi màng ghép trục đồng theo thiết kế độc quyền.',
        en: 'We offer two flexible tiers: starting at 500 pouches for plain stand-up zipper bags with custom decal labels (ideal for market testing), and 5,000 pouches for custom rotogravure laminated bags printed with your brand artwork.',
      },
    },
    {
      id: 'oem-custom-recipe',
      question: {
        vi: 'Tôi có thể yêu cầu công thức không đường hoặc không chất bảo quản sulfite (INS 223) không?',
        en: 'Can I request a 100% no-added-sugar or sulfite-free (no INS 223) OEM recipe?',
      },
      answer: {
        vi: 'Có. Ngoài dòng truyền thống 5% đường và muối ớt (tùy chỉnh cấp độ cay), nhà máy cung cấp dòng 100% xoài tươi không đường và nhận sản xuất công thức không sulfite (INS 223) đáp ứng tiêu chuẩn Hoa Kỳ, EU, Nhật Bản và Hàn Quốc.',
        en: 'Yes. Beyond our 5% sugar and chili-salt recipes (adjustable heat), we manufacture 100% pure no-added-sugar dried mango and sulfite-free (zero INS 223) runs compliant with US, EU, Japanese, and Korean import requirements.',
      },
    },
    {
      id: 'oem-label-support',
      question: {
        vi: 'Nhà máy có hỗ trợ thiết kế bao bì, mã vạch và bảng Nutrition Facts đa ngôn ngữ không?',
        en: 'Does the factory support packaging layout, barcodes, and multilingual Nutrition Facts?',
      },
      answer: {
        vi: 'Có. Đội ngũ của chúng tôi hỗ trợ đối chiếu thông tin bắt buộc trên nhãn bao gồm ngôn ngữ Việt, Anh, Nhật, Hàn, mã vạch EAN-13/UPC, mã QR truy xuất nguồn gốc và bảng thành phần dinh dưỡng dựa trên kết quả kiểm nghiệm thực tế của sản phẩm.',
        en: 'Yes. Our team assists with verifying mandatory declarations across Vietnamese, English, Japanese, and Korean labels, EAN-13/UPC barcode placement, QR traceability codes, and Nutrition Facts panels aligned with product testing data.',
      },
    },
    {
      id: 'oem-samples-lead-time',
      question: {
        vi: 'Tôi nhận mẫu thử OEM và bảng báo giá mất bao lâu?',
        en: 'How quickly can I receive OEM evaluation samples and a factory quote?',
      },
      answer: {
        vi: 'Bộ phận kinh doanh tại An Giang phản hồi báo giá trực tiếp từ xưởng và sắp xếp gửi mẫu thử các vị (5% đường, không đường, muối ớt, hạt lựu) trong vòng 24 giờ làm việc sau khi tiếp nhận yêu cầu.',
        en: 'Our An Giang sales team responds with direct factory pricing and arranges sample dispatches (5% sugar, no added sugar, chili-salt, or diced formats) within 24 business hours of receiving your brief.',
      },
    },
    {
      id: 'oem-docs-provided',
      question: {
        vi: 'Hồ sơ chất lượng nào đi kèm đơn hàng gia công OEM tại Phúc Lộc An Giang?',
        en: 'Which quality and legal documents accompany OEM orders from Phuc Loc An Giang?',
      },
      answer: {
        vi: 'Mỗi đơn hàng được hỗ trợ đầy đủ bản sao chứng nhận ISO 22000:2018 (Số 10282026CN, IAF & BoA VICAS 096-FSMS), HACCP, hồ sơ TCBSP 01 & 02/PHÚC LỘC AG/2026, hóa đơn VAT nội địa và bộ chứng từ xuất khẩu (COA theo lô, C/O, Kiểm dịch thực vật, Chứng thư Y tế) khi có nhu cầu.',
        en: 'Every order can be supported with copies of ISO 22000:2018 (No. 10282026CN, IAF & BoA VICAS 096-FSMS), HACCP compliance, Vietnam Product Declarations (TCBSP 01 & 02/PHÚC LỘC AG/2026), VAT invoices domestically, and full export documentation (batch COA, C/O, Phytosanitary, Health Certificate) upon request.',
      },
    },
  ],
  finalCta: {
    eyebrow: {
      vi: 'Khởi Động Dự Án Nhãn Riêng',
      en: 'Start Your Private Label Line',
    },
    title: {
      vi: 'Gửi Yêu Cầu Gia Công OEM & Nhận Mẫu Thử Từ Xưởng An Giang',
      en: 'Send Your OEM Brief & Request Factory Samples Today',
    },
    description: {
      vi: 'Cho chúng tôi biết dòng xoài, kiểu túi và sản lượng dự kiến — đội ngũ Phúc Lộc An Giang sẽ gửi phương án đóng gói và báo giá tận xưởng trong 24 giờ làm việc.',
      en: 'Share your preferred recipe, pouch format, and estimated volume — our An Giang team will reply with packaging options and factory pricing within 24 business hours.',
    },
    primaryLabel: {
      vi: 'Điền Form Nhận Báo Giá OEM',
      en: 'Request OEM Quote',
    },
    primaryHref: '/contact?product=retail-oem-dried-mango-pouch#quote-form',
    secondaryLabel: {
      vi: 'Xem Dịch Vụ Sỉ & Xuất Khẩu',
      en: 'Explore Wholesale & Export',
    },
    secondaryHref: '/wholesale-export',
  },
};

export const WHOLESALE_LANDING_DATA: B2BLandingData = {
  id: 'wholesale-export',
  path: '/wholesale-export',
  breadcrumbLabel: {
    vi: 'Sỉ tận xưởng & Xuất khẩu',
    en: 'Wholesale & Export',
  },
  hero: {
    eyebrow: {
      vi: 'Nguồn Hàng Sỉ Trực Tiếp & Năng Lực Xuất Khẩu',
      en: 'Direct Factory Wholesale & Export Supply',
    },
    title: {
      vi: 'Xoài Sấy Dẻo Giá Sỉ Tận Xưởng An Giang & Xuất Khẩu Container',
      en: 'Direct Wholesale & Export Bulk Soft-Dried Mango From An Giang',
    },
    subtitle: {
      vi: 'Cung ứng ổn định từ thùng sỉ 5kg–10kg (carton 5 lớp lót PE thực phẩm hoặc hút chân không) đến hàng lẻ LCL và nguyên container 20ft/40ft. Giao toàn quốc qua chành xe kèm VAT hoặc xuất khẩu EXW, FOB Cát Lái, CIF.',
      en: 'Reliable supply from 5kg–10kg export-grade 5-ply PE-lined or vacuum cartons to LCL consolidation and full 20ft/40ft container loads. Nationwide Vietnam freight with VAT or EXW, FOB Cat Lai, and CIF export terms.',
    },
    image: '/images/bulk-carton-mango-stacked-01.webp',
    imageAlt: {
      vi: 'Xoài sấy dẻo xếp lớp trong thùng carton 5 lớp lót túi PE thực phẩm sẵn sàng giao sỉ và xuất khẩu',
      en: 'Stacked golden soft-dried mango slices neatly packed inside a 5-ply PE-lined bulk export carton',
    },
    imageCaption: {
      vi: 'Thùng carton 5kg / 10kg lót túi PE chuẩn thực phẩm hoặc hút chân không chống ẩm đường dài.',
      en: 'Standardized 5kg / 10kg net bulk cartons with food-grade PE liners or vacuum protection.',
    },
    imageFit: 'cover',
    highlights: [
      {
        vi: 'MOQ nội địa chỉ từ 100 kg — hỗ trợ xuất hóa đơn VAT đầy đủ',
        en: 'Domestic MOQ from 100 kg — full VAT invoicing supported',
      },
      {
        vi: 'Đơn xuất khẩu thử nghiệm từ 500 kg, hàng xá từ 1.000 kg',
        en: 'Export trial lots from 500 kg, bulk cartons from 1,000 kg',
      },
      {
        vi: 'Trọn bộ chứng từ ISO 22000, HACCP, COA, C/O & Kiểm dịch thực vật',
        en: 'Full dossier: ISO 22000, HACCP, COA, C/O & Phytosanitary',
      },
    ],
    primaryCtaLabel: {
      vi: 'Nhận Báo Giá Sỉ Tận Xưởng',
      en: 'Get Wholesale & Export Quote',
    },
    primaryCtaHref: '/contact?product=wholesale-bulk-dried-mango-carton#quote-form',
    secondaryCtaLabel: {
      vi: 'Tải Hồ Sơ Năng Lực PDF',
      en: 'Download Company Profile PDF',
    },
    secondaryCtaHref: '/catalog',
  },
  metrics: [
    {
      value: { vi: '100 kg', en: '100 kg' },
      label: { vi: 'MOQ sỉ nội địa Việt Nam', en: 'Domestic wholesale MOQ' },
      detail: {
        vi: 'Áp dụng linh hoạt cho đại lý, cửa hàng đặc sản, bếp F&B và chuỗi bánh kẹo toàn quốc.',
        en: 'Flexible across distributors, specialty stores, bakeries, and beverage chains nationwide.',
      },
    },
    {
      value: { vi: '500–1.000 kg', en: '500–1,000 kg' },
      label: { vi: 'MOQ xuất khẩu LCL / thử', en: 'Export trial / bulk MOQ' },
      detail: {
        vi: 'Từ 500 kg đối với túi bán lẻ/hạt lựu và từ 1.000 kg đối với hàng xá thùng 5kg–10kg.',
        en: 'From 500 kg for packaged/diced SKUs and from 1,000 kg for 5kg–10kg bulk cartons.',
      },
    },
    {
      value: { vi: '5kg / 10kg', en: '5kg / 10kg' },
      label: { vi: 'Thùng 5 lớp lót PE / chân không', en: '5-ply PE-lined / vacuum carton' },
      detail: {
        vi: 'Quy cách 2x5kg hoặc 1x10kg chống ẩm, chống móp khi vận chuyển đường dài & đường biển.',
        en: 'Standard 2x5kg or 1x10kg net packs engineered against humidity and crushing in transit.',
      },
    },
    {
      value: { vi: 'EXW / FOB / CIF', en: 'EXW / FOB / CIF' },
      label: { vi: 'Linh hoạt điều kiện giao hàng', en: 'Flexible Incoterms' },
      detail: {
        vi: 'Nhận tại xưởng Rạch Giá (An Giang), FOB cảng Cát Lái (TP.HCM) hoặc CIF cảng đích.',
        en: 'EXW Rach Gia (An Giang), FOB Cat Lai Port (HCMC), or CIF destination port.',
      },
    },
  ],
  table: {
    eyebrow: {
      vi: 'Phân Tầng Đơn Hàng & Incoterms',
      en: 'Order Tiers & Incoterms',
    },
    title: {
      vi: 'So Sánh Các Gói Cung Ứng Sỉ Nội Địa & Xuất Khẩu',
      en: 'Compare Domestic Wholesale & Export Supply Tiers',
    },
    description: {
      vi: 'Lựa chọn quy mô đặt hàng phù hợp với mô hình kinh doanh từ đại lý khu vực, chuỗi F&B đến nhà nhập khẩu container.',
      en: 'Match your purchasing volume and packaging format across regional distribution, F&B production, and container imports.',
    },
    columns: [
      { vi: 'Nhóm đối tác', en: 'Buyer Segment' },
      { vi: 'Sản lượng tối thiểu', en: 'Order Volume (MOQ)' },
      { vi: 'Quy cách đóng gói', en: 'Packaging Format' },
      { vi: 'Điều kiện giao nhận', en: 'Delivery & Terms' },
      { vi: 'Hồ sơ đi kèm', en: 'Documentation' },
    ],
    rows: [
      {
        cells: [
          {
            vi: 'Đại lý nội địa',
            en: 'Domestic Wholesalers',
          },
          {
            vi: 'Từ 100 kg / đơn',
            en: 'From 100 kg / order',
          },
          {
            vi: 'Thùng sỉ 5kg / 10kg lót PE hoặc túi zipper 100g–1kg',
            en: '5kg / 10kg PE-lined cartons or 100g–1kg zip pouches',
          },
          {
            vi: 'Chành xe / vận tải toàn quốc, chuyển khoản',
            en: 'Nationwide freight carriers, bank transfer',
          },
          {
            vi: 'Hóa đơn VAT, TCBSP 01 & 02/2026, ISO 22000',
            en: 'VAT invoice, TCBSP 01 & 02/2026, ISO 22000',
          },
        ],
      },
      {
        cells: [
          {
            vi: 'Nhà phân phối & Siêu thị',
            en: 'Distributors & Retail Chains',
          },
          {
            vi: 'Theo lịch định kỳ (từ 100 kg–1.000 kg+)',
            en: 'Scheduled supply (100 kg–1,000 kg+)',
          },
          {
            vi: 'Túi bán lẻ 100g–500g, thùng trưng bày hoặc OEM',
            en: '100g–500g retail pouches, display cartons or OEM',
          },
          {
            vi: 'Giao kho trung tâm toàn quốc, hợp đồng định kỳ',
            en: 'Central warehouse delivery, supply agreement',
          },
          {
            vi: 'Hóa đơn VAT, COA theo lô, ISO 22000, HACCP',
            en: 'VAT invoice, batch COA, ISO 22000, HACCP',
          },
        ],
      },
      {
        cells: [
          {
            vi: 'Chuỗi F&B, Bánh & Granola',
            en: 'F&B, Bakery & Granola',
          },
          {
            vi: '100 kg nội địa / 500 kg xuất khẩu',
            en: '100 kg domestic / 500 kg export',
          },
          {
            vi: 'Hạt lựu 6–10mm, sợi 4–6mm (độ ẩm 12%–16%), thùng 5–10kg',
            en: '6–10mm dice / 4–6mm strips (12%–16% moisture), 5–10kg',
          },
          {
            vi: 'Giao toàn quốc / EXW / FOB Cát Lái',
            en: 'Nationwide delivery / EXW / FOB Cat Lai',
          },
          {
            vi: 'VAT, COA độ ẩm/Brix, ISO 22000 & HACCP',
            en: 'VAT, moisture/Brix COA, ISO 22000 & HACCP',
          },
        ],
      },
      {
        highlight: true,
        cells: [
          {
            vi: 'Xuất khẩu LCL & FCL (20ft–40ft)',
            en: 'Export LCL & FCL (20ft–40ft)',
          },
          {
            vi: '500 kg (đơn thử) / 1.000 kg+ (hàng xá) đến FCL',
            en: '500 kg (trial) / 1,000 kg+ (bulk) up to FCL',
          },
          {
            vi: 'Thùng 5 lớp 5kg/10kg hút chân không hoặc túi OEM đa ngôn ngữ',
            en: '5-ply 5kg/10kg vacuum cartons or multilingual OEM bags',
          },
          {
            vi: 'EXW Rạch Giá / FOB Cát Lái / CIF cảng đích (T/T, L/C)',
            en: 'EXW Rach Gia / FOB Cat Lai / CIF (T/T, L/C)',
          },
          {
            vi: 'COA, C/O, Phytosanitary, Health Cert, FDA readiness',
            en: 'COA, C/O, Phytosanitary, Health Cert, FDA readiness',
          },
        ],
      },
    ],
    footnote: {
      vi: 'Giá sỉ thay đổi theo mùa vụ nguyên liệu xoài An Giang, phân hạng lát (A/B), công thức đường/gia vị và sản lượng đơn hàng. Vui lòng liên hệ trực tiếp để nhận báo giá theo thời điểm thực tế.',
      en: 'Wholesale pricing reflects seasonal An Giang fresh mango harvests, slice grade (A/B), recipe choice, and volume tier. Contact our sales team directly for current factory pricing.',
    },
  },
  workflow: {
    eyebrow: {
      vi: 'Quy Trình Đặt Hàng B2B',
      en: 'Wholesale & Export Process',
    },
    title: {
      vi: '5 Bước Đặt Hàng Sỉ & Thông Quan Xuất Khẩu',
      en: '5 Steps From Inquiry to Port Dispatch',
    },
    description: {
      vi: 'Tối ưu tiến độ từ lúc nhận yêu cầu đến khi hàng rời nhà máy Rạch Giá đi chành xe nội địa hoặc ra cảng Cát Lái.',
      en: 'Streamlined coordination from initial specification review through dispatch from our Rach Gia plant to inland freight or Cat Lai Port.',
    },
    steps: [
      {
        step: '01',
        title: {
          vi: 'Gửi nhu cầu & quy cách',
          en: 'Share Specs & Volume',
        },
        description: {
          vi: 'Gửi thông tin dòng sản phẩm, phân hạng cắt, độ ẩm mong muốn, quy cách thùng/túi, cảng đích hoặc tỉnh thành giao hàng.',
          en: 'Confirm SKU, cut grade, target moisture, carton/pouch format, and delivery province or destination port.',
        },
      },
      {
        step: '02',
        title: {
          vi: 'Báo giá sỉ & gửi mẫu thử',
          en: 'Factory Quote & Samples',
        },
        description: {
          vi: 'Phản hồi bảng giá trực tiếp từ xưởng và gửi mẫu kiểm tra chất lượng thực tế trong vòng 24 giờ làm việc.',
          en: 'Receive direct factory pricing and arrange evaluation sample dispatches within 24 business hours.',
        },
      },
      {
        step: '03',
        title: {
          vi: 'Xác nhận đơn & lịch sấy',
          en: 'Order & Drying Schedule',
        },
        description: {
          vi: 'Ký xác nhận hợp đồng/PI, đặt cọc và xếp lịch sản xuất trên hệ thống 8+ buồng sấy lạnh khép kín theo mùa vụ tươi.',
          en: 'Confirm contract/PI, finalize deposit, and allocate capacity on our 8+ closed-loop cold-drying chambers.',
        },
      },
      {
        step: '04',
        title: {
          vi: 'Đóng gói & lập chứng từ',
          en: 'Packing & Documentation',
        },
        description: {
          vi: 'Phân loại QC, đóng thùng 5 lớp lót PE/hút chân không, dán shipping mark và chuẩn bị hóa đơn VAT / COA / C/O / kiểm dịch.',
          en: 'Complete QC grading, pack PE/vacuum 5-ply cartons with shipping marks, and prepare VAT / COA / C/O / phytosanitary files.',
        },
      },
      {
        step: '05',
        title: {
          vi: 'Giao chành xe / Cát Lái / CIF',
          en: 'Dispatch & Delivery',
        },
        description: {
          vi: 'Xuất xưởng giao chành xe toàn quốc hoặc vận chuyển container/LCL ra cảng Cát Lái (TP.HCM) theo điều kiện EXW, FOB, CIF.',
          en: 'Dispatch via nationwide carriers or haul LCL/FCL shipments to Cat Lai Port (HCMC) under EXW, FOB, or CIF terms.',
        },
      },
    ],
  },
  checklist: {
    eyebrow: {
      vi: 'Bộ Chứng Từ Xuất Khẩu & Nội Địa',
      en: 'Export & Domestic Documentation',
    },
    title: {
      vi: 'Danh Mục Hồ Sơ Kiểm Nghiệm & Thông Quan Đầy Đủ',
      en: 'Complete Certification & Export Dossier Checklist',
    },
    description: {
      vi: 'Hỗ trợ nhà phân phối siêu thị và đối tác nhập khẩu hoàn thiện thủ tục thông quan thuận lợi tại Mỹ, EU, Nhật Bản, Hàn Quốc và khu vực.',
      en: 'Supporting supermarket onboarding and smooth customs clearance across the US, EU, Japan, Korea, and regional markets.',
    },
    items: [
      {
        badge: { vi: 'ISO 22000:2018', en: 'ISO 22000:2018' },
        title: {
          vi: 'Chứng nhận Số 10282026CN',
          en: 'Certificate No. 10282026CN',
        },
        description: {
          vi: 'Đánh giá bởi SAINCO cho nhà máy chế biến nông sản và trái cây sấy dẻo.',
          en: 'Audited by SAINCO covering agricultural processing and soft-dried tropical fruit.',
        },
      },
      {
        badge: { vi: 'IAF • BoA', en: 'IAF • BoA' },
        title: {
          vi: 'Công nhận VICAS 096-FSMS',
          en: 'Accreditation VICAS 096-FSMS',
        },
        description: {
          vi: 'Chứng nhận được thừa nhận đa phương quốc tế phục vụ đấu thầu và xuất khẩu.',
          en: 'Internationally recognized food safety management accreditation for global buyers.',
        },
      },
      {
        badge: { vi: 'HACCP', en: 'HACCP' },
        title: {
          vi: 'Hệ thống kiểm soát mối nguy HACCP',
          en: 'HACCP Preventive Controls',
        },
        description: {
          vi: 'Kiểm soát điểm tới hạn từ tiếp nhận xoài tươi, sấy lạnh đến đóng gói.',
          en: 'Critical control points verified from fresh mango intake through final sealing.',
        },
      },
      {
        badge: { vi: 'TCBSP 2026', en: 'TCBSP 2026' },
        title: {
          vi: 'TCBSP 01 & 02/PHÚC LỘC AG/2026',
          en: 'TCBSP 01 & 02/PHÚC LỘC AG/2026',
        },
        description: {
          vi: 'Hồ sơ Tự công bố cho dòng Xoài muối ớt (01) và Xoài 5% đường (02) tại Việt Nam.',
          en: 'Official Vietnam Product Declarations for Chili-Salt (01) and 5% Sugar (02) lines.',
        },
      },
      {
        badge: { vi: 'COA', en: 'COA' },
        title: {
          vi: 'Phiếu kiểm nghiệm chất lượng theo lô',
          en: 'Batch Certificate of Analysis (COA)',
        },
        description: {
          vi: 'Ghi nhận chỉ tiêu độ ẩm, Brix, vi sinh và cảm quan tương ứng từng mã lô.',
          en: 'Documents moisture, Brix, microbiological limits, and sensory specs per lot.',
        },
      },
      {
        badge: { vi: 'C/O', en: 'C/O' },
        title: {
          vi: 'Giấy chứng nhận xuất xứ hàng hóa',
          en: 'Certificate of Origin (C/O)',
        },
        description: {
          vi: 'Chứng minh xuất xứ Việt Nam giúp tối ưu thuế quan nhập khẩu theo hiệp định.',
          en: 'Verifies Vietnamese origin to support preferential import duties where applicable.',
        },
      },
      {
        badge: { vi: 'Phyto & HC', en: 'Phyto & HC' },
        title: {
          vi: 'Kiểm dịch thực vật & Chứng thư Y tế',
          en: 'Phytosanitary & Health Certificate',
        },
        description: {
          vi: 'Hồ sơ bắt buộc khi xuất khẩu nông sản qua cảng biển và đường hàng không.',
          en: 'Required clearance documents for international sea and air agricultural cargo.',
        },
      },
      {
        badge: { vi: 'FDA Ready', en: 'FDA Ready' },
        title: {
          vi: 'Sẵn sàng tuân thủ xuất khẩu FDA',
          en: 'FDA Export Compliance Readiness',
        },
        description: {
          vi: 'Hỗ trợ chuẩn hóa kiểm soát dị ứng, vệ sinh nhà xưởng và nhãn dinh dưỡng Hoa Kỳ.',
          en: 'Supports allergen control, plant sanitation records, and US labeling preparation.',
        },
      },
    ],
  },
  relatedProductsHeading: {
    eyebrow: {
      vi: 'Danh Mục Giá Sỉ & Xuất Khẩu',
      en: 'Bulk & Wholesale Portfolio',
    },
    title: {
      vi: 'Các Dòng Sản Phẩm Chủ Lực Cho Đơn Hàng Sỉ Lớn',
      en: 'Core SKUs Available for Wholesale & Export',
    },
    description: {
      vi: 'Linh hoạt đặt ghép nhiều dòng vị hoặc quy cách cắt trên cùng một đơn hàng sỉ hay container để tối ưu chi phí vận chuyển.',
      en: 'Consolidate multiple recipes or cut styles within a single wholesale order or mixed container to optimize landed freight cost.',
    },
  },
  relatedProductSlugs: [
    'wholesale-bulk-dried-mango-carton',
    'soft-dried-mango-low-sugar',
    'chili-salt-soft-dried-mango',
    'diced-dried-mango-foodservice',
  ],
  certificationsHeading: {
    eyebrow: {
      vi: 'Năng Lực Nhà Máy',
      en: 'Factory Credentials',
    },
    title: {
      vi: 'Được Tin Dùng Bởi Đại Lý Sỉ & Đối Tác Xuất Khẩu',
      en: 'Trusted Standards for Domestic & Global Buyers',
    },
    description: {
      vi: 'Sản xuất trực tiếp tại 397 170, Rạch Giá, Tỉnh An Giang bởi CÔNG TY TNHH MTV PHÚC LỘC AN GIANG (MST: 1702360950).',
      en: 'Manufactured directly at 397 170, Rach Gia, An Giang Province by PHUC LOC AN GIANG ONE MEMBER CO., LTD (Tax ID: 1702360950).',
    },
  },
  faqs: [
    {
      id: 'ws-moq-domestic-export',
      question: {
        vi: 'Số lượng đặt hàng sỉ tối thiểu (MOQ) nội địa và xuất khẩu là bao nhiêu?',
        en: 'What is the minimum order quantity (MOQ) for domestic wholesale and export bulk orders?',
      },
      answer: {
        vi: 'Với thị trường nội địa Việt Nam, MOQ bắt đầu từ 100 kg mỗi đơn (có thể ghép vị). Với đơn hàng xuất khẩu, lô thử nghiệm từ 500 kg đối với túi bán lẻ/hạt lựu và từ 1.000 kg đối với hàng xá thùng carton 5kg–10kg.',
        en: 'For domestic Vietnam orders, MOQ starts at 100 kg (mixed flavors allowed). For export buyers, trial orders start at 500 kg for packaged or diced SKUs and 1,000 kg for 5kg–10kg bulk cartons.',
      },
    },
    {
      id: 'ws-carton-specs',
      question: {
        vi: 'Thùng sỉ 5kg–10kg được đóng gói thế nào để đảm bảo không ẩm mốc khi đi biển?',
        en: 'How are 5kg–10kg bulk cartons packed to prevent moisture damage during sea freight?',
      },
      answer: {
        vi: 'Nhà máy sử dụng thùng carton 5 lớp chịu lực chuẩn xuất khẩu quy cách 5kg hoặc 10kg Net (2 túi x 5kg hoặc 1 túi x 10kg). Bên trong lót 1–2 lớp túi PE thực phẩm kín hoặc hút chân không, kết hợp kiểm soát độ ẩm thành phẩm ổn định ở mức 14%–18%.',
        en: 'We pack heavy-duty 5-ply export cartons in 5kg or 10kg net weights (2x5kg or 1x10kg inner bags), lined with single/double sealed food-grade PE bags or vacuum packs, while maintaining controlled finished moisture of 14%–18%.',
      },
    },
    {
      id: 'ws-incoterms-payment',
      question: {
        vi: 'Nhà máy hỗ trợ các điều kiện giao hàng (Incoterms) và thanh toán nào?',
        en: 'Which shipping Incoterms and payment methods does the factory support?',
      },
      answer: {
        vi: 'Trong nước, chúng tôi giao hàng tận nơi qua chành xe / đơn vị vận tải toàn quốc và xuất hóa đơn VAT đầy đủ. Đối với xuất khẩu, hỗ trợ EXW xưởng Rạch Giá (An Giang), FOB cảng Cát Lái (TP.HCM) và CIF cảng đích với phương thức chuyển khoản nội địa, T/T hoặc L/C theo hợp đồng.',
        en: 'Domestically we ship nationwide via freight carriers with full VAT invoicing. For export we support EXW Rach Gia Plant (An Giang), FOB Cat Lai Port (HCMC), and CIF destination port, settling via domestic bank transfer, T/T, or agreed L/C.',
      },
    },
    {
      id: 'ws-mix-container',
      question: {
        vi: 'Tôi có thể ghép nhiều dòng sản phẩm trong cùng một đơn sỉ hoặc container không?',
        en: 'Can I consolidate multiple mango SKUs into a single wholesale order or container?',
      },
      answer: {
        vi: 'Có. Đối tác có thể kết hợp xoài sấy dẻo 5% đường, 100% không đường, muối ớt và cắt hạt lựu/sợi F&B (độ ẩm 12%–16%) trên cùng một đơn hàng sỉ nội địa, lô LCL hoặc container 20ft/40ft để dễ dàng kiểm tra thị hiếu thị trường.',
        en: 'Yes. Buyers can mix 5% sugar, 100% no-added-sugar, chili-salt, and diced/strip F&B mango (12%–16% moisture) in a single domestic order, LCL shipment, or 20ft/40ft container.',
      },
    },
    {
      id: 'ws-pricing-samples',
      question: {
        vi: 'Vì sao không niêm yết giá cố định trên website và làm sao nhận báo giá nhanh nhất?',
        en: 'Why are fixed prices not listed online, and how do I request an accurate wholesale quote?',
      },
      answer: {
        vi: 'Giá sỉ xoài sấy dẻo phụ thuộc vào mùa vụ xoài tươi An Giang, công thức (5% đường / không đường / muối ớt), phân hạng lát (A/B), kiểu bao bì và sản lượng. Hãy gửi yêu cầu qua biểu mẫu /contact#quote-form hoặc nhắn Zalo/WhatsApp +84 378 763 462 để nhận bảng giá thực tế và mẫu thử trong 24 giờ làm việc.',
        en: 'Factory pricing fluctuates with seasonal fresh mango harvests, recipe choice (5% sugar / no added sugar / chili-salt), slice grade (A/B), packaging format, and volume tier. Submit /contact#quote-form or message WhatsApp/Zalo +84 378 763 462 for live pricing and sample dispatch within 24 business hours.',
      },
    },
  ],
  finalCta: {
    eyebrow: {
      vi: 'Liên Hệ Bộ Phận Kinh Doanh B2B',
      en: 'Connect With Export & Wholesale Sales',
    },
    title: {
      vi: 'Nhận Bảng Giá Sỉ Theo Mùa Vụ & Đặt Mẫu Thử Trong 24 Giờ',
      en: 'Get Live Seasonal Wholesale Pricing & Samples Within 24 Hours',
    },
    description: {
      vi: 'Trao đổi trực tiếp với nhà máy Phúc Lộc An Giang để nhận báo giá EXW / FOB Cát Lái / CIF hoặc phương án giao chành xe nội địa từ 100 kg.',
      en: 'Speak directly with the Phuc Loc An Giang factory team for EXW / FOB Cat Lai / CIF quotes or nationwide Vietnam freight starting from 100 kg.',
    },
    primaryLabel: {
      vi: 'Yêu Cầu Báo Giá Sỉ Ngay',
      en: 'Request Wholesale Quote',
    },
    primaryHref: '/contact?product=wholesale-bulk-dried-mango-carton#quote-form',
    secondaryLabel: {
      vi: 'Xem Dịch Vụ Gia Công OEM',
      en: 'Explore OEM & Private Label',
    },
    secondaryHref: '/oem-private-label',
  },
};
