import type { LocalizedText } from '@/types/i18n';

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const B2B_FAQ_CONTENT = {
  eyebrow: {
    en: 'B2B Buyer FAQ',
    vi: 'Giải Đáp Hợp Tác B2B',
  } satisfies LocalizedText,
  title: {
    en: 'Frequently Asked Questions from Wholesale & Export Buyers',
    vi: 'Câu Hỏi Thường Gặp Từ Đại Lý Sỉ, OEM & Đối Tác Xuất Khẩu',
  } satisfies LocalizedText,
  subtitle: {
    en: 'Key answers on MOQs, cold-drying specifications, OEM private-label packaging, food safety certifications, sample dispatch, and shipping terms.',
    vi: 'Tổng hợp thông tin về số lượng đặt tối thiểu (MOQ), công nghệ sấy lạnh, gia công OEM, chứng nhận xuất khẩu, mẫu thử và điều kiện giao nhận.',
  } satisfies LocalizedText,
  catalogCta: {
    en: 'View & Download B2B Catalog PDF',
    vi: 'Xem & Tải Catalog B2B (PDF)',
  } satisfies LocalizedText,
  contactCta: {
    en: 'Request Factory Quote & Samples',
    vi: 'Nhận Báo Giá & Mẫu Thử',
  } satisfies LocalizedText,
};

