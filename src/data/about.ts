import type { LocalizedText } from '@/types/i18n';

export interface StoryPillar {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface FacilityHighlight {
  value: LocalizedText;
  label: LocalizedText;
}

export interface VisionValueItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface CertificationCard {
  id: string;
  badge: string;
  logo: string;
  certCode?: LocalizedText;
  issuerScope: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  checkpoints: LocalizedText[];
}

export const ABOUT_HERO_CONTENT = {
  breadcrumbHome: {
    en: 'Home',
    vi: 'Trang chủ',
  } satisfies LocalizedText,
  breadcrumbCurrent: {
    en: 'About Us',
    vi: 'Giới Thiệu',
  } satisfies LocalizedText,
  eyebrow: {
    en: 'An Giang Dried Fruit Manufacturer • Domestic & Export',
    vi: 'Nhà Sản Xuất Trái Cây Sấy An Giang • Nội Địa & Xuất Khẩu',
  } satisfies LocalizedText,
  title: {
    en: 'Rooted in An Giang’s Harvest, Built for Global Food Standards',
    vi: 'Gắn Kết Vùng Trồng An Giang, Vận Hành Theo Chuẩn Mực Toàn Cầu',
  } satisfies LocalizedText,
  subtitle: {
    en: 'PHUC LOC AN GIANG ONE MEMBER CO., LTD partners directly with Mekong Delta orchards to produce naturally golden, soft-dried tropical fruits for nationwide Vietnamese retail and international export markets.',
    vi: 'CÔNG TY TNHH MTV PHÚC LỘC AN GIANG hợp tác trực tiếp cùng các nhà vườn vùng Đồng bằng sông Cửu Long để chế biến trái cây sấy dẻo giữ trọn hương vị tự nhiên, phục vụ thị trường Việt Nam và xuất khẩu quốc tế.',
  } satisfies LocalizedText,
  primaryCta: {
    en: 'Explore Our Factory',
    vi: 'Khám Phá Nhà Máy',
  } satisfies LocalizedText,
  entranceCaption: {
    en: 'Phuc Loc An Giang Processing Plant — Thanh Loc Commune, An Giang',
    vi: 'Nhà máy Chế biến Phúc Lộc An Giang — Xã Thạnh Lộc, Tỉnh An Giang',
  } satisfies LocalizedText,
  entranceBadge: {
    en: 'Direct Manufacturer',
    vi: 'Sản Xuất Trực Tiếp',
  } satisfies LocalizedText,
  highlights: [
    {
      value: { en: '8+ Chambers', vi: '8+ Buồng Sấy' },
      label: { en: 'Closed-loop cold drying', vi: 'Hệ thống sấy lạnh khép kín' },
    },
    {
      value: { en: '14% – 18%', vi: '14% – 18%' },
      label: { en: 'Target moisture control', vi: 'Kiểm soát độ ẩm tiêu chuẩn' },
    },
    {
      value: { en: 'Domestic & Global', vi: 'Nội Địa & Quốc Tế' },
      label: { en: 'Retail, wholesale & OEM supply', vi: 'Bán lẻ, phân phối sỉ & OEM' },
    },
  ] satisfies FacilityHighlight[],
};

export const STORY_CONTENT = {
  eyebrow: {
    en: 'Company Story & Vision',
    vi: 'Câu Chuyện & Tầm Nhìn',
  } satisfies LocalizedText,
  title: {
    en: 'From Mekong Delta Orchards to Trusted Shelves Worldwide',
    vi: 'Từ Vườn Xoài Miền Tây Đến Đối Tác Phân Phối Toàn Cầu',
  } satisfies LocalizedText,
  paragraphs: [
    {
      en: 'Established in An Giang Province, PHUC LOC AN GIANG ONE MEMBER CO., LTD works directly alongside local fruit growers to harvest mangoes at peak maturity, preserving natural golden color, fiber tenderness, and balanced tropical Brix.',
      vi: 'Đặt trụ sở và nhà máy tại tỉnh An Giang, CÔNG TY TNHH MTV PHÚC LỘC AN GIANG hợp tác thu mua trực tiếp cùng nhà vườn địa phương khi trái đạt độ chín tối ưu, giúp giữ trọn màu vàng tự nhiên, thớ thịt dẻo mềm và độ ngọt Brix hài hòa.',
    },
    {
      en: 'Our facility bridges agricultural abundance with disciplined food manufacturing. Whether fulfilling domestic supermarket and distributor orders across Vietnam or containerized shipments for overseas importers and private-label brands, every batch undergoes documented inspection from intake to dispatch.',
      vi: 'Nhà máy kết nối nguồn nông sản trù phú với quy trình chế biến thực phẩm chuẩn hóa. Dù phục vụ hệ thống siêu thị, đại lý trong nước hay các lô hàng xuất khẩu và gia công nhãn riêng quốc tế, từng mẻ sản xuất đều được kiểm soát và lưu hồ sơ truy xuất từ khâu nguyên liệu đến khi xuất xưởng.',
    },
  ] satisfies LocalizedText[],
  factsLabels: {
    legalEntity: { en: 'Legal Entity', vi: 'Tên pháp lý' },
    plantLocation: { en: 'Plant Address', vi: 'Địa chỉ nhà máy' },
    marketsServed: { en: 'Markets Served', vi: 'Thị trường phục vụ' },
    marketsValue: {
      en: 'Vietnam Nationwide Distribution & International Export',
      vi: 'Phân phối toàn quốc Việt Nam & Xuất khẩu quốc tế',
    },
    supplyFormats: { en: 'Supply Formats', vi: 'Quy cách cung ứng' },
    supplyValue: {
      en: 'Retail Pouches (100g–500g), Bulk Cartons (5kg–10kg), Custom OEM',
      vi: 'Túi bán lẻ (100g–500g), Thùng sỉ (5kg–10kg), Gia công OEM',
    },
  },
  visionMission: [
    {
      id: 'vision',
      title: {
        en: 'Our Vision',
        vi: 'Tầm Nhìn',
      },
      description: {
        en: 'To become a trusted Mekong Delta dried-fruit manufacturing partner recognized across Vietnam and international markets for clean-label quality, consistent moisture control, and transparent farm-to-pack traceability.',
        vi: 'Trở thành đơn vị sản xuất trái cây sấy uy tín hàng đầu tại Đồng bằng sông Cửu Long, được đối tác trong nước và quốc tế tin chọn nhờ chất lượng sạch, độ ổn định cao và truy xuất nguồn gốc minh bạch.',
      },
    },
    {
      id: 'mission',
      title: {
        en: 'Our Mission',
        vi: 'Sứ Mệnh',
      },
      description: {
        en: 'Elevate the value of An Giang tropical fruits through modern cold-drying technology while supporting local growers with stable harvest partnerships and delivering dependable supply to every customer.',
        vi: 'Nâng tầm giá trị nông sản An Giang bằng công nghệ sấy lạnh hiện đại, đồng hành bền vững cùng nhà vườn địa phương và mang đến nguồn cung ổn định cho mọi đối tác phân phối.',
      },
    },
  ] satisfies VisionValueItem[],
  pillars: [
    {
      id: 'origin',
      title: {
        en: 'Direct Orchard Sourcing',
        vi: 'Thu Mua Tận Vùng Trồng',
      },
      description: {
        en: 'Short post-harvest transit from An Giang farms minimizes bruising and preserves fresh aroma before processing.',
        vi: 'Khoảng cách vận chuyển ngắn từ vườn An Giang giúp hạn chế dập nát và giữ trọn hương thơm tươi mới trước khi sơ chế.',
      },
    },
    {
      id: 'technology',
      title: {
        en: 'Closed-Loop Cold Dehydration',
        vi: 'Công Nghệ Sấy Lạnh Khép Kín',
      },
      description: {
        en: 'Gentle, low-temperature dehumidification prevents caramel scorching while locking in natural vitamins and chewiness.',
        vi: 'Tách ẩm ở nhiệt độ thấp giúp lát xoài không bị sậm màu hay cháy cạnh, giữ nguyên dưỡng chất và độ dẻo đặc trưng.',
      },
    },
    {
      id: 'partnership',
      title: {
        en: 'Flexible Domestic & Export Fulfillment',
        vi: 'Cung Ứng Linh Hoạt Nội Địa & Xuất Khẩu',
      },
      description: {
        en: 'Tailored sugar levels, cut profiles, and full export documentation for wholesalers, retail chains, and foodservice buyers.',
        vi: 'Tùy chỉnh tỷ lệ đường, quy cách cắt lát và bộ chứng từ xuất khẩu đầy đủ cho nhà phân phối, chuỗi bán lẻ và kênh HORECA.',
      },
    },
  ] satisfies StoryPillar[],
};

export const CERTIFICATIONS_CONTENT = {
  eyebrow: {
    en: 'Food Safety & Export Compliance',
    vi: 'An Toàn Thực Phẩm & Hồ Sơ Xuất Khẩu',
  } satisfies LocalizedText,
  title: {
    en: 'Quality Certifications & Shipment Documentation',
    vi: 'Chứng Nhận Chất Lượng & Bộ Chứng Từ Giao Thương',
  } satisfies LocalizedText,
  description: {
    en: 'Every domestic and international shipment is backed by documented quality management, food safety licensing, and batch-level laboratory verification.',
    vi: 'Mỗi lô hàng phân phối nội địa hay xuất khẩu đều được bảo chứng bởi hệ thống quản lý chất lượng, giấy phép an toàn thực phẩm và kết quả kiểm nghiệm theo lô.',
  } satisfies LocalizedText,
  scopeHeading: {
    en: 'Compliance Scope',
    vi: 'Phạm Vi Áp Dụng',
  } satisfies LocalizedText,
  cards: [
    {
      id: 'iso-22000',
      badge: 'ISO 22000:2018',
      logo: '/images/certs/iso-22000.svg',
      certCode: {
        en: 'Cert No. 10282026CN • Valid 23/09/2026 – 22/09/2029',
        vi: 'Số GCN: 10282026CN • Hiệu lực 23/09/2026 – 22/09/2029',
      },
      issuerScope: {
        en: 'SAINCO Food Safety Management System',
        vi: 'Hệ thống Quản lý An toàn Thực phẩm SAINCO',
      },
      title: {
        en: 'ISO 22000:2018 Food Safety Management',
        vi: 'Hệ Thống Quản Lý An Toàn Thực Phẩm ISO 22000:2018',
      },
      description: {
        en: 'Officially assessed and certified for agricultural production, soft-dried and crispy-fried fruits (mango, jackfruit, pineapple) with full batch traceability.',
        vi: 'Được đánh giá và cấp chứng nhận cho phạm vi sản xuất nông sản, trái cây sấy dẻo và chiên giòn (xoài, mít, thơm) với truy xuất mã lô đầy đủ.',
      },
      checkpoints: [
        {
          en: 'Verified production scope for mango, jackfruit & pineapple',
          vi: 'Phạm vi chứng nhận cho xoài, mít & thơm sấy',
        },
        {
          en: 'Lot-code traceability across all 8+ drying chambers',
          vi: 'Truy xuất mã lô xuyên suốt 8+ buồng sấy lạnh',
        },
      ],
    },
    {
      id: 'iaf-boa',
      badge: 'IAF • BoA',
      logo: '/images/certs/iaf-boa.svg',
      certCode: {
        en: 'Accreditation Code: VICAS 096-FSMS',
        vi: 'Mã công nhận: VICAS 096-FSMS',
      },
      issuerScope: {
        en: 'International Accreditation Forum & BoA Vietnam',
        vi: 'Tổ chức Công nhận Quốc tế IAF & BoA Việt Nam',
      },
      title: {
        en: 'IAF & BoA International Accreditation',
        vi: 'Công Nhận Quốc Tế IAF & BoA Việt Nam',
      },
      description: {
        en: 'Multilateral recognition under IAF and Bureau of Accreditation (BoA) ensuring our ISO 22000:2018 certification is accepted by overseas buyers and retail chains.',
        vi: 'Chứng nhận được công nhận đa phương quốc tế qua IAF và Văn phòng Công nhận Chất lượng (BoA), thuận lợi cho đối tác nhập khẩu toàn cầu.',
      },
      checkpoints: [
        {
          en: 'Cross-border recognition under IAF MLA',
          vi: 'Thừa nhận lẫn nhau xuyên biên giới theo thỏa ước IAF MLA',
        },
        {
          en: 'Periodic surveillance & internal audit compliance',
          vi: 'Giám sát định kỳ & tuân thủ đánh giá chất lượng hàng năm',
        },
      ],
    },
    {
      id: 'haccp',
      badge: 'HACCP',
      logo: '/images/certs/haccp.svg',
      issuerScope: {
        en: 'Hazard Analysis & Critical Control Points',
        vi: 'Phân tích mối nguy & Điểm kiểm soát tới hạn',
      },
      title: {
        en: 'HACCP Food Safety System',
        vi: 'Hệ Thống An Toàn Thực Phẩm HACCP',
      },
      description: {
        en: 'Systematic preventive controls covering raw fruit reception, washing sanitation, cold-drying parameters, and airtight sealing.',
        vi: 'Kiểm soát phòng ngừa xuyên suốt từ khâu tiếp nhận nguyên liệu, vệ sinh sơ chế, thông số sấy lạnh đến hàn kín bao bì.',
      },
      checkpoints: [
        {
          en: 'Biological, chemical & physical hazard monitoring',
          vi: 'Giám sát mối nguy sinh học, hóa học & vật lý',
        },
        {
          en: 'Verified moisture & water activity thresholds',
          vi: 'Kiểm soát ngưỡng độ ẩm & hoạt độ nước ổn định',
        },
      ],
    },
    {
      id: 'fda',
      badge: 'FDA',
      logo: '/images/certs/fda.svg',
      issuerScope: {
        en: 'US Market Compliance & Labeling',
        vi: 'Đáp Ứng Quy Chuẩn Xuất Khẩu Hoa Kỳ',
      },
      title: {
        en: 'FDA Export Readiness',
        vi: 'Tiêu Chuẩn Đăng Ký & Tuân Thủ FDA',
      },
      description: {
        en: 'Facility compliance alignment, allergen control, and nutrition/ingredient labeling readiness supporting US import clearance.',
        vi: 'Tuân thủ điều kiện cơ sở sản xuất thực phẩm, kiểm soát chất gây dị ứng và chuẩn hóa nhãn dinh dưỡng phục vụ thông quan Hoa Kỳ.',
      },
      checkpoints: [
        {
          en: 'US Nutrition Facts & ingredient declaration support',
          vi: 'Hỗ trợ chuẩn hóa bảng Nutrition Facts & thành phần',
        },
        {
          en: 'Clean-label non-sulfite & no-added-sugar lines',
          vi: 'Tùy chọn dòng sạch không chất tẩy trắng, không đường',
        },
      ],
    },
  ] satisfies CertificationCard[],
};
