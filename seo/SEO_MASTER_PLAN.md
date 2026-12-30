# Kế Hoạch Tổng Thể SEO & Tăng Trưởng Khách Hàng B2B — Phúc Lộc An Giang

> **Phiên bản:** v1.0 (Ngày khởi động: **28/12/2026**)  
> **Website:** `https://phuclocangiang.com` (Next.js 16 + Vercel + Sanity CMS fallback dữ liệu TS nội bộ)  
> **Pháp nhân xác thực:** CÔNG TY TNHH MTV PHÚC LỘC AN GIANG (`PHUC LOC AN GIANG ONE MEMBER CO., LTD`) — MST: `1702360950`  
> **Trụ sở:** Số 443 ấp Phước Lợi, Xã Thạnh Lộc, Tỉnh An Giang, Việt Nam  
> **Nhà máy:** 397 170, Rạch Giá, Tỉnh An Giang, Việt Nam (GPS: `9.9853428, 105.1729469`)  
> **Liên hệ chuyển đổi:** `+84 378 763 462` / `+84 397 132 572` (Hotline / Zalo / WhatsApp) · `sales@phuclocangiang.com`  
> **Chứng nhận:** ISO 22000:2018 (`No. 10282026CN`, SAINCO, công nhận IAF & BoA `VICAS 096-FSMS`), HACCP, Sẵn sàng xuất khẩu FDA, TCBSP `01/PHÚC LỘC AG/2026` (Muối ớt) & `02/PHÚC LỘC AG/2026` (5% đường)

---

## 1. Báo Cáo Hiện Trạng (Baseline Audit — 28/12/2026)

### 1.1 Điểm mạnh nền tảng
- Hạ tầng Next.js 16 + Vercel phản hồi `HTTP 200`, tốc độ tải tốt, giao diện song ngữ VI/EN chuyên biệt cho B2B.
- Đã kích hoạt **GA4** trên HTML live (`phuclocangiang.com`).
- Hệ thống tài liệu thật & chứng chỉ xác thực rõ ràng: 8+ buồng sấy lạnh khép kín, dây chuyền sơ chế Inox 304, ISO 22000:2018, HACCP, TCBSP, GPS nhà máy Rạch Giá.
- Đã có **6 dòng sản phẩm chủ lực** đầy đủ thông số độ ẩm, độ Brix, hạn sử dụng, MOQ:
  1. `soft-dried-mango-low-sugar` (5% đường — TCBSP `02/PHÚC LỘC AG/2026`, 15–18% ẩm, 62–68° Brix)
  2. `soft-dried-mango-no-sugar` (100% nguyên chất không đường — 14–17% ẩm, 54–60° Brix)
  3. `chili-salt-soft-dried-mango` (Muối ớt — TCBSP `01/PHÚC LỘC AG/2026`, 15–18% ẩm, 60–66° Brix)
  4. `retail-oem-dried-mango-pouch` (Túi zipper bán lẻ & gia công OEM — MOQ 500 túi decal / 5.000 túi in trục đồng)
  5. `wholesale-bulk-dried-mango-carton` (Thùng sỉ 5kg–10kg — MOQ 100kg nội địa / 1.000kg xuất khẩu)
  6. `diced-dried-mango-foodservice` (Hạt lựu & sợi F&B — 12–16% ẩm, 55–65° Brix)
- Đã có sẵn **PDF Catalog 2026** (`/downloads/Phuc-Loc-An-Giang-Company-Profile-Catalog-2026.pdf`), **video nguồn gốc sản phẩm** (`public/video/`), và không gian sản xuất video (`content-studio/`).

