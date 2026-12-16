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
    slug: 'cold-drying-technology-an-giang-mango',
    category: 'production',
    categoryLabel: { en: 'Cold-Drying Tech', vi: 'Công Nghệ Sấy Lạnh' },
    publishedAt: '2026-12-08',
    readTimeMinutes: 4,
    title: {
      en: 'How Closed-Loop Cold Drying Preserves Natural Color and Texture in An Giang Mango',
      vi: 'Công Nghệ Sấy Lạnh Khép Kín Giữ Trọn Màu Vàng Tự Nhiên & Độ Dẻo Của Xoài An Giang',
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
  },
  {
    slug: 'an-giang-mango-harvest-season-quality-control',
    category: 'sourcing',
    categoryLabel: { en: 'Raw Material Zone', vi: 'Vùng Nguyên Liệu' },
    publishedAt: '2026-11-26',
    readTimeMinutes: 3,
    title: {
      en: 'From Mekong Delta Orchards to Intake Crates: Ripeness & Brix Screening Standards',
      vi: 'Từ Vườn Xoài An Giang Đến Khu Tiếp Nhận: Quy Chuẩn Chọn Độ Chín & Độ Ngọt Brix',
    },
    excerpt: {
      en: 'Consistent dried mango starts on the tree. Learn how our intake team screens fresh An Giang mangoes for maturity, soluble solids, and physical integrity.',
      vi: 'Xoài sấy ngon bắt đầu từ độ chín đạt chuẩn ngay tại vườn. Tìm hiểu cách đội ngũ thu mua kiểm tra độ già, độ ngọt Brix và phân loại nguyên liệu đầu vào.',
    },
    coverImage: '/images/orchard-mango-harvest-truck.webp',
    coverAlt: {
      en: 'Truckload of fresh green mangoes in harvest crates straight from partner orchards',
      vi: 'Xe chở các sọt xoài tươi thu hái trực tiếp tại vùng nguyên liệu đối tác',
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
  },
  {
    slug: 'packaging-guide-retail-pouch-vs-bulk-carton',
    category: 'packaging',
    categoryLabel: { en: 'Packaging & OEM', vi: 'Bao Bì & OEM' },
    publishedAt: '2026-11-12',
    readTimeMinutes: 5,
    title: {
      en: 'Choosing the Right Format: Retail Zipper Pouches vs. 5kg–10kg Bulk Cartons',
      vi: 'Lựa Chọn Quy Cách Đóng Gói: Túi Zipper Bán Lẻ Hay Thùng Sỉ 5kg–10kg?',
    },
    excerpt: {
      en: 'A practical comparison for retail brand owners, wholesalers, and bakery buyers deciding between ready-to-sell pouches, OEM private label packs, and bulk export cartons.',
      vi: 'So sánh thực tế dành cho chuỗi bán lẻ, thương hiệu nhãn riêng OEM và xưởng chế biến khi chọn giữa túi zipper bán lẻ hoặc thùng carton lót PE 5kg–10kg.',
    },
    coverImage: '/images/01_Xoai_say_deo_5_duong/2711_00_1795748288814_33.webp',
    coverAlt: {
      en: 'Retail zipper pouches filled with golden dried mango slices and sealed shipping cartons',
      vi: 'Túi zipper bán lẻ đóng gói xoài sấy dẻo và thùng carton thành phẩm',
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
  },
  {
    slug: 'food-safety-standards-haccp-iso-22000-dried-fruits',
    category: 'quality',
    categoryLabel: { en: 'Food Safety & QA', vi: 'An Toàn Thực Phẩm' },
    publishedAt: '2026-10-29',
    readTimeMinutes: 4,
    title: {
      en: 'Food Safety Documentation Checklist: HACCP, ISO 22000, ATTP & Batch COA Explained',
      vi: 'Bộ Hồ Sơ An Toàn Thực Phẩm: Hiểu Đúng Về HACCP, ISO 22000, ATTP & Phiếu Kiểm Nghiệm COA',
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
  },
];

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedNews(currentSlug: string, limit = 3): NewsArticle[] {
  return NEWS_ARTICLES.filter((article) => article.slug !== currentSlug).slice(0, limit);
}
