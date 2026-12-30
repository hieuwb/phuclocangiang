# Lịch Vận Hành SEO Hàng Ngày (30 Ngày Đầu) — Phúc Lộc An Giang

> **Chu kỳ 30 ngày:** `28/12/2026` → `26/01/2027`  
> **Mục tiêu:** Xây nền móng Technical/GEO vững, phủ từ khóa BOFU/MOFU song ngữ VI–EN, kích hoạt kênh nhận lead tự động (Resend + Telegram) và duy trì tín hiệu nhà máy thật ngoài website.

---

## 1. Nhịp Vận Hành Hàng Tuần Chuẩn (Weekly Operating Rhythm)

| Thứ | Trọng tâm chính | Thời lượng gợi ý | Đầu ra cụ thể |
| --- | --- | --- | --- |
| **Thứ 2** | Kiểm tra kỹ thuật & GSC | 30 phút | Chạy `node scripts/seo-audit.mjs --report`, kiểm tra index/404/lỗi Schema trên GSC, test form báo giá |
| **Thứ 3** | Sản xuất nội dung VI/EN #1 | 60–90 phút | Xuất bản 1 bài viết BOFU/MOFU mới trong `src/data/news.ts` kèm liên kết sản phẩm + ảnh thật |
| **Thứ 4** | Off-page & Google Business Profile | 30–45 phút | Đăng 1 bài cập nhật nhà máy Rạch Giá trên GBP + đồng bộ 1 danh bạ B2B hoặc LinkedIn |
| **Thứ 5** | Sản xuất nội dung VI/EN #2 | 60–90 phút | Xuất bản 1 bài viết chuyên sâu / case study mùa vụ / F&B hoặc xuất khẩu thị trường ngách |
| **Thứ 6** | Tối ưu chuyển đổi & Video SEO | 45 phút | Kiểm tra heatmap Clarity, đăng 1 short video 9:16 từ `public/video/` hoặc `content-studio/` |
| **Thứ 7** | Liên kết nội bộ & Rà soát SERP | 30 phút | Cập nhật liên kết nội bộ bài cũ ↔ money pages (`/oem-private-label`, `/wholesale-export`), rà title/CTR |
| **Chủ nhật** | Tổng kết tuần & Lên hàng đợi | 20 phút | Ghi nhận `seo/DAILY_LOG.md`, chốt số liệu lead (Form/Zalo/WhatsApp) và kế hoạch tuần mới |

---

## 2. Checklist Thực Thi 30 Ngày (28/12/2026 – 26/01/2027)

### Tuần 1 — Nền Tảng Kỹ Thuật, Money Pages & Xác Thực (Ngày 1–7)

- [x] **Ngày 1 (28/12/2026):** Triển khai đồng bộ nền móng SEO Takeover: tối ưu metadata CTR tiếng Việt, thêm `OEM_METADATA` / `WHOLESALE_METADATA` / `buildServiceJsonLd`, tạo `/feed.xml`, `public/llms.txt`, trang `/oem-private-label` & `/wholesale-export`, Footer links, TOC & CTA bài viết; xuất bản 3 bài viết mới (`bang-gia-si-xoai-say-deo-tan-xuong-an-giang-moq-2027`, `huong-dan-xuat-khau-xoai-say-deo-viet-nam-my-eu-nhat-han`, `cach-chon-xuong-gia-cong-oem-trai-cay-say-uy-tin-viet-nam`); tạo `scripts/seo-audit.mjs` & bộ tài liệu vận hành `seo/`.
- [ ] **Ngày 2 (29/12/2026):** Verify & Deploy Production: commit thay đổi Ngày 1, kiểm tra deploy Vercel thành công (`HTTP 200` cho `/oem-private-label`, `/wholesale-export`, `/feed.xml`, `/llms.txt`); **cấu hình env Vercel Production** (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) và gửi 1 inquiry test thật xác nhận nổ Email + Telegram.
- [ ] **Ngày 3 (30/12/2026):** Xác minh công cụ tìm kiếm: thêm `GOOGLE_SITE_VERIFICATION` & `BING_SITE_VERIFICATION` + `CLARITY_PROJECT_ID` trên Vercel, redeploy, submit `sitemap.xml` & `feed.xml` lên Google Search Console và Bing Webmaster Tools; yêu cầu Index cho 2 money pages và 3 bài viết mới.
- [ ] **Ngày 4 (31/12/2026):** Google Business Profile (Nhà máy Rạch Giá): kiểm tra NAP chuẩn (`397 170, Rạch Giá, Tỉnh An Giang`), MST `1702360950`, thêm danh mục chính/phụ, đăng bài GBP #1 kèm 3 ảnh thật buồng sấy lạnh + link `/wholesale-export` *(đã soạn sẵn nội dung tại `seo/offpage/2026-12-30-gbp-linkedin-directory-kit.md`)*.
- [ ] **Ngày 5 (01/01/2027):** Rà soát hình ảnh & alt text trên 6 trang sản phẩm; chạy `node scripts/seo-audit.mjs --report` để xác nhận live signals (`GA4=ON`, `Clarity=ON`, `GSC=ON`, `Sitemap` đủ URL).
- [ ] **Ngày 6 (02/01/2027):** Tối ưu kênh LinkedIn công ty (`PHUC LOC AN GIANG ONE MEMBER CO., LTD`): cập nhật mô tả EN song ngữ, chứng nhận ISO 22000:2018 (`10282026CN`), đăng bài giới thiệu năng lực OEM & Wholesale kèm link `/oem-private-label` *(đã soạn sẵn tại `seo/offpage/2026-12-30-gbp-linkedin-directory-kit.md`)*.
- [ ] **Ngày 7 (03/01/2027):** Tổng kết Tuần 1 trong `seo/DAILY_LOG.md`, đối chiếu số URL đã index trên GSC và lên lịch gửi mẫu thử từ mọi lead phát sinh.