### 1.2 Hạng mục đã xử lý trong Ngày 1 (28/12/2026)
- **SEO kỹ thuật & GEO:** Tối ưu lại title/description tiếng Việt chuẩn CTR (tránh nối EN+VI bị cắt trên SERP), bổ sung `OEM_METADATA`, `WHOLESALE_METADATA`, `buildServiceJsonLd`, nâng cấp `Article` & `Product` JSON-LD (không tạo `offers` thiếu giá tránh lỗi GSC), tạo `/feed.xml` (RSS 2.0), tạo `public/llms.txt`, gắn hook `GOOGLE_SITE_VERIFICATION` & `BING_SITE_VERIFICATION`, cập nhật `sitemap.ts` & `robots.ts` (`host`).
- **Trang đích chuyển đổi BOFU:** Xây dựng 2 money pages mới `/oem-private-label` và `/wholesale-export`, thêm liên kết nội bộ ở Footer và TOC + CTA bối cảnh trong trang chi tiết bài viết.
- **Nội dung B2B:** Xuất bản 3 bài viết mới (tổng **15 bài viết**, **6 sản phẩm**):
  - `/news/bang-gia-si-xoai-say-deo-tan-xuong-an-giang-moq-2027`
  - `/news/huong-dan-xuat-khau-xoai-say-deo-viet-nam-my-eu-nhat-han`
  - `/news/cach-chon-xuong-gia-cong-oem-trai-cay-say-uy-tin-viet-nam`
- **Vận hành & QA tự động:** Thiết lập `scripts/seo-audit.mjs` (`npm run seo:audit`), `SEO_MASTER_PLAN.md`, `DAILY_CALENDAR.md`, `DAILY_LOG.md`.

### 1.3 Hạng mục còn tồn tại (Cần chủ sở hữu thực hiện trên Vercel / Off-site)
| Hạng mục | Hiện trạng (28/12/2026) | Mức độ | Hành động |
| --- | --- | --- | --- |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Trống ở `.env` local — cần kiểm tra Vercel Production | **P0 (Khẩn cấp)** | Cấu hình trên Vercel để Quote Form gửi email thật về `sales@phuclocangiang.com` |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Trống ở `.env` local — cần kiểm tra Vercel Production | **P0 (Khẩn cấp)** | Cấu hình để báo giá mới nổ tin nhắn tức thì trên Telegram team sales |
| `GOOGLE_SITE_VERIFICATION` & `BING_SITE_VERIFICATION` | Chưa có meta tag trên HTML live | **P1** | Xác minh Google Search Console & Bing Webmaster, gửi `sitemap.xml` & `feed.xml` |
| `CLARITY_PROJECT_ID` / `NEXT_PUBLIC_CLARITY_PROJECT_ID` | Clarity đang **OFF** trên live | **P1** | Tạo project Microsoft Clarity để xem heatmap & phiên người dùng trên money pages |
| Google Business Profile (Rạch Giá) & B2B Directories | Cần lịch đăng bài & đồng bộ NAP hàng tuần | **P1** | Đồng bộ chuẩn NAP, MST, hotline và đăng cập nhật ảnh nhà máy mỗi tuần |

---

## 2. Chiến Lược Từ Khóa B2B Song Ngữ (Dual-Market Keyword Strategy)

### 2.1 Thị trường nội địa Việt Nam (Sỉ · OEM · Chuỗi F&B · Quà Tết)

| Cụm chủ đề | Từ khóa mục tiêu (VI) | Ý định (Intent) | URL đích |
| --- | --- | --- | --- |
| Sỉ tận xưởng | giá sỉ xoài sấy dẻo, xoài sấy dẻo giá sỉ tận xưởng, nguồn hàng xoài sấy dẻo An Giang, xoài sấy dẻo thùng 10kg | **BOFU** | `/wholesale-export`, `/products/wholesale-bulk-dried-mango-carton`, `/news/bang-gia-si-xoai-say-deo-tan-xuong-an-giang-moq-2027` |
| Gia công OEM | gia công OEM xoài sấy dẻo, xưởng gia công trái cây sấy nhãn riêng, nhận đóng túi xoài sấy theo thương hiệu, MOQ gia công xoài sấy | **BOFU** | `/oem-private-label`, `/products/retail-oem-dried-mango-pouch`, `/news/cach-chon-xuong-gia-cong-oem-trai-cay-say-uy-tin-viet-nam` |
| Dòng sản phẩm | xoài sấy dẻo 5% đường, xoài sấy dẻo không đường nguyên chất, xoài sấy muối ớt An Giang, xoài sấy hạt lựu làm bánh | **BOFU / MOFU** | `/products/soft-dried-mango-low-sugar`, `/products/soft-dried-mango-no-sugar`, `/products/chili-salt-soft-dried-mango`, `/products/diced-dried-mango-foodservice` |
| F&B & Quà tặng | nguyên liệu xoài sấy granola, topping xoài sấy trà sữa, hộp quà Tết trái cây sấy doanh nghiệp OEM | **MOFU** | `/news/diced-and-strips-dried-mango-bakery-granola-fb-ingredient`, `/news/an-giang-soft-dried-mango-corporate-gifts-tet-oem-boxes` |
| Kỹ thuật & Niềm tin | sấy lạnh và sấy nhiệt khác nhau thế nào, chứng nhận ISO 22000 nhà máy trái cây sấy, quy trình sản xuất xoài sấy dẻo | **TOFU / MOFU** | `/factory`, `/news/cold-dried-vs-hot-air-dried-mango-buyer-quality-guide`, `/news/food-safety-standards-haccp-iso-22000-dried-fruits` |

