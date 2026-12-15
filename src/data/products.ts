import type { ImageFitMode, LocalizedText } from '@/types/i18n';

export type ProductCategoryId =
  | 'soft-dried'
  | 'seasoned'
  | 'oem-retail'
  | 'bulk-foodservice';

export interface ProductCategory {
  id: ProductCategoryId;
  label: LocalizedText;
  description: LocalizedText;
}

export interface ProductSpecs {
  ingredients: LocalizedText;
  moisture: LocalizedText;
  brix: LocalizedText;
  shelfLife: LocalizedText;
  packaging: LocalizedText;
  moq: LocalizedText;
  origin: LocalizedText;
  storage: LocalizedText;
}

export interface ProductItem {
  slug: string;
  categoryId: ProductCategoryId;
  categoryLabel: LocalizedText;
  name: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imageFit?: ImageFitMode;
  imagePosition?: string;
  gallery: string[];
  highlights: LocalizedText[];
  specs: ProductSpecs;
  cutStyle: LocalizedText;
  tradeTerms: LocalizedText;
  tcbspCode?: string;
  nutritionPer100g?: LocalizedText;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'soft-dried',
    label: {
      en: 'Classic & Clean-Label',
      vi: 'Xoài Sấy Dẻo Truyền Thống',
    },
    description: {
      en: 'Signature golden soft-dried mango lines in low-sugar and 100% pure no-added-sugar formulations.',
      vi: 'Các dòng xoài sấy dẻo vàng tự nhiên phiên bản ít đường và 100% nguyên chất không đường.',
    },
  },
  {
    id: 'seasoned',
    label: {
      en: 'Seasoned Specialty',
      vi: 'Xoài Sấy Gia Vị Đặc Sản',
    },
    description: {
      en: 'Vibrant sweet-savory-spicy tropical snacking profile tailored for domestic retail and Asian snack markets.',
      vi: 'Hương vị chua ngọt cay mặn hài hòa dành cho hệ thống bán lẻ trong nước và thị trường snack châu Á.',
    },
  },
  {
    id: 'oem-retail',
    label: {
      en: 'Retail & OEM Packs',
      vi: 'Túi Bán Lẻ & Gia Công OEM',
    },
    description: {
      en: 'Shelf-ready stand-up zipper pouches and custom private-label packaging for supermarkets and brand owners.',
      vi: 'Túi zipper đứng đóng gói sẵn và gia công nhãn riêng theo bộ nhận diện của siêu thị và thương hiệu đối tác.',
    },
  },
  {
    id: 'bulk-foodservice',
    label: {
      en: 'Bulk & Foodservice',
      vi: 'Hàng Xá & Nguyên Liệu F&B',
    },
    description: {
      en: 'PE-lined bulk cartons and precision-cut diced or strip formats for repackers, bakeries, and beverage chains.',
      vi: 'Thùng sỉ lót túi PE và quy cách cắt hạt lựu, sợi nhỏ cho đơn vị đóng gói lại, tiệm bánh và chuỗi F&B.',
    },
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'soft-dried-mango-low-sugar',
    categoryId: 'soft-dried',
    categoryLabel: {
      en: 'Signature Export Line',
      vi: 'Sản Phẩm Chủ Lực',
    },
    name: {
      en: 'Soft-Dried Mango — 5% Sugar (Traditional)',
      vi: 'Xoài Sấy Dẻo — 5% Đường (Vị Truyền Thống)',
    },
    shortDescription: {
      en: 'Bright golden An Giang mango cheek slices with gentle 5% sweetness, tender chewiness, and balanced natural acidity.',
      vi: 'Lát má xoài An Giang vàng óng tự nhiên, vị ngọt thanh 5% đường hài hòa, độ dẻo mềm đồng đều và hậu vị chua nhẹ.',
    },
    fullDescription: {
      en: 'Crafted from hand-selected An Giang mangoes harvested at optimal ripeness, our 5% Sugar Soft-Dried Mango undergoes precision cold dehydration across insulated drying chambers. Controlled airflow preserves bright golden color, supple chewiness, and authentic tropical aroma with zero artificial coloring.',
      vi: 'Chế biến từ những trái xoài An Giang tuyển chọn đúng độ chín, Xoài Sấy Dẻo Vị Truyền Thống (5% Đường) được sấy lạnh kiểm soát nhiệt độ và luồng gió trong buồng sấy cách nhiệt khép kín. Quy trình giữ trọn màu vàng tự nhiên, độ dẻo mềm dễ ăn và hương thơm đặc trưng mà không dùng phẩm màu nhân tạo.',
    },
    image: '/images/01_Xoai_say_deo_5_duong/khac_00_1793629739214_8617108833.webp',
    imageAlt: {
      en: 'Golden 5% sugar soft-dried mango cheek slices from Phuc Loc An Giang',
      vi: 'Lát xoài sấy dẻo 5% đường vàng óng tự nhiên tại Phúc Lộc An Giang',
    },
    gallery: [
      '/images/01_Xoai_say_deo_5_duong/khac_00_1793629739214_8617108833.webp',
      '/images/01_Xoai_say_deo_5_duong/fx03_01-hero-golden-mango.webp',
      '/images/01_Xoai_say_deo_5_duong/site_dried-mango-closeup.webp',
      '/images/01_Xoai_say_deo_5_duong/khac_24_1793801504549_8617108833.webp',
      '/images/01_Xoai_say_deo_5_duong/khac_19_1793693547294_8617108833.webp',
    ],
    highlights: [
      {
        en: 'Low-temperature cold drying preserves natural carotenoids, aroma, and pliable slice texture.',
        vi: 'Công nghệ sấy lạnh nhiệt độ thấp giúp giữ màu vàng tự nhiên, hương thơm và thớ xoài dẻo mềm.',
      },
      {
        en: 'Lightly balanced sugar formula suited for both Vietnamese consumers and international supermarket standards.',
        vi: 'Công thức ít đường hài hòa, phù hợp khẩu vị người tiêu dùng Việt Nam lẫn hệ thống siêu thị quốc tế.',
      },
      {
        en: 'Manual final inspection on 304 stainless-steel tables to remove dark spots and uneven cuts.',
        vi: 'Kiểm tra phân loại thủ công trên bàn inox 304 nhằm loại bỏ lát sẫm màu hoặc không đạt kích thước.',
      },
      {
        en: 'Available in retail zipper pouches (100g–500g) or PE-lined bulk cartons (5kg–10kg).',
        vi: 'Linh hoạt đóng gói túi zipper bán lẻ (100g–500g) hoặc thùng carton lót túi PE (5kg–10kg).',
      },
    ],
    specs: {
      ingredients: {
        en: 'Fresh An Giang Mango (95%), Refined Sugar (~4.77% / 5%), Acidity Regulator (Citric Acid – INS 330), Food-Grade Preservative (INS 223; sulfite-free export recipe available).',
        vi: 'Xoài tươi An Giang (95%), đường tinh luyện (~4,77% / 5%), chất điều chỉnh độ acid (Acid citric – INS 330), chất bảo quản cho phép (INS 223; nhận sản xuất không sulfite theo yêu cầu xuất khẩu).',
      },
      moisture: {
        en: '15% – 18%',
        vi: '15% – 18%',
      },
      brix: {
        en: '62° – 68° Brix (finished slice)',
        vi: '62° – 68° Brix (thành phẩm)',
      },
      shelfLife: {
        en: '12 months from manufacturing date',
        vi: '12 tháng kể từ ngày sản xuất',
      },
      packaging: {
        en: 'Retail Pouch: 100g / 250g / 500g / 1kg; Bulk Carton: 5kg / 10kg (food-grade PE liner)',
        vi: 'Túi bán lẻ: 100g / 250g / 500g / 1kg; Thùng sỉ: 5kg / 10kg (lót túi PE thực phẩm)',
      },
      moq: {
        en: '100 kg (Domestic) / 500 kg (Export Trial)',
        vi: '100 kg (Nội địa) / 500 kg (Đơn thử xuất khẩu)',
      },
      origin: {
        en: 'Thanh Loc, An Giang Province, Vietnam',
        vi: 'Thạnh Lộc, Tỉnh An Giang, Việt Nam',
      },
      storage: {
        en: 'Cool, dry place below 25°C, away from direct sunlight; reseal tightly after opening',
        vi: 'Nơi khô ráo, thoáng mát dưới 25°C, tránh ánh nắng trực tiếp; đóng kín miệng túi sau khi mở',
      },
    },
    cutStyle: {
      en: 'Cheek Slices / Long Strips',
      vi: 'Lát má xoài / Thanh dài',
    },
    tradeTerms: {
      en: 'Domestic Delivery / EXW / FOB Cat Lai / CIF',
      vi: 'Giao hàng toàn quốc / EXW / FOB Cát Lái / CIF',
    },
    tcbspCode: '02/PHÚC LỘC AG/2026',
    nutritionPer100g: {
      en: '324 kcal • Protein 1.29g • Carbs 79.1g • Fat 0.22g • Sodium 57.2mg',
      vi: '324 kcal • Đạm 1,29g • Carbohydrate 79,1g • Béo 0,22g • Natri 57,2mg',
    },
  },
  {
    slug: 'soft-dried-mango-no-sugar',
    categoryId: 'soft-dried',
    categoryLabel: {
      en: 'Clean-Label Line',
      vi: 'Dòng Không Đường',
    },
    name: {
      en: '100% Pure Soft-Dried Mango — No Added Sugar',
      vi: 'Xoài Sấy Dẻo Nguyên Chất 100% — Không Đường',
    },
    shortDescription: {
      en: 'Single-ingredient dried mango with zero added sugar or preservatives, developed for clean-label retail and health-focused buyers.',
      vi: 'Sản phẩm 100% xoài tươi nguyên chất không thêm đường hay chất bảo quản, dành cho nhóm khách hàng ăn lành mạnh và thị trường xuất khẩu.',
    },
    fullDescription: {
      en: 'Made exclusively from naturally sweet, vine-ripened Mekong Delta mangoes without a single gram of added cane sugar. Our gentle cold-dehydration curve concentrates the fruit’s own natural fructose and tropical aromatics, delivering a clean ingredient deck ideal for Europe, North America, Japan, Korea, and specialty organic grocers in Vietnam.',
      vi: 'Được làm hoàn toàn từ xoài chín tự nhiên vùng Đồng bằng sông Cửu Long mà không bổ sung bất kỳ gam đường nào. Quy trình sấy lạnh chậm giúp cô đọng vị ngọt tự nhiên và mùi thơm đặc trưng của xoài tươi, đáp ứng tiêu chuẩn nhãn sạch tại châu Âu, Mỹ, Nhật Bản, Hàn Quốc và các cửa hàng thực phẩm sạch trong nước.',
    },
    image: '/images/02_Xoai_say_khong_duong/xoai-say-khong-duong_2026-12-01.webp',
    imageAlt: {
      en: '100% pure no-added-sugar soft-dried mango slices from An Giang',
      vi: 'Lát xoài sấy dẻo nguyên chất 100% không đường tại Phúc Lộc An Giang',
    },
    gallery: [
      '/images/02_Xoai_say_khong_duong/xoai-say-khong-duong_2026-12-01.webp',
      '/images/01_Xoai_say_deo_5_duong/album_photo_54.webp',
      '/images/orchard-mango-fresh-cut.webp',
      '/images/dried-mango-sorting.webp',
    ],
    highlights: [
      {
        en: 'Single ingredient declaration: 100% Fresh Mango — Non-GMO, no added sugar, no sulfites.',
        vi: 'Bảng thành phần tối giản: 100% Xoài tươi — không biến đổi gen, không thêm đường, không chất tẩy.',
      },
      {
        en: 'Ripeness-sorted at raw intake to guarantee consistent natural sweetness without sweeteners.',
        vi: 'Phân loại độ chín ngay từ khâu tiếp nhận để đảm bảo độ ngọt tự nhiên đồng đều.',
      },
      {
        en: 'Batch-level traceability and COA testing support for strict import inspections.',
        vi: 'Hỗ trợ truy xuất nguồn gốc theo lô và phiếu kiểm nghiệm COA cho các thị trường kiểm dịch khắt khe.',
      },
      {
        en: 'Packaged in high-barrier retail pouches (100g–500g) or nitrogen-flushed / vacuum bulk cartons (5kg–10kg).',
        vi: 'Đóng gói túi màng ghép cản ẩm (100g–500g) hoặc thùng sỉ 5kg–10kg hút chân không / lót PE.',
      },
    ],
    specs: {
      ingredients: {
        en: '100% Natural Ripe An Giang Mango (No added sugar, no artificial coloring, no sweeteners).',
        vi: '100% Xoài tươi chín tự nhiên vùng trồng An Giang (Không đường, không phẩm màu, không chất tạo ngọt).',
      },
      moisture: {
        en: '14% – 17%',
        vi: '14% – 17%',
      },
      brix: {
        en: '54° – 60° Brix (natural fruit sugars)',
        vi: '54° – 60° Brix (độ ngọt tự nhiên từ trái cây)',
      },
      shelfLife: {
        en: '12 months (unopened barrier pack)',
        vi: '12 tháng (trong bao bì kín nguyên vẹn)',
      },
      packaging: {
        en: 'Retail Pouch: 100g / 150g / 250g / 500g; Bulk Carton: 5kg / 10kg (PE-lined or vacuum)',
        vi: 'Túi bán lẻ: 100g / 150g / 250g / 500g; Thùng sỉ: 5kg / 10kg (lót PE hoặc hút chân không)',
      },
      moq: {
        en: '100 kg (Domestic) / 500 kg (Export Trial)',
        vi: '100 kg (Nội địa) / 500 kg (Đơn thử xuất khẩu)',
      },
      origin: {
        en: 'Thanh Loc, An Giang Province, Vietnam',
        vi: 'Thạnh Lộc, Tỉnh An Giang, Việt Nam',
      },
      storage: {
        en: 'Store in a cool, dry warehouse (18°C–24°C, RH < 65%) away from sunlight',
        vi: 'Bảo quản nơi khô mát (18°C–24°C, độ ẩm < 65%), tránh ánh nắng trực tiếp',
      },
    },
    cutStyle: {
      en: 'Whole Cheek Slices / Strips',
      vi: 'Nguyên lát má xoài / Thanh dài',
    },
    tradeTerms: {
      en: 'Domestic Delivery / EXW / FOB Cat Lai / CIF',
      vi: 'Giao hàng toàn quốc / EXW / FOB Cát Lái / CIF',
    },
  },
  {
    slug: 'chili-salt-soft-dried-mango',
    categoryId: 'seasoned',
    categoryLabel: {
      en: 'Seasoned Snack Line',
      vi: 'Dòng Gia Vị Đặc Sản',
    },
    name: {
      en: 'Soft-Dried Mango with Chili & Salt',
      vi: 'Xoài Sấy Dẻo Muối Ớt',
    },
    shortDescription: {
      en: 'Tangy-sweet dried mango strips coated evenly with fine sea salt and aromatic red chili for high-repeat snacking.',
      vi: 'Thanh xoài sấy dẻo chua ngọt hòa quyện cùng muối biển mịn và ớt đỏ thơm cay, kích thích vị giác cho kênh ăn vặt và bán lẻ.',
    },
    fullDescription: {
      en: 'Combining slightly tart-sweet Mekong Delta mangoes with finely milled Vietnamese sea salt and aromatic chili flakes, this crowd-favorite SKU delivers an addictive sweet-tangy-spicy balance. Formulated to prevent clumping or excessive stickiness on retail shelves while maintaining tender bite.',
      vi: 'Kết hợp những trái xoài ĐBSCL có độ chua ngọt hài hòa cùng muối biển xay mịn và ớt đỏ thơm nồng, sản phẩm mang đến hương vị chua – ngọt – mặn – cay cuốn hút. Công thức xử lý bề mặt giúp lát xoài ráo tay, không bết dính trên kệ hàng nhưng vẫn giữ độ dẻo mềm bên trong.',
    },
    image: '/images/03_Xoai_say_muoi_ot/xoai-say-muoi-ot_2026-12-01.webp',
    imageAlt: {
      en: 'Soft-dried An Giang mango slices coated with sea salt and natural red chili',
      vi: 'Xoài sấy dẻo An Giang áo muối biển và ớt đỏ tự nhiên tại xưởng Phúc Lộc',
    },
    gallery: [
      '/images/03_Xoai_say_muoi_ot/xoai-say-muoi-ot_2026-12-01.webp',
      '/images/01_Xoai_say_deo_5_duong/khac_32_t_i_xu_ng.webp',
      '/images/orchard-mango-cluster.webp',
      '/images/01_Xoai_say_deo_5_duong/2711_00_1795748288814_33.webp',
    ],
    highlights: [
      {
        en: 'Customizable spice heat level (Mild / Standard / Extra Spicy) for regional consumer preferences.',
        vi: 'Tùy chỉnh cấp độ cay (Ít cay / Tiêu chuẩn / Cay nồng) theo thị hiếu từng khu vực.',
      },
      {
        en: 'Dry-coated finish stays clean and non-sticky inside transparent or kraft retail pouches.',
        vi: 'Bề mặt áo gia vị khô ráo, không bị chảy nước hay bám dính khi đóng túi trong hoặc túi kraft.',
      },
      {
        en: 'Strong repeat purchase velocity in convenience stores, duty-free gift shops, and online retail.',
        vi: 'Tỷ lệ mua lại cao tại cửa hàng tiện lợi, cửa hàng quà tặng du lịch và kênh thương mại điện tử.',
      },
      {
        en: 'Supplied in 100g–500g retail zipper pouches or 5kg–10kg bulk cartons for repackers.',
        vi: 'Cung cấp dạng túi zipper 100g–500g bán lẻ hoặc thùng xá 5kg–10kg cho đơn vị đóng gói lại.',
      },
    ],
    specs: {
      ingredients: {
        en: 'Fresh An Giang Mango (93.1%), Refined Sugar (4.67%), Natural Chili & Sea Salt (2%), Acidity Regulator (Citric Acid – INS 330), Food-Grade Preservative (INS 223).',
        vi: 'Xoài tươi An Giang (93,1%), đường tinh luyện (4,67%), muối ớt tự nhiên (2%), chất điều chỉnh độ acid (Acid citric – INS 330), chất bảo quản cho phép (INS 223).',
      },
      moisture: {
        en: '15% – 18%',
        vi: '15% – 18%',
      },
      brix: {
        en: '60° – 66° Brix (sweet-tangy base)',
        vi: '60° – 66° Brix (nền xoài chua ngọt)',
      },
      shelfLife: {
        en: '12 months in sealed moisture-barrier packaging',
        vi: '12 tháng trong bao bì kín chống ẩm',
      },
      packaging: {
        en: 'Retail Pouch: 100g / 250g / 500g / 1kg; Bulk Carton: 5kg / 10kg (double PE liner)',
        vi: 'Túi bán lẻ: 100g / 250g / 500g / 1kg; Thùng sỉ: 5kg / 10kg (lót 2 lớp túi PE)',
      },
      moq: {
        en: '100 kg (Domestic) / 500 kg (Export Trial)',
        vi: '100 kg (Nội địa) / 500 kg (Đơn thử xuất khẩu)',
      },
      origin: {
        en: 'Thanh Loc, An Giang Province, Vietnam',
        vi: 'Thạnh Lộc, Tỉnh An Giang, Việt Nam',
      },
      storage: {
        en: 'Cool, dry area below 25°C; keep tightly sealed to preserve chili aroma and salt crispness',
        vi: 'Nơi khô ráo, mát mẻ dưới 25°C; đậy kín sau khi mở để giữ hương ớt và độ ráo bề mặt',
      },
    },
    cutStyle: {
      en: 'Uniform Strips / Medium Slices',
      vi: 'Thanh dài đồng đều / Lát vừa',
    },
    tradeTerms: {
      en: 'Domestic Delivery / EXW / FOB Cat Lai / CIF',
      vi: 'Giao hàng toàn quốc / EXW / FOB Cát Lái / CIF',
    },
    tcbspCode: '01/PHÚC LỘC AG/2026',
    nutritionPer100g: {
      en: '321 kcal • Protein 1.29g • Carbs 78.6g • Fat 0.21g • Sodium 206mg',
      vi: '321 kcal • Đạm 1,29g • Carbohydrate 78,6g • Béo 0,21g • Natri 206mg',
    },
  },
  {
    slug: 'retail-oem-dried-mango-pouch',
    categoryId: 'oem-retail',
    categoryLabel: {
      en: 'Retail & OEM Private Label',
      vi: 'Túi Bán Lẻ & Gia Công OEM',
    },
    name: {
      en: 'Retail-Ready & OEM Private Label Packs',
      vi: 'Đóng Gói Bán Lẻ & Gia Công Nhãn Riêng OEM',
    },
    shortDescription: {
      en: 'Shelf-ready stand-up zipper pouches and gift boxes customized with your brand artwork, barcodes, and multilingual nutrition panels.',
      vi: 'Túi zipper đứng và hộp quà sẵn sàng lên kệ, tùy chỉnh trọn gói theo thiết kế thương hiệu, mã vạch và bảng dinh dưỡng đa ngôn ngữ.',
    },
    fullDescription: {
      en: 'Launch or expand your dried fruit brand directly from our An Giang packing line. We handle end-to-end production—from mango formulation (Low Sugar, No Added Sugar, or Chili Salt) to pouch sealing, date coding, carton labeling, and export documentation. Ideal for supermarket private labels, specialty food brands, and regional distributors.',
      vi: 'Phát triển thương hiệu trái cây sấy riêng trực tiếp từ dây chuyền đóng gói tại An Giang của chúng tôi. Nhà máy đảm nhận trọn quy trình từ công thức xoài (Ít Đường, Không Đường hoặc Muối Ớt) đến hàn miệng túi, in hạn sử dụng, dán nhãn thùng và hồ sơ xuất khẩu. Giải pháp tối ưu cho nhãn hàng riêng siêu thị, thương hiệu đặc sản và nhà phân phối khu vực.',
    },
    image: '/images/01_Xoai_say_deo_5_duong/2711_00_1795748288814_33.webp',
    imageAlt: {
      en: 'Stand-up zipper pouches filled with golden soft-dried mango alongside export master cartons',
      vi: 'Túi zipper đứng đóng gói xoài sấy dẻo vàng tự nhiên cùng thùng carton xuất khẩu',
    },
    gallery: [
      '/images/01_Xoai_say_deo_5_duong/2711_00_1795748288814_33.webp',
      '/images/01_Xoai_say_deo_5_duong/khac_01_1793629745883_8617108833.webp',
      '/images/01_Xoai_say_deo_5_duong/khac_00_1793629739214_8617108833.webp',
      '/images/export-warehouse-cartons.webp',
    ],
    highlights: [
      {
        en: 'Flexible pouch styles: Kraft paper window, matte laminated stand-up zip, or clear PET/PE bags.',
        vi: 'Đa dạng kiểu túi: Kraft có cửa sổ, túi màng ghép mờ zipper đứng, hoặc túi trong PET/PE.',
      },
      {
        en: 'Supports custom EAN-13 / UPC barcodes, QR traceability, and EN/VI/JP/KR nutrition labels.',
        vi: 'Hỗ trợ in mã vạch EAN-13 / UPC, mã QR truy xuất và bảng thành phần theo ngôn ngữ thị trường đích.',
      },
      {
        en: 'Low-barrier sticker-label option for fast market testing before committing to gravure-printed film.',
        vi: 'Tùy chọn dán decal lên túi trơn cho đơn hàng thử nghiệm nhanh trước khi in trục đồng số lượng lớn.',
      },
      {
        en: 'Full retail pack range from 100g to 500g plus master display cartons ready for distribution.',
        vi: 'Đầy đủ trọng lượng bán lẻ từ 100g đến 500g kèm thùng carton trưng bày sẵn sàng phân phối.',
      },
    ],
    specs: {
      ingredients: {
        en: 'Customizable: Low Sugar, 100% Pure No Added Sugar, or Chili & Salt An Giang Mango',
        vi: 'Tùy chọn công thức: Xoài Ít Đường, 100% Không Đường, hoặc Muối Ớt An Giang',
      },
      moisture: {
        en: '14% – 18% (per selected recipe)',
        vi: '14% – 18% (tùy theo công thức lựa chọn)',
      },
      brix: {
        en: '54° – 68° Brix (per formulation)',
        vi: '54° – 68° Brix (theo dòng sản phẩm chọn)',
      },
      shelfLife: {
        en: '12 months in laminated high-barrier pouch',
        vi: '12 tháng trong túi màng ghép cản ẩm cao',
      },
      packaging: {
        en: 'Retail Pouch: 100g / 150g / 200g / 250g / 500g; Master Bulk Carton: 5kg / 10kg',
        vi: 'Túi bán lẻ: 100g / 150g / 200g / 250g / 500g; Thùng ngoài: 5kg / 10kg',
      },
      moq: {
        en: '500 pouches (sticker label) / 5,000 pouches (custom printed film)',
        vi: '500 túi (dán nhãn decal) / 5.000 túi (in túi màng ghép riêng)',
      },
      origin: {
        en: 'Thanh Loc, An Giang Province, Vietnam',
        vi: 'Thạnh Lộc, Tỉnh An Giang, Việt Nam',
      },
      storage: {
        en: 'Cool, dry storage below 25°C; avoid humidity and direct sunlight',
        vi: 'Bảo quản nơi khô thoáng dưới 25°C, tránh ẩm ướt và ánh nắng trực tiếp',
      },
    },
    cutStyle: {
      en: 'Premium Cheek Slices / Consumer Strips',
      vi: 'Lát má xoài tuyển / Thanh vừa ăn',
    },
    tradeTerms: {
      en: 'Domestic Delivery / EXW / FOB Cat Lai / CIF',
      vi: 'Giao hàng toàn quốc / EXW / FOB Cát Lái / CIF',
    },
  },
  {
    slug: 'wholesale-bulk-dried-mango-carton',
    categoryId: 'bulk-foodservice',
    categoryLabel: {
      en: 'Wholesale Bulk Supply',
      vi: 'Thùng Sỉ & Xuất Khẩu',
    },
    name: {
      en: 'Wholesale Bulk Cartons 5kg / 10kg',
      vi: 'Xoài Sấy Dẻo Thùng Sỉ 5kg / 10kg',
    },
    shortDescription: {
      en: 'Food-grade PE-lined or vacuum-packed 5kg and 10kg master cartons built for wholesalers, repackers, and container shipments.',
      vi: 'Thùng carton 5kg và 10kg lót túi PE thực phẩm hoặc hút chân không dành cho đại lý sỉ, đơn vị đóng gói lại và xuất khẩu đường biển.',
    },
    fullDescription: {
      en: 'Engineered for high-efficiency logistics, repacking facilities, and wholesale distributors across Vietnam and overseas ports. Each 5-ply export-grade master carton protects inner food-grade PE bags against moisture and crushing during LCL or full-container (20ft/40ft FCL) transit, with consistent grading inside every batch.',
      vi: 'Thiết kế tối ưu cho vận chuyển đường dài, cơ sở đóng gói lại và hệ thống phân phối sỉ trong nước lẫn xuất khẩu. Mỗi thùng carton 5 lớp chuẩn xuất khẩu được lót túi PE thực phẩm hoặc hút chân không bên trong giúp chống ẩm và chống móp méo khi đi hàng lẻ LCL hay nguyên container 20ft/40ft.',
    },
    image: '/images/bulk-carton-mango-stacked-01.webp',
    imageAlt: {
      en: 'Stacked golden dried mango slices neatly packed inside food-grade PE-lined bulk carton',
      vi: 'Xoài sấy dẻo xếp lớp gọn gàng bên trong thùng carton lót túi PE thực phẩm chuẩn xuất khẩu',
    },
    gallery: [
      '/images/bulk-carton-mango-stacked-01.webp',
      '/images/bulk-carton-mango-stacked-02.webp',
      '/images/01_Xoai_say_deo_5_duong/album_photo_23.webp',
      '/images/01_Xoai_say_deo_5_duong/album_photo_49.webp',
      '/images/export-warehouse-cartons.webp',
    ],
    highlights: [
      {
        en: 'Standardized 5kg and 10kg net-weight cartons (2 x 5kg or 1 x 10kg inner vacuum/PE bags).',
        vi: 'Quy cách chuẩn thùng 5kg và 10kg (túi PE/hút chân không 5kg hoặc 10kg bên trong).',
      },
      {
        en: 'Consistent slice sizing and controlled moisture prevent clumping during long-haul shipping.',
        vi: 'Kích thước lát đồng đều và độ ẩm chuẩn giúp sản phẩm không bị vón cục khi vận chuyển xa.',
      },
      {
        en: 'Complete export paperwork available: C/O, Phytosanitary Certificate, Health Certificate, and COA.',
        vi: 'Cung cấp trọn bộ chứng từ xuất khẩu: C/O, Kiểm dịch thực vật, Chứng thư y tế và COA.',
      },
      {
        en: 'Flexible order scaling from domestic pallet lots to full 20ft and 40ft container loads.',
        vi: 'Đáp ứng linh hoạt từ đơn hàng sỉ theo pallet nội địa đến nguyên container 20ft và 40ft.',
      },
    ],
    specs: {
      ingredients: {
        en: 'Available in Low Sugar (92%–95% Mango) or 100% Pure No Added Sugar',
        vi: 'Tùy chọn dòng Ít Đường (92%–95% Xoài) hoặc 100% Nguyên Chất Không Đường',
      },
      moisture: {
        en: '14% – 18% (strict batch QC)',
        vi: '14% – 18% (kiểm soát QC từng lô)',
      },
      brix: {
        en: '54° – 68° Brix (depending on formulation)',
        vi: '54° – 68° Brix (tùy theo công thức đặt hàng)',
      },
      shelfLife: {
        en: '12 months in sealed inner PE / vacuum liner',
        vi: '12 tháng trong túi PE kín / hút chân không',
      },
      packaging: {
        en: 'Bulk Carton: 5kg / 10kg Net (5-ply carton + food-grade PE or vacuum bag); Retail Pouch 100g–500g also available',
        vi: 'Thùng sỉ: 5kg / 10kg Net (carton 5 lớp + túi PE thực phẩm / hút chân không); nhận chia túi lẻ 100g–500g theo yêu cầu',
      },
      moq: {
        en: '100 kg (Domestic) / 1,000 kg (Export Bulk)',
        vi: '100 kg (Nội địa) / 1.000 kg (Xuất khẩu hàng xá)',
      },
      origin: {
        en: 'Thanh Loc, An Giang Province, Vietnam',
        vi: 'Thạnh Lộc, Tỉnh An Giang, Việt Nam',
      },
      storage: {
        en: 'Stack on pallets in cool, dry storage (15°C–25°C); keep cartons sealed until repacking',
        vi: 'Xếp trên pallet tại kho khô mát (15°C–25°C); giữ nguyên niêm phong thùng trước khi đóng gói lại',
      },
    },
    cutStyle: {
      en: 'Whole Slices / Broken Pieces (Grade A & B)',
      vi: 'Nguyên lát / Lát vừa (Phân hạng A & B)',
    },
    tradeTerms: {
      en: 'Domestic Freight / EXW / FOB Cat Lai / CIF',
      vi: 'Giao chành xe & vận tải toàn quốc / EXW / FOB Cát Lái / CIF',
    },
  },
  {
    slug: 'diced-dried-mango-foodservice',
    categoryId: 'bulk-foodservice',
    categoryLabel: {
      en: 'Bakery & F&B Ingredient',
      vi: 'Nguyên Liệu Bánh & F&B',
    },
    name: {
      en: 'Diced & Strips Dried Mango for Bakery & F&B',
      vi: 'Xoài Sấy Cắt Hạt Lựu & Sợi Cho Bánh Kẹo & F&B',
    },
    shortDescription: {
      en: 'Precision-cut mango cubes and narrow strips calibrated for bakeries, granola producers, ice cream, and specialty tea chains.',
      vi: 'Xoài sấy cắt hạt lựu và cắt sợi chuẩn kích thước, tối ưu cho tiệm bánh, sản xuất granola, kem, sữa chua và chuỗi trà trái cây.',
    },
    fullDescription: {
      en: 'Designed specifically for commercial kitchens, industrial bakeries, confectionery manufacturers, and beverage chains. Our diced (6x6mm, 8x8mm, 10x10mm) and narrow strip cuts hydrate evenly in batters and teas, retain natural golden mango flavor after baking, and eliminate manual prep labor on your production floor.',
      vi: 'Phát triển chuyên biệt cho bếp bánh, xưởng sản xuất ngũ cốc granola, nhà máy bánh kẹo và chuỗi đồ uống F&B. Quy cách cắt hạt lựu (6x6mm, 8x8mm, 10x10mm) và cắt sợi mảnh giúp giữ màu vàng đẹp khi nướng, ngấm hương đều khi pha chế và tiết kiệm tối đa nhân công sơ chế.',
    },
    image: '/images/01_Xoai_say_deo_5_duong/site_dried-mango-closeup.webp',
    imageAlt: {
      en: 'Close-up of uniform cold-dried mango slices prepared for bakery and F&B ingredient supply',
      vi: 'Cận cảnh lát xoài sấy dẻo đồng đều phục vụ nguyên liệu làm bánh và ngành F&B',
    },
    gallery: [
      '/images/01_Xoai_say_deo_5_duong/site_dried-mango-closeup.webp',
      '/images/01_Xoai_say_deo_5_duong/2711_12_1795748289123_33.webp',
      '/images/01_Xoai_say_deo_5_duong/album_photo_54.webp',
      '/images/01_Xoai_say_deo_5_duong/khac_19_1793693547294_8617108833.webp',
    ],
    highlights: [
      {
        en: 'Precision uniform cuts: 6x6mm, 8x8mm, 10x10mm cubes or 4–6mm narrow strips.',
        vi: 'Kích thước cắt đồng đều: hạt lựu 6x6mm, 8x8mm, 10x10mm hoặc sợi mảnh 4–6mm.',
      },
      {
        en: 'Calibrated lower moisture option (12%–15%) keeps granola, trail mix, and chocolate inclusions crisp and shelf-stable.',
        vi: 'Tùy chọn độ ẩm thấp (12%–15%) giúp ngũ cốc granola, thanh hạt và nhân sô-cô-la không bị ỉu.',
      },
      {
        en: 'Zero prep waste — ready to blend directly into doughs, yogurt toppings, and fruit tea bases.',
        vi: 'Sử dụng trực tiếp không hao hụt — tiện lợi trộn bột bánh, topping sữa chua và cốt trà trái cây.',
      },
      {
        en: 'Packed in 5kg / 10kg PE-lined bulk cartons or 500g foodservice pouches.',
        vi: 'Đóng gói thùng sỉ 5kg / 10kg lót túi PE hoặc túi 500g tiện dụng cho bếp và quầy pha chế.',
      },
    ],
    specs: {
      ingredients: {
        en: 'Fresh An Giang Mango (95%–100%), Optional Light Cane Sugar (0%–5%)',
        vi: 'Xoài tươi An Giang (95%–100%), Tùy chọn không đường hoặc ít đường (0%–5%)',
      },
      moisture: {
        en: '12% – 16% (calibrated for bakery & dry mix)',
        vi: '12% – 16% (tối ưu cho làm bánh & trộn hạt khô)',
      },
      brix: {
        en: '55° – 65° Brix',
        vi: '55° – 65° Brix',
      },
      shelfLife: {
        en: '12 months in sealed moisture-barrier packaging',
        vi: '12 tháng trong bao bì kín chống ẩm',
      },
      packaging: {
        en: 'Bulk Carton: 5kg / 10kg (food-grade PE liner); Foodservice / Retail Pouch: 250g / 500g',
        vi: 'Thùng sỉ: 5kg / 10kg (lót túi PE thực phẩm); Túi bếp F&B / bán lẻ: 250g / 500g',
      },
      moq: {
        en: '100 kg (Domestic F&B) / 500 kg (Export)',
        vi: '100 kg (F&B nội địa) / 500 kg (Xuất khẩu)',
      },
      origin: {
        en: 'Thanh Loc, An Giang Province, Vietnam',
        vi: 'Thạnh Lộc, Tỉnh An Giang, Việt Nam',
      },
      storage: {
        en: 'Keep sealed in a dry, cool room below 25°C; use within 14 days once inner liner is opened',
        vi: 'Bảo quản kín nơi khô mát dưới 25°C; sử dụng trong vòng 14 ngày sau khi mở túi lót',
      },
    },
    cutStyle: {
      en: 'Diced (6–10mm) / Narrow Strips (4–6mm)',
      vi: 'Hạt lựu (6–10mm) / Sợi mảnh (4–6mm)',
    },
    tradeTerms: {
      en: 'Domestic Delivery / EXW / FOB Cat Lai / CIF',
      vi: 'Giao hàng toàn quốc / EXW / FOB Cát Lái / CIF',
    },
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(currentSlug: string, limit = 3): ProductItem[] {
  const current = getProductBySlug(currentSlug);
  const others = PRODUCTS.filter((product) => product.slug !== currentSlug);

  if (!current) {
    return others.slice(0, limit);
  }

  const sameCategory = others.filter((p) => p.categoryId === current.categoryId);
  const differentCategory = others.filter((p) => p.categoryId !== current.categoryId);

  return [...sameCategory, ...differentCategory].slice(0, limit);
}
