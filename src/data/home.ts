import type { ImageFitMode, LocalizedText } from '@/types/i18n';

export interface TrustHighlight {
  value: LocalizedText;
  label: LocalizedText;
}

export interface CapabilityMetric {
  value: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface FacilityStage {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface ProductSpec {
  label: LocalizedText;
  value: LocalizedText;
}

export interface CoreProduct {
  id: string;
  category: LocalizedText;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  specs: ProductSpec[];
}

export interface HeroSlide {
  id: string;
  image: string;
  imageAlt: LocalizedText;
  secondaryImage?: string;
  secondaryImageAlt?: LocalizedText;
  imageFit?: ImageFitMode;
  imagePosition?: string;
  tag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  primaryHref: string;
  primaryLabel: LocalizedText;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'golden-mango',
    image: '/images/01_Xoai_say_deo_5_duong/fx03_01-hero-golden-mango.webp',
    imageAlt: {
      en: 'Golden soft-dried An Giang mango slices ready for domestic retail and export',
      vi: 'Xoài sấy dẻo An Giang vàng tự nhiên phục vụ thị trường trong nước và xuất khẩu',
    },
    secondaryImage: '/images/01_Xoai_say_deo_5_duong/khac_00_1793629739214_8617108833.webp',
    secondaryImageAlt: {
      en: 'Platter of naturally golden soft-dried mango cheek slices',
      vi: 'Đĩa xoài sấy dẻo An Giang vàng óng tự nhiên',
    },
    imageFit: 'cover',
    imagePosition: 'center 60%',
    tag: {
      en: 'An Giang Specialty • Domestic & Export',
      vi: 'Đặc Sản An Giang • Nội Địa & Xuất Khẩu',
    },
    title: {
      en: 'Premium Soft-Dried Fruits from An Giang’s Harvest Heart',
      vi: 'Trái Cây Sấy Dẻo Cao Cấp Từ Vùng Trồng An Giang',
    },
    subtitle: {
      en: 'Naturally golden mango slices cold-dried at low temperature to preserve authentic flavor and tender chewiness.',
      vi: 'Những lát xoài vàng tự nhiên được sấy lạnh ở nhiệt độ thấp giúp giữ trọn hương thơm và độ dẻo mềm.',
    },
    primaryHref: '/products',
    primaryLabel: {
      en: 'Explore Products',
      vi: 'Xem Sản Phẩm',
    },
  },
  {
    id: 'cold-drying-plant',
    image: '/images/drying-corridor-01.webp',
    imageAlt: {
      en: 'Closed-loop cold-drying chambers corridor inside Phuc Loc An Giang factory',
      vi: 'Hành lang hệ thống buồng sấy lạnh khép kín tại nhà máy Phúc Lộc An Giang',
    },
    secondaryImage: '/images/mango-sorting-packing-room-concept.webp',
    secondaryImageAlt: {
      en: 'Clean grading and packing line inside Phuc Loc An Giang cold-drying facility',
      vi: 'Dây chuyền phân loại và đóng gói sạch tại nhà máy sấy lạnh Phúc Lộc An Giang',
    },
    imageFit: 'cover',
    tag: {
      en: 'ISO 22000:2018 • HACCP Certified',
      vi: 'Chuẩn ISO 22000:2018 • HACCP',
    },
    title: {
      en: 'Closed-Loop Cold-Drying Plant in An Giang',
      vi: 'Nhà Máy Sấy Lạnh Khép Kín Chuẩn ISO 22000',
    },
    subtitle: {
      en: '8+ insulated chambers maintaining strict 15–18% moisture control from fresh orchard harvest to sealed pack.',
      vi: 'Hệ thống 8+ buồng sấy cách nhiệt kiểm soát chặt chẽ độ ẩm 15–18% từ thu hoạch đến đóng gói.',
    },
    primaryHref: '/factory',
    primaryLabel: {
      en: 'Explore Factory',
      vi: 'Khám Phá Nhà Máy',
    },
  },
  {
    id: 'wholesale-export',
    image: '/images/export-warehouse-cartons.webp',
    imageAlt: {
      en: 'Palletized bulk cartons of dried mango inside Phuc Loc An Giang warehouse',
      vi: 'Kho thành phẩm thùng sỉ xoài sấy xếp pallet tại nhà máy Phúc Lộc An Giang',
    },
    secondaryImage: '/images/01_Xoai_say_deo_5_duong/2711_00_1795748288814_33.webp',
    secondaryImageAlt: {
      en: 'Retail pouches and sealed master cartons ready for nationwide and export dispatch',
      vi: 'Túi bán lẻ và thùng carton đóng sẵn chờ giao toàn quốc và xuất khẩu',
    },
    imageFit: 'cover',
    imagePosition: 'center bottom',
    tag: {
      en: 'Retail Pouches • 5kg–10kg Cartons • OEM',
      vi: 'Túi Bán Lẻ • Thùng Sỉ 5kg–10kg • OEM',
    },
    title: {
      en: 'Nationwide Vietnam Supply & Global Export',
      vi: 'Phân Phối Toàn Quốc & Xuất Khẩu Quốc Tế',
    },
    subtitle: {
      en: 'Flexible retail packs, 5kg–10kg bulk cartons, and custom OEM private-label manufacturing directly from our plant.',
      vi: 'Cung ứng linh hoạt túi bán lẻ, thùng sỉ 5kg–10kg và gia công nhãn riêng OEM trực tiếp từ xưởng.',
    },
    primaryHref: '/contact',
    primaryLabel: {
      en: 'Contact & Quote',
      vi: 'Liên Hệ Báo Giá',
    },
  },
];

export const HERO_CONTENT = {
  eyebrow: {
    en: 'Direct Factory • Domestic & Export Supply',
    vi: 'Nhà Máy Trực Tiếp • Phân Phối Nội Địa & Xuất Khẩu',
  } satisfies LocalizedText,
  title: {
    en: 'Premium Soft-Dried Fruits from An Giang',
    vi: 'Trái Cây Sấy Dẻo Cao Cấp Từ An Giang',
  } satisfies LocalizedText,
  subtitle: {
    en: 'Cold-dried mangoes crafted at our An Giang plant for domestic retail, wholesale, and international export.',
    vi: 'Xoài sấy lạnh chuẩn vị tự nhiên từ nhà máy Phúc Lộc An Giang, phục vụ thị trường trong nước và xuất khẩu.',
  } satisfies LocalizedText,
  primaryCta: {
    en: 'Explore Products',
    vi: 'Xem Sản Phẩm',
  } satisfies LocalizedText,
  secondaryCta: {
    en: 'Contact Us',
    vi: 'Liên Hệ Ngay',
  } satisfies LocalizedText,
  trustHighlights: [
    {
      value: { en: 'Direct Plant', vi: 'Nhà Máy Trực Tiếp' },
      label: { en: 'Sourced & packed in An Giang', vi: 'Thu mua & chế biến tại An Giang' },
    },
    {
      value: { en: 'Bulk & OEM', vi: 'Xuất Sỉ & OEM' },
      label: { en: 'Retail pouches to 10kg cartons', vi: 'Túi bán lẻ đến thùng 10kg' },
    },
    {
      value: { en: 'Export QA', vi: 'Kiểm Soát QC' },
      label: { en: 'C/O, Phyto & COA ready', vi: 'Sẵn sàng C/O, Phyto & COA' },
    },
  ] satisfies TrustHighlight[],
  visuals: {
    mainCaption: {
      en: 'Hygienic Grading & Export Packing Line — An Giang Facility',
      vi: 'Khu vực phân loại & đóng gói xuất khẩu — Nhà máy An Giang',
    },
    subLeftCaption: {
      en: '5% Sugar & Pure Dried Mango',
      vi: 'Xoài Sấy Dẻo Vàng Tự Nhiên',
    },
    subRightCaption: {
      en: 'Palletized Warehouse & Cartons',
      vi: 'Kho Thành Phẩm & Thùng Xuất Khẩu',
    },
    stripBadge: {
      en: 'Closed-Loop Cold Drying',
      vi: 'Công nghệ sấy lạnh khép kín',
    },
    stripNote: {
      en: 'Preserving golden color, tender chewiness, and natural aroma.',
      vi: 'Giữ nguyên màu vàng tự nhiên, độ dẻo mềm và hương thơm đặc trưng.',
    },
  },
};

export const CAPABILITIES_CONTENT = {
  eyebrow: {
    en: 'Production Capacity & Standards',
    vi: 'Năng Lực Sản Xuất & Chứng Chỉ',
  } satisfies LocalizedText,
  title: {
    en: 'Built for Reliable Supply Volume & Traceable Quality',
    vi: 'Vận Hành Chuẩn Mực Cho Sản Lượng Ổn Định & Truy Xuất Rõ Ràng',
  } satisfies LocalizedText,
  subtitle: {
    en: 'From raw mango intake in Mekong Delta orchards to multi-chamber cold dehydration and stainless-steel grading lines, every stage is engineered for both domestic and international food buyers.',
    vi: 'Từ khâu tuyển chọn xoài tươi tại vùng nguyên liệu ĐBSCL đến hệ thống phòng sấy lạnh đa buồng và dây chuyền phân loại inox, mọi công đoạn đều kiểm soát chặt chẽ cho khách hàng trong nước và quốc tế.',
  } satisfies LocalizedText,
  metrics: [
    {
      value: { en: '8+ Chambers', vi: '8+ Buồng Sấy' },
      label: { en: 'Cold-Drying System', vi: 'Hệ thống sấy lạnh khép kín' },
      detail: {
        en: 'Low-temperature dehydration preserving natural fruit color and nutrients.',
        vi: 'Sấy nhiệt độ thấp giúp giữ trọn màu sắc tự nhiên và dưỡng chất trái cây.',
      },
    },
    {
      value: { en: '100% Origin', vi: '100% Vùng Trồng' },
      label: { en: 'An Giang Raw Material Zone', vi: 'Vùng nguyên liệu An Giang' },
      detail: {
        en: 'Direct orchard partnerships ensuring steady seasonal supply and Brix consistency.',
        vi: 'Liên kết thu mua tận vườn, ổn định sản lượng và độ ngọt Brix đồng đều.',
      },
    },
    {
      value: { en: '304 Steel', vi: 'Inox 304' },
      label: { en: 'Food-Grade Processing Line', vi: 'Dây chuyền chế biến chuẩn thực phẩm' },
      detail: {
        en: 'Dedicated preparation, tray staging, and sorting rooms with strict hygiene zoning.',
        vi: 'Phân khu sơ chế, xếp khay và phân loại tách biệt đảm bảo vệ sinh an toàn.',
      },
    },
    {
      value: { en: 'OEM / Bulk', vi: 'OEM / Đóng Xá' },
      label: { en: 'Flexible Export Formats', vi: 'Quy cách đóng gói linh hoạt' },
      detail: {
        en: 'Custom private label pouches, resealable packs, or bulk PE-lined export cartons.',
        vi: 'Gia công túi zipper nhãn riêng hoặc đóng thùng PE 5kg–10kg xuất khẩu.',
      },
    },
  ] satisfies CapabilityMetric[],
  stages: [
    {
      step: '01',
      title: {
        en: 'Raw Fruit Intake & Ripeness Grading',
        vi: 'Tiếp Nhận & Phân Độ Chín Nguyên Liệu',
      },
      description: {
        en: 'Fresh mangoes harvested at optimal maturity are sorted in ventilated crates to guarantee uniform slice texture and natural sweetness.',
        vi: 'Xoài tươi thu hái đúng độ già được phân loại trực tiếp trong sọt thông thoáng để đảm bảo độ dẻo và vị ngọt đồng nhất.',
      },
      image: '/images/fresh-mango-crates.webp',
      imageAlt: {
        en: 'Fresh harvested mangoes in crates at Phuc Loc An Giang intake yard',
        vi: 'Nguyên liệu xoài tươi trong sọt tại khu tiếp nhận Phúc Lộc An Giang',
      },
    },
    {
      step: '02',
      title: {
        en: 'Multi-Chamber Cold Dehydration',
        vi: 'Hệ Thống Phòng Sấy Lạnh Đa Buồng',
      },
      description: {
        en: 'Insulated stainless drying rooms with precision airflow and temperature control maintain 14%–18% moisture without scorching.',
        vi: 'Dãy phòng sấy cách nhiệt chuẩn công nghiệp kiểm soát luồng gió và nhiệt độ ổn định, đạt độ ẩm 14%–18% không bị cháy cạnh.',
      },
      image: '/images/drying-corridor-01.webp',
      imageAlt: {
        en: 'Stainless insulated cold-drying chambers corridor at Phuc Loc An Giang',
        vi: 'Hành lang hệ thống phòng sấy lạnh inox tại nhà máy Phúc Lộc An Giang',
      },
    },
    {
      step: '03',
      title: {
        en: 'Hygienic Sorting & Export Packing',
        vi: 'Phân Loại & Đóng Gói Chuẩn Xuất Khẩu',
      },
      description: {
        en: 'Trained QC staff in full protective gear inspect every dried slice for size, color, and moisture before final sealing.',
        vi: 'Đội ngũ QC mặc đồ bảo hộ tiêu chuẩn kiểm tra từng lát xoài về kích thước, màu sắc và độ dẻo trước khi đóng gói.',
      },
      image: '/images/dried-mango-sorting.webp',
      imageAlt: {
        en: 'Workers in blue cleanroom attire sorting golden soft-dried mango slices',
        vi: 'Công nhân mặc đồ bảo hộ phân loại xoài sấy dẻo vàng óng trên bàn inox',
      },
    },
  ] satisfies FacilityStage[],
  certSectionTitle: {
    en: 'Export Compliance & Quality Certifications',
    vi: 'Tiêu Chuẩn Chất Lượng & Hồ Sơ Xuất Khẩu',
  } satisfies LocalizedText,
  certSectionNote: {
    en: 'Complete shipment documentation prepared for importers, distributors, and supermarket chains.',
    vi: 'Cung cấp đầy đủ bộ chứng từ cho nhà nhập khẩu, nhà phân phối và hệ thống siêu thị.',
  } satisfies LocalizedText,
};

export const PRODUCTS_CONTENT = {
  eyebrow: {
    en: 'Flagship Product Portfolio',
    vi: 'Danh Mục Sản Phẩm Chủ Lực',
  } satisfies LocalizedText,
  title: {
    en: 'Signature Dried Fruit Lines for Domestic & Global Markets',
    vi: 'Các Dòng Trái Cây Sấy Chủ Lực Cho Thị Trường Trong Nước & Quốc Tế',
  } satisfies LocalizedText,
  subtitle: {
    en: 'Standardized specifications for domestic distributors, retail chains, foodservice buyers, and international importers. Custom moisture, sugar level, and packaging available on request.',
    vi: 'Quy cách tiêu chuẩn hóa cho nhà phân phối nội địa, hệ thống bán lẻ, kênh HORECA và đối tác xuất khẩu. Tùy chỉnh độ ẩm, hàm lượng đường và bao bì theo yêu cầu.',
  } satisfies LocalizedText,
  specButton: {
    en: 'Request Spec Sheet & Quote',
    vi: 'Yêu Cầu Spec & Báo Giá',
  } satisfies LocalizedText,
  items: [
    {
      id: 'soft-dried-mango-low-sugar',
      category: {
        en: 'Signature Export Line',
        vi: 'Sản Phẩm Chủ Lực',
      },
      name: {
        en: 'Soft-Dried Mango (Low Sugar / Natural Balance)',
        vi: 'Xoài Sấy Dẻo (Ít Đường / Vị Cân Bằng)',
      },
      description: {
        en: 'Bright golden slices crafted from selected An Giang mangoes with gentle sweetness, tender chewiness, and zero artificial coloring.',
        vi: 'Lát xoài vàng tự nhiên từ vùng trồng An Giang, vị ngọt thanh hài hòa, độ dẻo mềm đồng đều và không phẩm màu nhân tạo.',
      },
      image: '/images/dried-mango-sorting.webp',
      imageAlt: {
        en: 'Golden soft-dried mango slices during export quality grading',
        vi: 'Xoài sấy dẻo vàng óng trong công đoạn phân loại xuất khẩu',
      },
      specs: [
        {
          label: { en: 'Moisture', vi: 'Độ ẩm' },
          value: { en: '15% – 18%', vi: '15% – 18%' },
        },
        {
          label: { en: 'Cut Style', vi: 'Quy cách lát' },
          value: { en: 'Cheek slices / Strips', vi: 'Lát má xoài / Thanh dài' },
        },
        {
          label: { en: 'Shelf Life', vi: 'Hạn sử dụng' },
          value: { en: '12 months (cool & dry)', vi: '12 tháng (nơi khô mát)' },
        },
        {
          label: { en: 'Trade Terms', vi: 'Điều kiện giao' },
          value: { en: 'FOB Cat Lai / CIF', vi: 'FOB Cát Lái / CIF' },
        },
      ],
    },
    {
      id: 'soft-dried-mango-no-added-sugar',
      category: {
        en: 'Clean-Label Line',
        vi: 'Dòng Không Đường',
      },
      name: {
        en: '100% Pure Soft-Dried Mango (No Added Sugar)',
        vi: 'Xoài Sấy Dẻo Nguyên Chất 100% (Không Đường)',
      },
      description: {
        en: 'Single-ingredient dried mango developed for health-conscious retail markets in Europe, North America, Japan, and Korea.',
        vi: 'Sản phẩm 100% xoài tự nhiên không thêm đường, thiết kế riêng cho thị trường thực phẩm lành mạnh tại EU, Mỹ, Nhật Bản và Hàn Quốc.',
      },
      image: '/images/02_Xoai_say_khong_duong/xoai-say-khong-duong_2026-12-01.webp',
      imageAlt: {
        en: '100% pure unsweetened soft-dried mango slices produced at Phuc Loc An Giang',
        vi: 'Các lát xoài sấy dẻo nguyên chất 100% không đường sản xuất tại Phúc Lộc An Giang',
      },
    specs: [
        {
          label: { en: 'Ingredients', vi: 'Thành phần' },
          value: { en: '100% Fresh Mango', vi: '100% Xoài tươi' },
        },
        {
          label: { en: 'Additives', vi: 'Phụ gia' },
          value: { en: 'No sugar / Non-GMO', vi: 'Không đường / Non-GMO' },
        },
        {
          label: { en: 'Moisture', vi: 'Độ ẩm' },
          value: { en: '14% – 17%', vi: '14% – 17%' },
        },
        {
          label: { en: 'Drying Method', vi: 'Công nghệ' },
          value: { en: 'Low-temp cold drying', vi: 'Sấy lạnh nhiệt độ thấp' },
        },
      ],
    },
    {
      id: 'oem-private-label-pouches',
      category: {
        en: 'OEM / Private Label',
        vi: 'Gia Công Nhãn Riêng',
      },
      name: {
        en: 'Retail-Ready OEM & Private Label Packs',
        vi: 'Đóng Gói Bán Lẻ OEM & Nhãn Riêng (Private Label)',
      },
      description: {
        en: 'Export-packed stand-up zipper pouches and transparent retail bags customized to your brand artwork, barcode, and nutrition panel.',
        vi: 'Đóng gói túi zipper đứng hoặc túi bán lẻ theo thiết kế thương hiệu, mã vạch và bảng thành phần dinh dưỡng của đối tác.',
      },
      image: '/images/01_Xoai_say_deo_5_duong/2711_00_1795748288814_33.webp',
      imageAlt: {
        en: 'Retail zipper pouches filled with golden soft-dried mango ready for dispatch',
        vi: 'Túi zipper bán lẻ đóng gói xoài sấy dẻo vàng tự nhiên sẵn sàng giao hàng',
      },
      specs: [
        {
          label: { en: 'Pack Sizes', vi: 'Trọng lượng túi' },
          value: { en: '100g / 200g / 500g / 1kg', vi: '100g / 200g / 500g / 1kg' },
        },
        {
          label: { en: 'Packaging', vi: 'Bao bì' },
          value: { en: 'Kraft / Clear / Foil Zip', vi: 'Túi Kraft / Trong / Màng ghép' },
        },
        {
          label: { en: 'MOQ (OEM)', vi: 'MOQ Gia công' },
          value: { en: 'Flexible trial & FCL', vi: 'Linh hoạt đơn thử & Cont' },
        },
        {
          label: { en: 'Lead Time', vi: 'Thời gian giao' },
          value: { en: '15 – 25 days', vi: '15 – 25 ngày' },
        },
      ],
    },
    {
      id: 'bulk-export-cartons',
      category: {
        en: 'Wholesale & Industrial',
        vi: 'Hàng Xá & Công Nghiệp',
      },
      name: {
        en: 'Bulk Export Cartons & Ingredient Supply',
        vi: 'Thùng Sỉ Xuất Khẩu & Nguyên Liệu Chế Biến',
      },
      description: {
        en: 'Vacuum or PE-lined master cartons for repackers, confectionery manufacturers, bakery chains, and wholesale food distributors.',
        vi: 'Đóng thùng carton lót túi PE hoặc hút chân không dành cho đơn vị đóng gói lại, nhà máy bánh kẹo và nhà phân phối sỉ.',
      },
      image: '/images/bulk-carton-mango-stacked-01.webp',
      imageAlt: {
        en: 'Stacked golden soft-dried mango slices packed neatly in PE-lined bulk cartons',
        vi: 'Xoài sấy dẻo xếp lớp ngay ngắn bên trong thùng sỉ lót túi PE xuất khẩu',
      },
      specs: [
        {
          label: { en: 'Carton Weight', vi: 'Quy cách thùng' },
          value: { en: '5kg / 10kg / 20kg Net', vi: '5kg / 10kg / 20kg Net' },
        },
        {
          label: { en: 'Inner Liner', vi: 'Lớp lót trong' },
          value: { en: 'Food-grade PE / Vacuum', vi: 'Túi PE thực phẩm / Hút CK' },
        },
        {
          label: { en: 'Grading', vi: 'Phân hạng' },
          value: { en: 'Whole / Strips / Diced', vi: 'Nguyên miếng / Sợi / Hạt lựu' },
        },
        {
          label: { en: 'Shipping', vi: 'Vận chuyển' },
          value: { en: 'LCL / 20ft & 40ft FCL', vi: 'Hàng lẻ LCL / Cont 20ft & 40ft' },
        },
      ],
    },
  ] satisfies CoreProduct[],
};

export const QUOTE_CTA_CONTENT = {
  eyebrow: {
    en: 'Quotation & Sample Inquiry',
    vi: 'Liên Hệ Báo Giá & Gửi Mẫu Thử',
  } satisfies LocalizedText,
  title: {
    en: 'Ready to Source Directly from Our An Giang Plant?',
    vi: 'Sẵn Sàng Nhập Hàng Trực Tiếp Từ Nhà Máy An Giang?',
  } satisfies LocalizedText,
  subtitle: {
    en: 'Share your target volume, packaging format, and delivery destination (Vietnam or international port). Our team will respond with pricing and technical specs within 24 business hours.',
    vi: 'Gửi thông tin sản lượng dự kiến, quy cách đóng gói và địa điểm giao hàng (trong nước hoặc cảng xuất khẩu). Đội ngũ của chúng tôi sẽ phản hồi báo giá và thông số chi tiết trong vòng 24 giờ làm việc.',
  } satisfies LocalizedText,
  commitments: [
    {
      en: '24-hour quotation & product specification sheet',
      vi: 'Phản hồi báo giá & bảng thông số kỹ thuật trong 24 giờ',
    },
    {
      en: 'Sample dispatch via domestic courier or DHL / FedEx for QA evaluation',
      vi: 'Hỗ trợ gửi mẫu kiểm tra chất lượng toàn quốc & quốc tế (DHL / FedEx)',
    },
    {
      en: 'Direct factory pricing for retail, wholesale & OEM private-label orders',
      vi: 'Giá gốc trực tiếp tại xưởng cho đơn hàng sỉ, đại lý & gia công OEM',
    },
  ] satisfies LocalizedText[],
  directChannelsTitle: {
    en: 'Direct Contact Channels',
    vi: 'Kênh Liên Hệ Trực Tiếp',
  } satisfies LocalizedText,
  form: {
    heading: {
      en: 'Request a Quotation',
      vi: 'Gửi Yêu Cầu Báo Giá',
    },
    subHeading: {
      en: 'For domestic distributors, retail partners, importers, and OEM brands.',
      vi: 'Dành cho đại lý phân phối trong nước, nhà bán lẻ, nhà nhập khẩu và thương hiệu OEM.',
    },
    nameLabel: { en: 'Full Name *', vi: 'Họ và tên *' },
    namePlaceholder: { en: 'e.g. David Nguyen', vi: 'VD: Nguyễn Văn A' },
    companyLabel: { en: 'Company / Store & Location *', vi: 'Công ty / Cửa hàng & Khu vực *' },
    companyPlaceholder: {
      en: 'e.g. Pacific Foods Co. (USA / Vietnam)',
      vi: 'VD: Công ty TNHH ABC (TP.HCM / Xuất khẩu)',
    },
    emailLabel: { en: 'Email Address *', vi: 'Email liên hệ *' },
    emailPlaceholder: {
      en: 'contact@company.com',
      vi: 'lienhe@congty.com',
    },
    phoneLabel: { en: 'Phone / WhatsApp', vi: 'Số điện thoại / WhatsApp' },
    phonePlaceholder: { en: '+84 9xx xxx xxx', vi: '+84 9xx xxx xxx' },
    productLabel: { en: 'Product & Format Interest', vi: 'Sản phẩm & Quy cách quan tâm' },
    productOptions: [
      {
        value: 'soft-dried-mango-low-sugar',
        label: {
          en: 'Soft-Dried Mango (Low Sugar)',
          vi: 'Xoài Sấy Dẻo (Ít Đường)',
        },
      },
      {
        value: 'soft-dried-mango-no-sugar',
        label: {
          en: '100% Pure Soft-Dried Mango (No Added Sugar)',
          vi: 'Xoài Sấy Dẻo 100% Không Đường',
        },
      },
      {
        value: 'oem-private-label',
        label: {
          en: 'OEM / Private Label Retail Pouches',
          vi: 'Gia Công OEM / Túi Bán Lẻ Nhãn Riêng',
        },
      },
      {
        value: 'bulk-export-cartons',
        label: {
          en: 'Bulk Export Cartons (5kg / 10kg / 20kg)',
          vi: 'Thùng Sỉ Xuất Khẩu (5kg / 10kg / 20kg)',
        },
      },
    ],
    volumeLabel: {
      en: 'Estimated Volume, Packaging & Destination Port',
      vi: 'Sản lượng dự kiến, bao bì & cảng đến',
    },
    volumePlaceholder: {
      en: 'e.g. 2,000 kg trial order or 1x20ft FCL, 200g pouches, CIF Port of Los Angeles...',
      vi: 'VD: Đơn thử 2.000 kg hoặc 1 cont 20ft, túi 200g, giao FOB Cát Lái / CIF...',
    },
    submitLabel: {
      en: 'Send Inquiry',
      vi: 'Gửi Yêu Cầu Báo Giá',
    },
    helperNote: {
      en: 'Note: Contact details are currently configured with placeholder domain values before final domain activation.',
      vi: 'Lưu ý: Thông tin liên hệ hiện đang dùng biến placeholder tạm và có thể cập nhật tập trung trong src/data/company.ts.',
    },
    successTitle: {
      en: 'Inquiry Recorded',
      vi: 'Đã Ghi Nhận Yêu Cầu Báo Giá',
    },
    successBody: {
      en: 'Thank you for contacting Phuc Loc An Giang. Your inquiry is ready — please also reach out directly via our email, hotline, or WhatsApp below for immediate assistance.',
      vi: 'Cảm ơn Quý khách đã quan tâm đến Phúc Lộc An Giang. Để được xử lý ngay, Quý khách có thể liên hệ trực tiếp qua Email, Số điện thoại hoặc WhatsApp bên cạnh.',
    },
    resetButton: {
      en: 'Send Another Inquiry',
      vi: 'Gửi Yêu Cầu Khác',
    },
  },
};

export const FOOTER_CONTENT = {
  summary: {
    en: 'Direct manufacturer and supplier of premium cold-dried tropical fruits from An Giang Province, Mekong Delta, serving both Vietnam domestic and international export markets.',
    vi: 'Nhà sản xuất trực tiếp các dòng trái cây sấy cao cấp từ vùng nguyên liệu tỉnh An Giang, Đồng bằng sông Cửu Long, phục vụ thị trường trong nước và xuất khẩu.',
  } satisfies LocalizedText,
  headings: {
    navigation: { en: 'Navigation', vi: 'Điều hướng' },
    products: { en: 'Product Lines', vi: 'Dòng sản phẩm' },
    contact: { en: 'Factory & Contact', vi: 'Nhà máy & Liên hệ' },
  },
  labels: {
    address: { en: 'Factory', vi: 'Nhà máy' },
    email: { en: 'Email', vi: 'Email' },
    hotline: { en: 'Phone', vi: 'SĐT' },
    whatsapp: { en: 'WhatsApp', vi: 'WhatsApp' },
    zalo: { en: 'Zalo', vi: 'Zalo' },
  },
  copyright: {
    en: 'All rights reserved.',
    vi: 'Bản quyền thuộc về công ty.',
  } satisfies LocalizedText,
};
