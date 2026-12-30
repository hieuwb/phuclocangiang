# Nhật Ký Thực Thi SEO Hàng Ngày — Phúc Lộc An Giang

> File append-only: mỗi ngày hoàn thành bổ sung 1 dòng mới vào bảng tổng hợp và 1 mục chi tiết bên dưới. **Không xóa lịch sử cũ.**

## Bảng Tổng Hợp Thực Thi

| Ngày | Phiên | Đầu việc chính | File / URL ảnh hưởng | Audit (`seo:audit`) | Lead / Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 2026-12-28 | Ngày 1 | SEO Takeover toàn diện: Metadata CTR, JSON-LD, `/oem-private-label`, `/wholesale-export`, `/feed.xml`, `public/llms.txt`, 3 bài viết B2B mới, script audit & bộ tài liệu vận hành | `src/lib/seo.ts`, `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/feed.xml/route.ts`, `public/llms.txt`, `src/data/landingPages.ts`, `src/app/oem-private-label/page.tsx`, `src/app/wholesale-export/page.tsx`, `src/data/news.ts`, `scripts/seo-audit.mjs`, `seo/*` | PASS (0 fail, 17 warn sau fix title 97 ký tự) | Đã build sạch 43/43 trang tĩnh; chờ user duyệt deploy & set env Vercel |
| 2026-12-30 | Ngày 3 (chạy tự động 09:00) | Rút gọn 11 title tiếng Việt cũ chuẩn CTR (≤ 56 ký tự, xóa toàn bộ cảnh báo local) + soạn bộ nội dung Off-Page sẵn đăng (GBP Rạch Giá, LinkedIn, Trang Vàng / danh bạ B2B) | `src/data/news.ts`, `seo/offpage/2026-12-30-gbp-linkedin-directory-kit.md`, `seo/reports/2026-12-30.md` | PASS (0 fail, 6 warn — **0 warn local!**) | Ngày 2 (deploy + Resend/Telegram env) & Ngày 3 (GSC/Bing/Clarity env) chờ user duyệt push & cấu hình Vercel |

---

## Chi Tiết Ngày 1 — 2026-12-28 (Thứ Hai)

### Mục tiêu
Khắc phục triệt để các điểm nghẽn SEO kỹ thuật, xây dựng 2 trang đích chuyển đổi BOFU (OEM & Sỉ/Xuất khẩu), mở rộng bộ bài viết song ngữ chuẩn xác (không bịa giá), bổ sung hạ tầng GEO/AI Search và dựng quy trình vận hành tự động 30 ngày.

### Kết quả đã triển khai (theo từng luồng)
1. **SEO Technical & GEO (`seo-tech`):**
   - Tối ưu `src/lib/seo.ts`: rút gọn title/description tiếng Việt chuẩn CTR (tránh nối EN+VI gây cắt cụt trên SERP), bổ sung `OEM_METADATA`, `WHOLESALE_METADATA`, `buildServiceJsonLd`, nâng cấp `Article` & `Product` JSON-LD (không tạo `Offer` thiếu giá).
   - Cập nhật `src/app/layout.tsx` (RSS discovery + hook `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`), `src/app/sitemap.ts` (bổ sung 2 landing pages priority `0.9`), `src/app/robots.ts` (`host`).
   - Tạo mới `src/app/feed.xml/route.ts` (RSS 2.0) và `public/llms.txt` (hồ sơ AI Search với thông tin pháp nhân, ISO 22000, TCBSP, 6 sản phẩm, hotline/Zalo/WhatsApp).
2. **Money Pages BOFU (`landing-pages`):**
   - Tạo `src/data/landingPages.ts`, `src/components/landing/B2BLandingClient.tsx`, `src/app/oem-private-label/page.tsx`, `src/app/wholesale-export/page.tsx` tích hợp `BreadcrumbList`, `Service`, `FAQPage` JSON-LD.
   - Cập nhật `src/components/layout/Footer.tsx` thêm 2 liên kết nội bộ đến `/oem-private-label` và `/wholesale-export`.
   - Cập nhật `src/components/news/NewsDetailClient.tsx` thêm Mục lục bài viết (TOC) và CTA bối cảnh trỏ tới 2 money pages & `/catalog`.
3. **Nội dung B2B song ngữ (`content-writer`):**
   - Bổ sung 3 bài viết mới ngày `2026-12-28` vào `src/data/news.ts` (tổng **15 bài viết**, **6 sản phẩm**):
     - `bang-gia-si-xoai-say-deo-tan-xuong-an-giang-moq-2027`
     - `huong-dan-xuat-khau-xoai-say-deo-viet-nam-my-eu-nhat-han`
     - `cach-chon-xuong-gia-cong-oem-trai-cay-say-uy-tin-viet-nam`
   - Tuân thủ 100% dữ liệu xác thực, không bịa giá VND/USD.