### 2.2 Thị trường xuất khẩu Quốc tế (US · EU · JP · KR · Middle East)

| Market Focus | Target Keywords (EN) | Intent | Target URL |
| --- | --- | --- | --- |
| Bulk Wholesale & Export | Vietnam dried mango exporter, bulk soft dried mango supplier, wholesale dried mango 10kg carton, dried mango FOB Cat Lai | **BOFU** | `/wholesale-export`, `/products/wholesale-bulk-dried-mango-carton` |
| OEM & Private Label | OEM dried mango manufacturer Vietnam, private label dried fruit Vietnam, low MOQ dried mango pouches | **BOFU** | `/oem-private-label`, `/products/retail-oem-dried-mango-pouch`, `/news/oem-private-label-dried-mango-manufacturing-guide-vietnam` |
| Clean-Label / US & EU | no added sugar dried mango Vietnam, sulfite free soft dried mango export, clean label dried mango supplier | **BOFU / MOFU** | `/products/soft-dried-mango-no-sugar`, `/news/no-added-sugar-soft-dried-mango-clean-label-export-guide` |
| Compliance & Docs | export dried mango from Vietnam to US FDA, Vietnam dried mango ISO 22000 HACCP, dried mango COA phytosanitary | **MOFU** | `/news/huong-dan-xuat-khau-xoai-say-deo-viet-nam-my-eu-nhat-han`, `/news/vietnam-dried-mango-export-standards-iso-22000-haccp-fda` |
| Foodservice & Seasoned | diced dried mango bulk bakery, mango strips granola ingredient, chili salt dried mango wholesale Asia | **MOFU / BOFU** | `/products/diced-dried-mango-foodservice`, `/products/chili-salt-soft-dried-mango` |

> **Nguyên tắc nội dung bất biến:** Không bịa giá VND/USD cố định theo kg vì giá nguyên liệu xoài biến động theo mùa vụ và Brix. Mọi bài viết giá đều dẫn cấu trúc yếu tố cấu thành giá + MOQ thật + CTA nhận báo giá tươi theo mùa vụ.

---

## 3. Kiến Trúc Technical SEO & GEO (AI Search Optimization)

### 3.1 Quy tắc Meta Title / Description chuẩn CTR
- **Ngôn ngữ hiển thị mặc định:** Tiếng Việt trước (ngắn gọn, chứa từ khóa chính), **không ghép song ngữ EN+VI dài dòng** trong `<title>` hoặc `<meta name="description">`.
- **Giới hạn độ dài:**
  - Title VI: tối ưu **≤ 60–65 ký tự** (audit cảnh báo khi `> 65`, lỗi khi `> 95`).
  - Meta Description VI: tối ưu **130–160 ký tự**, chứa tín hiệu B2B (`giá sỉ`, `OEM`, `ISO 22000`, `xuất khẩu`, `24h gửi mẫu`).

