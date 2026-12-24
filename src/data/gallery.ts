import type { ImageFitMode, LocalizedText } from '@/types/i18n';

export type GalleryMediaTab = 'photos' | 'videos';
export type PhotoCategoryId = 'all' | 'visits' | 'intake' | 'drying' | 'packing' | 'products';

export interface PhotoCategory {
  id: PhotoCategoryId;
  label: LocalizedText;
}

export interface GalleryPhotoItem {
  id: string;
  category: Exclude<PhotoCategoryId, 'all'>;
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
  objectPosition?: 'top' | 'center';
  imageFit?: ImageFitMode;
  imagePosition?: string;
}

export interface GalleryVideoItem {
  id: string;
  // TODO: Replace placeholder YouTube IDs with official Phuc Loc An Giang factory & product videos.
  youtubeId: string;
  title: LocalizedText;
  description: LocalizedText;
  duration: string;
  categoryLabel: LocalizedText;
  posterImage: string;
  posterAlt: LocalizedText;
}

export const GALLERY_PAGE_CONTENT = {
  breadcrumbHome: { en: 'Home', vi: 'Trang chủ' } satisfies LocalizedText,
  breadcrumbCurrent: { en: 'Gallery', vi: 'Thư Viện' } satisfies LocalizedText,
  eyebrow: {
    en: 'Visual Media Library',
    vi: 'Thư Viện Hình Ảnh & Video',
  } satisfies LocalizedText,
  title: {
    en: 'Inside Phuc Loc An Giang: Facility Photos & Production Videos',
    vi: 'Khám Phá Thực Tế Nhà Máy Phúc Lộc An Giang Qua Ảnh & Video',
  } satisfies LocalizedText,
  subtitle: {
    en: 'Browse high-resolution photographs of our processing rooms, cold-drying corridors, and finished dried mango lines—or watch walkthrough videos directly.',
    vi: 'Xem trọn bộ hình ảnh thực tế tại các phòng sơ chế, dãy buồng sấy lạnh, chuyền đóng gói thành phẩm và video quy trình sản xuất.',
  } satisfies LocalizedText,
  tabs: {
    photos: { en: 'Photo Gallery', vi: 'Thư viện ảnh' },
    videos: { en: 'Videos', vi: 'Video' },
  },
  zoomHint: { en: 'Click to enlarge', vi: 'Nhấn để phóng to' } satisfies LocalizedText,
  playVideoLabel: { en: 'Play Video', vi: 'Phát Video' } satisfies LocalizedText,
  videoNotice: {
    en: 'Tip: Update the YouTube video IDs in src/data/gallery.ts when your official factory recordings are published.',
    vi: 'Ghi chú: Bạn có thể thay các mã video YouTube chính thức tại src/data/gallery.ts khi xuất bản video nhà máy.',
  } satisfies LocalizedText,
  modalLabels: {
    close: { en: 'Close photo preview', vi: 'Đóng xem ảnh' },
    previous: { en: 'Previous photo', vi: 'Ảnh trước' },
    next: { en: 'Next photo', vi: 'Ảnh tiếp theo' },
    keyboardHint: {
      en: 'Use arrow keys to navigate or ESC to close',
      vi: 'Dùng phím mũi tên để chuyển ảnh hoặc ESC để đóng',
    },
  },
};