export const B2B_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'moq-wholesale-export',
    question: {
      vi: 'Số lượng đặt hàng tối thiểu (MOQ) cho đơn sỉ nội địa và xuất khẩu là bao nhiêu?',
      en: 'What is the minimum order quantity (MOQ) for domestic wholesale and export orders?',
    },
    answer: {
      vi: 'Đối với đơn hàng sỉ nội địa tại Việt Nam, MOQ linh hoạt từ 100 kg mỗi đơn (áp dụng cho cả túi bán lẻ và thùng sỉ 5kg–10kg). Đối với đơn hàng xuất khẩu, đơn thử nghiệm bắt đầu từ 500 kg (các dòng thành phẩm chủ lực hoặc cắt hạt lựu) và từ 1.000 kg đối với hàng xá thùng 5kg–10kg. Với đơn gia công OEM nhãn riêng, MOQ là 500 túi đối với phương án dán nhãn decal hoặc 5.000 túi khi in trục đồng túi màng ghép riêng.',
      en: 'For domestic distribution in Vietnam, MOQ starts at 100 kg per order across retail pouches and 5kg–10kg bulk cartons. For international buyers, trial export orders start at 500 kg for packaged SKUs or diced mango, and 1,000 kg for bulk export cartons. For OEM private-label packs, MOQ is 500 pouches using custom decal labels or 5,000 pouches for custom rotogravure laminated bags.',
    },
  },
  {
    id: 'oem-private-label',
    question: {
      vi: 'Nhà máy có nhận gia công nhãn riêng (OEM / Private Label) trọn gói không?',
      en: 'Does Phuc Loc An Giang offer turnkey OEM / Private Label manufacturing services?',
    },
    answer: {
      vi: 'Có. Nhà máy tại An Giang cung cấp dịch vụ gia công OEM/Private Label trọn gói: tùy chỉnh công thức (5% đường, 100% nguyên chất không đường hoặc muối ớt), lựa chọn kiểu cắt (lát má xoài, thanh dài, hạt lựu/sợi), đóng túi zipper đứng 100g–500g hoặc hộp quà, hỗ trợ thiết kế bao bì đa ngôn ngữ (Tiếng Việt, Anh, Nhật, Hàn), mã vạch và chuẩn hóa bảng Nutrition Facts.',
      en: 'Yes. Our An Giang facility provides end-to-end OEM and private-label manufacturing: recipe customization (5% sugar, 100% no added sugar, or chili-salt), tailored cut formats, 100g–500g stand-up zipper pouches or gift boxes, multilingual label adaptation (Vietnamese, English, Japanese, Korean), barcode readiness, and Nutrition Facts formatting.',
    },
  },
  {
    id: 'certifications-export-docs',
    question: {
      vi: 'Sản phẩm đạt những chứng nhận an toàn thực phẩm và hồ sơ xuất khẩu nào?',
      en: 'Which food safety certifications and export documents are provided with shipments?',
    },
    answer: {
      vi: 'CÔNG TY TNHH MTV PHÚC LỘC AN GIANG đạt chứng nhận Hệ thống Quản lý An toàn Thực phẩm ISO 22000:2018 (Số GCN: 10282026CN, được SAINCO đánh giá và công nhận quốc tế qua IAF & BoA mã VICAS 096-FSMS), áp dụng kiểm soát mối nguy HACCP và đáp ứng tiêu chuẩn tuân thủ xuất khẩu FDA Hoa Kỳ. Tại Việt Nam, sản phẩm có đầy đủ hồ sơ Tự công bố (TCBSP số 01/PHÚC LỘC AG/2026 và 02/PHÚC LỘC AG/2026), cùng bộ chứng từ giao thương gồm COA theo mã lô, C/O, Kiểm dịch thực vật (Phytosanitary) và Chứng thư Y tế.',
      en: 'PHUC LOC AN GIANG ONE MEMBER CO., LTD holds ISO 22000:2018 certification (No. 10282026CN, accredited via IAF and BoA VICAS 096-FSMS), enforces HACCP preventive controls, and maintains FDA export compliance readiness. Each domestic or export shipment can be supported with Vietnam Product Declarations (TCBSP 01 & 02/PHUC LOC AG/2026), batch Certificates of Analysis (COA), Certificate of Origin (C/O), Phytosanitary Certificate, and Health Certificate.',
    },
  },
  {
    id: 'no-sugar-sulfite-free',
    question: {
      vi: 'Có dòng xoài sấy dẻo 100% không đường và không chất bảo quản sulfite (INS 223) cho thị trường khó tính không?',
      en: 'Do you produce 100% no-added-sugar and sulfite-free (no INS 223) dried mango for US, EU, and Japan?',
    },
    answer: {
      vi: 'Có. Dòng Xoài Sấy Dẻo Nguyên Chất 100% Không Đường được chế biến hoàn toàn từ xoài tươi chín cây An Giang, không thêm đường, không phẩm màu và không chất bảo quản (độ ẩm 14%–17%, Brix tự nhiên 54°–60°). Ngoài ra, với dòng 5% đường và hàng gia công OEM, nhà máy nhận điều chỉnh công thức hoàn toàn không sử dụng sulfite (INS 223) theo đúng quy định nhập khẩu của Hoa Kỳ, EU, Nhật Bản và Hàn Quốc.',
      en: 'Yes. Our 100% Pure No-Added-Sugar Soft-Dried Mango is crafted solely from ripe An Giang mango with zero added sugar, no artificial color, and no preservatives (14%–17% moisture, 54°–60° natural Brix). For our 5% sugar and OEM runs, our plant can also formulate sulfite-free (zero INS 223) batches tailored to US, EU, Japanese, and Korean import limits.',
    },
  },
  {
    id: 'cold-drying-difference',
    question: {
      vi: 'Công nghệ sấy lạnh khép kín khác gì so với sấy nhiệt thông thường?',
      en: 'How does closed-loop cold drying differ from conventional hot-air drying?',
    },
    answer: {
      vi: 'Hệ thống 8+ buồng sấy lạnh khép kín tách ẩm bằng luồng khí khô tuần hoàn ở nhiệt độ thấp thay vì thổi nhiệt cao. Nhờ đó, lát xoài giữ nguyên sắc vàng carotenoid tự nhiên không bị sậm màu hay cháy cạnh, thớ thịt dẻo mềm đồng đều và ráo tay, hương thơm xoài tươi được bảo toàn, đồng thời độ ẩm thành phẩm ổn định ở mức 14%–18% (hoặc 12%–16% cho nguyên liệu F&B) giúp hạn sử dụng đạt 12 tháng trong bao bì kín.',
      en: 'Our 8+ closed-loop cold-drying chambers remove moisture gently using dehumidified low-temperature airflow rather than high heat. This prevents scorching or browning, preserves natural golden carotenoid color and fresh mango aroma, creates a supple non-sticky chew, and stabilizes final moisture at 14%–18% (or 12%–16% for bakery cubes) for a reliable 12-month shelf life.',
    },
  },
  {
    id: 'bulk-and-retail-packaging',
    question: {
      vi: 'Quy cách đóng gói thùng sỉ 5kg–10kg và túi bán lẻ gồm những lựa chọn nào?',
      en: 'What bulk carton (5kg–10kg) and retail packaging formats are available?',
    },
    answer: {
      vi: 'Với hàng xá và phân phối sỉ, nhà máy đóng thùng carton 5 lớp quy cách 5kg hoặc 10kg Net, bên trong lót 1–2 lớp túi PE chuẩn thực phẩm hoặc hút chân không chống ẩm đường biển. Với kênh bán lẻ và OEM, chúng tôi cung ứng túi zipper đứng màng ghép cản ẩm cao các trọng lượng 100g, 150g, 200g, 250g, 500g và 1kg, hoặc nhận chia quy cách riêng theo yêu cầu siêu thị và chuỗi F&B.',
      en: 'For bulk distribution and repacking, we supply heavy-duty 5-ply 5kg and 10kg Net master cartons lined with single or double food-grade PE bags or vacuum-sealed inner packs. For retail and OEM, we offer laminated high-barrier stand-up zipper pouches in 100g, 150g, 200g, 250g, 500g, and 1kg weights, alongside custom portioning for F&B chains.',
    },
  },
  {
    id: 'sample-policy-catalog',
    question: {
      vi: 'Khách hàng B2B đăng ký nhận mẫu thử và xem hồ sơ năng lực bằng cách nào?',
      en: 'How can B2B buyers request evaluation samples and download the company profile catalog?',
    },
    answer: {
      vi: 'Quý đối tác có thể tải trực tiếp Hồ sơ năng lực & Catalog B2B song ngữ 6 trang định dạng PDF tại trang /catalog, hoặc điền biểu mẫu tại trang /contact#quote-form (hoặc nhắn Zalo/WhatsApp +84 378 763 462). Bộ phận kinh doanh tại An Giang sẽ phản hồi báo giá trực tiếp từ xưởng và sắp xếp gửi mẫu thử đối chiếu độ dẻo, màu sắc và độ ngọt trong vòng 24 giờ làm việc.',
      en: 'Buyers can immediately view and download our bilingual 6-page PDF Company Profile & Catalog at /catalog, or submit a request via /contact#quote-form (or WhatsApp/Zalo +84 378 763 462). Our An Giang sales team provides direct factory pricing and arranges evaluation sample dispatches within 24 business hours.',
    },
  },
  {
    id: 'trade-terms-logistics',
    question: {
      vi: 'Nhà máy áp dụng điều kiện giao hàng và phương thức thanh toán nào?',
      en: 'What delivery incoterms and payment methods does the factory support?',
    },
    answer: {
      vi: 'Trong nước Việt Nam, nhà máy giao hàng tận nơi qua chành xe, đơn vị vận chuyển khô/lạnh toàn quốc từ đơn 100 kg và xuất hóa đơn VAT đầy đủ. Đối với xuất khẩu, chúng tôi linh hoạt giao theo điều kiện EXW xưởng Rạch Giá (An Giang), FOB cảng Cát Lái (TP.HCM) hoặc CIF cảng đích với quy mô từ hàng ghép LCL (500–1.000 kg) đến nguyên container 20ft/40ft; thanh toán chuyển khoản nội địa, T/T hoặc L/C theo hợp đồng.',
      en: 'Domestically across Vietnam, we dispatch via nationwide freight carriers from 100 kg orders with full VAT invoicing. For international shipments, we support EXW An Giang Plant, FOB Cat Lai Port (Ho Chi Minh City), and CIF destination port terms from LCL consolidation (500–1,000 kg) to full 20ft/40ft containers, with domestic bank transfer, T/T, or agreed L/C settlement.',
    },
  },
];