### Tuần 2 — Cụm Từ Khóa Sỉ Nội Địa, Quà Tết & F&B (Ngày 8–14)

- [ ] **Ngày 8 (04/01/2027):** Chạy `node scripts/seo-audit.mjs --report`; rà lỗi GSC Coverage / Breadcrumbs / Product Schema.
- [ ] **Ngày 9 (05/01/2027):** Xuất bản bài mới — slug gợi ý: `nguon-hang-xoai-say-deo-sieu-thi-mini-tap-hoa-chiet-khau` | Từ khóa: `nguồn hàng xoài sấy dẻo siêu thị`, `đại lý xoài sấy dẻo` | Đích liên kết: `/wholesale-export`, `retail-oem-dried-mango-pouch`.
- [ ] **Ngày 10 (06/01/2027):** Đăng bài GBP #2 (quy trình đóng thùng sỉ 5kg–10kg 5 lớp lót PE/hút chân không) + đăng ký/cập nhật hồ sơ trên **Trang Vàng Việt Nam**.
- [ ] **Ngày 11 (07/01/2027):** Xuất bản bài mới — slug gợi ý: `cach-bao-quan-xoai-say-deo-thung-si-12-thang-khong-chay-nuoc` | Từ khóa: `bảo quản xoài sấy dẻo số lượng lớn`, `độ ẩm xoài sấy dẻo` | Đích liên kết: `/products/wholesale-bulk-dried-mango-carton`.
- [ ] **Ngày 12 (08/01/2027):** Video SEO #1: dựng clip dọc 9:16 (30–45s) từ `public/video/nguon-goc-san-pham-phuc-loc-an-giang.mp4`, đăng YouTube Shorts + TikTok + Facebook Reels (từ khóa: `xoài sấy dẻo An Giang sấy lạnh`).
- [ ] **Ngày 13 (09/01/2027):** Cập nhật liên kết nội bộ từ 4 bài viết tháng 11–12/2026 trỏ tự nhiên về `/oem-private-label` và `/wholesale-export` với anchor text đa dạng.
- [ ] **Ngày 14 (10/01/2027):** Tổng kết Tuần 2 trong `seo/DAILY_LOG.md`, kiểm tra lượt click nút Zalo/WhatsApp/PDF Catalog trên GA4 & Clarity.

### Tuần 3 — Cụm Xuất Khẩu Quốc Tế & Chuẩn Kỹ Thuật (Ngày 15–21)

