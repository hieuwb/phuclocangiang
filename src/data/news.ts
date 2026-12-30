import type { ImageFitMode, LocalizedRichText, LocalizedText } from '@/types/i18n';

export type NewsCategoryId = 'all' | 'production' | 'sourcing' | 'packaging' | 'quality';

export interface NewsCategory {
  id: NewsCategoryId;
  label: LocalizedText;
}

export interface NewsSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
}

export interface NewsArticle {
  slug: string;
  category: Exclude<NewsCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  publishedAt: string;
  readTimeMinutes: number;
  title: LocalizedText;
  excerpt: LocalizedText;
  coverImage: string;
  coverAlt: LocalizedText;
  imageFit?: ImageFitMode;
  imagePosition?: string;
  keyTakeaways: LocalizedText[];
  sections: NewsSection[];
  body?: LocalizedRichText;
  seoKeywords?: string[];
  relatedProductSlugs?: string[];
}

export const NEWS_PAGE_CONTENT = {
  breadcrumbHome: { en: 'Home', vi: 'Trang chủ' } satisfies LocalizedText,
  breadcrumbNews: { en: 'News & Insights', vi: 'Tin Tức & Kiến Thức' } satisfies LocalizedText,
  eyebrow: {
    en: 'Factory Updates & Industry Insights',
    vi: 'Tin Tức Nhà Máy & Ngành Nông Sản Sấy',
  } satisfies LocalizedText,
  title: {
    en: 'Updates from Our An Giang Processing Plant & Supply Chain',
    vi: 'Cập Nhật Từ Nhà Máy Chế Biến An Giang & Chuỗi Cung Ứng',
  } satisfies LocalizedText,
  subtitle: {
    en: 'Technical notes on cold-drying technology, seasonal mango harvesting in the Mekong Delta, packaging specifications, and food safety compliance.',
    vi: 'Chia sẻ chuyên môn về công nghệ sấy lạnh, mùa vụ xoài tại Đồng bằng sông Cửu Long, quy cách bao bì và tiêu chuẩn an toàn thực phẩm.',
  } satisfies LocalizedText,
  featuredLabel: { en: 'Featured Article', vi: 'Bài Viết Nổi Bật' } satisfies LocalizedText,
  readMoreLabel: { en: 'Read Article', vi: 'Đọc Chi Tiết' } satisfies LocalizedText,
  minReadLabel: { en: 'min read', vi: 'phút đọc' } satisfies LocalizedText,
  takeawaysTitle: { en: 'Key Highlights', vi: 'Điểm Chính Trong Bài' } satisfies LocalizedText,
  relatedTitle: { en: 'More News & Articles', vi: 'Tin Tức Liên Quan' } satisfies LocalizedText,
  backToNewsLabel: { en: 'Back to All News', vi: 'Quay Lại Danh Sách Tin Tức' } satisfies LocalizedText,
  ctaTitle: {
    en: 'Need Product Samples or Direct Factory Pricing?',
    vi: 'Cần Nhận Mẫu Thử Hoặc Báo Giá Trực Tiếp Từ Nhà Máy?',
  } satisfies LocalizedText,
  ctaDescription: {
    en: 'Connect with our An Giang team for retail pouches, wholesale 5kg–10kg cartons, or custom OEM supply.',
    vi: 'Liên hệ đội ngũ Phúc Lộc An Giang để nhận tư vấn túi bán lẻ, thùng sỉ 5kg–10kg hoặc gia công nhãn riêng.',
  } satisfies LocalizedText,
  ctaButton: { en: 'Contact Our Team', vi: 'Liên Hệ Báo Giá' } satisfies LocalizedText,
  relatedProductsTitle: {
    en: 'Related Products Mentioned',
    vi: 'Sản Phẩm Liên Quan Trong Bài',
  } satisfies LocalizedText,
  viewProductLabel: {
    en: 'View Specs & Quote',
    vi: 'Xem Thông Số & Báo Giá',
  } satisfies LocalizedText,
};