### 3.2 Bản đồ Schema.org JSON-LD
| Trang | Schema | Lưu ý kiểm duyệt |
| --- | --- | --- |
| Toàn site (`layout.tsx`) | `Organization` / `LocalBusiness` (GPS Rạch Giá, MST, hotline) | Đồng bộ 100% với Google Business Profile |
| `/oem-private-label`, `/wholesale-export` | `BreadcrumbList` + `Service` (`buildServiceJsonLd`) + `FAQPage` | Khớp đúng nội dung hiển thị trên trang |
| `/products/[slug]` | `BreadcrumbList` + `Product` (`mpn`, `BusinessAudience`) | **Không** gắn `offers` thiếu `price` để tránh lỗi Google Search Console |
| `/news/[slug]` | `BreadcrumbList` + `Article` (`keywords`, `wordCount`, `dateModified`) | Mỗi bài gắn `relatedProductSlugs` trỏ về `/products/[slug]` |

### 3.3 Hạ tầng Crawl & AI Search (GEO)
- **`/robots.txt`:** Chặn `/api/`, `/studio/`, `/image-editor/`; khai báo `host: https://phuclocangiang.com` và `sitemap`.
- **`/sitemap.xml`:** Bao gồm `/`, `/about`, `/factory`, `/products`, `/news`, `/gallery`, `/contact`, `/catalog`, `/oem-private-label` (priority `0.9`), `/wholesale-export` (priority `0.9`), 6 trang sản phẩm, 15 bài viết và các trang chính sách.
- **`/feed.xml`:** RSS 2.0 tự động cập nhật theo `NEWS_ARTICLES`, cache `s-maxage=3600, stale-while-revalidate=86400`, giúp Google Discover/Feed readers & trình tổng hợp tin nhận diện bài mới nhanh hơn.
- **`/llms.txt`:** Hồ sơ chuẩn Markdown cho AI search (ChatGPT Search, Perplexity, Gemini, Claude) chứa đầy đủ pháp nhân, MST, ISO 22000, FDA readiness, TCBSP, 6 dòng sản phẩm kèm MOQ, đường dẫn `/oem-private-label`, `/wholesale-export`, `/catalog`, `/contact`.
- **Core Web Vitals:** Ưu tiên ảnh `.webp` tối ưu dung lượng, thuộc tính `sizes` đúng khung, hạn chế layout shift (`CLS < 0.1`), duy trì `LCP < 2.5s` trên mobile.

---

## 4. Phễu Chuyển Đổi & Thu Hút Khách Hàng B2B (Conversion Funnel)

```text
SEO Organic / AI Search / GBP / B2B Directories / Short Video
                        │
        ┌───────────────┴───────────────┐
        ▼                               ▼
  Money Pages (BOFU)             Blog / Guides (MOFU/TOFU)
  /oem-private-label             15+ bài chuyên sâu + TOC
  /wholesale-export              + relatedProductSlugs
  /products/[slug]               + CTA bối cảnh
        └───────────────┬───────────────┘
                        ▼
        Điểm chuyển đổi chính (4 kênh)
        1. Quote Form (/contact#quote-form → /api/contact)
           ├─► Resend Email → sales@phuclocangiang.com
           └─► Telegram Bot → Nhóm sales nhận lead tức thì
        2. Zalo / WhatsApp trực tiếp (+84 378 763 462 / +84 397 132 572)
        3. Tải Catalog PDF 2026 (/catalog → /downloads/...pdf)
        4. Phản hồi báo giá & gửi mẫu thử trong 24 giờ làm việc
```

> [!IMPORTANT]
> **Kiểm tra bắt buộc trên Vercel Production (`Settings → Environment Variables`):**
> - **Email lead:** `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`
> - **Telegram lead:** `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
> - **Search verification:** `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`
> - **UX Tracking:** `CLARITY_PROJECT_ID` (hoặc `NEXT_PUBLIC_CLARITY_PROJECT_ID`)
>
> Nếu thiếu cả Resend lẫn Telegram, `/api/contact` sẽ chỉ ghi log server (`delivery: 'logged'`) mà **không** gửi thông báo cho đội kinh doanh — gây thất thoát lead B2B! Sau khi thêm biến môi trường phải **redeploy** Production và gửi 1 form test thật.

---

## 5. Playbook Off-Page & Đa Kênh (Authority & Demand Gen)

1. **Google Business Profile (Nhà máy Rạch Giá — GPS `9.9853428, 105.1729469`)**
   - Tần suất: **1 bài đăng/tuần** (ảnh thật dây chuyền sấy lạnh, đóng thùng 5–10kg, lô hàng xuất xưởng, chứng chỉ ISO 22000).
   - Đồng bộ tuyệt đối NAP (Tên pháp nhân, địa chỉ nhà máy `397 170, Rạch Giá, Tỉnh An Giang`, hotline `+84 378 763 462`, website `https://phuclocangiang.com`).
   - Xin đánh giá (reviews) thật từ khách sỉ/đại lý sau mỗi chuyến mẫu hoặc lô hàng thành công.