- [ ] **Ngày 15 (11/01/2027):** Chạy `node scripts/seo-audit.mjs --report`; rà CTR và vị trí trung bình 20 truy vấn đầu trên GSC.
- [ ] **Ngày 16 (12/01/2027):** Xuất bản bài mới (song ngữ ưu tiên B2B EN/VI) — slug gợi ý: `xuat-khau-xoai-say-deo-di-trung-dong-han-quoc-quy-cach-dong-cont` | Từ khóa: `xuất khẩu xoài sấy đi Hàn Quốc`, `dried mango export Korea Middle East FCL` | Đích liên kết: `/wholesale-export`, `soft-dried-mango-no-sugar`.
- [ ] **Ngày 17 (13/01/2027):** Đăng bài GBP #3 (chứng nhận ISO 22000:2018 & TCBSP 01–02/PHÚC LỘC AG/2026) + hoàn thiện hồ sơ **1 danh bạ B2B quốc tế** (EC21 hoặc TradeWheel / Alibaba free listing).
- [ ] **Ngày 18 (14/01/2027):** Xuất bản bài mới — slug gợi ý: `tieu-chuan-brix-do-am-xoai-say-deo-cho-chuoi-bakery-tra-sua` | Từ khóa: `xoài sấy hạt lựu cho tiệm bánh`, `brix xoài sấy dẻo F&B` | Đích liên kết: `/products/diced-dried-mango-foodservice`.
- [ ] **Ngày 19 (15/01/2027):** Video SEO #2: tái chế tư liệu từ `public/video/Tiep_don_khach_hang/` hoặc dự án `content-studio/` thành clip tiếp đón khách/kiểm tra mẫu tại xưởng, đăng YouTube Shorts + LinkedIn.
- [ ] **Ngày 20 (16/01/2027):** Tinh chỉnh meta title/description cho 2–3 trang có impressions cao nhưng CTR < 2% trên GSC (giữ quy tắc VI ngắn ≤ 65 ký tự).
- [ ] **Ngày 21 (17/01/2027):** Tổng kết Tuần 3 trong `seo/DAILY_LOG.md`, rà soát chất lượng lead Form/Zalo/WhatsApp và cập nhật FAQ nếu khách hỏi lặp lại.

### Tuần 4 — Mở Rộng Uy Tín OEM, AI Search & Báo Cáo Tháng 1 (Ngày 22–30)

- [ ] **Ngày 22 (18/01/2027):** Chạy `node scripts/seo-audit.mjs --report`; kiểm tra trạng thái RSS `/feed.xml` và cập nhật ngày/dữ liệu mới nhất trong `public/llms.txt` nếu có thay đổi sản phẩm.
- [ ] **Ngày 23 (19/01/2027):** Xuất bản bài mới — slug gợi ý: `thiet-ke-bao-bi-tui-zipper-xoai-say-deo-dat-chuan-nhan-mac-xuat-khau` | Từ khóa: `thiết kế bao bì xoài sấy dẻo OEM`, `nhãn dinh dưỡng FDA trái cây sấy` | Đích liên kết: `/oem-private-label`, `retail-oem-dried-mango-pouch`.
- [ ] **Ngày 24 (20/01/2027):** Đăng bài GBP #4 (quy trình gửi mẫu thử 24h & hỗ trợ OEM từ 500 túi decal) + gửi tin nhắn xin đánh giá Google từ các khách sỉ/đại lý đã nhận hàng.
- [ ] **Ngày 25 (21/01/2027):** Xuất bản bài mới — slug gợi ý: `xoai-say-muoi-ot-an-giang-xu-huong-snack-xuat-khau-chau-a` | Từ khóa: `xoài sấy muối ớt giá sỉ`, `chili salt dried mango wholesale` | Đích liên kết: `/products/chili-salt-soft-dried-mango`.
- [ ] **Ngày 26 (22/01/2027):** Video SEO #3: đăng short video so sánh 3 dòng chủ lực (5% đường / 0% đường / muối ớt) dẫn link về `/catalog` & `/products`.
- [ ] **Ngày 27 (23/01/2027):** Kiểm tra chéo AI Search (GEO): thử hỏi ChatGPT/Perplexity/Gemini các câu như *"nhà máy xoài sấy dẻo ISO 22000 tại An Giang"* và *"OEM dried mango manufacturer Vietnam low MOQ"* để ghi nhận mức độ trích dẫn `phuclocangiang.com`.
- [ ] **Ngày 28 (24/01/2027):** Kiểm tra Core Web Vitals & tốc độ mobile (PageSpeed Insights) cho `/`, `/oem-private-label`, `/wholesale-export`, `/products/soft-dried-mango-low-sugar`; ghi nhận điểm cần tối ưu cho Tháng 2.
- [ ] **Ngày 29 (25/01/2027):** Chuẩn bị đề cương 8 bài viết Tháng 2 (ưu tiên mở rộng chủ đề sầu riêng/trái cây sấy theo năng lực thực tế nếu nhà máy sản xuất, mùa vụ xoài 2027, và câu hỏi thường gặp từ đội sales).
- [ ] **Ngày 30 (26/01/2027):** Chốt **Báo cáo SEO Tháng 1**: chạy `node scripts/seo-audit.mjs --report`, tổng hợp GSC impressions/clicks, số URL index, leads theo kênh, GBP posts & cập nhật `seo/DAILY_LOG.md` + KPI Tháng 2.
