import type { LocalizedText } from '@/types/i18n';

export interface CapacityMetric {
  value: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ProductionStep {
  step: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  controlPoint: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface FacilityZone {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  objectPosition?: 'top' | 'center';
}

export const FACTORY_HERO_CONTENT = {
  breadcrumbHome: { en: 'Home', vi: 'Trang chủ' } satisfies LocalizedText,
  breadcrumbCurrent: { en: 'Factory', vi: 'Nhà máy' } satisfies LocalizedText,
  eyebrow: {
    en: 'Cold-Drying Processing Plant • An Giang, Vietnam',
    vi: 'Nhà Máy Sấy Lạnh Khép Kín • An Giang, Việt Nam',
  } satisfies LocalizedText,
  title: {
    en: 'Precision Cold-Drying Infrastructure Built for Consistent Quality',
    vi: 'Hệ Thống Nhà Máy Sấy Lạnh Quy Chuẩn Cho Chất Lượng Ổn Định',
  } satisfies LocalizedText,
  subtitle: {
    en: 'Located in Rach Gia, An Giang Province, our closed-loop processing plant combines 8+ cold-drying chambers, 304 stainless-steel preparation rooms, and strict lot traceability for domestic and export fulfillment.',
    vi: 'Đặt xưởng sản xuất tại Rạch Giá, tỉnh An Giang, dây chuyền chế biến khép kín của chúng tôi vận hành hệ thống 8+ buồng sấy lạnh, phòng sơ chế inox 304 và quy trình truy xuất mã lô nghiêm ngặt cho thị trường nội địa và xuất khẩu.',
  } satisfies LocalizedText,
  primaryCta: {
    en: 'Request Factory Quote',
    vi: 'Nhận Báo Giá Tại Xưởng',
  } satisfies LocalizedText,
  secondaryCta: {
    en: 'View Photo & Video Gallery',
    vi: 'Xem Thư Viện Nhà Máy',
  } satisfies LocalizedText,
  heroImage: '/images/drying-corridor-01.webp',
  heroImageAlt: {
    en: 'Stainless insulated cold-drying chamber corridor at Phuc Loc An Giang factory',
    vi: 'Hành lang hệ thống buồng sấy lạnh inox tại nhà máy Phúc Lộc An Giang',
  } satisfies LocalizedText,
  heroCaption: {
    en: 'Closed-Loop Cold-Drying Corridor — An Giang Plant',
    vi: 'Hành lang buồng sấy lạnh khép kín — Nhà máy An Giang',
  } satisfies LocalizedText,
};

export const FACTORY_METRICS: CapacityMetric[] = [
  {
    value: { en: '8+ Chambers', vi: '8+ Buồng Sấy' },
    label: { en: 'Cold-Drying Capacity', vi: 'Hệ thống buồng sấy lạnh' },
    detail: {
      en: 'Independent chamber temperature & humidity curves holding 14%–18% target moisture.',
      vi: 'Kiểm soát nhiệt độ và độ ẩm độc lập từng buồng, ổn định độ ẩm thành phẩm 14%–18%.',
    },
  },
  {
    value: { en: '100% Origin', vi: '100% Vùng Trồng' },
    label: { en: 'An Giang Orchard Sourcing', vi: 'Vùng nguyên liệu An Giang' },
    detail: {
      en: 'Short farm-to-factory intake protects fresh mango aroma, golden hue, and natural Brix.',
      vi: 'Thu mua trực tiếp tại vườn giúp trái xoài giữ trọn hương thơm, màu vàng tự nhiên và độ Brix.',
    },
  },
  {
    value: { en: '304 Steel', vi: 'Inox 304' },
    label: { en: 'Food-Grade Sanitation', vi: 'Dây chuyền chuẩn thực phẩm' },
    detail: {
      en: 'One-way zoning across raw intake, peeling, tray staging, drying, and clean packing.',
      vi: 'Phân luồng một chiều từ tiếp nhận, sơ chế, xếp khay, sấy lạnh đến đóng gói sạch.',
    },
  },
  {
    value: { en: 'Retail & Bulk', vi: 'Bán Lẻ & Đóng Xá' },
    label: { en: 'Flexible Packing Formats', vi: 'Quy cách đóng gói đa dạng' },
    detail: {
      en: 'Supports 100g–500g retail pouches, OEM private label packs, and 5kg–10kg bulk cartons.',
      vi: 'Đáp ứng linh hoạt túi bán lẻ 100g–500g, gia công OEM nhãn riêng và thùng sỉ 5kg–10kg.',
    },
  },
];

export const FACTORY_PROCESS_CONTENT = {
  eyebrow: {
    en: 'Closed-Loop Production Line',
    vi: 'Quy Trình Sản Xuất Khép Kín',
  } satisfies LocalizedText,
  title: {
    en: '6-Stage Cold-Drying Manufacturing Workflow',
    vi: 'Quy Trình Sấy Lạnh 6 Công Đoạn Kiểm Soát Nghiêm Ngặt',
  } satisfies LocalizedText,
  description: {
    en: 'Every zone is physically separated and equipped with food-grade 304 stainless steel surfaces to maintain hygiene integrity from fresh fruit arrival to final dispatch.',
    vi: 'Mỗi phân khu chế biến được bố trí tách biệt với hệ thống bàn, khay và thiết bị inox 304 chuẩn thực phẩm nhằm đảm bảo vệ sinh an toàn từ tiếp nhận trái tươi đến khi xuất xưởng.',
  } satisfies LocalizedText,
  stepPrefix: {
    en: 'Step',
    vi: 'Bước',
  } satisfies LocalizedText,
  steps: [
    {
      step: '01',
      title: {
        en: 'Raw Fruit Selection',
        vi: 'Tuyển Chọn Nguyên Liệu Tươi',
      },
      subtitle: {
        en: 'Ripeness & Brix Screening',
        vi: 'Phân loại độ chín & độ Brix',
      },
      description: {
        en: 'Fresh mangoes arrive in ventilated harvest crates under our covered intake bay and are inspected for maturity, skin condition, and uniform sweetness.',
        vi: 'Xoài tươi được tập kết bằng sọt thông thoáng tại khu tiếp nhận có mái che, kiểm tra độ già, tình trạng vỏ và độ ngọt đồng đều trước khi vào xưởng.',
      },
      controlPoint: {
        en: 'QC Check: Orchard batch logging & ripeness sorting',
        vi: 'Kiểm soát QC: Ghi nhận mã lô vườn & phân độ chín',
      },
      image: '/images/fresh-mango-crates.webp',
      imageAlt: {
        en: 'Fresh harvested mangoes arranged in ventilated crates at raw intake',
        vi: 'Xoài tươi thu hoạch xếp trong sọt thông thoáng tại khu tiếp nhận nguyên liệu',
      },
    },
    {
      step: '02',
      title: {
        en: 'Washing & Peeling',
        vi: 'Rửa Sạch, Gọt Vỏ & Thái Lát',
      },
      subtitle: {
        en: 'Hygienic 304 Stainless Prep',
        vi: 'Sơ chế trên chuyền Inox 304',
      },
      description: {
        en: 'Fruit is washed in clean water baths, hand-peeled, trimmed, and sliced to consistent thickness in isolated preparation rooms.',
        vi: 'Trái cây được rửa qua nhiều bể nước sạch, gọt vỏ thủ công, loại bỏ phần xơ và thái lát độ dày đồng nhất trong phòng sơ chế riêng biệt.',
      },
      controlPoint: {
        en: 'QC Check: Slice thickness uniformity & sanitation',
        vi: 'Kiểm soát QC: Độ dày lát đồng đều & vệ sinh dụng cụ',
      },
      image: '/images/mango-preparation-room-concept.webp',
      imageAlt: {
        en: 'Clean stainless-steel preparation room for mango washing and slicing',
        vi: 'Phòng sơ chế inox sạch sẽ dành cho công đoạn rửa và thái lát xoài',
      },
    },
    {
      step: '03',
      title: {
        en: 'Tray Staging',
        vi: 'Xếp Khay Định Hình',
      },
      subtitle: {
        en: 'Single-Layer Airflow Layout',
        vi: 'Xếp đơn lớp tối ưu luồng gió',
      },
      description: {
        en: 'Prepared mango slices are spaced evenly on perforated stainless-steel trays stacked onto mobile drying racks for uniform air circulation.',
        vi: 'Từng lát xoài sau sơ chế được xếp dàn đều trên khay inox đục lỗ, đặt lên xe đẩy nhiều tầng để luồng khí sấy tiếp xúc đồng bộ.',
      },
      controlPoint: {
        en: 'QC Check: Non-overlapping tray spacing & rack hygiene',
        vi: 'Kiểm soát QC: Khoảng cách lát không chồng lấp & vệ sinh xe khay',
      },
      image: '/images/mango-tray-staging-concept.webp',
      imageAlt: {
        en: 'Mango slices neatly laid on perforated stainless trays ready for drying',
        vi: 'Các lát xoài tươi xếp gọn gàng trên khay inox đục lỗ chuẩn bị đưa vào sấy',
      },
    },
    {
      step: '04',
      title: {
        en: '8+ Cold-Drying Chambers',
        vi: 'Hệ Thống 8+ Buồng Sấy Lạnh',
      },
      subtitle: {
        en: 'Low-Temp Precision Dehydration',
        vi: 'Tách ẩm nhiệt độ thấp chính xác',
      },
      description: {
        en: 'Racks enter insulated cold-drying chambers where controlled low heat and dehumidified airflow gently reduce moisture to 14%–18%.',
        vi: 'Xe khay được đưa vào hệ thống phòng sấy cách nhiệt, nơi nhiệt độ thấp và luồng gió tách ẩm tuần hoàn giúp giảm độ ẩm từ từ về mức 14%–18%.',
      },
      controlPoint: {
        en: 'QC Check: Chamber temperature, humidity & cycle curve',
        vi: 'Kiểm soát QC: Biểu đồ nhiệt độ, độ ẩm & thời gian từng mẻ',
      },
      image: '/images/drying-room-interior-concept.webp',
      imageAlt: {
        en: 'Interior of insulated stainless cold-drying chamber loaded with mango racks',
        vi: 'Bên trong buồng sấy lạnh cách nhiệt với các xe khay xoài đang vận hành',
      },
    },
    {
      step: '05',
      title: {
        en: 'Hygienic Sorting & Packing',
        vi: 'Phân Loại & Đóng Gói Sạch',
      },
      subtitle: {
        en: 'Cleanroom Manual Grading',
        vi: 'Tuyển chọn thành phẩm phòng sạch',
      },
      description: {
        en: 'Trained staff in protective cleanroom attire inspect color, texture, and size before sealing into retail pouches or PE-lined bulk cartons.',
        vi: 'Đội ngũ công nhân mặc trang phục bảo hộ phòng sạch kiểm tra màu sắc, độ dẻo và kích cỡ từng lát trước khi đóng túi bán lẻ hoặc thùng sỉ lót PE.',
      },
      controlPoint: {
        en: 'QC Check: Visual defect removal & airtight seal check',
        vi: 'Kiểm soát QC: Loại bỏ lát lỗi màu & kiểm tra độ kín mép hàn',
      },
      image: '/images/dried-mango-sorting.webp',
      imageAlt: {
        en: 'Workers in blue cleanroom uniforms sorting golden dried mango slices',
        vi: 'Nhân viên mặc đồ bảo hộ xanh đang phân loại xoài sấy dẻo vàng óng',
      },
    },
    {
      step: '06',
      title: {
        en: 'QA & Dispatch',
        vi: 'Kiểm Định QA & Xuất Xưởng',
      },
      subtitle: {
        en: 'Batch Release & Export Docs',
        vi: 'Nghiệm thu lô hàng & chứng từ',
      },
      description: {
        en: 'Finished cartons undergo final moisture verification, batch lot coding, and palletization alongside COA, C/O, and Phytosanitary records.',
        vi: 'Thùng thành phẩm được kiểm tra độ ẩm lần cuối, in mã lô truy xuất và đóng kiện cùng đầy đủ hồ sơ COA, C/O và Kiểm dịch thực vật.',
      },
      controlPoint: {
        en: 'QC Check: Moisture lab log, weight check & COA release',
        vi: 'Kiểm soát QC: Đo ẩm xuất xưởng, kiểm trọng lượng & cấp COA',
      },
      image: '/images/mango-sorting-packing-room-concept.webp',
      imageAlt: {
        en: 'Clean packing and staging room with finished dried mango packs ready for dispatch',
        vi: 'Phòng đóng gói và hoàn thiện thành phẩm xoài sấy sẵn sàng xuất xưởng',
      },
    },
  ] satisfies ProductionStep[],
};

export const FACILITY_ZONES_CONTENT = {
  eyebrow: {
    en: 'Facility Tour Snapshot',
    vi: 'Các Phân Khu Chức Năng',
  } satisfies LocalizedText,
  title: {
    en: 'Dedicated Processing & Packing Zones',
    vi: 'Hệ Thống Phân Khu Chế Biến & Đóng Gói Tách Biệt',
  } satisfies LocalizedText,
  subtitle: {
    en: 'Inspect how raw receiving, preparation, drying chambers, and packing rooms work in one continuous hygiene-controlled facility.',
    vi: 'Khám phá sự kết nối đồng bộ giữa khu tiếp nhận nguyên liệu, phòng sơ chế, buồng sấy lạnh và khu đóng gói thành phẩm.',
  } satisfies LocalizedText,
  galleryButton: {
    en: 'Open Full Photo & Video Gallery',
    vi: 'Mở Thư Viện Ảnh & Video Đầy Đủ',
  } satisfies LocalizedText,
  zones: [
    {
      id: 'orchard-harvest',
      title: {
        en: 'An Giang Orchard Sourcing',
        vi: 'Vùng Nguyên Liệu Xoài An Giang',
      },
      description: {
        en: 'Tree-bagged mangoes inspected right on the branch before covered intake staging.',
        vi: 'Xoài bao trái sạch được kiểm tra độ chín trực tiếp tại vườn trước khi tập kết về xưởng.',
      },
      image: '/images/orchard-mango-cluster.webp',
      imageAlt: {
        en: 'Fresh green mango cluster in partner orchard in An Giang',
        vi: 'Chùm xoài tươi bao trái tại vùng nguyên liệu An Giang',
      },
    },
    {
      id: 'orchard-harvest-crates',
      title: {
        en: 'Farm-Gate Harvest Transport',
        vi: 'Thu Gom Xoài Tươi Tại Vườn',
      },
      description: {
        en: 'Ventilated plastic crates loaded cleanly at partner orchards for rapid farm-to-plant delivery.',
        vi: 'Xoài tươi hái đúng độ già xếp ngay trong sọt thoáng khí, vận chuyển nhanh từ vườn về xưởng.',
      },
      image: '/images/orchard-mango-harvest-truck.webp',
      imageAlt: {
        en: 'Truck loaded with ventilated crates of fresh green mangoes in partner orchard',
        vi: 'Xe chở đầy các sọt xoài tươi vừa thu hoạch ngay tại vườn trồng nguyên liệu',
      },
    },
    {
      id: 'orchard-mango-trees',
      title: {
        en: 'Contracted Mango Growing Zone',
        vi: 'Vùng Trồng Xoài Liên Kết',
      },
      description: {
        en: 'Mature orchard blocks managed for natural ripeness, clean fruit skin, and steady seasonal supply.',
        vi: 'Vườn xoài trồng đúng quy chuẩn giúp quả sạch đẹp, độ chín đồng đều và nguồn cung ổn định quanh năm.',
      },
      image: '/images/orchard-mango-tree-harvest.webp',
      imageAlt: {
        en: 'Mature mango tree laden with fresh green mangoes in partner orchard',
        vi: 'Cây xoài trưởng thành sai quả tại vùng nguyên liệu liên kết của nhà máy',
      },
    },
    {
      id: 'covered-intake',
      title: {
        en: 'Covered Intake & Staging Bay',
        vi: 'Khu Tiếp Nhận Có Mái Che',
      },
      description: {
        en: 'Shaded, ventilated receiving zone protecting fresh harvested mangoes prior to washing.',
        vi: 'Khu vực tập kết rộng rãi, thoáng khí bảo vệ nguyên liệu xoài tươi trước khi sơ chế.',
      },
      image: '/images/covered-staging-area.webp',
      imageAlt: {
        en: 'Covered raw mango staging yard at An Giang plant',
        vi: 'Khu tập kết nguyên liệu có mái che tại nhà máy An Giang',
      },
    },
    {
      id: 'drying-room-08',
      title: {
        en: 'Numbered Drying Chambers (01–08+)',
        vi: 'Hệ Thống Buồng Sấy Đánh Số (01–08+)',
      },
      description: {
        en: 'Dedicated chamber access enabling strict lot tracking and temperature logging per batch.',
        vi: 'Từng buồng sấy được đánh số riêng biệt phục vụ theo dõi thông số nhiệt ẩm và mã lô.',
      },
      image: '/images/drying-room-08-entrance-concept.webp',
      imageAlt: {
        en: 'Entrance to Drying Chamber No. 08 with stainless steel door',
        vi: 'Cửa vào Buồng Sấy Lạnh số 08 với cửa cách nhiệt inox',
      },
    },
    {
      id: 'packing-staging',
      title: {
        en: 'Clean Packing & Export Dispatch',
        vi: 'Phòng Đóng Gói & Hoàn Thiện',
      },
      description: {
        en: 'Enclosed room equipped for zipper retail pouches, private-label OEM runs, and 5kg–10kg bulk cartons.',
        vi: 'Phòng đóng gói kín phục vụ túi zipper bán lẻ, hàng gia công OEM và thùng sỉ 5kg–10kg.',
      },
      image: '/images/mango-sorting-packing-room-concept.webp',
      imageAlt: {
        en: 'Clean enclosed packing room with sealed dried mango pouches',
        vi: 'Phòng đóng gói kín với các túi xoài sấy thành phẩm',
      },
    },
    {
      id: 'plant-entrance',
      title: {
        en: 'Rach Gia Processing Facility',
        vi: 'Cơ Sở Nhà Xưởng Sản Xuất Rạch Giá',
      },
      description: {
        en: 'Processing plant located at 397 170, Rach Gia, An Giang Province (Registered HQ: No. 443 Phuoc Loi Hamlet, Thanh Loc Commune).',
        vi: 'Nhà xưởng đặt tại 397 170, Rạch Giá, Tỉnh An Giang (Trụ sở công ty: Số 443 ấp Phước Lợi, Xã Thạnh Lộc, Tỉnh An Giang).',
      },
      image: '/images/factory-entrance.webp',
      objectPosition: 'top',
      imageAlt: {
        en: 'Phuc Loc An Giang processing plant main entrance',
        vi: 'Cổng chính cơ sở sản xuất chế biến Phúc Lộc An Giang',
      },
    },
    {
      id: 'export-warehouse',
      title: {
        en: 'Palletized Finished Goods Warehouse',
        vi: 'Kho Thành Phẩm Xếp Pallet',
      },
      description: {
        en: 'Clean, bright storage room staging branded master cartons on pallets for dispatch.',
        vi: 'Kho thành phẩm sạch sẽ, thông thoáng bảo quản các lô thùng hàng trên pallet chờ xuất giao.',
      },
      image: '/images/export-warehouse-cartons.webp',
      imageAlt: {
        en: 'Palletized finished goods cartons inside Phuc Loc An Giang warehouse',
        vi: 'Các lô thùng hàng xếp trên pallet trong kho thành phẩm Phúc Lộc An Giang',
      },
    },
  ] satisfies FacilityZone[],
};