export const PHOTO_CATEGORIES: PhotoCategory[] = [
  { id: 'all', label: { en: 'All Photos', vi: 'Tất Cả Ảnh' } },
  { id: 'visits', label: { en: 'Client & Partner Visits', vi: 'Tiếp Đón Khách Hàng' } },
  { id: 'intake', label: { en: 'Orchards & Intake', vi: 'Vùng Trồng & Tiếp Nhận' } },
  { id: 'drying', label: { en: 'Cold-Drying Chambers', vi: 'Hệ Thống Buồng Sấy Lạnh' } },
  { id: 'packing', label: { en: 'Sorting & Warehouse', vi: 'Phân Loại & Kho Thùng' } },
  { id: 'products', label: { en: 'Finished Products', vi: 'Thành Phẩm Xoài Sấy' } },
];

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'client-visit-handshake',
    category: 'visits',
    src: '/images/visits/client-visit-handshake.webp',
    objectPosition: 'top',
    title: {
      en: 'International Partner Reception & Cooperation',
      vi: 'Đón Tiếp Đối Tác Quốc Tế & Trao Đổi Hợp Tác',
    },
    caption: {
      en: 'Welcoming international buyers at our An Giang reception lounge for dried mango tasting and supply discussions.',
      vi: 'Đón tiếp đối tác quốc tế tại phòng khách Phúc Lộc An Giang, dùng thử xoài sấy dẻo và trao đổi kế hoạch hợp tác.',
    },
  },
  {
    id: 'client-visit-tasting-lounge',
    category: 'visits',
    src: '/images/visits/client-visit-tasting-lounge.webp',
    objectPosition: 'top',
    title: {
      en: 'Product Tasting Session at Reception Lounge',
      vi: 'Buổi Dùng Thử Sản Phẩm Tại Phòng Tiếp Khách',
    },
    caption: {
      en: 'Guests sampling multiple grades of golden soft-dried mango directly alongside our leadership team.',
      vi: 'Khách hàng trực tiếp trải nghiệm và đánh giá các dòng xoài sấy dẻo vàng tự nhiên cùng đại diện nhà máy.',
    },
  },
  {
    id: 'client-visit-drying-tray-tasting',
    category: 'visits',
    src: '/images/visits/client-visit-drying-tray-tasting.webp',
    objectPosition: 'top',
    title: {
      en: 'Inspecting Freshly Cold-Dried Mango Trays',
      vi: 'Kiểm Tra Trực Tiếp Khay Xoài Sau Sấy Lạnh',
    },
    caption: {
      en: 'Visiting buyers inspecting color, aroma, and texture right off the drying tray beside Chamber 06.',
      vi: 'Đối tác nước ngoài cùng đại diện xưởng kiểm tra màu sắc, độ dẻo và dùng thử xoài ngay trên khay sấy.',
    },
  },
  {
    id: 'client-visit-sorting-tour',
    category: 'visits',
    src: '/images/visits/client-visit-sorting-tour.webp',
    objectPosition: 'top',
    title: {
      en: 'Guided Factory Tour — Sorting & Packing Area',
      vi: 'Tham Quan Thực Tế Khu Phân Loại Thành Phẩm',
    },
    caption: {
      en: 'Walkthrough of our hygienic grading tables and cleanroom sorting workflow with international partners.',
      vi: 'Hướng dẫn khách hàng tham quan trực tiếp quy trình phân loại và kiểm soát chất lượng tại xưởng.',
    },
  },
  {
    id: 'client-visit-orchard-tour',
    category: 'visits',
    src: '/images/visits/client-visit-orchard-tour.webp',
    objectPosition: 'top',
    title: {
      en: 'Partner Orchard Field Visit in An Giang',
      vi: 'Tham Quan Vùng Trồng Trái Cây Liên Kết Tại An Giang',
    },
    caption: {
      en: 'Taking visiting partners straight to our local Mekong Delta fruit orchards to verify raw material origin.',
      vi: 'Đưa đối tác đến tận vườn trái cây liên kết tại An Giang để trực tiếp kiểm chứng nguồn gốc nguyên liệu.',
    },
  },
  {
    id: 'factory-entrance',
    category: 'intake',
    src: '/images/factory-entrance.webp',
    objectPosition: 'top',
    title: {
      en: 'Phuc Loc An Giang Processing Facility',
      vi: 'Cổng Cơ Sở Sản Xuất Phúc Lộc An Giang',
    },
    caption: {
      en: 'Main entrance of our dried fruit processing plant in Thanh Loc Commune, An Giang Province.',
      vi: 'Mặt tiền cơ sở chế biến trái cây sấy Phúc Lộc An Giang tại xã Thạnh Lộc, Tỉnh An Giang.',
    },
  },
  {
    id: 'orchard-mango-cluster-clean',
    category: 'intake',
    src: '/images/orchard-mango-cluster-clean.webp',
    title: {
      en: 'Uniform Mango Cluster at Partner Orchard',
      vi: 'Chùm Xoài Tươi Đều Trái Tại Vườn Liên Kết',
    },
    caption: {
      en: 'Tree-ripened An Giang mangoes developing smooth golden-green skin and consistent maturity on the branch.',
      vi: 'Chùm xoài chín tự nhiên căng bóng trên cây tại vùng nguyên liệu liên kết An Giang.',
    },
  },
  {
    id: 'orchard-mango-sunlit-branch',
    category: 'intake',
    src: '/images/orchard-mango-sunlit-branch.webp',
    title: {
      en: 'Sunlit Mango Orchard in An Giang',
      vi: 'Vườn Xoài Đón Nắng Tại Vùng Nguyên Liệu An Giang',
    },
    caption: {
      en: 'Healthy fruit clusters soaking in Mekong Delta sunshine prior to peak-maturity harvesting.',
      vi: 'Những chùm xoài sai quả vươn mình dưới nắng sớm miền Tây trước kỳ thu hoạch đúng độ già.',
    },
  },
  {
    id: 'orchard-mango-canopy',
    category: 'intake',
    src: '/images/orchard-mango-canopy.webp',
    title: {
      en: 'Mature Lush Mango Canopy',
      vi: 'Tán Cây Xoài Trưởng Thành Sai Quả',
    },
    caption: {
      en: 'Abundant, well-tended mango trees supplying steady seasonal raw material directly to our plant.',
      vi: 'Vườn xoài canh tác bài bản, tán lá xanh tốt cho sản lượng ổn định quanh năm.',
    },
  },
  {
    id: 'orchard-mango-golden-sunlight',
    category: 'intake',
    src: '/images/orchard-mango-golden-sunlight.webp',
    title: {
      en: 'Golden-Tinged Mangoes Ready for Harvest',
      vi: 'Xoài Chín Nắng Chuẩn Độ Ngọt Thu Hoạch',
    },
    caption: {
      en: 'Close-up of clean-skinned mangoes reaching optimal Brix sweetness in our contracted growing zone.',
      vi: 'Cận cảnh trái xoài vỏ sạch, ngả sắc vàng tươi đạt độ ngọt tự nhiên lý tưởng để sấy dẻo.',
    },
  },
  {
    id: 'orchard-fresh-mango-crate',
    category: 'intake',
    src: '/images/orchard-fresh-mango-crate.webp',
    title: {
      en: 'Freshly Harvested Mango Crate',
      vi: 'Sọt Xoài Tươi Vừa Thu Hoạch Tại Vườn',
    },
    caption: {
      en: 'Clean, uniformly sized green-gold mangoes selected in ventilated harvest crates right after picking.',
      vi: 'Những trái xoài tươi đồng đều, vỏ sáng sạch được tuyển chọn vào sọt thoáng khí ngay tại vườn.',
    },
  },
  {
    id: 'fresh-peeled-mangoes',
    category: 'intake',
    src: '/images/fresh-peeled-mangoes.webp',
    title: {
      en: 'Freshly Peeled Golden Mango Flesh',
      vi: 'Xoài Tươi Đã Gọt Vỏ Sẵn Sàng Thái Lát',
    },
    caption: {
      en: 'Hand-peeled ripe mangoes revealing bright, firm golden flesh before uniform cheek slicing.',
      vi: 'Xoài tươi được gọt vỏ sạch sẽ, phần thịt vàng sáng và chắc trái trước khi đưa vào cắt lát.',
    },
  },
  {
    id: 'fresh-mango-sliced-cheeks',
    category: 'intake',
    src: '/images/fresh-mango-sliced-cheeks.webp',
    title: {
      en: 'Freshly Sliced Mango Cheeks',
      vi: 'Lát Má Xoài Tươi Vàng Óng Mới Cắt',
    },
    caption: {
      en: 'Plump, uniform fresh mango cheek slices prepared for gentle low-temperature cold dehydration.',
      vi: 'Từng lát má xoài tươi dày dặn, vàng rực đồng đều sẵn sàng chuyển sang công đoạn sấy lạnh.',
    },
  },
  {
    id: 'fresh-mango-slicing-line',
    category: 'intake',
    src: '/images/fresh-mango-slicing-line.webp',
    title: {
      en: 'Stainless-Steel Mango Slicing & Wash Chute',
      vi: 'Máng Inox Rửa & Kiểm Tra Lát Xoài Tươi',
    },
    caption: {
      en: 'Gloved operators inspecting bright golden fresh mango slices along our stainless preparation chute.',
      vi: 'Nhân viên mang găng tay chuyên dụng kiểm tra và chuyển lát xoài tươi qua máng inox sạch.',
    },
  },
  {
    id: 'covered-staging-area',
    category: 'intake',
    src: '/images/covered-staging-area.webp',
    title: {
      en: 'Covered Raw Material Staging Yard',
      vi: 'Khu Tập Kết Nguyên Liệu Có Mái Che',
    },
    caption: {
      en: 'Shaded, ventilated receiving area protecting freshly harvested mangoes from direct sun and rain.',
      vi: 'Khu tiếp nhận thông thoáng có mái che bảo vệ xoài tươi vừa thu hoạch khỏi nắng mưa trực tiếp.',
    },
  },
  {
    id: 'mango-preparation-room-concept',
    category: 'intake',
    src: '/images/mango-preparation-room-concept.webp',
    title: {
      en: 'Primary Washing & Preparation Room',
      vi: 'Phòng Rửa & Sơ Chế Nguyên Liệu',
    },
    caption: {
      en: 'Bright, tiled sanitation zone equipped with stainless washing stations and food-safe drainage.',
      vi: 'Không gian sơ chế sáng sạch với bồn rửa inox và hệ thống thoát nước đạt chuẩn vệ sinh.',
    },
  },
  {
    id: 'mango-processing-room-01-concept',
    category: 'intake',
    src: '/images/mango-processing-room-01-concept.webp',
    title: {
      en: 'Peeling & Trimming Line 01',
      vi: 'Chuyền Gọt Vỏ & Sơ Chế Số 01',
    },
    caption: {
      en: 'Food-grade 304 stainless steel tables organized for clean peeling, seed removal, and slicing.',
      vi: 'Hệ thống bàn chế biến inox 304 bố trí khoa học cho công đoạn gọt vỏ, tách hạt và thái lát.',
    },
  },
  {
    id: 'mango-processing-room-02-concept',
    category: 'intake',
    src: '/images/mango-processing-room-02-concept.webp',
    title: {
      en: 'Slicing & Formulation Station 02',
      vi: 'Khu Vực Thái Lát & Phối Trộn Số 02',
    },
    caption: {
      en: 'Dedicated preparation room supporting natural no-sugar, low-sugar, and seasoned fruit variants.',
      vi: 'Phòng chế biến chuyên biệt phục vụ các dòng không đường, ít đường và xoài muối ớt.',
    },
  },
  {
    id: 'mango-processing-room-03-concept',
    category: 'intake',
    src: '/images/mango-processing-room-03-concept.webp',
    title: {
      en: 'Pre-Drying Sanitation & Staging 03',
      vi: 'Khu Hoàn Thiện Sơ Chế Số 03',
    },
    caption: {
      en: 'One-way workflow connecting fruit preparation directly to tray loading without cross-contamination.',
      vi: 'Luồng di chuyển một chiều kết nối từ khu sơ chế sang khu xếp khay, tránh nhiễm chéo.',
    },
  },
  {
    id: 'album-photo-54-tray-staging',
    category: 'drying',
    src: '/images/01_Xoai_say_deo_5_duong/album_photo_54.webp',
    title: {
      en: 'Hand-Arranging Sliced Mango on Drying Meshes',
      vi: 'Xếp Lát Xoài Thủ Công Lên Vỉ Sấy',
    },
    caption: {
      en: 'Hygienic gloved operators placing fresh mango cheeks single-layer onto perforated drying mesh trays.',
      vi: 'Công nhân mang găng tay chuyên dụng xếp đơn lớp từng lát má xoài lên vỉ sấy thoáng khí.',
    },
  },
  {
    id: 'mango-tray-staging-concept',
    category: 'drying',
    src: '/images/mango-tray-staging-concept.webp',
    title: {
      en: 'Perforated Stainless Tray Staging',
      vi: 'Xếp Lát Xoài Trên Khay Inox Đục Lỗ',
    },
    caption: {
      en: 'Fresh mango cheeks laid evenly on food-grade trays to guarantee uniform dehydration across every slice.',
      vi: 'Lát xoài tươi được xếp đều trên khay inox thực phẩm giúp độ ẩm thoát đồng đều trên từng miếng.',
    },
  },
  {
    id: 'drying-corridor-01',
    category: 'drying',
    src: '/images/drying-corridor-01.webp',
    title: {
      en: 'Cold-Drying Chamber Corridor 01',
      vi: 'Hành Lang Dãy Buồng Sấy Lạnh 01',
    },
    caption: {
      en: 'Row of insulated industrial drying chambers engineered for continuous multi-batch capacity.',
      vi: 'Dãy buồng sấy lạnh cách nhiệt công nghiệp vận hành song song nhiều mẻ sản xuất liên tục.',
    },
  },
  {
    id: 'drying-corridor-02',
    category: 'drying',
    src: '/images/drying-corridor-02.webp',
    title: {
      en: 'Cold-Drying Chamber Corridor 02',
      vi: 'Hành Lang Dãy Buồng Sấy Lạnh 02',
    },
    caption: {
      en: 'Clean stainless-steel chamber doors with dedicated temperature and humidity monitoring controls.',
      vi: 'Hệ thống cửa phòng sấy inox khép kín trang bị bảng kiểm soát nhiệt độ và độ ẩm riêng biệt.',
    },
  },
  {
    id: 'drying-room-08-entrance-concept',
    category: 'drying',
    src: '/images/drying-room-08-entrance-concept.webp',
    title: {
      en: 'Drying Chamber No. 08 Entrance',
      vi: 'Cửa Buồng Sấy Lạnh Số 08',
    },
    caption: {
      en: 'Numbered drying chamber access supporting strict batch traceability across all 8+ rooms.',
      vi: 'Mỗi buồng sấy được đánh số quản lý riêng giúp truy xuất chính xác từng mẻ sấy.',
    },
  },
  {
    id: 'drying-room-interior-concept',
    category: 'drying',
    src: '/images/drying-room-interior-concept.webp',
    title: {
      en: 'Inside the Cold-Drying Chamber',
      vi: 'Bên Trong Buồng Sấy Lạnh Khép Kín',
    },
    caption: {
      en: 'Multi-tier stainless racks positioned inside the closed-loop chamber during gentle dehumidification.',
      vi: 'Hệ thống xe khay nhiều tầng bên trong phòng sấy kín trong chu trình tách ẩm ở nhiệt độ thấp.',
    },
  },
  {
    id: 'mango-drying-tray-racks',
    category: 'drying',
    src: '/images/mango-drying-tray-racks.webp',
    title: {
      en: 'Mobile Drying Tray Racks',
      vi: 'Xe Đẩy Khay Xoài Thành Phẩm Sau Sấy',
    },
    caption: {
      en: 'Freshly dehydrated mango batches cooling in a controlled environment prior to quality grading.',
      vi: 'Các xe khay xoài sau khi hoàn tất chu trình sấy lạnh được ổn định nhiệt trước khi phân loại.',
    },
  },
  {
    id: 'dried-mango-sorting',
    category: 'packing',
    src: '/images/dried-mango-sorting.webp',
    title: {
      en: 'Hygienic Manual Grade Sorting',
      vi: 'Phân Loại Thành Phẩm Thủ Công',
    },
    caption: {
      en: 'QC operators in full protective gear hand-grade golden mango slices for color, softness, and cut quality.',
      vi: 'Nhân viên QC mặc đồ bảo hộ tuyển chọn thủ công từng lát xoài về màu sắc, độ dẻo và hình dáng.',
    },
  },
  {
    id: 'dried-mango-sorting-line-wide',
    category: 'packing',
    src: '/images/dried-mango-sorting-line-wide.webp',
    title: {
      en: 'Full Cleanroom 304 Stainless Sorting Line',
      vi: 'Toàn Cảnh Chuyền Phân Loại Thành Phẩm Inox 304',
    },
    caption: {
      en: 'Sanitized stainless-steel grading line staffed with cleanroom-attired workers inspecting batches before packing.',
      vi: 'Đội ngũ công nhân mặc trang phục bảo hộ phòng sạch kiểm tra phân loại lô xoài sấy trên bàn inox 304.',
    },
  },
  {
    id: 'mango-sorting-packing-room-concept',
    category: 'packing',
    src: '/images/mango-sorting-packing-room-concept.webp',
    title: {
      en: 'Clean Packing & Dispatch Staging Room',
      vi: 'Phòng Đóng Gói Thành Phẩm & Xuất Kho',
    },
    caption: {
      en: 'Enclosed packing room handling sealed retail zipper pouches, private label runs, and 5kg–10kg bulk cartons.',
      vi: 'Phòng đóng gói kín thực hiện hàn túi zipper bán lẻ, đơn hàng OEM và thùng carton sỉ 5kg–10kg.',
    },
  },
  {
    id: 'bulk-carton-mango-stacked-01',
    category: 'packing',
    src: '/images/bulk-carton-mango-stacked-01.webp',
    title: {
      en: 'PE-Lined Bulk Carton Packing (Golden Cheek Slices)',
      vi: 'Đóng Thùng Sỉ Lót Túi PE (Lát Má Xoài Vàng)',
    },
    caption: {
      en: 'Neatly layered soft-dried mango slices packed inside double-wall food-grade PE-lined cartons.',
      vi: 'Các lát xoài sấy dẻo xếp lớp ngay ngắn bên trong thùng carton lót túi PE thực phẩm.',
    },
  },
  {
    id: 'export-warehouse-cartons',
    category: 'packing',
    src: '/images/export-warehouse-cartons.webp',
    title: {
      en: 'Palletized Export Warehouse',
      vi: 'Kho Thành Phẩm Xếp Pallet Xuất Xưởng',
    },
    caption: {
      en: 'Temperature-controlled finished-goods warehouse with branded cartons stacked on plastic pallets ready for dispatch.',
      vi: 'Kho thành phẩm sạch sẽ, mát mẻ với các lô thùng hàng thương hiệu xếp trên pallet sẵn sàng giao hàng.',
    },
  },
  {
    id: 'product-5-percent-sugar-mango',
    category: 'products',
    src: '/images/01_Xoai_say_deo_5_duong/fx03_01-hero-golden-mango.webp',
    title: {
      en: 'Soft-Dried Mango — 5% Sugar (Traditional)',
      vi: 'Xoài Sấy Dẻo 5% Đường — Vị Truyền Thống',
    },
    caption: {
      en: 'Golden, supple mango slices made from 95% fresh An Giang mango and ~5% refined sugar (TCBSP 02/PHÚC LỘC AG/2026).',
      vi: 'Lát xoài dẻo vàng tự nhiên từ 95% xoài tươi An Giang và ~5% đường tinh luyện (TCBSP 02/PHÚC LỘC AG/2026).',
    },
  },
  {
    id: 'dried-mango-gloved-inspection',
    category: 'products',
    src: '/images/dried-mango-gloved-inspection.webp',
    title: {
      en: 'Gloved QC Inspection — Bright Golden Cheek Slices',
      vi: 'Kiểm Tra Thực Tế Lát Má Xoài Sấy Dẻo Vàng Tự Nhiên',
    },
    caption: {
      en: 'Gloved quality inspection of uniform, supple golden mango cheek slices over a food-grade PE-lined bulk carton.',
      vi: 'Kiểm tra trực tiếp bằng găng tay sạch những lát má xoài dẻo vàng đồng đều trên miệng thùng sỉ lót túi PE thực phẩm.',
    },
  },
  {
    id: 'product-5-percent-sugar-pack',
    category: 'products',
    src: '/images/01_Xoai_say_deo_5_duong/khac_00_1793629739214_8617108833.webp',
    title: {
      en: '5% Sugar Soft-Dried Mango — Bulk Quality Check',
      vi: 'Xoài Sấy Dẻo 5% Đường — Thành Phẩm Đóng Thùng',
    },
    caption: {
      en: 'Bright yellow translucent cheek slices showing consistent dehydration and gentle sugar finish.',
      vi: 'Thành phẩm lát xoài vàng óng đồng đều, dẻo ráo trước khi niêm phong xuất kho.',
    },
  },
  {
    id: 'product-no-sugar-mango',
    category: 'products',
    src: '/images/02_Xoai_say_khong_duong/no-sugar-mango-plated.webp',
    title: {
      en: '100% Pure Soft-Dried Mango — No Added Sugar',
      vi: 'Xoài Sấy Dẻo Nguyên Chất 100% — Không Đường',
    },
    caption: {
      en: 'Single-ingredient dried mango slices prepared cleanly with zero added sugar or artificial coloring.',
      vi: 'Lát xoài sấy nguyên chất 100% xoài tươi không đường, không phẩm màu hay chất tạo ngọt.',
    },
  },
  {
    id: 'product-no-sugar-mango-bulk',
    category: 'products',
    src: '/images/02_Xoai_say_khong_duong/no-sugar-mango-bulk.webp',
    title: {
      en: 'No-Added-Sugar Soft-Dried Mango — Batch Selection',
      vi: 'Xoài Sấy Dẻo Không Đường — Lô Thành Phẩm Thực Tế',
    },
    caption: {
      en: 'Thick, naturally dried mango cheeks showing rich amber tone with zero added sugar.',
      vi: 'Thành phẩm lát xoài dẻo không đường vàng hổ phách tự nhiên trước khi đóng gói.',
    },
  },
  {
    id: 'product-chili-salt-mango',
    category: 'products',
    src: '/images/03_Xoai_say_muoi_ot/xoai-say-muoi-ot_2026-12-01.webp',
    title: {
      en: 'Soft-Dried Mango with Chili & Salt',
      vi: 'Xoài Sấy Dẻo Vị Muối Ớt',
    },
    caption: {
      en: 'Tangy-sweet mango slices coated evenly with sea salt and natural red chili (TCBSP 01/PHÚC LỘC AG/2026).',
      vi: 'Lát xoài chua ngọt hòa quyện cùng muối biển và ớt đỏ tự nhiên (TCBSP 01/PHÚC LỘC AG/2026).',
    },
  },
];

export const GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: 'product-origin-video',
    youtubeId: '8AMrdl0v0r8',
    title: {
      en: 'Product Origin — An Giang Mango Orchard Sourcing',
      vi: 'Nguồn Gốc Sản Phẩm — Vùng Nguyên Liệu Xoài Phúc Lộc An Giang',
    },
    description: {
      en: 'Real footage from our partner mango orchards in An Giang, showing tree-ripened harvest selection and farm-to-factory transport for our soft-dried mango production.',
      vi: 'Hình ảnh thực tế tại vùng trồng xoài liên kết của Phúc Lộc An Giang — từ tuyển chọn trái tươi đúng độ chín tại vườn đến thu gom vận chuyển về nhà xưởng chế biến xoài sấy dẻo.',
    },
    duration: '02:55',
    categoryLabel: { en: 'Product Origin', vi: 'Nguồn Gốc Sản Phẩm' },
    posterImage: '/images/orchard-mango-sunlit-branch.webp',
    posterAlt: {
      en: 'Product origin video thumbnail showing sunlit fresh mango clusters at partner orchard in An Giang',
      vi: 'Ảnh đại diện video nguồn gốc sản phẩm với chùm xoài tươi đón nắng tại vùng trồng An Giang',
    },
  },
];
