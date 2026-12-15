import type { LocalizedRichText, LocalizedText } from '@/types/i18n';

export type PolicySlug = 'terms' | 'privacy' | 'returns' | 'payment-shipping';

export interface PolicySection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  bullets?: LocalizedText[];
}

export interface PolicyDocument {
  slug: PolicySlug;
  title: LocalizedText;
  shortTitle: LocalizedText;
  subtitle: LocalizedText;
  lastUpdated: string;
  sections: PolicySection[];
  body?: LocalizedRichText;
}

export const POLICY_UI_CONTENT = {
  breadcrumbHome: { en: 'Home', vi: 'Trang chủ' } satisfies LocalizedText,
  breadcrumbSection: { en: 'Customer Care', vi: 'Chăm sóc khách hàng' } satisfies LocalizedText,
  sidebarTitle: { en: 'Customer Care Policies', vi: 'Chính Sách Khách Hàng' } satisfies LocalizedText,
  lastUpdatedLabel: { en: 'Effective / Updated:', vi: 'Cập nhật:' } satisfies LocalizedText,
  supportCardTitle: {
    en: 'Need Order or Policy Assistance?',
    vi: 'Cần Hỗ Trợ Về Đơn Hàng Hoặc Chính Sách?',
  } satisfies LocalizedText,
  supportCardBody: {
    en: 'Our customer care and export documentation team is ready to assist domestic and international buyers.',
    vi: 'Đội ngũ chăm sóc khách hàng và chứng từ của Phúc Lộc An Giang luôn sẵn sàng hỗ trợ quý khách.',
  } satisfies LocalizedText,
  contactButton: { en: 'Contact Support Team', vi: 'Liên Hệ Hỗ Trợ' } satisfies LocalizedText,
};