2. **Danh bạ B2B & Hồ sơ năng lực số**
   - **Nội địa:** Trang Vàng Việt Nam, Hồ sơ LinkedIn công ty (`PHUC LOC AN GIANG ONE MEMBER CO., LTD`), cộng đồng F&B/nguồn hàng sỉ uy tín.
   - **Quốc tế:** Alibaba / Made-in-China / TradeWheel / EC21 (hồ sơ xác thực miễn phí hoặc gói cơ bản), sử dụng thống nhất ảnh thật & thông số TCBSP/ISO 22000, trỏ backlink tự nhiên về `/wholesale-export` và `/oem-private-label`.
3. **Video SEO (Tận dụng `public/video/` & `content-studio/`)**
   - Cắt ngắn `nguon-goc-san-pham-phuc-loc-an-giang.mp4` và các clip trong `public/video/Tiep_don_khach_hang/` thành video dọc 9:16 (30–45s).
   - Đăng đồng bộ **YouTube Shorts / TikTok / Facebook Reels / LinkedIn**, tối ưu tiêu đề chứa từ khóa (`xoài sấy dẻo An Giang`, `nhà máy sấy lạnh ISO 22000`, `OEM dried mango Vietnam`) và gắn link đích về `/oem-private-label` hoặc `/wholesale-export`.
4. **Cơ chế phân phối RSS & PR ngành**
   - Dùng `/feed.xml` gửi các công cụ theo dõi tin / newsletter đối tác.
   - Chủ động chia sẻ link các bài kỹ thuật (xuất khẩu Mỹ/EU/Nhật/Hàn, checklist chọn xưởng OEM) cho đội sales gửi kèm khi tư vấn Zalo/WhatsApp/Email.

---

## 6. Mục Tiêu KPI 30 / 60 / 90 Ngày

| Chỉ số | Mốc 30 ngày (27/01/2027) | Mốc 60 ngày (26/02/2027) | Mốc 90 ngày (28/03/2027) |
| --- | --- | --- | --- |
| Index Google (GSC) | 100% URL trong `sitemap.xml` (≥ 36 trang sau deploy) | ≥ 42 URL sạch lỗi | ≥ 50 URL sạch lỗi, 0 lỗi Schema |
| Bài viết chuyên sâu (`news.ts`) | 20–22 bài (từ 15 bài Ngày 1) | 28–30 bài | 36+ bài phủ kín cụm sỉ/OEM/xuất khẩu/F&B |
| Báo cáo `npm run seo:audit` | 0 lỗi critical local, Clarity + GSC ON | 0 cảnh báo tiêu đề | Duy trì tự động hàng tuần |
| Google Business Profile | ≥ 4 bài đăng mới + 10 ảnh thật | ≥ 8 bài đăng + 25 ảnh thật | ≥ 12 bài đăng + 5+ đánh giá B2B thật |
| Hiển thị & Nhấp tự nhiên (GSC) | Ghi nhận baseline + top 30–50 nhóm từ khóa ngách | Tăng +50% impressions so với tháng 1 | Top 10 cho ≥ 5 từ khóa ngách VI/EN (OEM, giá sỉ An Giang, không đường) |
| Khách hỏi giá / Lead B2B | ≥ 5–10 lead xác thực (Form + Zalo + WhatsApp) | ≥ 15–20 lead/tháng | ≥ 30+ lead/tháng, chốt đơn mẫu đều hàng tuần |

> **Lệnh kiểm tra nhanh:** `npm run seo:audit` (hoặc `node scripts/seo-audit.mjs --report` để xuất báo cáo Markdown vào `seo/reports/YYYY-MM-DD.md`).