export const NEWS_CATEGORIES: NewsCategory[] = [
  { id: 'all', label: { en: 'All Articles', vi: 'Tất Cả Bài Viết' } },
  { id: 'production', label: { en: 'Cold-Drying Tech', vi: 'Công Nghệ Sấy Lạnh' } },
  { id: 'sourcing', label: { en: 'Raw Material Zone', vi: 'Vùng Nguyên Liệu' } },
  { id: 'packaging', label: { en: 'Packaging & OEM', vi: 'Bao Bì & OEM' } },
  { id: 'quality', label: { en: 'Food Safety & QA', vi: 'An Toàn Thực Phẩm' } },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'bang-gia-si-xoai-say-deo-tan-xuong-an-giang-moq-2027',
    category: 'sourcing',
    categoryLabel: { en: 'Wholesale Pricing & MOQ', vi: 'Bảng Giá Sỉ & MOQ' },
    publishedAt: '2026-12-28',
    readTimeMinutes: 7,
    title: {
      en: 'Wholesale Soft-Dried Mango Pricing Factors & MOQ Guide 2027',
      vi: 'Bảng Giá Sỉ Xoài Sấy Dẻo Tận Xưởng An Giang & MOQ 2027',
    },
    excerpt: {
      en: 'How direct-factory wholesale soft-dried mango pricing is structured for 2027: seasonal Brix drivers, recipes, packaging formats, MOQ tiers from 100kg, VAT invoicing, and 24-hour sample dispatch.',
      vi: 'Cấu trúc giá sỉ xoài sấy dẻo tận xưởng An Giang 2027: phân tích mùa vụ, công thức, bao bì, bậc MOQ từ 100kg và quy trình nhận mẫu thử trong 24h.',
    },
    coverImage: '/images/bulk-carton-mango-stacked-01.webp',
    coverAlt: {
      en: 'Golden wholesale soft-dried mango slices neatly stacked in a PE-lined bulk export carton',
      vi: 'Xoài sấy dẻo giá sỉ xếp lớp gọn gàng trong thùng carton lót túi PE chuẩn xuất khẩu tại Phúc Lộc An Giang',
    },
    seoKeywords: [
      'giá sỉ xoài sấy dẻo',
      'xoài sấy dẻo giá sỉ tận xưởng',
      'nguồn hàng xoài sấy dẻo An Giang',
      'wholesale dried mango Vietnam price',
      'bulk dried mango 10kg MOQ',
    ],
    relatedProductSlugs: [
      'wholesale-bulk-dried-mango-carton',
      'soft-dried-mango-low-sugar',
      'chili-salt-soft-dried-mango',
    ],
    keyTakeaways: [
      {
        en: 'Factory-direct quotes reflect live seasonal mango harvest costs and Brix rather than fixed static catalogs—protecting buyers from hidden trading markups.',
        vi: 'Báo giá trực tiếp tại nhà máy cập nhật theo mùa vụ xoài và độ ngọt Brix thực tế, giúp đại lý và nhà nhập khẩu tối ưu biên lợi nhuận không qua trung gian.',
      },
      {
        en: 'Four primary variables shape unit cost: raw fruit season/Brix, recipe (5% sugar, 100% pure, or chili & salt), packaging format, and order volume tier.',
        vi: 'Bốn yếu tố chính cấu thành đơn giá gồm: mùa vụ & độ Brix, công thức chế biến, quy cách đóng gói và bậc sản lượng đặt hàng (MOQ).',
      },
      {
        en: 'Clear volume tiers scale from 100 kg domestic wholesale and 500 kg export trials to 1,000 kg bulk lots and full 20ft/40ft container loads.',
        vi: 'Bậc MOQ minh bạch từ 100 kg nội địa, 500 kg xuất khẩu thử nghiệm, 1.000 kg hàng xá xuất khẩu đến nguyên container 20ft/40ft.',
      },
      {
        en: 'Full VAT invoicing under Tax Code 1702360950 and physical sample dispatch within 24 business hours for verified B2B buyers.',
        vi: 'Xuất hóa đơn VAT đầy đủ theo MST 1702360950 và hỗ trợ gửi mẫu thử đối chiếu trong vòng 24 giờ làm việc.',
      },
    ],
    sections: [
      {
        heading: {
          en: '1. Seasonality, Harvest Ripeness & Brix: The Core Cost Driver',
          vi: '1. Mùa Vụ Thu Hoạch, Độ Chín & Chỉ Số Brix Nguyên Liệu',
        },
        paragraphs: [
          {
            en: 'Because soft-dried mango relies primarily on fresh fruit—between 93.1% and 100% of the recipe depending on SKU—live orchard supply is the single largest factor behind any 2027 wholesale price sheet. Publishing a static annual price often misleads buyers or forces suppliers to compromise on raw ripeness when off-season fruit tightens.',
            vi: 'Với tỷ lệ xoài tươi chiếm từ 93,1% đến 100% trong từng công thức, giá nguyên liệu theo mùa vụ là biến số lớn nhất quyết định bảng giá sỉ xoài sấy dẻo 2027. Thay vì niêm yết một mức giá cố định thiếu thực tế khiến chất lượng bấp bênh giữa các đợt trái vụ, nhà máy xây dựng cơ chế báo giá linh hoạt gắn chặt với từng lô thu hoạch.',
          },
          {
            en: 'Operating directly in An Giang Province keeps transport distance short between Mekong Delta orchards and our Rạch Giá plant (397 170, Rạch Giá, An Giang). Selecting naturally mature fruit delivers consistent finished sweetness—54°–60° Brix for 100% pure mango, 60°–66° Brix for chili-salt, and 62°–68° Brix for 5% sugar—reducing sorting loss and stabilizing year-round wholesale quoting.',
            vi: 'Lợi thế đặt trụ sở tại Số 443 ấp Phước Lợi, Xã Thạnh Lộc và xưởng sản xuất tại 397 170, Rạch Giá, Tỉnh An Giang giúp rút ngắn tối đa quãng đường từ vườn tới dây chuyền sơ chế. Việc tuyển chọn đúng độ chín tự nhiên đảm bảo độ ngọt thành phẩm ổn định (54°–60° Brix với dòng không đường, 60°–66° Brix với muối ớt và 62°–68° Brix với dòng 5% đường), giảm tỷ lệ hao hụt và giữ giá gốc cạnh tranh quanh năm.',
          },
        ],
      },
      {
        heading: {
          en: '2. Formulation Differences: 5% Sugar vs. 100% Pure vs. Chili & Salt',
          vi: '2. Khác Biệt Công Thức: 5% Đường, 100% Nguyên Chất & Muối Ớt',
        },
        paragraphs: [
          {
            en: 'Not every mango SKU consumes the same fresh-to-dried conversion ratio or processing time inside our 8+ closed-loop cold-drying chambers. Understanding recipe-level cost structure helps procurement teams select the right mix for each sales channel:',
            vi: 'Mỗi dòng xoài sấy dẻo có tỷ lệ quy đổi từ trái tươi sang thành phẩm, định mức phụ liệu và thời lượng sấy khác nhau trong hệ thống 8+ buồng sấy lạnh khép kín. Hiểu rõ sự khác biệt này giúp đội thu mua phối hợp danh mục sản phẩm tối ưu cho từng kênh phân phối:',
          },
          {
            en: 'Traditional 5% Sugar Soft-Dried Mango (TCBSP 02/PHÚC LỘC AG/2026, moisture 15%–18%) offers the widest mass-market balance for supermarkets and distributors. 100% Pure No-Added-Sugar Mango (moisture 14%–17%, sulfite-free INS 223 option) requires higher ripeness grading and stricter drying discipline, positioning it in higher-margin clean-label and export retail tiers. Chili & Salt Soft-Dried Mango (TCBSP 01/PHÚC LỘC AG/2026, moisture 15%–18%) adds fine sea salt, red chili seasoning, and surface-conditioning steps for fast-turning snack velocity.',
            vi: 'Xoài sấy dẻo 5% đường truyền thống (TCBSP 02/PHÚC LỘC AG/2026, độ ẩm 15%–18%) là lựa chọn cân bằng nhất cho siêu thị, đại lý sỉ và kênh quà tặng. Xoài nguyên chất 100% không đường (độ ẩm 14%–17%, tùy chọn không sulfite INS 223) đòi hỏi tuyển trái chín kỹ và kiểm soát sấy khắt khe hơn nên phù hợp phân khúc nhãn sạch, xuất khẩu cao cấp. Riêng xoài sấy muối ớt (TCBSP 01/PHÚC LỘC AG/2026, độ ẩm 15%–18%) bổ sung công đoạn phối trộn gia vị và xử lý khô ráo bề mặt phục vụ kênh ăn vặt quay vòng nhanh.',
          },
        ],
      },
      {
        heading: {
          en: '3. Packaging Format Impact: 5kg–10kg Bulk Cartons vs. Retail Pouches',
          vi: '3. Quy Cách Đóng Gói: Thùng Sỉ 5kg–10kg So Với Túi Bán Lẻ 100g–500g',
        },
        paragraphs: [
          {
            en: 'Packaging material, labor, and seal specification represent a substantial portion of finished landed cost. For wholesalers, repackers, and container buyers, 5-ply export cartons in 5kg or 10kg net weight (inner food-grade PE liner or vacuum pouch) minimize packaging overhead per kilogram while protecting moisture stability across a 12-month shelf life.',
            vi: 'Chi phí bao bì, nhân công đóng gói và công nghệ hàn kín chiếm tỷ trọng đáng kể trong đơn giá giao tận nơi. Đối với đại lý phân phối, cơ sở đóng gói lại và khách nhập khẩu container, thùng carton 5 lớp quy cách 5kg hoặc 10kg (lót túi PE thực phẩm hoặc hút chân không) giúp tối ưu chi phí bao bì trên mỗi kg đồng thời giữ trọn hạn sử dụng 12 tháng.',
          },
          {
            en: 'Shelf-ready retail pouches (100g, 150g, 200g, 250g, 500g, or 1kg) require additional sealing labor, barrier film, date coding, and labeling. Buyers launching private labels can choose cost-efficient plain barrier pouches with custom decal stickers during early market testing before transitioning to custom rotogravure-printed film at scale. Precision-cut diced mango (6–10mm, 12%–16% moisture) is quoted separately by cut specification for bakeries and F&B plants.',
            vi: 'Với túi bán lẻ sẵn sàng lên kệ (100g, 150g, 200g, 250g, 500g hoặc 1kg), đơn giá phản ánh thêm màng ghép cản ẩm, công chiết rót, in date và dán nhãn. Khách hàng xây dựng thương hiệu riêng có thể bắt đầu bằng túi trơn dán decal để tối ưu vốn thử nghiệm trước khi chuyển sang màng in trục đồng. Các quy cách cắt hạt lựu 6–10mm hoặc cắt sợi (độ ẩm 12%–16%) cho xưởng bánh và F&B được báo giá riêng theo kích thước cắt.',
          },
        ],
      },
      {
        heading: {
          en: '4. Volume Tiers & MOQ Structure for 2027 Orders',
          vi: '4. Cơ Cấu Bậc Sản Lượng & MOQ Cho Đơn Hàng 2027',
        },
        paragraphs: [
          {
            en: 'Dedicated batch scheduling across our 304 stainless steel prep/sorting lines and insulated cold-drying chambers allows tiered factory pricing aligned with order commitment. Standard MOQ brackets include: 100 kg for Vietnam domestic wholesale and F&B kitchens, 500 kg for export trial orders, and 1,000 kg for export bulk carton shipments.',
            vi: 'Nhờ chủ động sắp xếp mẻ sấy riêng biệt trên dây chuyền sơ chế – phân loại inox 304 và hệ thống buồng sấy lạnh, nhà máy áp dụng bậc giá minh bạch theo sản lượng cam kết: MOQ 100 kg cho khách sỉ nội địa và bếp F&B, 500 kg cho đơn hàng xuất khẩu thử nghiệm và 1.000 kg cho hàng xá thùng xuất khẩu.',
          },
          {
            en: 'For OEM private-label projects, minimum runs start at 500 pouches for decal-labeled packs and 5,000 pouches for custom rotogravure-printed film. Full-container (20ft/40ft FCL) contracts lock in priority drying chamber allocation and favorable EXW Rạch Giá, FOB Cát Lái, or CIF shipping terms. Final unit prices are calculated individually based on volume tier, cut grade, destination port, and active harvest window.',
            vi: 'Với đơn hàng gia công OEM nhãn riêng, MOQ khởi điểm từ 500 túi (dán nhãn decal) và 5.000 túi (in màng ghép trục đồng riêng). Các hợp đồng nguyên container (20ft/40ft FCL) được ưu tiên bố trí công suất buồng sấy và tối ưu chi phí giao hàng theo điều kiện EXW Rạch Giá, FOB Cát Lái hoặc CIF. Đơn giá chính thức luôn được lập riêng theo sản lượng, phân hạng lát, cảng đích và thời điểm thu hoạch.',
          },
        ],
      },
      {
        heading: {
          en: '5. VAT Invoicing, 24-Hour Sample Dispatch & How to Request a Live Quote',
          vi: '5. Hóa Đơn VAT, Gửi Mẫu Trong 24h & Cách Nhận Báo Giá Mùa Vụ',
        },
        paragraphs: [
          {
            en: 'All domestic B2B orders are supplied with compliant VAT invoices and full legal documentation under PHUC LOC AN GIANG ONE MEMBER CO., LTD (Tax Code: 1702360950), supported by ISO 22000:2018 (No. 10282026CN, SAINCO, IAF & BoA VICAS 096-FSMS), HACCP, and TCBSP dossiers 01 & 02/PHÚC LỘC AG/2026. Export buyers receive matching batch COAs and customs paperwork.',
            vi: 'Mọi đơn hàng sỉ nội địa đều được xuất hóa đơn VAT hợp lệ bởi CÔNG TY TNHH MTV PHÚC LỘC AN GIANG (MST: 1702360950), kèm hồ sơ chất lượng ISO 22000:2018 (số 10282026CN, SAINCO, công nhận IAF & BoA VICAS 096-FSMS), HACCP và bản Tự công bố TCBSP số 01 & 02/PHÚC LỘC AG/2026. Đơn hàng xuất khẩu đi kèm phiếu kiểm nghiệm COA theo lô và chứng từ thông quan đồng bộ.',
          },
          {
            en: 'Physical product samples are dispatched within 24 business hours so buyers can verify texture, Brix balance, and slice grading before locking in production. To receive a live seasonal 2027 factory quote, send your target SKU, estimated volume, packaging format, and delivery location to sales@phuclocangiang.com or message our team via Hotline / WhatsApp / Zalo at +84 378 763 462 or +84 397 132 572.',
            vi: 'Mẫu thử thực tế được đóng gói và gửi đi trong vòng 24 giờ làm việc để đối tác trực tiếp đánh giá độ dẻo, độ ngọt Brix và ngoại quan lát xoài trước khi chốt lô. Để nhận báo giá sỉ mùa vụ 2027 trực tiếp từ xưởng, vui lòng gửi thông tin dòng sản phẩm, sản lượng dự kiến, quy cách bao bì và địa điểm giao hàng qua email sales@phuclocangiang.com hoặc Hotline / WhatsApp / Zalo: +84 378 763 462 – +84 397 132 572.',
          },
        ],
      },
    ],
  },
  {
    slug: 'huong-dan-xuat-khau-xoai-say-deo-viet-nam-my-eu-nhat-han',
    category: 'quality',
    categoryLabel: { en: 'Export Compliance & QA', vi: 'Chuẩn Xuất Khẩu & QA' },
    publishedAt: '2026-12-28',
    readTimeMinutes: 7,
    title: {
      en: 'Exporting Vietnam Dried Mango to US, EU, Japan & Korea: Compliance Guide',
      vi: 'Xuất Khẩu Xoài Sấy Dẻo Đi Mỹ, EU, Nhật, Hàn: Chứng Từ & Chuẩn',
    },
    excerpt: {
      en: 'Practical compliance guide for importing Vietnamese soft-dried mango into the US, EU, Japan, and Korea: FDA readiness, sulfite-free options, ISO 22000:2018, full export dossier, and Incoterms.',
      vi: 'Hướng dẫn chuẩn xuất khẩu xoài sấy dẻo đi Mỹ, EU, Nhật, Hàn: sẵn sàng FDA, không sulfite, ISO 22000:2018, HACCP, COA, C/O và điều kiện FOB Cát Lái.',
    },
    coverImage: '/images/export-warehouse-cartons.webp',
    coverAlt: {
      en: 'Palletized export cartons of soft-dried mango staged inside the Phuc Loc An Giang warehouse',
      vi: 'Lô thùng carton xoài sấy dẻo chuẩn xuất khẩu xếp gọn tại kho thành phẩm Phúc Lộc An Giang',
    },
    seoKeywords: [
      'xuất khẩu xoài sấy dẻo',
      'tiêu chuẩn xuất khẩu trái cây sấy',
      'export dried mango from Vietnam',
      'Vietnam dried mango FDA ISO 22000',
      'sulfite free dried mango exporter',
    ],
    relatedProductSlugs: [
      'soft-dried-mango-no-sugar',
      'wholesale-bulk-dried-mango-carton',
      'soft-dried-mango-low-sugar',
    ],
    keyTakeaways: [
      {
        en: 'Destination markets impose distinct rules: US FDA facility/label readiness, EU sulfite-free & moisture limits, and strict Japan/Korea clean-label traceability.',
        vi: 'Mỗi thị trường trọng điểm có yêu cầu riêng: Mỹ chú trọng FDA & nhãn dinh dưỡng, EU siết sulfite & độ ẩm, Nhật – Hàn ưu tiên nhãn sạch & truy xuất mã lô.',
      },
      {
        en: 'Sulfite-free (zero INS 223) cold-dried formulations protect golden appearance naturally while clearing strict clean-label retail checks.',
        vi: 'Tùy chọn công thức không sulfite (không INS 223) giúp giữ sắc vàng tự nhiên bằng công nghệ sấy lạnh, dễ dàng thông quan vào chuỗi bán lẻ khó tính.',
      },
      {
        en: 'Complete export dossiers backed by ISO 22000:2018 (No. 10282026CN, SAINCO, IAF & BoA VICAS 096-FSMS), HACCP, COA, C/O, Phytosanitary, and Health Certificate.',
        vi: 'Trọn bộ chứng từ xuất khẩu gồm ISO 22000:2018 (số 10282026CN, SAINCO, IAF & BoA VICAS 096-FSMS), HACCP, COA, C/O, Kiểm dịch thực vật và Chứng thư y tế.',
      },
      {
        en: 'Standard export MOQ starts at 500 kg trial / 1,000 kg bulk under EXW Rạch Giá, FOB Cát Lái, or CIF container shipping terms.',
        vi: 'MOQ xuất khẩu linh hoạt từ 500 kg đơn thử / 1.000 kg hàng xá theo điều kiện EXW Rạch Giá, FOB Cát Lái hoặc CIF.',
      },
    ],
    sections: [
      {
        heading: {
          en: '1. United States Market: FDA Export Readiness & Nutrition Facts',
          vi: '1. Thị Trường Hoa Kỳ: Sẵn Sàng FDA & Chuẩn Nhãn Dinh Dưỡng',
        },
        paragraphs: [
          {
            en: 'Importers bringing Vietnamese dried mango into the United States must verify facility sanitation protocols, allergen controls, and compliant labeling before cargo departs. At PHUC LOC AN GIANG ONE MEMBER CO., LTD, our FDA export readiness program covers hygienic 304 stainless steel processing zones, pest and allergen management, and lot coding across raw intake, drying, and packing.',
            vi: 'Nhà nhập khẩu đưa xoài sấy dẻo Việt Nam vào Hoa Kỳ cần kiểm tra kỹ điều kiện vệ sinh nhà xưởng, kiểm soát dị ứng và tính tuân thủ của nhãn mác trước khi tàu rời cảng. Hệ thống sẵn sàng xuất khẩu FDA của Công ty TNHH MTV Phúc Lộc An Giang bao gồm phân khu sơ chế inox 304 khép kín, kiểm soát dị ứng chéo và mã hóa lô sản xuất xuyên suốt từ tiếp nhận đến đóng gói.',
          },
          {
            en: 'For retail-ready pouches, our team supports US Nutrition Facts panel preparation—accurately distinguishing naturally occurring fruit sugars in 100% pure mango (54°–60° Brix) from added cane sugar in our 5% sugar line (62°–68° Brix, TCBSP 02/PHÚC LỘC AG/2026)—while maintaining 14%–18% moisture for a dependable 12-month shelf life.',
            vi: 'Đối với dòng túi bán lẻ nhãn riêng, nhà máy hỗ trợ đối chiếu dữ liệu để thiết lập bảng Nutrition Facts chuẩn Hoa Kỳ—tách bạch rõ đường trái cây tự nhiên ở dòng nguyên chất 100% (54°–60° Brix) và đường bổ sung ở dòng 5% đường (62°–68° Brix, TCBSP 02/PHÚC LỘC AG/2026)—đồng thời duy trì độ ẩm 14%–18% đảm bảo hạn sử dụng 12 tháng.',
          },
        ],
      },
      {
        heading: {
          en: '2. European Union Market: Sulfite-Free (Zero INS 223) & Moisture 14%–17%',
          vi: '2. Thị Trường Châu Âu (EU): Tùy Chọn Không Sulfite & Độ Ẩm 14%–17%',
        },
        paragraphs: [
          {
            en: 'European food safety regulations strictly monitor sulfur dioxide (sulfite / INS 223) residues and allergen declarations, with specialty grocers strongly preferring sulfite-free dried fruit. To remove customs friction and satisfy EU clean-label buyers, we manufacture a dedicated 100% pure, no-added-sugar, sulfite-free specification inside our 8+ closed-loop cold-drying chambers.',
            vi: 'Quy định an toàn thực phẩm EU kiểm soát chặt chẽ dư lượng lưu huỳnh điôxít (sulfite / INS 223) và yêu cầu cảnh báo dị ứng trên nhãn, khiến các chuỗi siêu thị đặc sản ưu tiên tuyệt đối sản phẩm không tẩy trắng. Để tối ưu thông quan và đáp ứng tiêu chuẩn nhãn sạch châu Âu, Phúc Lộc An Giang sản xuất riêng dòng xoài nguyên chất 100% không đường, không sulfite trong 8+ buồng sấy lạnh khép kín.',
          },
          {
            en: 'Controlled moisture between 14% and 17% prevents mold development, fermentation, and surface stickiness during humid sea voyages from Vietnam to European ports. High-barrier inner PE liners or vacuum pouches safeguard product integrity inside every 5kg and 10kg export carton.',
            vi: 'Ngưỡng độ ẩm chuẩn 14%–17% giúp ngăn ngừa nấm mốc, lên men và hiện tượng chảy đường trong suốt hành trình vận tải biển dài ngày. Bên trong mỗi thùng xuất khẩu 5kg hoặc 10kg đều có túi lót PE thực phẩm kín khí hoặc hút chân không giúp giữ nguyên hương vị và cấu trúc lát xoài.',
          },
        ],
      },
      {
        heading: {
          en: '3. Japan & South Korea: Clean-Label Purity & Lot Traceability',
          vi: '3. Thị Trường Nhật Bản & Hàn Quốc: Nhãn Sạch & Truy Xuất Mã Lô',
        },
        paragraphs: [
          {
            en: 'Japanese and Korean retail buyers place exceptional weight on visual consistency, subtle natural sweetness, and transparent farm-to-carton records. Artificial coloring, excessive cane sugar, or inconsistent slice grading routinely disqualify suppliers during incoming inspection.',
            vi: 'Các nhà mua hàng Nhật Bản và Hàn Quốc đặc biệt khắt khe về độ đồng đều ngoại quan, vị ngọt thanh tự nhiên và hồ sơ truy xuất rõ ràng từ vùng trồng đến thùng thành phẩm. Sản phẩm dùng phẩm màu nhân tạo, quá ngọt hoặc lát cắt không đều thường rất khó vượt qua vòng đánh giá đầu vào.',
          },
          {
            en: 'Our An Giang processing lines inspect every dried slice manually on sanitized 304 stainless steel sorting tables to remove bruised edges or uneven pieces. Batch coding links finished cartons back to raw harvest intake dates, drying chamber logs, and moisture/Brix checks—delivering the audit trail required by Northeast Asian importers.',
            vi: 'Tại nhà máy An Giang, từng lát xoài sau sấy đều được phân loại thủ công trên bàn inox 304 nhằm loại bỏ lát sẫm màu hoặc sai lệch kích cỡ. Hệ thống mã lô cho phép truy xuất ngược về ngày tiếp nhận xoài tươi, nhật ký buồng sấy lạnh và kết quả kiểm tra độ ẩm/Brix—đáp ứng trọn vẹn yêu cầu khắt khe từ đối tác Đông Bắc Á.',
          },
        ],
      },
      {
        heading: {
          en: '4. Complete Export Dossier & Verified Certification Stack',
          vi: '4. Trọn Bộ Chứng Từ Xuất Khẩu & Hệ Thống Chứng Nhận Đã Kiểm Chứng',
        },
        paragraphs: [
          {
            en: 'Smooth customs clearance depends on paperwork matching the exact shipment lot. Phuc Loc An Giang backs every export run with verified management credentials: ISO 22000:2018 (Certificate No. 10282026CN issued by SAINCO), IAF & BoA international accreditation (VICAS 096-FSMS), HACCP critical control systems, and domestic product declarations TCBSP 01/PHÚC LỘC AG/2026 (chili-salt) and 02/PHÚC LỘC AG/2026 (5% sugar).',
            vi: 'Thông quan thuận lợi đòi hỏi hồ sơ chứng từ khớp tuyệt đối với từng lô hàng xuất đi. Phúc Lộc An Giang vận hành trên nền tảng chứng nhận minh bạch gồm: ISO 22000:2018 (Số 10282026CN do SAINCO cấp), công nhận quốc tế IAF & BoA (VICAS 096-FSMS), hệ thống kiểm soát mối nguy HACCP cùng hồ sơ Tự công bố TCBSP 01/PHÚC LỘC AG/2026 (muối ớt) và 02/PHÚC LỘC AG/2026 (5% đường).',
          },
          {
            en: 'For each container or LCL shipment, our export team prepares the complete customs dossier: batch-matched Certificate of Analysis (COA), Certificate of Origin (C/O), Phytosanitary Certificate, Health Certificate, Commercial Invoice, and Packing List—ready for importer broker review prior to vessel booking.',
            vi: 'Với mỗi lô hàng LCL hoặc container xuất khẩu, bộ phận xuất nhập khẩu chuẩn bị đầy đủ: Phiếu kiểm nghiệm COA theo mã lô, Giấy chứng nhận xuất xứ (C/O), Giấy chứng nhận kiểm dịch thực vật (Phytosanitary), Chứng thư y tế (Health Certificate), Hóa đơn thương mại và Phiếu đóng gói—sẵn sàng gửi trước để đại lý hải quan đối tác kiểm tra.',
          },
        ],
      },
      {
        heading: {
          en: '5. Container Packing, Storage Conditions & Incoterms (EXW / FOB / CIF)',
          vi: '5. Đóng Gói Container, Bảo Quản & Điều Kiện Giao Hàng (EXW / FOB / CIF)',
        },
        paragraphs: [
          {
            en: 'Finished goods are packed in 5-ply export-grade master cartons (5kg or 10kg net) lined with food-grade PE or vacuum-sealed inner bags, or inside retail stand-up zipper pouches (100g–500g) packed into master cartons. Palletized staging in dry storage below 25°C (18°C–24°C, RH < 65% for no-added-sugar lines) preserves texture across a 12-month shelf life.',
            vi: 'Thành phẩm được đóng trong thùng carton 5 lớp chuẩn xuất khẩu (5kg hoặc 10kg tịnh) lót túi PE thực phẩm hoặc hút chân không, hoặc túi zipper bán lẻ (100g–500g) xếp vào thùng ngoài chắc chắn. Bảo quản trên pallet tại kho khô mát dưới 25°C (18°C–24°C, độ ẩm < 65% cho dòng không đường) giúp giữ chất lượng ổn định suốt 12 tháng.',
          },
          {
            en: 'Export buyers can begin with a 500 kg trial order or 1,000 kg bulk shipment under flexible Incoterms: EXW Rạch Giá (397 170, Rạch Giá, An Giang), FOB Cát Lái (Ho Chi Minh City), or CIF destination port. Request export specs, sample packs (dispatched within 24 business hours), and a tailored shipment schedule via sales@phuclocangiang.com or WhatsApp / Hotline +84 378 763 462 / +84 397 132 572.',
            vi: 'Đối tác quốc tế có thể bắt đầu từ đơn thử nghiệm 500 kg hoặc đơn hàng xá 1.000 kg theo các điều kiện Incoterms linh hoạt: EXW Rạch Giá (397 170, Rạch Giá, An Giang), FOB Cát Lái hoặc CIF đến cảng đích. Liên hệ sales@phuclocangiang.com hoặc WhatsApp / Hotline +84 378 763 462 – +84 397 132 572 để nhận mẫu thử gửi đi trong 24 giờ làm việc và lịch giao hàng chi tiết.',
          },
        ],
      },
    ],
  },
  {
    slug: 'cach-chon-xuong-gia-cong-oem-trai-cay-say-uy-tin-viet-nam',
    category: 'packaging',
    categoryLabel: { en: 'OEM & Factory Audit', vi: 'Gia Công OEM & Kiểm Xưởng' },
    publishedAt: '2026-12-28',
    readTimeMinutes: 7,
    title: {
      en: '7-Point Factory Audit Checklist for OEM Dried Mango in Vietnam',
      vi: '7 Tiêu Chí Chọn Xưởng Gia Công OEM Xoài Sấy Dẻo Uy Tín',
    },
    excerpt: {
      en: 'Use this 7-point factory audit checklist to vet OEM and private-label dried mango manufacturers in Vietnam—covering cold-drying capacity, ISO 22000:2018, R&D flexibility, MOQ, cleanroom QC, and sample checks.',
      vi: 'Checklist 7 tiêu chí kiểm định xưởng gia công OEM xoài sấy dẻo tại Việt Nam: 8+ buồng sấy lạnh, ISO 22000:2018, MOQ từ 500 túi và kiểm soát QC.',
    },
    coverImage: '/images/dried-mango-sorting-line-wide.webp',
    coverAlt: {
      en: 'Cleanroom quality team inspecting golden soft-dried mango slices on 304 stainless steel sorting tables',
      vi: 'Đội ngũ QC mặc đồ bảo hộ kiểm tra phân loại xoài sấy dẻo trên bàn inox 304 tại nhà máy Phúc Lộc An Giang',
    },
    seoKeywords: [
      'gia công OEM xoài sấy dẻo',
      'xưởng gia công trái cây sấy',
      'nhận gia công xoài sấy nhãn riêng',
      'OEM dried mango manufacturer Vietnam',
      'private label dried fruit Vietnam',
    ],
    relatedProductSlugs: [
      'retail-oem-dried-mango-pouch',
      'soft-dried-mango-low-sugar',
      'diced-dried-mango-foodservice',
    ],
    keyTakeaways: [
      {
        en: 'Always distinguish direct manufacturers running their own cold-drying chambers from trading brokers who outsource production without batch control.',
        vi: 'Phân biệt rõ xưởng sản xuất trực tiếp sở hữu buồng sấy lạnh với đơn vị thương mại trung gian khó kiểm soát đồng nhất chất lượng giữa các lô.',
      },
      {
        en: 'Verify active certification numbers—ISO 22000:2018 (No. 10282026CN, IAF & BoA VICAS 096-FSMS), HACCP, FDA readiness, and TCBSP declarations.',
        vi: 'Đối chiếu số hiệu chứng nhận thực tế: ISO 22000:2018 (10282026CN, công nhận IAF & BoA VICAS 096-FSMS), HACCP, sẵn sàng FDA và hồ sơ TCBSP.',
      },
      {
        en: 'A strong OEM partner supports low-risk piloting (500 decal pouches) before scaling to 5,000 custom rotogravure pouches and multiple recipes.',
        vi: 'Đối tác OEM uy tín cho phép thử nghiệm rủi ro thấp (500 túi dán decal) trước khi nâng lên 5.000 túi in trục đồng riêng cùng đa dạng công thức.',
      },
      {
        en: 'Demand raw material proximity, 304 stainless steel sorting discipline, transparent factory tours, and 24-hour physical sample matching.',
        vi: 'Ưu tiên xưởng gần vùng nguyên liệu ĐBSCL, dây chuyền inox 304 khép kín, sẵn sàng cho tham quan kiểm xưởng và đối chiếu mẫu gửi trong 24h.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Criteria 1 & 2: Direct Cold-Drying Capacity & Verified Certifications',
          vi: 'Tiêu Chí 1 & 2: Năng Lực Sấy Lạnh Trực Tiếp & Chứng Nhận Đã Xác Thực',
        },
        paragraphs: [
          {
            en: 'Criterion 1 — Direct Manufacturer vs. Middleman: Many online listings advertise OEM dried fruit without operating drying rooms. Working through brokers slows R&D adjustments, obscures lot origins, and exposes brands to inconsistent moisture across repeat orders. Phuc Loc An Giang operates 8+ insulated closed-loop cold-drying chambers directly at 397 170, Rạch Giá, An Giang—giving brand owners direct scheduling control and consistent golden texture.',
            vi: 'Tiêu chí 1 — Xưởng sản xuất trực tiếp thay vì trung gian thương mại: Nhiều đơn vị nhận gia công trên mạng nhưng không sở hữu hệ thống buồng sấy, dẫn tới phản hồi R&D chậm, khó kiểm soát độ ẩm đồng đều và mập mờ nguồn gốc lô hàng. Phúc Lộc An Giang trực tiếp vận hành hệ thống 8+ buồng sấy lạnh khép kín tại 397 170, Rạch Giá, Tỉnh An Giang, đảm bảo chủ động tiến độ và độ dẻo vàng ổn định giữa mọi đợt hàng.',
          },
          {
            en: 'Criterion 2 — Auditable Food Safety Stack: Request certificate numbers, issuer details, and accreditation scope rather than generic badges. Our plant holds ISO 22000:2018 (No. 10282026CN, issued by SAINCO, accredited by IAF & BoA VICAS 096-FSMS), HACCP critical control systems, FDA export readiness, and Vietnamese product declarations TCBSP 01/PHÚC LỘC AG/2026 (Chili & Salt) and 02/PHÚC LỘC AG/2026 (5% Sugar).',
            vi: 'Tiêu chí 2 — Chứng nhận an toàn thực phẩm có thể tra cứu: Brand nên yêu cầu số hiệu giấy phép, tổ chức cấp và phạm vi công nhận thay vì chỉ xem biểu tượng chung chung. Nhà máy chúng tôi sở hữu chứng nhận ISO 22000:2018 (Số 10282026CN do SAINCO cấp, công nhận IAF & BoA VICAS 096-FSMS), hệ thống HACCP, tiêu chuẩn sẵn sàng xuất khẩu FDA cùng TCBSP 01/PHÚC LỘC AG/2026 (muối ớt) và 02/PHÚC LỘC AG/2026 (5% đường).',
          },
        ],
      },
      {
        heading: {
          en: 'Criteria 3 & 4: Flexible R&D Recipes & Low-Barrier Trial MOQ',
          vi: 'Tiêu Chí 3 & 4: Tùy Biến Công Thức R&D & MOQ Thử Nghiệm Linh Hoạt',
        },
        paragraphs: [
          {
            en: 'Criterion 3 — Multi-Recipe & Cut Flexibility: Consumer preferences shift rapidly across retail, gift sets, and foodservice. An adaptable OEM factory should let you build a full SKU family under one roof: 5% Sugar traditional slices, 100% Pure No-Added-Sugar (sulfite-free option), Chili & Salt with adjustable heat levels, and diced/strip cuts (6–10mm cubes or 4–6mm strips at 12%–16% moisture) for bakery and beverage applications.',
            vi: 'Tiêu chí 3 — Khả năng phát triển đa công thức và quy cách cắt: Một xưởng OEM bài bản giúp thương hiệu mở rộng trọn bộ danh mục ngay trên cùng một dây chuyền: xoài 5% đường truyền thống, xoài 100% nguyên chất không đường (tùy chọn không sulfite), xoài muối ớt tùy chỉnh cấp độ cay và xoài cắt hạt lựu 6–10mm hoặc sợi 4–6mm (độ ẩm 12%–16%) cho ngành bánh và đồ uống.',
          },
          {
            en: 'Criterion 4 — Realistic Entry MOQ with Scaling Path: Locking massive packaging inventory before validating shelf velocity creates unnecessary risk. Our OEM program supports market testing starting from 500 pouches with custom decal labels, then scales seamlessly to 5,000 custom rotogravure-printed pouches (100g–500g) alongside 5kg–10kg bulk cartons (MOQ 100 kg domestic, 500 kg export trial, 1,000 kg export bulk).',
            vi: 'Tiêu chí 4 — MOQ khởi điểm hợp lý và lộ trình mở rộng rõ ràng: Việc đặt trước hàng chục nghìn vỏ túi in trục đồng khi chưa kiểm chứng thị trường tiềm ẩn rủi ro tồn kho lớn. Tại Phúc Lộc An Giang, thương hiệu có thể khởi động nhanh từ 500 túi dán nhãn decal, sau đó nâng cấp lên 5.000 túi in màng ghép trục đồng riêng (100g–500g), song song với dòng thùng sỉ 5kg–10kg (MOQ 100 kg nội địa, 500 kg xuất khẩu thử, 1.000 kg xuất khẩu hàng xá).',
          },
        ],
      },
      {
        heading: {
          en: 'Criterion 5: 304 Stainless Steel Cleanroom & Batch-Level QC',
          vi: 'Tiêu Chí 5: Phòng Sạch Inox 304 & Kiểm Soát Chất Lượng Theo Từng Lô',
        },
        paragraphs: [
          {
            en: 'Because soft-dried mango is consumed straight out of the pouch with zero further cooking, post-drying hygiene is non-negotiable. Audit whether your prospective manufacturer separates raw washing from final packing, equips staff with full hairnets, masks, cleanroom coats, and food-safe gloves, and inspects slices over sanitized 304 stainless steel prep and sorting tables.',
            vi: 'Do xoài sấy dẻo là thực phẩm ăn liền không qua nấu chín lại, vệ sinh sau sấy là tiêu chuẩn sống còn. Khi kiểm xưởng, hãy quan sát xem nhà máy có phân tách khu sơ chế ướt với phòng đóng gói sạch, trang bị đầy đủ mũ trùm, khẩu trang, áo bảo hộ, găng tay thực phẩm và sử dụng bàn inox 304 sát khuẩn ở khâu phân loại hay không.',
          },
          {
            en: 'Consistent batch QC tracks finished moisture (14%–18% for slices; 12%–16% for diced bakery cuts), Brix (54°–68° depending on formula), seal integrity across a 12-month shelf life, and batch-matched COA documentation before goods leave the warehouse.',
            vi: 'Kỷ luật QC từng lô bao gồm kiểm soát độ ẩm (14%–18% cho dạng lát; 12%–16% cho hạt lựu làm bánh), chỉ số Brix (54°–68° tùy công thức), độ kín đường hàn đảm bảo hạn dùng 12 tháng và lập phiếu kiểm nghiệm COA khớp mã lô trước khi xuất xưởng.',
          },
        ],
      },
      {
        heading: {
          en: 'Criterion 6: Mekong Delta Raw Material Proximity',
          vi: 'Tiêu Chí 6: Lợi Thế Gần Vùng Nguyên Liệu Đồng Bằng Sông Cửu Long',
        },
        paragraphs: [
          {
            en: 'Processing mangoes far from the orchard adds heat exposure, bruising, and extra logistics cost before drying even begins. With our registered headquarters at No. 443 Phuoc Loi Hamlet, Thanh Loc Commune, An Giang Province and factory in Rạch Giá, Phuc Loc An Giang sources ripe mangoes directly from surrounding Mekong Delta growing zones—locking in bright golden flesh, clean tropical aroma, and dependable continuity for both domestic seasons and export schedules.',
            vi: 'Vận chuyển xoài tươi đi quá xa trước khi chế biến làm tăng dập nát, giảm độ tươi và đội thêm chi phí logistics đầu vào. Với trụ sở tại Số 443 ấp Phước Lợi, Xã Thạnh Lộc, Tỉnh An Giang và nhà máy tại Rạch Giá, Phúc Lộc An Giang tiếp cận trực tiếp vùng trồng xoài trù phú của ĐBSCL—giữ trọn sắc vàng óng, hương thơm đặc trưng và đảm bảo tính liên tục cho hợp đồng dài hạn.',
          },
        ],
      },
      {
        heading: {
          en: 'Criterion 7: Transparent Factory Tours, Legal Checks & 24-Hour Samples',
          vi: 'Tiêu Chí 7: Minh Bạch Pháp Lý, Tham Quan Nhà Máy & Đối Chiếu Mẫu 24h',
        },
        paragraphs: [
          {
            en: 'Before signing any private-label contract, verify business registration details (PHUC LOC AN GIANG ONE MEMBER CO., LTD — Tax Code 1702360950), schedule an on-site or live video walkthrough of the drying corridor and sorting line, and test physical samples matching the target production batch—not hand-picked showroom pieces.',
            vi: 'Trước khi ký kết hợp đồng gia công OEM, đối tác nên kiểm tra thông tin pháp lý doanh nghiệp (CÔNG TY TNHH MTV PHÚC LỘC AN GIANG — MST 1702360950), đặt lịch tham quan trực tiếp hoặc kiểm xưởng trực tuyến qua video tại khu hành lang buồng sấy và bàn phân loại, đồng thời đánh giá mẫu thực tế đại diện đúng chất lượng lô sản xuất đại trà.',
          },
          {
            en: 'Our team dispatches physical OEM evaluation samples within 24 business hours so you can verify chewiness, Brix profile, spice balance, and packaging finish firsthand. Connect directly with our An Giang factory via email sales@phuclocangiang.com or Hotline / WhatsApp / Zalo at +84 378 763 462 and +84 397 132 572 to book your audit or request a private-label brief.',
            vi: 'Nhà máy gửi mẫu đánh giá OEM thực tế trong vòng 24 giờ làm việc để quý đối tác kiểm chứng độ dẻo, độ ngọt Brix, độ bám gia vị và quy cách túi. Liên hệ trực tiếp nhà máy tại An Giang qua email sales@phuclocangiang.com hoặc Hotline / WhatsApp / Zalo: +84 378 763 462 – +84 397 132 572 để đặt lịch tham quan hoặc gửi yêu cầu gia công nhãn riêng.',
          },
        ],
      },
    ],
  },
  {
    slug: 'no-added-sugar-soft-dried-mango-clean-label-export-guide',
    category: 'quality',
    categoryLabel: { en: 'Clean-Label & Export', vi: 'Nhãn Sạch & Xuất Khẩu' },
    publishedAt: '2026-12-18',
    readTimeMinutes: 6,
    title: {
      en: '100% Pure No-Added-Sugar Soft-Dried Mango: Clean-Label Export Standards & Sourcing Guide',
      vi: 'Xoài Sấy Dẻo 100% Không Đường: Chuẩn Nhãn Sạch Xuất Khẩu',
    },
    excerpt: {
      en: 'How Phuc Loc An Giang crafts single-ingredient 100% pure soft-dried mango without cane sugar, artificial color, or sulfites—meeting clean-label retail demand in Vietnam, the US, EU, Japan, and Korea.',
      vi: 'Tìm hiểu quy trình sản xuất xoài sấy dẻo nguyên chất 100% không đường, không phẩm màu và tùy chọn không sulfite (INS 223) tại Phúc Lộc An Giang phục vụ kênh siêu thị sạch và xuất khẩu Mỹ, EU, Nhật, Hàn.',
    },
    coverImage: '/images/02_Xoai_say_khong_duong/no-sugar-mango-plated.webp',
    coverAlt: {
      en: '100% pure no-added-sugar soft-dried An Giang mango slices plated cleanly',
      vi: 'Những lát xoài sấy dẻo nguyên chất 100% không đường từ vùng trồng An Giang',
    },
    seoKeywords: [
      'xoài sấy dẻo không đường',
      'xoài sấy nguyên chất 100%',
      'xoài sấy dẻo ăn kiêng',
      'no added sugar dried mango Vietnam',
      'clean label dried mango supplier',
      'sulfite free soft dried mango export',
    ],
    relatedProductSlugs: [
      'soft-dried-mango-no-sugar',
      'retail-oem-dried-mango-pouch',
      'wholesale-bulk-dried-mango-carton',
    ],
    keyTakeaways: [
      {
        en: 'Single-ingredient declaration: 100% tree-ripened An Giang mango with 0% refined sugar, 0% sweeteners, and no artificial coloring.',
        vi: 'Bảng thành phần tối giản: 100% xoài tươi chín cây An Giang, 0% đường tinh luyện, không chất tạo ngọt và không phẩm màu.',
      },
      {
        en: 'Natural fruit sugars deliver 54°–60° Brix alongside balanced 14%–17% moisture for a tender, clean bite.',
        vi: 'Độ ngọt tự nhiên đạt 54°–60° Brix kết hợp độ ẩm 14%–17% giúp lát xoài dẻo mềm thanh mát, không gắt cổ.',
      },
      {
        en: 'Sulfite-free (zero INS 223) formulation meets clean-label supermarket standards and strict US, EU, Japanese, and Korean import tolerances.',
        vi: 'Công thức không chất tẩy trắng sulfite (không INS 223) đáp ứng tiêu chuẩn nhãn sạch siêu thị và kiểm dịch Hoa Kỳ, EU, Nhật Bản, Hàn Quốc.',
      },
      {
        en: 'Available in 100g–500g retail zipper pouches or 5kg–10kg vacuum/PE-lined bulk cartons backed by ISO 22000:2018 & HACCP.',
        vi: 'Đáp ứng linh hoạt túi zipper bán lẻ 100g–500g và thùng sỉ 5kg–10kg hút chân không hoặc lót PE đạt chuẩn ISO 22000:2018 & HACCP.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Why Clean-Label No-Added-Sugar Dried Mango Commands Premium Shelf Space',
          vi: 'Vì Sao Xoài Sấy Dẻo 100% Không Đường Dẫn Đầu Phân Khúc Thực Phẩm Sạch',
        },
        paragraphs: [
          {
            en: 'Health-conscious consumers and overseas retail buyers are actively auditing nutrition panels for hidden cane sugar and chemical preservatives. In modern supermarkets, organic grocers, and fitness channels, single-ingredient dried fruits consistently outperform heavily candied snacks on repeat purchase velocity and margin.',
            vi: 'Người tiêu dùng hiện đại và các chuỗi bán lẻ quốc tế ngày càng kiểm tra kỹ bảng thành phần để loại bỏ đường tinh luyện dư thừa và phụ gia hóa học. Tại hệ thống siêu thị, cửa hàng thực phẩm hữu cơ và nhóm khách hàng ăn uống lành mạnh (eat clean), dòng trái cây sấy đơn thành phần luôn đạt tốc độ quay vòng và biên lợi nhuận cao vượt trội.',
          },
          {
            en: 'At PHUC LOC AN GIANG ONE MEMBER CO., LTD, our 100% Pure Soft-Dried Mango relies exclusively on natural fruit fructose concentrated during slow cold dehydration. Instead of masking unripe fruit with sugar syrup, our team harvests only mature An Giang orchard mangoes with verified natural Brix before slicing and drying.',
            vi: 'Tại Công ty TNHH MTV Phúc Lộc An Giang, dòng Xoài Sấy Dẻo Nguyên Chất 100% Không Đường giữ độ ngọt hoàn toàn từ đường trái cây tự nhiên được cô đọng qua quá trình sấy lạnh chậm. Thay vì dùng nước đường để bù độ ngọt cho trái non, đội ngũ thu mua chỉ chọn những lô xoài An Giang đủ độ già chín sinh lý ngay tại vườn trước khi đưa vào sơ chế.',
          },
        ],
      },
      {
        heading: {
          en: 'Manufacturing Discipline: Moisture 14%–17%, Brix 54°–60° & Zero Sulfites',
          vi: 'Kỷ Luật Kỹ Thuật: Độ Ẩm 14%–17%, Brix 54°–60° & Không Sulfite',
        },
        paragraphs: [
          {
            en: 'Removing added sugar leaves zero margin for sloppy drying parameters. Inside our 8+ closed-loop cold-drying chambers, gentle dehumidified air brings finished moisture down to 14%–17%—preventing surface crystallization while protecting the warm amber-gold color and tropical aroma without bleaching agents.',
            vi: 'Khi không có đường và chất bảo quản hỗ trợ, mọi sai số nhiệt độ trong buồng sấy đều ảnh hưởng trực tiếp tới màu sắc và hạn dùng. Bên trong hệ thống 8+ buồng sấy lạnh khép kín, luồng khí tách ẩm ở nhiệt độ thấp đưa độ ẩm về ngưỡng 14%–17%, giữ trọn sắc vàng hổ phách tự nhiên và hương xoài chín mà không cần dùng sulfite (INS 223).',
          },
          {
            en: 'Finished slices achieve 54°–60° natural Brix, offering bright mango tang balanced by subtle sweetness—ideal for children, clean-eating shoppers, and overseas buyers demanding non-GMO, preservative-free fruit snacks.',
            vi: 'Thành phẩm đạt 54°–60° Brix tự nhiên, mang vị chua thanh xen lẫn hậu ngọt dịu đặc trưng của xoài chín miền Tây—rất phù hợp cho trẻ em, người ăn kiêng đường và các nhà nhập khẩu yêu cầu nhãn sạch không phụ gia.',
          },
        ],
      },
      {
        heading: {
          en: 'Packaging Protection & Shelf-Life Preservation for Natural Unsweetened Fruit',
          vi: 'Giải Pháp Bao Bì Bảo Toàn Chất Lượng Suốt 12 Tháng Không Chất Bảo Quản',
        },
        paragraphs: [
          {
            en: 'Because no-added-sugar mango retains natural fruit acidity without sugar-based preservation, moisture barrier integrity is essential. Retail runs use high-barrier laminated zipper pouches (100g, 150g, 250g, 500g), while bulk distributors choose 5kg or 10kg master cartons equipped with food-grade PE liners or vacuum-sealed inner pouches.',
            vi: 'Do không sử dụng đường làm chất bảo quản tự nhiên, khả năng cản ẩm và cản oxy của bao bì đóng vai trò then chốt. Với hàng bán lẻ, nhà máy dùng túi màng ghép zipper cản ẩm cao (100g, 150g, 250g, 500g); còn với khách sỉ và xuất khẩu, thùng 5kg/10kg được lót túi PE thực phẩm hoặc hút chân không để duy trì hạn sử dụng 12 tháng khi bảo quản dưới 24°C.',
          },
        ],
      },
      {
        heading: {
          en: 'MOQs, Batch Traceability & Ready Export Paperwork',
          vi: 'MOQ Linh Hoạt, Truy Xuất Mã Lô & Bộ Chứng Từ Nhập Khẩu Quốc Tế',
        },
        paragraphs: [
          {
            en: 'Buyers can order our 100% Pure No-Added-Sugar line from 100 kg for Vietnam domestic distribution or 500 kg for trial export lots, backed by ISO 22000:2018 (No. 10282026CN, IAF & BoA VICAS 096-FSMS), HACCP controls, batch COAs, C/O, Phytosanitary Certificates, and FDA export readiness.',
            vi: 'Đối tác có thể đặt dòng Xoài Sấy Dẻo Nguyên Chất 100% Không Đường với MOQ từ 100 kg nội địa hoặc 500 kg cho đơn thử nghiệm xuất khẩu. Mỗi lô hàng đều đi kèm năng lực chứng nhận ISO 22000:2018 (số 10282026CN, công nhận IAF & BoA VICAS 096-FSMS), HACCP, phiếu kiểm nghiệm COA theo mã lô, C/O, Kiểm dịch thực vật và hồ sơ chuẩn xuất khẩu FDA.',
          },
        ],
      },
    ],
  },
  {
    slug: 'chili-salt-soft-dried-mango-wholesale-retail-snacking-trend',
    category: 'sourcing',
    categoryLabel: { en: 'Retail Snack & Wholesale', vi: 'Ăn Vặt & Nguồn Sỉ' },
    publishedAt: '2026-12-18',
    readTimeMinutes: 5,
    title: {
      en: 'Chili & Salt Soft-Dried Mango Wholesale Guide: Fast-Turning Retail Snack SKU from An Giang',
      vi: 'Xoài Sấy Dẻo Muối Ớt Giá Sỉ Cho Đại Lý & Chuỗi Bán Lẻ',
    },
    excerpt: {
      en: 'Why tangy-sweet chili & salt soft-dried mango drives high repeat velocity in convenience stores, duty-free gift shops, and online retail—complete with TCBSP 01 specs and OEM spice customization.',
      vi: 'Phân tích lý do xoài sấy dẻo muối ớt luôn đứng đầu doanh số bán lẻ ăn vặt tại cửa hàng tiện lợi, điểm bán đặc sản và TMĐT — kèm thông số TCBSP số 01/PHÚC LỘC AG/2026 và tùy chỉnh độ cay.',
    },
    coverImage: '/images/03_Xoai_say_muoi_ot/xoai-say-muoi-ot_2026-12-01.webp',
    coverAlt: {
      en: 'Tangy chili and sea salt coated soft-dried An Giang mango strips at Phuc Loc factory',
      vi: 'Thanh xoài sấy dẻo muối ớt chua ngọt áo muối biển và ớt đỏ tự nhiên tại xưởng Phúc Lộc An Giang',
    },
    seoKeywords: [
      'xoài sấy muối ớt giá sỉ',
      'nguồn sỉ xoài sấy dẻo muối ớt',
      'xoài sấy muối ớt An Giang',
      'chili salt dried mango wholesale',
      'spicy dried mango Vietnam OEM',
      'TCBSP xoài sấy muối ớt',
    ],
    relatedProductSlugs: [
      'chili-salt-soft-dried-mango',
      'soft-dried-mango-low-sugar',
      'retail-oem-dried-mango-pouch',
    ],
    keyTakeaways: [
      {
        en: 'Full Vietnam regulatory readiness with Product Declaration TCBSP 01/PHÚC LỘC AG/2026 and batch nutrition verification.',
        vi: 'Đã hoàn tất hồ sơ Tự công bố sản phẩm TCBSP số 01/PHÚC LỘC AG/2026 cùng bảng giá trị dinh dưỡng trên 100g rõ ràng.',
      },
      {
        en: 'Clean, dry-coated finish prevents sticky clumping inside transparent retail pouches, kraft bags, or gift jars.',
        vi: 'Kỹ thuật áo gia vị ráo bề mặt giúp thanh xoài không chảy nước hay bết dính khi đóng túi trong suốt, túi kraft hoặc hũ quà.',
      },
      {
        en: 'Adjustable chili heat tiers (Mild / Standard / Extra Spicy) let distributors tailor flavor to Southern, Northern, or overseas tastes.',
        vi: 'Tùy chỉnh linh hoạt 3 mức cay (Ít cay / Tiêu chuẩn / Cay nồng) theo khẩu vị từng vùng miền và thị trường xuất khẩu.',
      },
      {
        en: 'Available from 100 kg domestic wholesale or packaged under OEM private labels from 500 decal pouches.',
        vi: 'Cung ứng sỉ nội địa từ 100 kg (thùng 5kg/10kg lót 2 lớp túi PE) hoặc đóng túi bán lẻ OEM từ 500 túi.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Sweet-Tangy-Spicy Appeal: The High-Velocity Snack Advantage',
          vi: 'Sức Hút Chua – Ngọt – Mặn – Cay Tạo Tỷ Lệ Mua Lại Cao Trên Kệ Hàng',
        },
        paragraphs: [
          {
            en: 'While plain dried mango satisfies health-focused shoppers, Chili & Salt Soft-Dried Mango taps directly into Southeast Asia’s biggest snacking impulse trigger: bright sweet-tart mango paired with fine sea salt and aromatic red chili. Convenience stores, specialty gift hubs, cinema concessions, and e-commerce live-sellers consistently report faster shelf turnover and multi-pack basket sizes on this SKU.',
            vi: 'Nếu xoài sấy không đường chinh phục nhóm khách hàng ăn sạch, thì Xoài Sấy Dẻo Muối Ớt đánh trúng gu ăn vặt phổ biến nhất tại Việt Nam và châu Á: vị xoài chua ngọt hòa quyện cùng muối biển mịn và ớt đỏ thơm cay. Nhờ hương vị dễ gây nghiện, các cửa hàng tiện lợi, điểm bán đặc sản du lịch và kênh thương mại điện tử luôn ghi nhận tốc độ chốt đơn và tỷ lệ mua lại rất cao ở mã hàng này.',
          },
          {
            en: 'At Phuc Loc An Giang, we craft this line from 93.1% fresh An Giang mango balanced with 4.67% refined sugar and 2% natural sea salt and chili blend, sliced into uniform consumer-friendly strips or medium pieces.',
            vi: 'Tại Phúc Lộc An Giang, sản phẩm được phối trộn từ 93,1% xoài tươi An Giang, 4,67% đường tinh luyện cùng 2% muối biển và ớt tự nhiên, cắt dạng thanh dài hoặc lát vừa đồng đều để dễ thưởng thức.',
          },
        ],
      },
      {
        heading: {
          en: 'Preventing Clumping & Moisture Migration in Seasoned Dried Fruit',
          vi: 'Bí Quyết Xử Lý Bề Mặt Ráo Tay, Không Chảy Nước Khi Đóng Túi',
        },
        paragraphs: [
          {
            en: 'One common headache buyers encounter with low-grade seasoned dried fruit is salt weeping moisture in humid retail climates, turning bags sticky within weeks. Our closed-loop cold-drying schedule stabilizes core moisture at 15%–18% and 60°–66° Brix before applying fine milled sea salt and dried chili evenly, keeping each strip supple inside yet cleanly dry to the touch.',
            vi: 'Vấn đề thường gặp ở xoài muối ớt gia công thủ công là muối hút ẩm gây chảy nước, làm thanh xoài nhớt và vón cục sau vài tuần trưng bày. Nhờ buồng sấy lạnh kiểm soát độ ẩm lõi về mức 15%–18% (60°–66° Brix) trước khi áo muối ớt mịn đồng đều, thành phẩm của Phúc Lộc An Giang luôn giữ bề mặt ráo tay, bắt mắt trong túi trong suốt suốt 12 tháng.',
          },
        ],
      },
      {
        heading: {
          en: 'Standardized TCBSP Specs, Nutrition & Custom Heat Profiles',
          vi: 'Thông Số TCBSP Đầy Đủ & Tùy Chỉnh Cấp Độ Cay Theo Kênh Phân Phối',
        },
        paragraphs: [
          {
            en: 'Our Chili & Salt line carries verified nutrition metrics per 100g (321 kcal, 1.29g protein, 78.6g carbohydrate, 0.21g fat, 206mg sodium) under TCBSP 01/PHÚC LỘC AG/2026—making supermarket onboarding and food safety audits fast and transparent.',
            vi: 'Sản phẩm đã công bố đầy đủ chỉ tiêu dinh dưỡng trên 100g (321 kcal, Đạm 1,29g, Carbohydrate 78,6g, Béo 0,21g, Natri 206mg) theo hồ sơ TCBSP 01/PHÚC LỘC AG/2026, giúp đại lý và siêu thị đưa hàng lên kệ nhanh chóng.',
          },
          {
            en: 'For bulk wholesale or OEM partners, our kitchen team adjusts chili intensity (Mild for international gift shoppers, Standard for nationwide retail, or Extra Spicy for young snacking segments) and supplies double-PE lined 5kg/10kg cartons alongside 100g–1kg retail pouches.',
            vi: 'Nhà máy cũng nhận điều chỉnh độ cay (Ít cay cho khách quốc tế, Tiêu chuẩn cho bán lẻ toàn quốc hoặc Cay nồng cho kênh ăn vặt giới trẻ), giao hàng dạng thùng sỉ 5kg/10kg lót 2 lớp túi PE hoặc túi bán lẻ 100g–1kg.',
          },
        ],
      },
    ],
  },
  {
    slug: 'diced-and-strips-dried-mango-bakery-granola-fb-ingredient',
    category: 'production',
    categoryLabel: { en: 'Bakery & F&B Supply', vi: 'Nguyên Liệu Bánh & F&B' },
    publishedAt: '2026-12-18',
    readTimeMinutes: 5,
    title: {
      en: 'Precision Diced & Strip Soft-Dried Mango (12%–16% Moisture) for Bakeries, Granola & F&B Chains',
      vi: 'Xoài Sấy Hạt Lựu & Sợi (12%–16%): Nguyên Liệu Bánh & F&B',
    },
    excerpt: {
      en: 'Why commercial bakeries, granola brands, ice cream makers, and specialty tea chains source calibrated 6–10mm diced mango cubes and 4–6mm strips directly from our An Giang plant.',
      vi: 'Giải pháp nguyên liệu xoài sấy cắt hạt lựu 6–10mm và cắt sợi 4–6mm chuẩn độ ẩm 12%–16%, không hao hụt sơ chế cho xưởng bánh, sản xuất granola, kem, sữa chua và chuỗi trà trái cây.',
    },
    coverImage: '/images/01_Xoai_say_deo_5_duong/site_dried-mango-closeup.webp',
    coverAlt: {
      en: 'Precision-cut golden dried mango calibrated for commercial bakery, granola, and beverage applications',
      vi: 'Xoài sấy dẻo An Giang vàng óng chuẩn kích thước phục vụ làm bánh, ngũ cốc granola và pha chế F&B',
    },
    seoKeywords: [
      'xoài sấy cắt hạt lựu',
      'xoài sấy làm bánh granola',
      'nguyên liệu xoài sấy F&B',
      'diced dried mango bakery Vietnam',
      'dried mango cubes for granola',
      'foodservice dried mango bulk',
    ],
    relatedProductSlugs: [
      'diced-dried-mango-foodservice',
      'wholesale-bulk-dried-mango-carton',
      'soft-dried-mango-no-sugar',
    ],
    keyTakeaways: [
      {
        en: 'Exact uniform sizing: 6x6mm, 8x8mm, and 10x10mm mango cubes or 4–6mm narrow strips ready straight from the liner.',
        vi: 'Kích thước cắt đồng nhất: hạt lựu 6x6mm, 8x8mm, 10x10mm hoặc sợi mảnh 4–6mm dùng ngay không cần cắt lại.',
      },
      {
        en: 'Calibrated lower moisture (12%–16%) prevents soggy cereal clusters and keeps chocolate or cookie dough inclusions stable.',
        vi: 'Độ ẩm tối ưu thấp hơn hàng ăn liền (12%–16%) giúp ngũ cốc granola, thanh năng lượng và bánh quy không bị ỉu.',
      },
      {
        en: 'Available in 0% no-added-sugar or light 5% sugar recipes to fit bakery nutrition targets.',
        vi: 'Tùy chọn công thức 0% không đường hoặc 5% đường ít ngọt phù hợp bài toán dinh dưỡng của từng xưởng.',
      },
      {
        en: 'Packed in 5kg/10kg food-grade PE-lined cartons or 250g/500g kitchen pouches starting from 100 kg domestic MOQ.',
        vi: 'Đóng thùng sỉ 5kg/10kg lót PE hoặc túi bếp 250g/500g với MOQ chỉ từ 100 kg cho đối tác F&B nội địa.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Eliminating Prep Labor & Sizing Inconsistency on Commercial Floors',
          vi: 'Loại Bỏ Nhân Công Cắt Tay & Hao Hụt Nguyên Liệu Tại Bếp Trung Tâm',
        },
        paragraphs: [
          {
            en: 'For central kitchens, artisan bakeries, and industrial snack makers, hand-dicing whole sticky dried mango slices wastes skilled labor and creates uneven piece weights that jam automated depositors. Ordering factory-calibrated diced cubes and narrow strips turns dried mango into a pour-ready ingredient.',
            vi: 'Tại các bếp bánh trung tâm, xưởng làm thanh hạt và nhà máy thực phẩm, việc cắt thủ công từ lát xoài nguyên vừa tốn nhân công, dễ dính dao kéo vừa khiến kích thước hạt không đều khi trộn máy. Đặt hàng xoài cắt hạt lựu hoặc sợi chuẩn hóa ngay tại xưởng giúp quy trình sản xuất gọn sạch và định lượng chuẩn xác từng mẻ.',
          },
          {
            en: 'Phuc Loc An Giang offers 6x6mm, 8x8mm, and 10x10mm cubes alongside 4–6mm strips cut cleanly on stainless food-grade equipment—delivering consistent fruit dispersion in every muffin, panettone, yogurt cup, or granola pouch.',
            vi: 'Phúc Lộc An Giang cung ứng các quy cách hạt lựu 6x6mm, 8x8mm, 10x10mm và sợi mảnh 4–6mm trên thiết bị inox 304 chuẩn thực phẩm, đảm bảo từng lát bánh mì hoa cúc, granola hay ly sữa chua đều có lượng thịt xoài phân bố đồng đều.',
          },
        ],
      },
      {
        heading: {
          en: 'Why 12%–16% Moisture Matters for Granola, Chocolate & Baking Heat',
          vi: 'Tầm Quan Trọng Của Độ Ẩm 12%–16% Trong Granola, Sô-cô-la & Nướng Bánh',
        },
        paragraphs: [
          {
            en: 'Standard snacking dried mango sits at 14%–18% moisture for soft chewiness. However, when mixed with toasted oats or enrobed in chocolate, excess moisture slowly migrates into crispy grains. We run a dedicated drying curve for our Bakery & F&B SKU to lock moisture between 12% and 16% at 55°–65° Brix.',
            vi: 'Xoài ăn liền thông thường có độ ẩm 14%–18% để đạt độ dẻo mềm cao nhất, nhưng khi trộn chung với yến mạch nướng giòn hay phủ sô-cô-la, lượng ẩm thừa có thể truyền ngược làm hạt ngũ cốc nhanh ỉu. Dòng nguyên liệu F&B của chúng tôi được hiệu chỉnh chu trình sấy riêng về mức 12%–16% (55°–65° Brix) để giữ độ giòn tổng thể của hỗn hợp khô.',
          },
          {
            en: 'In baked doughs and cold-steeped fruit teas, cold-dried cubes rehydrate evenly without turning mushy or releasing artificial dye.',
            vi: 'Trong công thức nướng bánh và ủ trà trái cây, xoài hạt lựu sấy lạnh ngậm ẩm tự nhiên, giữ màu vàng tươi và hương xoài thật mà không bị nát hay phai phẩm màu.',
          },
        ],
      },
      {
        heading: {
          en: 'Foodservice Packaging Formats, Storage & Direct Supply Terms',
          vi: 'Quy Cách Đóng Gói Tiện Dụng Cho Bếp & Xưởng Sản Xuất',
        },
        paragraphs: [
          {
            en: 'Industrial buyers commonly specify 5kg or 10kg PE-lined master cartons, while multi-branch bakery and beverage chains often opt for 250g or 500g resealable pouches so baristas and pastry chefs can open fresh portions daily (recommended consumption within 14 days after breaking the inner seal). Domestic F&B orders begin at just 100 kg, with export orders from 500 kg.',
            vi: 'Các xưởng sản xuất thường chọn thùng sỉ 5kg hoặc 10kg lót túi PE thực phẩm, trong khi chuỗi trà sữa và tiệm bánh nhiều chi nhánh ưa chuộng túi 250g hoặc 500g để chia định lượng theo ca làm việc (khuyên dùng hết trong 14 ngày sau khi mở túi lót). Đơn F&B nội địa hỗ trợ từ 100 kg và xuất khẩu từ 500 kg.',
          },
        ],
      },
    ],
  },
  {
    slug: 'an-giang-soft-dried-mango-corporate-gifts-tet-oem-boxes',
    category: 'packaging',
    categoryLabel: { en: 'Corporate Gifts & OEM', vi: 'Quà Tặng & Bao Bì OEM' },
    publishedAt: '2026-12-18',
    readTimeMinutes: 5,
    title: {
      en: 'An Giang Soft-Dried Mango for Corporate Gifts & Tet Hampers: Custom OEM Boxes & VAT Support',
      vi: 'Xoài Sấy Dẻo Quà Tết & Quà Doanh Nghiệp: Hộp OEM, VAT',
    },
    excerpt: {
      en: 'How businesses, travel retailers, and gift curators source golden An Giang soft-dried mango in flower jars, stand-up zipper pouches, and branded Tet gift hampers directly from our plant.',
      vi: 'Giải pháp đặt quà biếu doanh nghiệp, giỏ quà Tết và đặc sản An Giang tận xưởng Phúc Lộc: hũ hoa hồng sang trọng, túi zipper, hộp quà in logo riêng từ 500 phần kèm hóa đơn VAT và TCBSP.',
    },
    coverImage: '/images/retail-mango-rose-jar.webp',
    coverAlt: {
      en: 'Clear flower-shaped retail jar filled with golden soft-dried mango slices for gifting',
      vi: 'Hũ hoa trong suốt xếp đầy xoài sấy dẻo An Giang vàng óng phục vụ quà biếu doanh nghiệp và bán lẻ',
    },
    seoKeywords: [
      'xoài sấy dẻo quà tặng doanh nghiệp',
      'quà Tết xoài sấy dẻo An Giang',
      'gia công hộp quà trái cây sấy',
      'corporate gift dried mango Vietnam',
      'OEM gift box dried mango',
      'hoa hồng xoài sấy dẻo',
    ],
    relatedProductSlugs: [
      'retail-oem-dried-mango-pouch',
      'soft-dried-mango-low-sugar',
      'chili-salt-soft-dried-mango',
    ],
    keyTakeaways: [
      {
        en: 'Multiple presentation formats: golden mango-rose clear jars, craft/laminated zipper pouches (100g–500g), and branded gift cartons.',
        vi: 'Đa dạng quy cách sang trọng: hũ hoa trong suốt, túi kraft/zipper cửa sổ (100g–500g) và hộp quà thiết kế theo bộ nhận diện doanh nghiệp.',
      },
      {
        en: 'Turnkey flavor pairing: combine Traditional 5% Sugar, 100% No Added Sugar, and Chili & Salt in one corporate hamper.',
        vi: 'Dễ dàng phối set 3 vị bán chạy nhất (5% Đường Truyền Thống, 100% Không Đường và Muối Ớt) trong cùng một hộp quà.',
      },
      {
        en: 'Low custom branding entry from 500 units via decal labeling or 5,000 units for custom-printed film packaging.',
        vi: 'Hỗ trợ in/dán thương hiệu doanh nghiệp chỉ từ 500 đơn vị (decal) hoặc từ 5.000 túi in trục đồng riêng.',
      },
      {
        en: 'Full corporate compliance: VAT invoices, ISO 22000:2018 quality records, and published TCBSP 01 & 02 certificates.',
        vi: 'Đầy đủ chứng từ cho doanh nghiệp: xuất hóa đơn VAT, hồ sơ ISO 22000:2018 và bản Tự công bố sản phẩm (TCBSP) hợp lệ.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Golden Dried Fruit: A Meaningful, Healthy Alternative in Corporate & Tet Gifting',
          vi: 'Xu Hướng Quà Biếu Nông Sản Sạch Thay Thế Bánh Kẹo Ngọt Nhiều Đường',
        },
        paragraphs: [
          {
            en: 'Corporate procurement teams, banks, hospitality brands, and local specialty stores increasingly prefer wholesome, regionally crafted gifts over generic imported biscuits. Naturally golden cold-dried mango from An Giang carries both vibrant auspicious color for Tet gifting and genuine Mekong Delta origin.',
            vi: 'Bộ phận thu mua doanh nghiệp, ngân hàng, khách sạn và cửa hàng đặc sản ngày càng ưu tiên các dòng quà tặng nông sản tốt cho sức khỏe thay cho bánh kẹo công nghiệp truyền thống. Những lát xoài sấy dẻo An Giang sắc vàng rực rỡ không chỉ mang ý nghĩa sung túc dịp lễ Tết mà còn ghi điểm nhờ nguồn gốc đặc sản miền Tây rõ ràng.',
          },
          {
            en: 'Whether arranged into delicate mango-rose clear jars for luxury hampers or sealed into matte stand-up zipper pouches, our cold-dried slices maintain vivid natural color without artificial dyes or heavy syrups.',
            vi: 'Khi được xếp hoa khéo léo trong hũ trong suốt hoặc đóng túi zipper cửa sổ tinh tế, thành phẩm giữ màu vàng tươi tự nhiên suốt 12 tháng mà không dùng phẩm màu tổng hợp.',
          },
        ],
      },
      {
        heading: {
          en: 'Balancing Flavor Profiles Across Recipients',
          vi: 'Gợi Ý Phối Set 3 Hương Vị Phù Hợp Mọi Đối Tượng Khách Hàng',
        },
        paragraphs: [
          {
            en: 'Corporate gift lists include diverse age groups and dietary habits. Many gift partners order a curated trio from our single factory line: 5% Sugar Traditional Slices for classic family enjoyment, 100% No Added Sugar for health-conscious executives and elders, and Chili & Salt strips for younger teams.',
            vi: 'Danh sách nhận quà của doanh nghiệp thường trải rộng nhiều độ tuổi và khẩu vị. Nhiều đối tác lựa chọn bộ 3 hương vị đồng bộ từ cùng một xưởng Phúc Lộc An Giang: Xoài 5% Đường Truyền Thống cho gia đình, Xoài Nguyên Chất 100% Không Đường cho người lớn tuổi và khách ăn kiêng, cùng Xoài Muối Ớt kích thích vị giác cho nhân sự trẻ.',
          },
        ],
      },
      {
        heading: {
          en: 'Custom Branding Options, Lead Times & Complete Tax Paperwork',
          vi: 'Quy Trình Đặt In Logo Doanh Nghiệp, Tiến Độ & Chứng Từ Kế Toán',
        },
        paragraphs: [
          {
            en: 'For seasonal corporate orders or year-round tourist gift shops, our OEM line accommodates custom sticker labels starting from 500 packs—keeping lead times fast and tooling costs near zero. High-volume retail partners can upgrade to custom rotogravure laminated pouches from 5,000 units.',
            vi: 'Với các đơn quà tặng doanh nghiệp theo mùa vụ hoặc điểm bán quà đặc sản quanh năm, phương án dán nhãn decal thương hiệu riêng áp dụng từ chỉ 500 túi giúp triển khai nhanh và tối ưu chi phí khuôn in. Đối tác phân phối sản lượng lớn có thể nâng cấp lên túi màng ghép in riêng từ 5.000 túi.',
          },
          {
            en: 'Every corporate contract is issued directly by PHUC LOC AN GIANG ONE MEMBER CO., LTD (Tax Code: 1702360950) with formal VAT invoices, batch COA/TCBSP food safety files upon request, and scheduled multi-point delivery across Vietnam.',
            vi: 'Mọi đơn hàng doanh nghiệp đều được ký kết và xuất hóa đơn VAT trực tiếp từ Công ty TNHH MTV Phúc Lộc An Giang (MST: 1702360950), cung cấp đủ hồ sơ TCBSP/ISO 22000 và hỗ trợ giao hàng đúng tiến độ trên toàn quốc.',
          },
        ],
      },
    ],
  },
  {
    slug: 'wholesale-soft-dried-mango-an-giang-factory-direct-supply',
    category: 'sourcing',
    categoryLabel: { en: 'Wholesale & Supply', vi: 'Nguồn Sỉ Nhà Máy' },
    publishedAt: '2026-12-17',
    readTimeMinutes: 6,
    title: {
      en: 'Factory-Direct Wholesale Soft-Dried Mango from An Giang: 5kg–10kg Bulk Cartons & Pricing Guide',
      vi: 'Nguồn Sỉ Xoài Sấy Dẻo Tận Xưởng: Thùng 5kg–10kg & Đại Lý',
    },
    excerpt: {
      en: 'A practical B2B sourcing guide to ordering wholesale soft-dried mango directly from our An Giang plant—covering bulk carton specs, moisture and Brix targets, MOQs, and shipping terms.',
      vi: 'Hướng dẫn chi tiết dành cho đại lý, nhà phân phối và xưởng F&B khi nhập sỉ xoài sấy dẻo trực tiếp tại nhà máy Phúc Lộc An Giang: quy cách thùng 5kg–10kg, độ ẩm, độ Brix, MOQ và điều kiện giao nhận.',
    },
    coverImage: '/images/bulk-carton-mango-stacked-01.webp',
    coverAlt: {
      en: 'Stacked golden soft-dried mango slices inside food-grade PE-lined bulk carton at Phuc Loc An Giang',
      vi: 'Xoài sấy dẻo vàng óng xếp lớp trong thùng sỉ lót túi PE thực phẩm tại nhà máy Phúc Lộc An Giang',
    },
    seoKeywords: [
      'xoài sấy dẻo giá sỉ',
      'nguồn sỉ xoài sấy dẻo An Giang',
      'xoài sấy dẻo thùng 5kg 10kg',
      'nhà máy xoài sấy dẻo',
      'wholesale soft-dried mango Vietnam',
      'bulk dried mango 10kg carton',
      'factory direct dried mango supplier',
    ],
    relatedProductSlugs: [
      'wholesale-bulk-dried-mango-carton',
      'soft-dried-mango-low-sugar',
      'diced-dried-mango-foodservice',
    ],
    keyTakeaways: [
      {
        en: 'Sourcing directly from our Rach Gia, An Giang cold-drying plant eliminates trader markups and keeps farm-to-dryer transit to just hours.',
        vi: 'Nhập hàng trực tiếp tại xưởng sấy lạnh Rạch Giá, An Giang giúp loại bỏ khâu trung gian và đảm bảo xoài tươi vào chuyền chỉ sau vài giờ thu hoạch.',
      },
      {
        en: 'Standardized 5kg and 10kg 5-ply cartons lined with food-grade PE or vacuum bags protect 14%–18% moisture stability for 12 months.',
        vi: 'Thùng carton 5 lớp chuẩn 5kg và 10kg lót túi PE thực phẩm hoặc hút chân không giúp giữ ổn định độ ẩm 14%–18% suốt 12 tháng.',
      },
      {
        en: 'Flexible MOQs start from 100 kg for domestic wholesale and 500–1,000 kg for export trial shipments.',
        vi: 'MOQ linh hoạt từ 100 kg cho đơn sỉ nội địa và 500–1.000 kg cho lô hàng thử nghiệm xuất khẩu.',
      },
      {
        en: 'Four core formulations cover every B2B buyer segment: 5% Sugar, 100% No Added Sugar, Chili & Salt, and Diced/Strips for F&B.',
        vi: 'Đầy đủ 4 dòng sản phẩm chủ lực cho mọi kênh B2B: Ít Đường 5%, Không Đường 100%, Muối Ớt và Cắt Hạt Lựu/Sợi cho ngành bánh & F&B.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Why Factory-Direct Sourcing in An Giang Protects Margin and Freshness',
          vi: 'Vì Sao Nhập Sỉ Trực Tiếp Tại Nhà Máy An Giang Tối Ưu Biên Lợi Nhuận & Độ Tươi',
        },
        paragraphs: [
          {
            en: 'For wholesale distributors, supermarket chains, and food manufacturers, buying soft-dried mango through multi-tier brokers often results in higher landed costs, mixed harvest lots, and inconsistent slice color. Sourcing directly from PHUC LOC AN GIANG ONE MEMBER CO., LTD—located in the heart of the Mekong Delta raw material belt—gives buyers direct access to newly dried batches with full lot traceability.',
            vi: 'Đối với đại lý phân phối, chuỗi siêu thị và xưởng sản xuất thực phẩm, việc lấy hàng qua nhiều tầng thương lái thường làm đội giá vốn, lẫn lộn nhiều mẻ sấy cũ mới và thiếu ổn định về màu sắc. Khi làm việc trực tiếp với Công ty TNHH MTV Phúc Lộc An Giang ngay tại vùng nguyên liệu ĐBSCL, đối tác luôn nhận được lô hàng mới xuất buồng sấy cùng hồ sơ truy xuất rõ ràng.',
          },
          {
            en: 'Because fresh mangoes move from partner orchards directly to our covered staging area in Rach Gia within hours of picking, our 8+ cold-drying chambers process fruit at peak natural aroma. Shorter farm-to-factory lead time also enables stable year-round supply contracts and predictable seasonal pricing.',
            vi: 'Nhờ quãng đường từ vườn liên kết về khu tiếp nhận tại Rạch Giá chỉ tính bằng giờ, hệ thống 8+ buồng sấy lạnh của nhà máy luôn xử lý được trái xoài ở độ chín và hương thơm tốt nhất. Chủ động vùng nguyên liệu tại chỗ cũng giúp chúng tôi giữ nguồn cung ổn định quanh năm và báo giá theo sản lượng rõ ràng cho đại lý.',
          },
        ],
      },
      {
        heading: {
          en: 'Core Wholesale Formulations & Technical Specifications',
          vi: 'Các Dòng Xoài Sấy Dẻo Bán Sỉ & Thông Số Kỹ Thuật Tiêu Chuẩn',
        },
        paragraphs: [
          {
            en: 'Our catalog is structured around four proven B2B lines: Traditional 5% Sugar Soft-Dried Mango (TCBSP 02/PHÚC LỘC AG/2026, 62°–68° Brix), 100% Pure No-Added-Sugar Soft-Dried Mango (54°–60° Brix, clean-label export favorite), Chili & Salt Soft-Dried Mango (TCBSP 01/PHÚC LỘC AG/2026, 60°–66° Brix), and Precision Diced (6–10mm) or Narrow Strips (4–6mm) calibrated at 12%–16% moisture for bakeries, granola, and beverage chains.',
            vi: 'Danh mục sỉ tại xưởng gồm 4 dòng chủ lực đã chuẩn hóa thông số: Xoài Sấy Dẻo 5% Đường Truyền Thống (TCBSP 02/PHÚC LỘC AG/2026, 62°–68° Brix), Xoài Sấy Dẻo Nguyên Chất 100% Không Đường (54°–60° Brix, chuẩn nhãn sạch xuất khẩu), Xoài Sấy Dẻo Muối Ớt (TCBSP 01/PHÚC LỘC AG/2026, 60°–66° Brix) và Xoài Cắt Hạt Lựu (6–10mm) / Cắt Sợi (4–6mm) với độ ẩm 12%–16% chuyên cho làm bánh, granola và chuỗi đồ uống.',
          },
          {
            en: 'Standard soft-dried cheek slices are dehydrated gently to 14%–18% moisture, achieving a pliable, non-sticky bite and bright golden appearance without artificial dyes. Every formulation delivers a 12-month shelf life when kept in sealed barrier packs below 25°C, with sulfite-free recipes available on request.',
            vi: 'Các lát má xoài dẻo tiêu chuẩn được tách ẩm lạnh về mức 14%–18%, tạo độ mềm dẻo vừa phải, không bết tay và giữ màu vàng tự nhiên không phẩm màu. Tất cả các dòng đều có hạn sử dụng 12 tháng trong bao bì kín dưới 25°C, đồng thời nhà máy nhận sản xuất công thức không sulfite theo yêu cầu riêng của từng thị trường.',
          },
        ],
      },
      {
        heading: {
          en: 'Bulk Carton Formats (5kg / 10kg) & Flexible MOQ Policies',
          vi: 'Quy Cách Thùng Sỉ 5kg / 10kg & Chính Sách Số Lượng Tối Thiểu (MOQ)',
        },
        paragraphs: [
          {
            en: 'Wholesalers and repackers typically select our 5kg or 10kg net 5-ply master cartons lined with double food-grade PE bags or vacuum pouches (such as 2 x 5kg or 1 x 10kg inner packs). This heavy-duty packing prevents moisture pickup and crushing during inter-provincial freight, LCL consolidation, or full 20ft/40ft container loading.',
            vi: 'Đa số đại lý sỉ và đơn vị đóng gói lại lựa chọn thùng carton 5 lớp trọng lượng tịnh 5kg hoặc 10kg, bên trong lót 2 lớp túi PE thực phẩm hoặc đóng hút chân không (quy cách 2 túi 5kg hoặc 1 túi 10kg). Kết cấu thùng chịu lực giúp chống ẩm, chống móp méo khi đi chành xe toàn quốc, hàng lẻ LCL hay đóng nguyên container 20ft/40ft.',
          },
          {
            en: 'To support both growing regional distributors and large commercial buyers, domestic wholesale orders start at just 100 kg (mixable across grades A and B or multiple SKUs), while export trial orders start from 500 kg–1,000 kg. Buyers needing finished retail packs can also combine bulk stock with 100g–500g zipper pouches.',
            vi: 'Để đồng hành cùng cả đại lý mới lẫn đối tác thu mua lớn, đơn hàng sỉ nội địa áp dụng MOQ chỉ từ 100 kg (hỗ trợ ghép nhiều dòng sản phẩm hoặc phân hạng A/B), còn đơn thử xuất khẩu từ 500 kg–1.000 kg. Đối tác cũng có thể đặt song song hàng xá và túi zipper bán lẻ 100g–500g từ cùng một lô sản xuất.',
          },
        ],
      },
      {
        heading: {
          en: 'How to Request Factory Samples, Price Tiers & Trade Terms',
          vi: 'Quy Trình Nhận Mẫu Thử, Bảng Giá Sỉ & Điều Kiện Giao Nhận',
        },
        paragraphs: [
          {
            en: 'Because raw mango pricing shifts slightly across harvest peaks, we issue batch-specific wholesale quotations based on your monthly volume, sugar formulation, and packing format. Delivery terms cover nationwide Vietnam freight as well as EXW, FOB Cat Lai, and CIF for international buyers.',
            vi: 'Do giá nguyên liệu xoài tươi biến động nhẹ theo chính vụ và nghịch vụ, nhà máy sẽ gửi bảng giá sỉ sát thực tế theo sản lượng hàng tháng, công thức đường và quy cách bao bì bạn chọn. Điều kiện giao hàng hỗ trợ linh hoạt từ giao chành xe toàn quốc đến EXW, FOB Cát Lái và CIF cho đối tác xuất khẩu.',
          },
          {
            en: 'To receive sample packs and direct factory pricing within 24 hours, send your estimated quantity, target market, and preferred cut style through our quote form or message our sales team directly via Zalo and WhatsApp.',
            vi: 'Để nhận mẫu thử đối chứng và báo giá tận xưởng trong vòng 24 giờ, bạn chỉ cần gửi sản lượng dự kiến, khu vực phân phối và quy cách cắt mong muốn qua biểu mẫu liên hệ hoặc nhắn trực tiếp Zalo / WhatsApp của bộ phận kinh doanh.',
          },
        ],
      },
    ],
  },
  {
    slug: 'oem-private-label-dried-mango-manufacturing-guide-vietnam',
    category: 'packaging',
    categoryLabel: { en: 'Packaging & OEM', vi: 'Bao Bì & OEM' },
    publishedAt: '2026-12-16',
    readTimeMinutes: 6,
    title: {
      en: 'OEM & Private Label Dried Mango Manufacturing in Vietnam: MOQ, Packaging & Launch Workflow',
      vi: 'Gia Công OEM Trái Cây Sấy Trọn Gói: MOQ, Bao Bì, TCBSP',
    },
    excerpt: {
      en: 'Everything brand owners, supermarket buyers, and gift retailers need to know to launch private-label soft-dried mango with Phuc Loc An Giang—from pouch selection and MOQ tiers to barcodes and TCBSP.',
      vi: 'Toàn bộ thông tin cần biết cho chủ thương hiệu, chuỗi siêu thị và doanh nghiệp quà tặng khi đặt gia công OEM xoài sấy dẻo nhãn riêng tại Phúc Lộc An Giang: từ chọn túi, MOQ đến mã vạch và hồ sơ TCBSP.',
    },
    coverImage: '/images/export-warehouse-cartons.webp',
    coverAlt: {
      en: 'Packed master cartons staged for OEM and wholesale fulfillment at Phuc Loc An Giang warehouse',
      vi: 'Các kiện hàng thành phẩm đóng thùng chuẩn bị xuất kho gia công OEM và bán sỉ tại Phúc Lộc An Giang',
    },
    seoKeywords: [
      'gia công OEM trái cây sấy',
      'gia công xoài sấy dẻo nhãn riêng',
      'đóng gói trái cây sấy theo yêu cầu',
      'OEM dried mango Vietnam',
      'private label dried fruit manufacturer Vietnam',
      'custom retail pouch dried mango',
    ],
    relatedProductSlugs: [
      'retail-oem-dried-mango-pouch',
      'soft-dried-mango-low-sugar',
      'chili-salt-soft-dried-mango',
    ],
    keyTakeaways: [
      {
        en: 'End-to-end OEM service covers fruit formulation, cold drying, pouch sealing, date coding, and master carton packing.',
        vi: 'Dịch vụ OEM trọn gói từ điều chỉnh công thức, sấy lạnh, hàn túi, in hạn sử dụng đến đóng thùng carton thành phẩm.',
      },
      {
        en: 'Two smart MOQ tiers: 500 pouches for sticker-labeled market testing and 5,000 pouches for custom gravure-printed film.',
        vi: 'Hai mức MOQ tối ưu vốn: 500 túi cho phương án dán decal thử thị trường và 5.000 túi cho in bao bì màng ghép trục đồng riêng.',
      },
      {
        en: 'Supports 100g–500g stand-up zipper pouches (kraft window, matte laminate, clear PET/PE) and retail gift jars.',
        vi: 'Hỗ trợ đa dạng quy cách 100g–500g: túi zipper đứng kraft cửa sổ, túi màng ghép mờ, túi trong PET/PE và hộp quà tặng.',
      },
      {
        en: 'Full labeling support includes EAN-13/UPC barcodes, QR traceability, EN/VI/JP/KR nutrition panels, and batch COA.',
        vi: 'Hỗ trợ trọn bộ thông tin nhãn: mã vạch EAN-13/UPC, mã QR truy xuất, bảng dinh dưỡng đa ngôn ngữ (VI/EN/JP/KR) và COA theo lô.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'From Mango Formulation to Shelf-Ready Master Cartons',
          vi: 'Quy Trình Gia Công OEM Khép Kín Từ Công Thức Đến Thùng Thành Phẩm',
        },
        paragraphs: [
          {
            en: 'Building a private-label dried fruit line often stalls when brands have to coordinate separate farms, dryers, and co-packers. At Phuc Loc An Giang, all stages happen under one roof in Thanh Loc / Rach Gia—allowing you to lock in consistent taste, slice grading, and cleanroom packing without splitting logistics.',
            vi: 'Khi tự phát triển thương hiệu trái cây sấy riêng, nhiều doanh nghiệp gặp khó khăn vì phải tự kết nối rời rạc giữa nhà vườn, xưởng sấy và đơn vị đóng gói. Tại Phúc Lộc An Giang, toàn bộ công đoạn diễn ra khép kín trong một nhà máy—giúp thương hiệu kiểm soát đồng bộ từ hương vị, kích cỡ lát đến tiêu chuẩn phòng đóng gói sạch.',
          },
          {
            en: 'Partners choose from our proven 5% Sugar, 100% No-Added-Sugar, or Chili & Salt bases—and can fine-tune spice heat or cut style (whole cheek slices vs. consumer strips)—before our packing team seals, date-codes, and packs pouches into distribution-ready 5kg or 10kg master cartons.',
            vi: 'Đối tác có thể chọn nền công thức 5% Đường, 100% Không Đường hoặc Muối Ớt, đồng thời tinh chỉnh cấp độ cay hay kiểu cắt (lát má xoài tuyển hoặc thanh vừa ăn) trước khi chuyền đóng gói tiến hành hàn nhiệt, in ngày sản xuất/hạn sử dụng và xếp vào thùng carton 5kg–10kg.',
          },
        ],
      },
      {
        heading: {
          en: 'Choosing the Right Packaging Format (100g–500g)',
          vi: 'Lựa Chọn Kiểu Bao Bì Bán Lẻ Phù Hợp Kênh Phân Phối (100g–500g)',
        },
        paragraphs: [
          {
            en: 'Different retail channels call for different barrier materials and shelf aesthetics. Kraft paper pouches with a clear viewing window perform strongly in specialty grocers and tourism gift shops, while matte laminated stand-up zipper pouches deliver the moisture barrier and visual polish demanded by modern supermarkets.',
            vi: 'Mỗi kênh bán lẻ phù hợp với một chất liệu bao bì khác nhau. Túi giấy kraft có cửa sổ trong suốt rất được ưa chuộng tại cửa hàng đặc sản và điểm bán quà tặng du lịch, trong khi túi zipper đứng màng ghép mờ mang lại khả năng cản ẩm cao và diện mạo chuyên nghiệp trên kệ siêu thị hiện đại.',
          },
          {
            en: 'We also pack clear PET/PE bags and flower-arranged retail gift jars in 100g, 150g, 200g, 250g, and 500g net weights. Every laminated barrier pouch protects texture and natural golden hue across a full 12-month shelf life.',
            vi: 'Ngoài ra xưởng còn nhận đóng túi PET/PE trong suốt và hộp hoa quà tặng với các mức trọng lượng linh hoạt 100g, 150g, 200g, 250g và 500g. Tất cả túi màng ghép cản ẩm cao đều đảm bảo giữ màu vàng tự nhiên và độ dẻo suốt 12 tháng.',
          },
        ],
      },
      {
        heading: {
          en: 'Smart MOQ Tiers: Launch Fast at 500 Pouches or Scale at 5,000+',
          vi: 'Hai Mức MOQ Thông Minh: Thử Nghiệm Nhanh Từ 500 Túi Hoặc In Riêng 5.000+ Túi',
        },
        paragraphs: [
          {
            en: 'For startups, boutique gift brands, or export buyers testing a new SKU, investing immediately in rotogravure printing cylinders can tie up working capital. That is why we offer a low-barrier sticker-label OEM tier starting at just 500 pouches using high-barrier stock pouches.',
            vi: 'Với thương hiệu mới ra mắt, đơn vị quà tặng hoặc đối tác muốn thử phản ứng thị trường, việc đầu tư trục đồng in bao bì ngay từ đầu thường tốn kém chi phí. Vì vậy, nhà máy hỗ trợ gói gia công dán decal lên túi trơn cản ẩm cao với MOQ chỉ từ 500 túi.',
          },
          {
            en: 'Once your repeat volume stabilizes, scaling to custom gravure-printed film starts from 5,000 pouches—lowering per-unit packaging cost and unlocking edge-to-edge brand artwork with tamper-evident heat seals.',
            vi: 'Khi doanh số đã ổn định và cần tối ưu giá vốn trên từng gói sản phẩm, bạn có thể chuyển sang phương án in bao bì màng ghép riêng từ 5.000 túi—cho phép thể hiện trọn vẹn thiết kế thương hiệu kèm đường hàn kín chống mở.',
          },
        ],
      },
      {
        heading: {
          en: 'Barcodes, Multilingual Nutrition Panels & Compliance Support',
          vi: 'Hỗ Trợ Mã Vạch, Bảng Dinh Dưỡng Đa Ngôn Ngữ & Hồ Sơ Pháp Lý',
        },
        paragraphs: [
          {
            en: 'Every private-label run can incorporate your EAN-13 or UPC barcodes, QR lot-traceability links, and compliant nutrition facts panels in Vietnamese, English, Japanese, Korean, or US FDA formats based on our tested laboratory values (such as 324 kcal/100g for our 5% sugar line and 321 kcal/100g for chili-salt).',
            vi: 'Mỗi đơn hàng OEM đều hỗ trợ tích hợp mã vạch EAN-13/UPC, mã QR truy xuất lô sản xuất và bảng giá trị dinh dưỡng theo quy chuẩn Việt Nam, tiếng Anh, Nhật, Hàn hoặc chuẩn FDA Hoa Kỳ dựa trên kết quả kiểm nghiệm thực tế của nhà máy (324 kcal/100g cho dòng 5% đường và 321 kcal/100g cho dòng muối ớt).',
          },
          {
            en: 'Our QA team also supplies batch-matched COA reports alongside ISO 22000:2018, HACCP, and TCBSP documentation so your brand passes supermarket vendor onboarding and customs clearance smoothly.',
            vi: 'Bộ phận QA của nhà máy cung cấp kèm phiếu kiểm nghiệm COA theo từng lô sản xuất cùng hồ sơ ISO 22000:2018, HACCP và TCBSP giúp thương hiệu của bạn dễ dàng đưa hàng vào hệ thống siêu thị hoặc thông quan xuất khẩu.',
          },
        ],
      },
    ],
  },
  {
    slug: 'vietnam-dried-mango-export-standards-iso-22000-haccp-fda',
    category: 'quality',
    categoryLabel: { en: 'Export Standards', vi: 'Tiêu Chuẩn Xuất Khẩu' },
    publishedAt: '2026-12-15',
    readTimeMinutes: 6,
    title: {
      en: 'Exporting Soft-Dried Mango from Vietnam: ISO 22000, HACCP, FDA Readiness & Customs Documentation',
      vi: 'Tiêu Chuẩn Xuất Khẩu Xoài Sấy: ISO 22000, HACCP & FDA',
    },
    excerpt: {
      en: 'A complete compliance breakdown for importers and Vietnamese exporters sourcing cold-dried mango for the US, EU, Japan, and Korea—covering certifications, sulfite rules, COA, C/O, and shipping terms.',
      vi: 'Tổng hợp đầy đủ yêu cầu về chứng nhận ISO 22000, HACCP, FDA, quy định không chất bảo quản sulfite và bộ chứng từ hải quan (COA, C/O, Kiểm dịch thực vật) khi xuất khẩu xoài sấy dẻo Việt Nam.',
    },
    coverImage: '/images/dried-mango-gloved-inspection.webp',
    coverAlt: {
      en: 'Quality control specialist in cleanroom gloves inspecting finished golden dried mango slices',
      vi: 'Nhân viên kiểm soát chất lượng mang găng tay phòng sạch kiểm tra lát xoài sấy dẻo thành phẩm',
    },
    seoKeywords: [
      'xoài sấy dẻo xuất khẩu',
      'tiêu chuẩn xuất khẩu trái cây sấy',
      'nhà máy trái cây sấy ISO 22000 HACCP FDA',
      'dried mango export Vietnam',
      'FDA ready dried mango supplier',
      'ISO 22000 HACCP dried fruit factory',
    ],
    relatedProductSlugs: [
      'soft-dried-mango-no-sugar',
      'wholesale-bulk-dried-mango-carton',
      'soft-dried-mango-low-sugar',
    ],
    keyTakeaways: [
      {
        en: 'Certified ISO 22000:2018 (No. 10282026CN by SAINCO) with IAF & BoA accreditation (VICAS 096-FSMS), HACCP, and FDA export readiness.',
        vi: 'Nhà máy đạt chứng nhận ISO 22000:2018 (Số 10282026CN do SAINCO cấp) được công nhận IAF & BoA (VICAS 096-FSMS), HACCP và sẵn sàng chuẩn xuất khẩu FDA.',
      },
      {
        en: '100% Pure No-Added-Sugar and sulfite-free formulations meet strict clean-label thresholds in the US, EU, Japan, and Korea.',
        vi: 'Dòng 100% Không Đường và tùy chọn không sulfite đáp ứng rào cản kỹ thuật khắt khe tại Mỹ, EU, Nhật Bản và Hàn Quốc.',
      },
      {
        en: 'Every export order is backed by batch COA, Certificate of Origin (C/O), Phytosanitary Certificate, and Health Certificate.',
        vi: 'Mỗi lô hàng xuất khẩu đều đi kèm COA theo mã lô, Chứng nhận xuất xứ (C/O), Kiểm dịch thực vật và Chứng thư y tế.',
      },
      {
        en: 'Flexible fulfillment scales from 500 kg–1,000 kg LCL trial shipments to 20ft/40ft FCL under EXW, FOB Cat Lai, or CIF.',
        vi: 'Đáp ứng từ lô thử nghiệm LCL 500–1.000 kg đến nguyên container 20ft/40ft theo điều kiện EXW, FOB Cát Lái hoặc CIF.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Core Food Safety Certifications International Buyers Audit First',
          vi: 'Các Chứng Nhận An Toàn Thực Phẩm Mà Đối Tác Quốc Tế Kiểm Tra Đầu Tiên',
        },
        paragraphs: [
          {
            en: 'Overseas importers rarely evaluate price before verifying food safety governance. At Phuc Loc An Giang, our processing plant operates under ISO 22000:2018 (Certificate No. 10282026CN, audited by SAINCO with IAF and BoA accreditation under VICAS 096-FSMS) alongside strict HACCP critical control points across raw intake, cold drying, and cleanroom packing.',
            vi: 'Các nhà nhập khẩu quốc tế luôn thẩm định hệ thống quản lý an toàn thực phẩm trước khi chốt đơn giá. Nhà máy Phúc Lộc An Giang vận hành theo tiêu chuẩn ISO 22000:2018 (Số 10282026CN do SAINCO chứng nhận, được công nhận quốc tế IAF & BoA mã VICAS 096-FSMS) kết hợp kiểm soát điểm tới hạn HACCP xuyên suốt từ tiếp nhận nguyên liệu đến đóng gói.',
          },
          {
            en: 'For buyers targeting North America, our facility maintains FDA export readiness—covering one-way hygienic zoning on 304 stainless steel surfaces, allergen segregation, lot traceability, and US-compliant Nutrition Facts panel preparation.',
            vi: 'Đối với thị trường Bắc Mỹ, nhà xưởng đáp ứng đầy đủ điều kiện sẵn sàng xuất khẩu FDA: dây chuyền phân luồng một chiều bằng inox 304, kiểm soát dị ứng, truy xuất nguồn gốc theo lô và hỗ trợ lập nhãn dinh dưỡng chuẩn Hoa Kỳ.',
          },
        ],
      },
      {
        heading: {
          en: 'Matching Sugar & Sulfite Recipes to Destination Market Rules',
          vi: 'Chọn Công Thức Đường & Chất Bảo Quản Phù Hợp Quy Định Từng Thị Trường',
        },
        paragraphs: [
          {
            en: 'Regulatory limits for preservatives like sodium metabisulfite (INS 223) and added sugar vary widely by country. While our Traditional 5% Sugar line is a strong seller across domestic retail and regional Asian markets, buyers shipping to Europe, the United States, Japan, or South Korea frequently require zero added sugar and zero sulfites.',
            vi: 'Giới hạn phụ gia (như INS 223) và hàm lượng đường bổ sung có sự khác biệt rõ rệt giữa các quốc gia. Trong khi dòng 5% Đường rất được ưa chuộng tại Việt Nam và một số nước châu Á, đối tác xuất đi Mỹ, EU, Nhật Bản hay Hàn Quốc thường yêu cầu dòng không đường bổ sung và hoàn toàn không sulfite.',
          },
          {
            en: 'Our 100% Pure No-Added-Sugar Soft-Dried Mango contains a single ingredient—naturally sweet An Giang mango—dried slowly to 14%–17% moisture (54°–60° Brix). We can also produce our 5% sugar line using a sulfite-free export recipe when specified on your purchase order.',
            vi: 'Dòng Xoài Sấy Dẻo Nguyên Chất 100% Không Đường của chúng tôi chỉ có một thành phần duy nhất là xoài tươi An Giang, sấy lạnh về độ ẩm 14%–17% (54°–60° Brix). Ngoài ra, với dòng ít đường, nhà máy vẫn nhận sản xuất công thức không sulfite nếu được đặt trước theo đơn hàng xuất khẩu.',
          },
        ],
      },
      {
        heading: {
          en: 'Complete Export Documentation Dossier Prepared per Shipment',
          vi: 'Bộ Chứng Từ Xuất Khẩu Chuẩn Bị Đồng Bộ Cho Từng Lô Hàng',
        },
        paragraphs: [
          {
            en: 'Smooth customs clearance depends on accurate, batch-matched paperwork. For every export shipment, our documentation team prepares Commercial Invoice, Packing List, Certificate of Origin (C/O for preferential tariff regimes), Phytosanitary Certificate, Health Certificate, and third-party or in-house Certificate of Analysis (COA) aligned to the exact production lot code.',
            vi: 'Thông quan nhanh chóng phụ thuộc vào bộ chứng từ khớp mã lô và chính xác ngay từ đầu. Với mỗi lô hàng xuất khẩu, chúng tôi chuẩn bị đầy đủ Hóa đơn thương mại, Phiếu đóng gói, Chứng nhận xuất xứ (C/O hưởng ưu đãi thuế quan), Giấy kiểm dịch thực vật, Chứng thư y tế và Phiếu kiểm nghiệm COA theo đúng mã lô sản xuất.',
          },
          {
            en: 'Keeping sample retention records for every drying cycle allows us to verify moisture, microbiological limits, and heavy-metal safety whenever an importing port requests supplemental checks.',
            vi: 'Hệ thống lưu mẫu đối chứng cho từng chu trình sấy giúp nhà máy luôn sẵn sàng đối soát độ ẩm, chỉ tiêu vi sinh và kim loại nặng khi cảng nhập khẩu yêu cầu kiểm tra bổ sung.',
          },
        ],
      },
      {
        heading: {
          en: 'Export Packaging, Container Loading & Incoterms',
          vi: 'Quy Cách Đóng Thùng Xuất Khẩu, Xếp Container & Điều Kiện Thương Mại',
        },
        paragraphs: [
          {
            en: 'Ocean freight exposes cartons to high ambient humidity during transit. We pack export bulk goods in 5kg or 10kg 5-ply master cartons with food-grade PE or vacuum-sealed inner liners, and retail OEM orders in high-barrier laminated pouches packed inside sturdy outer cartons.',
            vi: 'Vận chuyển đường biển thường đi qua vùng khí hậu nóng ẩm dài ngày. Vì vậy hàng xá xuất khẩu được đóng trong thùng carton 5 lớp loại 5kg hoặc 10kg có túi PE thực phẩm hoặc túi hút chân không bên trong; còn hàng OEM đóng túi màng ghép cản ẩm cao trước khi vào thùng carton cứng.',
          },
          {
            en: 'We support trial export orders starting from 500 kg–1,000 kg up to full 20ft and 40ft container loads under EXW (An Giang factory), FOB Cat Lai Port (Ho Chi Minh City), or CIF destination port terms.',
            vi: 'Nhà máy nhận đơn hàng xuất khẩu thử nghiệm từ 500 kg–1.000 kg đến nguyên container 20ft và 40ft theo các điều kiện EXW (tại xưởng An Giang), FOB Cảng Cát Lái (TP.HCM) hoặc CIF tới cảng đích.',
          },
        ],
      },
    ],
  },
  {
    slug: 'cold-dried-vs-hot-air-dried-mango-buyer-quality-guide',
    category: 'production',
    categoryLabel: { en: 'Cold-Drying Tech', vi: 'Công Nghệ Sấy Lạnh' },
    publishedAt: '2026-12-14',
    readTimeMinutes: 5,
    title: {
      en: 'Cold-Dried vs. Hot-Air Dried Mango: 5 Quality Criteria Buyers Should Inspect Before Ordering',
      vi: 'Xoài Sấy Lạnh vs Sấy Nhiệt: 5 Tiêu Chí Kiểm Tra Nhập Sỉ',
    },
    excerpt: {
      en: 'Not all dried mango on the wholesale market is processed the same way. Learn how closed-loop cold drying outperforms hot-air tunnels and the 5-point sample test every buyer should run.',
      vi: 'Không phải xoài sấy dẻo nào trên thị trường sỉ cũng được chế biến giống nhau. Tìm hiểu sự khác biệt giữa sấy lạnh khép kín và sấy nhiệt, cùng 5 bước kiểm tra mẫu trước khi chốt đơn số lượng lớn.',
    },
    coverImage: '/images/mango-drying-tray-racks.webp',
    coverAlt: {
      en: 'Mobile stainless drying racks holding bright golden mango slices inside cold-drying zone',
      vi: 'Xe khay inox xếp đầy lát xoài vàng óng trong khu vực buồng sấy lạnh tại nhà máy Phúc Lộc An Giang',
    },
    seoKeywords: [
      'so sánh xoài sấy lạnh và sấy nhiệt',
      'công nghệ sấy lạnh trái cây',
      'cách chọn xoài sấy dẻo ngon',
      'cold-dried vs hot-air dried mango',
      'heat pump dried mango quality',
      'soft-dried mango moisture brix guide',
    ],
    relatedProductSlugs: [
      'soft-dried-mango-low-sugar',
      'soft-dried-mango-no-sugar',
      'chili-salt-soft-dried-mango',
    ],
    keyTakeaways: [
      {
        en: 'Closed-loop cold dehumidification dries gently at low temperatures, preventing edge scorching and sugar caramelization.',
        vi: 'Sấy lạnh tách ẩm khép kín rút ẩm dịu nhẹ ở nhiệt độ thấp, tránh cháy cạnh và caramel hóa đường tự nhiên.',
      },
      {
        en: 'Hot-air tunnels above 70°C often create a tough outer crust while trapping uneven moisture inside thick slices.',
        vi: 'Sấy nhiệt truyền thống trên 70°C dễ làm cứng vỏ bên ngoài trong khi phần lõi lát xoài vẫn ẩm không đều.',
      },
      {
        en: 'Buyers should inspect 5 criteria on sample packs: natural color, pliable bite, Brix balance, slice uniformity, and batch COA.',
        vi: 'Người mua sỉ nên kiểm tra 5 tiêu chí trên mẫu thử: màu sắc tự nhiên, độ dẻo ráo tay, cân bằng vị Brix, độ đều lát cắt và phiếu COA.',
      },
      {
        en: 'Consistent 14%–18% moisture reduces retail clumping, mold complaints, and shelf returns.',
        vi: 'Độ ẩm chuẩn 14%–18% giúp hạn chế bết dính, ẩm mốc và giảm tỷ lệ đổi trả hàng tại điểm bán.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'How Closed-Loop Cold Drying Differs from Conventional Hot-Air Tunnels',
          vi: 'Khác Biệt Cốt Lõi Giữa Sấy Lạnh Khép Kín Và Sấy Nhiệt Truyền Thống',
        },
        paragraphs: [
          {
            en: 'Conventional hot-air dryers blast heated air—often exceeding 70°C—across fruit trays to evaporate water quickly. While fast, intense heat forces surface moisture out faster than core moisture can migrate, case-hardening the outside of each mango slice and caramelizing natural fructose into dark brown edges.',
            vi: 'Lò sấy nhiệt truyền thống thổi luồng gió nóng (thường trên 70°C) để làm bay hơi nước nhanh. Dù rút ngắn thời gian, nhiệt độ cao làm bề mặt lát xoài khô cứng trước khi hơi ẩm từ lõi kịp thoát ra, đồng thời gây caramel hóa đường trái cây khiến cạnh xoài bị sậm màu.',
          },
          {
            en: 'By contrast, Phuc Loc An Giang operates 8+ independent closed-loop cold-drying chambers. Dehumidified, low-to-mild air circulates evenly across single-layer perforated 304 stainless trays, drawing moisture gently from center to surface while protecting delicate aromatics and natural carotenoids.',
            vi: 'Ngược lại, Phúc Lộc An Giang vận hành hơn 8 buồng sấy lạnh khép kín độc lập. Luồng khí khô ở dải nhiệt độ thấp được tuần hoàn đều qua từng tầng khay inox 304 đục lỗ, rút ẩm từ từ từ tâm ra ngoài mà vẫn giữ trọn hương thơm tự nhiên và sắc tố vàng tươi của xoài chín.',
          },
        ],
      },
      {
        heading: {
          en: '5 Quality Criteria to Check When Evaluating Dried Mango Samples',
          vi: '5 Tiêu Chí Kiểm Tra Mẫu Xoài Sấy Dẻo Trước Khi Nhập Sỉ Số Lượng Lớn',
        },
        paragraphs: [
          {
            en: 'First, check visual hue under natural daylight: properly cold-dried An Giang mango shows a warm, translucent golden-yellow tone rather than dull brown edges or neon artificial tinting. Second, press and bend a slice—it should feel supple and spring back cleanly without sticky syrup coating your fingers (a sign of 14%–18% balanced moisture).',
            vi: 'Thứ nhất, soi màu dưới ánh sáng tự nhiên: xoài sấy lạnh chuẩn có màu vàng tươi tự nhiên hơi trong, không thâm đen ở mép và không vàng rực bất thường do phẩm màu. Thứ hai, bẻ nhẹ lát xoài: thớ xoài phải dẻo dai vừa phải, ráo tay và không chảy mật dính ngón (biểu hiện của độ ẩm cân bằng 14%–18%).',
          },
          {
            en: 'Third, taste for clean tropical acidity balanced against 54°–68° Brix sweetness rather than harsh cane sugar aftertaste. Fourth, inspect slice thickness and fiber trimming across the whole sample pouch to verify manual grading consistency. Fifth, confirm the factory can provide batch-specific COA testing and ISO 22000 / HACCP records matching that exact recipe.',
            vi: 'Thứ ba, nếm thử hậu vị: vị ngọt thanh (54°–68° Brix) hòa quyện cùng độ chua dịu tự nhiên thay vì ngọt gắt đường tinh luyện. Thứ tư, kiểm tra độ đồng đều về độ dày và tỷ lệ loại bỏ xơ trong cả túi mẫu để đánh giá khâu phân loại thủ công. Thứ năm, đối chiếu khả năng cung cấp phiếu COA theo mã lô và chứng nhận ISO 22000 / HACCP tương ứng.',
          },
        ],
      },
      {
        heading: {
          en: 'Why Consistent Moisture & Grading Lower Retail Return Rates',
          vi: 'Độ Ẩm & Phân Loại Đồng Đều Giúp Giảm Tỷ Lệ Hàng Hoàn Ở Kênh Bán Lẻ',
        },
        paragraphs: [
          {
            en: 'In wholesale and retail distribution, uneven moisture is the #1 cause of clumping, darkened pouches, and early spoilage on warm store shelves. Because each of our chambers logs temperature, relative humidity, and cycle time independently, every batch exits at predictable moisture before undergoing final hand-sorting on sanitized 304 stainless tables.',
            vi: 'Trong phân phối sỉ và bán lẻ, độ ẩm không đồng nhất là nguyên nhân hàng đầu khiến xoài bị vón cục, xuống màu hoặc hư hỏng sớm trên kệ hàng. Nhờ mỗi buồng sấy đều kiểm soát độc lập nhiệt độ, độ ẩm và thời gian chu trình, thành phẩm luôn ra mẻ đồng đều trước khi qua bàn inox 304 để nhân sự nhặt loại những lát không đạt chuẩn.',
          },
          {
            en: 'For supermarket buyers, convenience chains, and exporters, that repeatability translates directly into higher customer reorder rates and fewer quality claims across a full 12-month shelf window.',
            vi: 'Đối với hệ thống siêu thị, cửa hàng tiện lợi và nhà nhập khẩu, sự ổn định qua từng lô hàng giúp giữ vững uy tín thương hiệu, tăng tỷ lệ khách quay lại và hạn chế tối đa khiếu nại chất lượng suốt 12 tháng lưu kho.',
          },
        ],
      },
    ],
  },
  {
    slug: 'cold-drying-technology-an-giang-mango',
    category: 'production',
    categoryLabel: { en: 'Cold-Drying Tech', vi: 'Công Nghệ Sấy Lạnh' },
    publishedAt: '2026-12-08',
    readTimeMinutes: 4,
    title: {
      en: 'How Closed-Loop Cold Drying Preserves Natural Color and Texture in An Giang Mango',
      vi: 'Công Nghệ Sấy Lạnh Khép Kín Xoài Sấy Dẻo An Giang',
    },
    excerpt: {
      en: 'Unlike high-heat hot-air tunnels that darken fruit edges, closed-loop cold dehumidification removes moisture gently at low temperatures to protect flavor, aroma, and chewiness.',
      vi: 'Khác với sấy nhiệt cao dễ làm sậm màu cạnh lát xoài, công nghệ tách ẩm lạnh tuần hoàn giúp rút ẩm từ từ ở nhiệt độ thấp, bảo toàn hương vị, mùi thơm và độ dẻo mềm.',
    },
    coverImage: '/images/drying-corridor-01.webp',
    coverAlt: {
      en: 'Closed-loop cold-drying chamber corridor at Phuc Loc An Giang plant',
      vi: 'Hành lang hệ thống buồng sấy lạnh khép kín tại nhà máy Phúc Lộc An Giang',
    },
    keyTakeaways: [
      {
        en: 'Low-temperature dehumidification prevents sugar caramelization and browning.',
        vi: 'Tách ẩm ở nhiệt độ thấp giúp tránh hiện tượng caramel hóa đường và thâm sậm lát xoài.',
      },
      {
        en: 'Target moisture of 14%–18% balances tender chewiness with a 12-month shelf life.',
        vi: 'Độ ẩm mục tiêu 14%–18% cân bằng hoàn hảo giữa độ dẻo mềm và hạn sử dụng 12 tháng.',
      },
      {
        en: '8+ independent drying chambers allow tight batch separation and repeatable curves.',
        vi: 'Hệ thống 8+ buồng sấy độc lập giúp tách mẻ rõ ràng và kiểm soát thông số ổn định.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Why Drying Temperature Matters for Tropical Fruit',
          vi: 'Vì Sao Nhiệt Độ Sấy Quyết Định Chất Lượng Xoài Sấy Dẻo',
        },
        paragraphs: [
          {
            en: 'Fresh mangoes are rich in natural fruit sugars, organic acids, and aromatic esters. When exposed to aggressive hot air above 70°C, surface sugars oxidize rapidly, creating a dark crust on the outside while leaving uneven moisture inside.',
            vi: 'Xoài chín tự nhiên chứa hàm lượng đường trái cây, axit hữu cơ và hương thơm rất nhạy cảm với nhiệt độ cao. Nếu sấy bằng gió nóng trên 70°C, bề mặt lát xoài nhanh chóng bị sậm màu và cứng cạnh trong khi phần lõi bên trong vẫn chưa khô đều.',
          },
          {
            en: 'At Phuc Loc An Giang, our closed-loop cold-drying chambers circulate dry, cool-to-mild air across perforated 304 stainless trays. Moisture migrates evenly from core to surface without scorching natural carotenoids.',
            vi: 'Tại Phúc Lộc An Giang, hệ thống buồng sấy lạnh khép kín luân chuyển luồng khí khô ở dải nhiệt độ dịu qua từng tầng khay inox đục lỗ. Nhờ vậy, hơi ẩm thoát ra đồng đều từ lõi ra bề mặt mà không làm biến tính sắc tố vàng tự nhiên của xoài.',
          },
        ],
      },
      {
        heading: {
          en: 'Batch Consistency for Retail and Wholesale Partners',
          vi: 'Sự Đồng Nhất Giữa Các Mẻ Cho Đối Tác Bán Lẻ & Xuất Khẩu',
        },
        paragraphs: [
          {
            en: 'Each chamber records temperature, relative humidity, and cycle duration so domestic distributors and international importers receive uniform texture and bright golden appearance across every shipment.',
            vi: 'Mỗi buồng sấy đều ghi nhận biểu đồ nhiệt độ, độ ẩm tương đối và thời gian chu trình, đảm bảo đại lý trong nước và đối tác nhập khẩu luôn nhận được thành phẩm có độ dẻo và màu sắc đồng đều qua từng lô hàng.',
          },
        ],
      },
    ],
    relatedProductSlugs: [
      'soft-dried-mango-low-sugar',
      'soft-dried-mango-no-sugar',
    ],
  },
  {
    slug: 'an-giang-mango-harvest-season-quality-control',
    category: 'sourcing',
    categoryLabel: { en: 'Raw Material Zone', vi: 'Vùng Nguyên Liệu' },
    publishedAt: '2026-11-26',
    readTimeMinutes: 3,
    title: {
      en: 'From Mekong Delta Orchards to Intake Crates: Ripeness & Brix Screening Standards',
      vi: 'Thu Mua Xoài An Giang: Chuẩn Độ Chín & Độ Ngọt Brix',
    },
    excerpt: {
      en: 'Consistent dried mango starts on the tree. Learn how our intake team screens fresh An Giang mangoes for maturity, soluble solids, and physical integrity.',
      vi: 'Xoài sấy ngon bắt đầu từ độ chín đạt chuẩn ngay tại vườn. Tìm hiểu cách đội ngũ thu mua kiểm tra độ già, độ ngọt Brix và phân loại nguyên liệu đầu vào.',
    },
    coverImage: '/images/orchard-mango-sunlit-branch.webp',
    coverAlt: {
      en: 'Sunlit fresh mango clusters growing at partner orchard in An Giang',
      vi: 'Chùm xoài tươi đón nắng tại vùng nguyên liệu liên kết An Giang',
    },
    keyTakeaways: [
      {
        en: 'Ventilated harvest crates prevent heat buildup and bruising during farm transit.',
        vi: 'Thu hái và vận chuyển bằng sọt thoáng khí giúp hạn chế hầm nóng và dập nát.',
      },
      {
        en: 'Sorting by ripeness stage ensures every drying batch dehydrates at the same rate.',
        vi: 'Phân loại theo từng cấp độ chín giúp cả mẻ sấy đạt độ dẻo đồng bộ.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Direct Sourcing Advantage in An Giang',
          vi: 'Lợi Thế Nguồn Nguyên Liệu Tại Chỗ Ở An Giang',
        },
        paragraphs: [
          {
            en: 'Operating inside An Giang Province allows fresh fruit to move from partner orchards to our covered staging area within hours of harvest. Shorter transit keeps natural aroma crisp and reduces post-harvest loss.',
            vi: 'Việc đặt nhà máy ngay tại tỉnh An Giang giúp trái xoài sau thu hoạch được chuyển về khu tiếp nhận có mái che chỉ trong vài giờ, giữ trọn hương thơm tươi mới và giảm tối đa hao hụt sau thu hoạch.',
          },
        ],
      },
      {
        heading: {
          en: 'Why Brix & Firmness Screening Comes First',
          vi: 'Kiểm Tra Độ Brix & Độ Cứng Thịt Quả Trước Sơ Chế',
        },
        paragraphs: [
          {
            en: 'Under-ripe fruit dries pale and sour, while over-ripe fruit turns overly sticky on trays. Our intake team separates crates by ripeness tier so our no-added-sugar and low-sugar lines hit exact flavor targets naturally.',
            vi: 'Xoài quá xanh khi sấy sẽ nhạt màu và chua gắt, còn xoài quá chín dễ bị bết dính trên khay. Đội ngũ tiếp nhận luôn phân tách các sọt theo độ chín chuẩn để cả dòng không đường và ít đường đều đạt vị ngọt thanh tự nhiên.',
          },
        ],
      },
    ],
    relatedProductSlugs: [
      'soft-dried-mango-no-sugar',
      'soft-dried-mango-low-sugar',
    ],
  },
  {
    slug: 'packaging-guide-retail-pouch-vs-bulk-carton',
    category: 'packaging',
    categoryLabel: { en: 'Packaging & OEM', vi: 'Bao Bì & OEM' },
    publishedAt: '2026-11-12',
    readTimeMinutes: 5,
    title: {
      en: 'Choosing the Right Format: Retail Zipper Pouches vs. 5kg–10kg Bulk Cartons',
      vi: 'Chọn Bao Bì: Túi Zipper Bán Lẻ Hay Thùng Sỉ 5kg–10kg?',
    },
    excerpt: {
      en: 'A practical comparison for retail brand owners, wholesalers, and bakery buyers deciding between ready-to-sell pouches, OEM private label packs, and bulk export cartons.',
      vi: 'So sánh thực tế dành cho chuỗi bán lẻ, thương hiệu nhãn riêng OEM và xưởng chế biến khi chọn giữa túi zipper bán lẻ hoặc thùng carton lót PE 5kg–10kg.',
    },
    coverImage: '/images/retail-mango-rose-jar.webp',
    coverAlt: {
      en: 'Flower-shaped retail jar packed with golden dried mango slices for consumer shelves',
      vi: 'Hộp xoài sấy dẻo xếp hoa đóng gói bán lẻ và quà tặng tại xưởng Phúc Lộc An Giang',
    },
    keyTakeaways: [
      {
        en: 'Retail stand-up zipper pouches (100g–500g) maximize shelf appeal for supermarkets and specialty stores.',
        vi: 'Túi zipper đứng 100g–500g tối ưu trưng bày tại siêu thị, cửa hàng đặc sản và kênh bán lẻ.',
      },
      {
        en: 'Bulk cartons (5kg / 10kg net) with food-grade PE or vacuum liners lower unit freight cost for repackers and foodservice.',
        vi: 'Thùng sỉ 5kg / 10kg lót túi PE thực phẩm hoặc hút chân không giúp tối ưu chi phí vận chuyển cho đơn vị đóng gói lại và kênh F&B.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Retail & Private Label OEM Packaging',
          vi: 'Đóng Gói Túi Bán Lẻ & Gia Công Nhãn Riêng OEM',
        },
        paragraphs: [
          {
            en: 'For brands launching directly into supermarkets, convenience chains, or e-commerce, our packing room handles clear-window pouches, kraft paper bags, and high-barrier foil laminates with heat-sealed tamper protection and custom barcode labels.',
            vi: 'Đối với thương hiệu phân phối trực tiếp vào siêu thị, cửa hàng tiện lợi hoặc thương mại điện tử, phòng đóng gói của chúng tôi đáp ứng túi trong suốt, túi giấy kraft hoặc màng ghép cản ẩm cao kèm hàn kín miệng túi và dán mã vạch theo thiết kế riêng.',
          },
        ],
      },
      {
        heading: {
          en: 'Bulk Master Cartons for Wholesale & Food Manufacturing',
          vi: 'Thùng Sỉ Xuất Khẩu & Nguyên Liệu Chế Biến Công Nghiệp',
        },
        paragraphs: [
          {
            en: 'Wholesale distributors, bakeries, and confectionery plants often prefer 5kg or 10kg master cartons lined with double food-grade PE bags or vacuum pouches—reducing packaging waste while maintaining 12-month shelf stability.',
            vi: 'Các nhà phân phối sỉ, tiệm bánh và nhà máy thực phẩm thường ưu tiên thùng carton 5kg hoặc 10kg lót 2 lớp túi PE thực phẩm hoặc hút chân không để giảm chi phí bao bì mà vẫn giữ hạn sử dụng 12 tháng.',
          },
        ],
      },
    ],
    relatedProductSlugs: [
      'retail-oem-dried-mango-pouch',
      'wholesale-bulk-dried-mango-carton',
    ],
  },
  {
    slug: 'food-safety-standards-haccp-iso-22000-dried-fruits',
    category: 'quality',
    categoryLabel: { en: 'Food Safety & QA', vi: 'An Toàn Thực Phẩm' },
    publishedAt: '2026-10-29',
    readTimeMinutes: 4,
    title: {
      en: 'Food Safety Documentation Checklist: HACCP, ISO 22000, ATTP & Batch COA Explained',
      vi: 'Hồ Sơ ATTP Trái Cây Sấy: HACCP, ISO 22000 & Phiếu COA',
    },
    excerpt: {
      en: 'What supermarket procurement teams and international customs authorities review before approving a dried fruit supplier—and how we prepare every shipment dossier.',
      vi: 'Những tiêu chuẩn và giấy tờ mà bộ phận thu mua siêu thị và hải quan quốc tế kiểm tra trước khi nhập hàng trái cây sấy—và cách chúng tôi chuẩn bị đồng bộ cho từng lô.',
    },
    coverImage: '/images/dried-mango-sorting.webp',
    coverAlt: {
      en: 'Cleanroom quality control operators inspecting golden dried mango slices',
      vi: 'Nhân viên kiểm soát chất lượng mặc đồ bảo hộ kiểm tra lát xoài sấy dẻo',
    },
    keyTakeaways: [
      {
        en: 'HACCP & ISO 22000 establish preventive process control rather than relying only on end-of-line checks.',
        vi: 'HACCP & ISO 22000 kiểm soát phòng ngừa ngay trong quá trình sản xuất thay vì chỉ kiểm tra ở khâu cuối.',
      },
      {
        en: 'Batch COA, C/O, and Phytosanitary certificates streamline both domestic retail onboarding and overseas customs clearance.',
        vi: 'Phiếu COA theo lô, C/O và Kiểm dịch thực vật giúp thông quan nhanh và dễ dàng đưa hàng vào hệ thống bán lẻ.',
      },
    ],
    sections: [
      {
        heading: {
          en: 'Hygiene Zoning & Protective Cleanroom Protocols',
          vi: 'Phân Khu Vệ Sinh & Kỷ Luật Bảo Hộ Trong Xưởng',
        },
        paragraphs: [
          {
            en: 'Finished dried fruit is ready to eat directly out of the pack, making post-drying hygiene critical. Our sorting and packing staff wear full hairnets, masks, cleanroom coats, and food-safe gloves over sanitized 304 stainless tables.',
            vi: 'Trái cây sấy dẻo là sản phẩm ăn liền ngay khi mở túi nên khâu vệ sinh sau sấy đóng vai trò then chốt. Toàn bộ nhân sự phân loại và đóng gói đều trang bị mũ trùm, khẩu trang, áo bảo hộ và găng tay chuyên dụng trên bàn inox 304 sát khuẩn.',
          },
        ],
      },
      {
        heading: {
          en: 'Documentation Ready for Every Order',
          vi: 'Sẵn Sàng Chứng Từ Cho Mọi Quy Mô Đơn Hàng',
        },
        paragraphs: [
          {
            en: 'Whether supplying a domestic grocery chain in Vietnam or a container buyer overseas, we provide batch-matched COA testing results alongside ATTP, HACCP, ISO 22000, C/O, and Phytosanitary paperwork.',
            vi: 'Dù là đơn hàng vào chuỗi siêu thị nội địa hay container xuất khẩu, chúng tôi luôn sẵn sàng cung cấp COA theo mã lô cùng bộ chứng nhận ATTP, HACCP, ISO 22000, C/O và Kiểm dịch thực vật.',
          },
        ],
      },
    ],
    relatedProductSlugs: [
      'soft-dried-mango-no-sugar',
      'wholesale-bulk-dried-mango-carton',
    ],
  },
];

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedNews(currentSlug: string, limit = 3): NewsArticle[] {
  return NEWS_ARTICLES.filter((article) => article.slug !== currentSlug).slice(0, limit);
}