export const POLICIES: Record<PolicySlug, PolicyDocument> = {
  terms: {
    slug: 'terms',
    title: {
      en: 'Terms of Use',
      vi: 'Điều Khoản Sử Dụng',
    },
    shortTitle: {
      en: 'Terms of Use',
      vi: 'Điều khoản sử dụng',
    },
    subtitle: {
      en: 'General terms governing website access, product inquiries, quotation requests, and commercial cooperation with PHUC LOC AN GIANG ONE MEMBER CO., LTD.',
      vi: 'Các điều khoản chung điều chỉnh việc truy cập website, gửi yêu cầu báo giá, đặt mẫu thử và hợp tác mua bán cùng CÔNG TY TNHH MTV PHÚC LỘC AN GIANG.',
    },
    lastUpdated: '2026-12-15',
    sections: [
      {
        heading: {
          en: '1. Scope & Acceptance of Terms',
          vi: '1. Phạm Vi Áp Dụng & Chấp Thuận Điều Khoản',
        },
        paragraphs: [
          {
            en: 'By accessing this website or submitting a quotation or sample request, you agree to comply with these Terms of Use and all applicable Vietnamese and international trade regulations.',
            vi: 'Khi truy cập website hoặc gửi yêu cầu báo giá, đặt mẫu thử, Quý khách đồng ý tuân thủ các Điều khoản sử dụng này cùng các quy định pháp luật thương mại hiện hành.',
          },
        ],
      },
      {
        heading: {
          en: '2. Product Specifications & Quotations',
          vi: '2. Thông Số Sản Phẩm & Hiệu Lực Báo Giá',
        },
        paragraphs: [
          {
            en: 'Product specifications displayed on our website (such as moisture range, Brix, cut styles, and standard packaging) serve as technical references. Final commercial terms—including unit pricing, MOQ, Incoterms, and delivery schedules—are confirmed exclusively via official signed quotations or sales contracts.',
            vi: 'Các thông số kỹ thuật hiển thị trên website (độ ẩm, độ Brix, quy cách cắt lát, đóng gói tiêu chuẩn) mang tính tham khảo kỹ thuật. Điều kiện thương mại chính thức bao gồm đơn giá, số lượng tối thiểu (MOQ), Incoterms và tiến độ giao hàng được xác nhận qua bảng báo giá hoặc hợp đồng có dấu xác nhận của công ty.',
          },
        ],
        bullets: [
          {
            en: 'Seasonal agricultural harvests may slightly adjust natural color shade while staying within agreed moisture and Brix tolerances.',
            vi: 'Yếu tố mùa vụ nông sản tự nhiên có thể tạo khác biệt nhẹ về sắc độ màu nhưng vẫn đảm bảo đúng dải độ ẩm và độ Brix cam kết.',
          },
          {
            en: 'OEM / Private Label packaging orders require written artwork approval prior to film printing or production scheduling.',
            vi: 'Đơn hàng gia công nhãn riêng OEM cần xác nhận duyệt thiết kế bao bì bằng văn bản trước khi in ấn và sản xuất.',
          },
        ],
      },
      {
        heading: {
          en: '3. Intellectual Property',
          vi: '3. Quyền Sở Hữu Trí Tuệ',
        },
        paragraphs: [
          {
            en: 'All trademarks, logos, factory photographs, product descriptions, and visual assets published on this website belong to PHUC LOC AN GIANG ONE MEMBER CO., LTD and may not be reproduced for misleading commercial use without written consent.',
            vi: 'Toàn bộ logo, nhãn hiệu, hình ảnh nhà xưởng, nội dung mô tả sản phẩm trên website thuộc quyền sở hữu của CÔNG TY TNHH MTV PHÚC LỘC AN GIANG; nghiêm cấm sao chép sử dụng sai mục đích khi chưa có chấp thuận bằng văn bản.',
          },
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    title: {
      en: 'Privacy Policy',
      vi: 'Chính Sách Bảo Mật',
    },
    shortTitle: {
      en: 'Privacy Policy',
      vi: 'Chính sách bảo mật',
    },
    subtitle: {
      en: 'How PHUC LOC AN GIANG ONE MEMBER CO., LTD collects, uses, and safeguards contact information submitted through our quotation forms and communication channels.',
      vi: 'Cách CÔNG TY TNHH MTV PHÚC LỘC AN GIANG thu thập, sử dụng và bảo vệ thông tin liên hệ Quý khách cung cấp qua biểu mẫu báo giá và các kênh tư vấn.',
    },
    lastUpdated: '2026-12-15',
    sections: [
      {
        heading: {
          en: '1. Information We Collect',
          vi: '1. Thông Tin Chúng Tôi Thu Thập',
        },
        paragraphs: [
          {
            en: 'When you submit an inquiry via our Contact or Quote form, we collect only the details necessary to prepare your quotation and communicate regarding samples or shipments.',
            vi: 'Khi Quý khách gửi yêu cầu qua trang Liên hệ hoặc Biểu mẫu báo giá, chúng tôi chỉ thu thập các thông tin cần thiết để lập báo giá và trao đổi về mẫu thử hoặc đơn hàng.',
          },
        ],
        bullets: [
          {
            en: 'Contact details: Full name, company or store name, country/province, email address, and phone or WhatsApp number.',
            vi: 'Thông tin liên hệ: Họ tên, tên công ty/cửa hàng, khu vực/quốc gia, email và số điện thoại hoặc WhatsApp.',
          },
          {
            en: 'Order requirements: Product lines of interest, estimated volume, packaging preferences, and delivery destination.',
            vi: 'Nhu cầu đặt hàng: Dòng sản phẩm quan tâm, sản lượng dự kiến, quy cách bao bì và địa điểm nhận hàng.',
          },
        ],
      },
      {
        heading: {
          en: '2. How We Use & Protect Your Data',
          vi: '2. Mục Đích Sử Dụng & Cam Kết Bảo Mật',
        },
        paragraphs: [
          {
            en: 'Your contact details and OEM packaging artwork are treated as confidential commercial records. We never sell, rent, or share customer lists with unrelated third parties.',
            vi: 'Thông tin liên hệ, đơn giá thỏa thuận và file thiết kế bao bì OEM của Quý khách được bảo mật tuyệt đối. Chúng tôi không bán, cho thuê hay chia sẻ dữ liệu khách hàng cho bên thứ ba không liên quan.',
          },
          {
            en: 'Information may be shared strictly with logistics carriers, customs brokers, or testing laboratories when required to fulfill your sample dispatch or export clearance.',
            vi: 'Thông tin chỉ được cung cấp cho đơn vị vận chuyển, đại lý hải quan hoặc phòng kiểm nghiệm khi cần thiết để giao mẫu thử hoặc làm thủ tục xuất khẩu cho chính đơn hàng của Quý khách.',
          },
        ],
      },
      {
        heading: {
          en: '3. Data Access & Removal Requests',
          vi: '3. Quyền Kiểm Tra & Yêu Cầu Xóa Thông Tin',
        },
        paragraphs: [
          {
            en: 'You may request to review, update, or delete your submitted contact records at any time by emailing our team or reaching out via our official hotlines.',
            vi: 'Quý khách có quyền yêu cầu xem lại, chỉnh sửa hoặc xóa thông tin liên hệ đã gửi bất kỳ lúc nào thông qua email hoặc các số hotline chính thức của công ty.',
          },
        ],
      },
    ],
  },
  returns: {
    slug: 'returns',
    title: {
      en: 'Return & Refund Policy',
      vi: 'Chính Sách Đổi Trả',
    },
    shortTitle: {
      en: 'Return & Refund Policy',
      vi: 'Chính sách đổi trả',
    },
    subtitle: {
      en: 'Clear quality inspection, replacement, and compensation procedures for domestic orders and international shipments.',
      vi: 'Quy trình tiếp nhận kiểm tra chất lượng, đổi trả và xử lý khiếu nại minh bạch cho đơn hàng nội địa và xuất khẩu.',
    },
    lastUpdated: '2026-12-15',
    sections: [
      {
        heading: {
          en: '1. Inspection Upon Delivery',
          vi: '1. Kiểm Tra Hàng Hóa Khi Nhận Hàng',
        },
        paragraphs: [
          {
            en: 'Buyers are encouraged to inspect outer carton seals, net weight, batch lot codes, and product condition immediately upon receipt at warehouse or destination port.',
            vi: 'Quý khách vui lòng kiểm tra tình trạng niêm phong thùng hàng, trọng lượng tịnh, mã lô sản xuất và cảm quan sản phẩm ngay khi nhận hàng tại kho hoặc cảng đến.',
          },
        ],
      },
      {
        heading: {
          en: '2. Eligible Cases for Return or Replacement',
          vi: '2. Các Trường Hợp Được Đổi Trả Hoặc Bù Hàng',
        },
        paragraphs: [
          {
            en: 'PHUC LOC AN GIANG ONE MEMBER CO., LTD provides 100% replacement, credit note, or refund for verified manufacturing or packing defects:',
            vi: 'CÔNG TY TNHH MTV PHÚC LỘC AN GIANG cam kết đổi mới 100%, bù hàng hoặc hoàn tiền đối với các lỗi phát sinh từ khâu sản xuất hoặc đóng gói:',
          },
        ],
        bullets: [
          {
            en: 'Wrong product variant, cut style, or packaging weight delivered compared to the confirmed order.',
            vi: 'Giao sai chủng loại sản phẩm, sai quy cách cắt lát hoặc sai trọng lượng bao bì so với đơn hàng đã chốt.',
          },
          {
            en: 'Broken airtight pouch seals, moisture absorption, or quality deviations verified against the batch COA.',
            vi: 'Lỗi hở mép hàn túi, sản phẩm bị ẩm mốc hoặc sai lệch chỉ tiêu chất lượng so với phiếu kiểm nghiệm COA của lô.',
          },
          {
            en: 'Packaging damage occurring before handoff to the buyer’s designated carrier.',
            vi: 'Bao bì hư hỏng trước thời điểm bàn giao cho đơn vị vận chuyển được chỉ định.',
          },
        ],
      },
      {
        heading: {
          en: '3. Claim Window & Resolution Timeline',
          vi: '3. Thời Hạn Tiếp Nhận & Xử Lý Khiếu Nại',
        },
        paragraphs: [
          {
            en: 'For domestic Vietnam orders, please notify our team with photos/videos and batch code within 48 hours of delivery. For international sea/air shipments, claims should be submitted within 7 days of port clearance together with surveyor or inspection photos. Verified replacements or refunds are processed within 5–7 business days.',
            vi: 'Đối với đơn hàng nội địa Việt Nam, vui lòng thông báo kèm hình ảnh/video và mã lô trong vòng 48 giờ kể từ lúc nhận hàng. Đối với đơn xuất khẩu đường biển/hàng không, thời hạn tiếp nhận là 7 ngày sau khi thông quan kèm biên bản/hình ảnh kiểm tra. Phương án đổi bù hoặc hoàn tiền được thực hiện trong 5–7 ngày làm việc.',
          },
        ],
      },
    ],
  },
  'payment-shipping': {
    slug: 'payment-shipping',
    title: {
      en: 'Payment & Shipping Policy',
      vi: 'Chính Sách Thanh Toán & Vận Chuyển',
    },
    shortTitle: {
      en: 'Payment & Shipping Policy',
      vi: 'Chính sách thanh toán & vận chuyển',
    },
    subtitle: {
      en: 'Payment methods, trade terms, production lead times, and delivery logistics for Vietnam nationwide distribution and international export.',
      vi: 'Phương thức thanh toán, điều kiện giao thương, thời gian sản xuất và vận chuyển cho khách hàng trong nước và xuất khẩu quốc tế.',
    },
    lastUpdated: '2026-12-15',
    sections: [
      {
        heading: {
          en: '1. Domestic Vietnam Orders — Payment & Delivery',
          vi: '1. Đơn Hàng Nội Địa Việt Nam — Thanh Toán & Giao Nhận',
        },
        paragraphs: [
          {
            en: 'We support bank transfer (VND corporate account), cash on factory pickup, or scheduled trade credit for long-term supermarket and distributor partners.',
            vi: 'Hỗ trợ thanh toán chuyển khoản ngân hàng (tài khoản công ty VND), thanh toán trực tiếp khi nhận hàng tại xưởng hoặc công nợ theo hợp đồng cho đối tác siêu thị, nhà phân phối lâu năm.',
          },
        ],
        bullets: [
          {
            en: 'Standard dispatch within 2–5 business days from An Giang for in-stock retail/bulk items.',
            vi: 'Giao hàng từ An Giang trong 2–5 ngày làm việc đối với các mã đóng gói tiêu chuẩn có sẵn.',
          },
          {
            en: 'Nationwide delivery via truck freight, cold-chain consolidation, or express parcel carriers to Ho Chi Minh City, Hanoi, and provinces.',
            vi: 'Vận chuyển toàn quốc qua chành xe, xe tải liên tỉnh hoặc chuyển phát nhanh đến TP.HCM, Hà Nội và các tỉnh thành.',
          },
        ],
      },
      {
        heading: {
          en: '2. International Export Orders — Payment & Incoterms',
          vi: '2. Đơn Hàng Xuất Khẩu Quốc Tế — Thanh Toán & Incoterms',
        },
        paragraphs: [
          {
            en: 'For overseas importers and OEM private-label buyers, standard settlement options include T/T (30%–50% deposit upon order confirmation, balance prior to shipment or against B/L copy) and irrevocable L/C at sight for container volumes.',
            vi: 'Đối với nhà nhập khẩu quốc tế và đối tác gia công OEM, phương thức thanh toán chuẩn gồm T/T (đặt cọc 30%–50% khi xác nhận đơn, phần còn lại trước khi giao hoặc theo bản sao B/L) và L/C trả ngay cho đơn hàng container.',
          },
        ],
        bullets: [
          {
            en: 'Supported Incoterms: EXW An Giang, FOB Cat Lai (Ho Chi Minh City), CIF, and Air Freight (Tan Son Nhat Airport).',
            vi: 'Điều kiện giao hàng hỗ trợ: EXW An Giang, FOB Cát Lái (TP.HCM), CIF và đường hàng không (Sân bay Tân Sơn Nhất).',
          },
          {
            en: 'Production lead time: 7–14 days for bulk export cartons; 15–25 days for custom printed OEM pouches.',
            vi: 'Thời gian chuẩn bị hàng: 7–14 ngày cho thùng sỉ xuất khẩu; 15–25 ngày cho đơn hàng in bao bì OEM riêng.',
          },
        ],
      },
      {
        heading: {
          en: '3. Sample Dispatch & Customs Paperwork',
          vi: '3. Gửi Mẫu Thử & Chứng Từ Hải Quan',
        },
        paragraphs: [
          {
            en: 'Evaluation samples can be dispatched domestically or internationally via DHL / FedEx. Every commercial export shipment includes Commercial Invoice, Packing List, C/O, Phytosanitary Certificate, Health Certificate, and batch COA.',
            vi: 'Mẫu thử đánh giá chất lượng được gửi toàn quốc hoặc quốc tế qua DHL / FedEx. Mọi lô hàng xuất khẩu đều đi kèm đầy đủ Hóa đơn thương mại, Packing List, C/O, Kiểm dịch thực vật, Chứng thư y tế và phiếu COA theo lô.',
          },
        ],
      },
    ],
  },
};

export const POLICY_LIST: PolicyDocument[] = [
  POLICIES.terms,
  POLICIES.privacy,
  POLICIES.returns,
  POLICIES['payment-shipping'],
];