4. **Vận hành & QA tự động (`seo-ops`):**
   - Tạo `scripts/seo-audit.mjs` (0 external dependencies, hỗ trợ `--local-only` và `--report` xuất `seo/reports/YYYY-MM-DD.md`).
   - Thêm script `"seo:audit": "node scripts/seo-audit.mjs"` vào `package.json`.
   - Tạo `seo/SEO_MASTER_PLAN.md`, `seo/DAILY_CALENDAR.md`, `seo/DAILY_LOG.md`.

### Hàng đợi ưu tiên Ngày 2 (2026-12-29)
- [ ] Review diff & deploy bản cập nhật Ngày 1 lên Vercel Production.
- [ ] Kiểm tra & cấu hình đầy đủ biến môi trường **Vercel Production**: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.
- [ ] Gửi 1 form báo giá thử nghiệm trên `https://phuclocangiang.com/contact#quote-form` xác nhận nhận được Email + Telegram.
- [ ] Chuẩn bị mã xác minh `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` và `CLARITY_PROJECT_ID` cho Ngày 3.
- [ ] Chạy `node scripts/seo-audit.mjs --report` sau khi deploy để lưu snapshot live đầu tiên.

---

## Chi Tiết Ngày 3 (Phiên chạy tự động 09:00) — 2026-12-30 (Thứ Tư)

### Lý do thực thi hạng mục local + off-page thay vì deploy
Ngày 2 (commit/push Vercel + set env Resend/Telegram) và phần GSC/Bing/Clarity của Ngày 3 cần người dùng trực tiếp phê duyệt `git push` và cấu hình secrets trên Vercel Dashboard. Để không lãng phí nhịp SEO hàng ngày, phiên tự động 09:00 đã hoàn tất các đầu việc tối ưu local & chuẩn bị tài sản off-page không cần quyền push.

### Kết quả đã triển khai
1. **Tối ưu CTR cho toàn bộ 11 bài viết cũ (`src/data/news.ts`):**
   - Rút gọn toàn bộ 11 `title.vi` từng vượt ngưỡng 65 ký tự xuống **49–56 ký tự** chuẩn hiển thị Google SERP, giữ nguyên từ khóa chính và không sửa slug/nội dung/thông số.
   - Kết quả: xóa sạch **11/11 cảnh báo SEO local** (tổng cảnh báo giảm từ `17` → `6`; 6 cảnh báo còn lại 100% là chờ deploy & env Vercel trên live site).
2. **Soạn bộ nội dung Off-Page sẵn đăng (`seo/offpage/2026-12-30-gbp-linkedin-directory-kit.md`):**
   - Bài đăng **Google Business Profile #1** (nhà máy Rạch Giá, NAP chuẩn, MST `1702360950`, 3 ảnh thật gợi ý, CTA `/wholesale-export`).
   - Bài đăng **LinkedIn Company Page #1** (tiếng Anh B2B hướng xuất khẩu & OEM, ISO 22000:2018 `10282026CN`, MOQ, Incoterms).
   - Mô tả ngắn VI/EN + bộ từ khóa gắn thẻ cho **Trang Vàng Việt Nam / EC21 / TradeWheel**.
   - Tuyệt đối không bịa giá bán cố định.

### Kiểm chứng kỹ thuật
- `npm run typecheck`: **PASS (exit 0)**
- `npm run lint`: **PASS (exit 0)**
- `npm run build`: **PASS (exit 0)** — 43/43 trang tĩnh build sạch
- `node scripts/seo-audit.mjs --report`: **PASS (exit 0)** — `0` lỗi local, `0` cảnh báo local, `6` cảnh báo live pre-deploy (`seo/reports/2026-12-30.md`)

### Hàng đợi chờ duyệt / Ngày 4 (2026-12-31)
- [ ] **Chờ user duyệt:** commit & push lên GitHub để deploy toàn bộ gói tối ưu Ngày 1 + 30/12 lên Vercel Production.
- [ ] **Chờ user cấu hình Vercel Production:** `RESEND_API_KEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `CLARITY_PROJECT_ID`.
- [ ] **Off-page sẵn sàng đăng ngay:** copy nội dung từ `seo/offpage/2026-12-30-gbp-linkedin-directory-kit.md` lên Google Business Profile, LinkedIn & Trang Vàng VN.
