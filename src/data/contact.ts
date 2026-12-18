import type { LocalizedText } from '@/types/i18n';

export interface ContactProductOption {
  value: string;
  label: LocalizedText;
}

export const PRODUCT_INQUIRY_OPTIONS: ContactProductOption[] = [
  {
    value: 'general',
    label: {
      en: 'General Inquiry — Domestic Wholesale, Export & OEM',
      vi: 'Tư vấn chung — Phân phối sỉ, Xuất khẩu & Gia công OEM',
    },
  },
  {
    value: 'soft-dried-mango-low-sugar',
    label: {
      en: 'Soft-Dried Mango — Low Sugar',
      vi: 'Xoài Sấy Dẻo — Ít Đường',
    },
  },
  {
    value: 'soft-dried-mango-no-sugar',
    label: {
      en: '100% Pure Soft-Dried Mango — No Added Sugar',
      vi: 'Xoài Sấy Dẻo Nguyên Chất 100% — Không Đường',
    },
  },
  {
    value: 'chili-salt-soft-dried-mango',
    label: {
      en: 'Soft-Dried Mango with Chili & Salt',
      vi: 'Xoài Sấy Dẻo Muối Ớt',
    },
  },
  {
    value: 'retail-oem-dried-mango-pouch',
    label: {
      en: 'Retail-Ready & OEM Private Label Packs (100g – 500g)',
      vi: 'Túi Bán Lẻ & Gia Công Nhãn Riêng OEM (100g – 500g)',
    },
  },
  {
    value: 'wholesale-bulk-dried-mango-carton',
    label: {
      en: 'Wholesale Bulk Cartons (5kg / 10kg)',
      vi: 'Thùng Sỉ Đóng Lớn (5kg / 10kg)',
    },
  },
  {
    value: 'diced-dried-mango-foodservice',
    label: {
      en: 'Diced & Strips Dried Mango for Bakery & F&B',
      vi: 'Xoài Sấy Cắt Hạt Lựu / Sợi Cho Ngành Bánh & F&B',
    },
  },
];

export const CONTACT_PAGE_CONTENT = {
  header: {
    eyebrow: {
      en: 'Direct Factory Contact & Inquiries',
      vi: 'Liên Hệ Trực Tiếp Nhà Máy & Đặt Hàng',
    } satisfies LocalizedText,
    title: {
      en: 'Connect With Our An Giang Processing Plant',
      vi: 'Kết Nối Trực Tiếp Nhà Máy Phúc Lộc An Giang',
    } satisfies LocalizedText,
    description: {
      en: 'Reach our sales and export team directly for product specifications, sample parcels, domestic distribution pricing, bulk export orders, or OEM private label packaging.',
      vi: 'Liên hệ trực tiếp đội ngũ kinh doanh và xuất khẩu để nhận bảng thông số, đăng ký mẫu thử, báo giá phân phối trong nước, đơn hàng xuất khẩu hoặc gia công OEM.',
    } satisfies LocalizedText,
    badges: [
      {
        en: 'Direct Manufacturer in An Giang',
        vi: 'Sản xuất trực tiếp tại An Giang',
      },
      {
        en: 'Domestic & Global Export',
        vi: 'Phân phối nội địa & xuất khẩu',
      },
      {
        en: '24h Business Response',
        vi: 'Phản hồi trong 24 giờ làm việc',
      },
    ] satisfies LocalizedText[],
  },

  directCard: {
    eyebrow: {
      en: 'Direct Channels',
      vi: 'Kênh Liên Hệ Trực Tiếp',
    } satisfies LocalizedText,
    title: {
      en: 'Sales, Export & Factory Desk',
      vi: 'Bộ Phận Kinh Doanh & Nhà Máy',
    } satisfies LocalizedText,
    subtitle: {
      en: 'Speak directly with our team via email, telephone hotlines, WhatsApp, or Zalo for rapid pricing and shipment coordination.',
      vi: 'Trao đổi nhanh qua email, đường dây nóng, WhatsApp hoặc Zalo để được tư vấn quy cách đóng gói, báo giá và lịch giao hàng.',
    } satisfies LocalizedText,
    labels: {
      email: { en: 'Official Email', vi: 'Email chính thức' } satisfies LocalizedText,
      hotlines: { en: 'Telephone Hotlines', vi: 'Đường dây nóng' } satisfies LocalizedText,
      whatsapps: { en: 'WhatsApp Direct', vi: 'Nhắn tin WhatsApp' } satisfies LocalizedText,
      zalos: { en: 'Zalo Direct', vi: 'Nhắn tin Zalo' } satisfies LocalizedText,
      address: { en: 'Company Headquarters', vi: 'Trụ sở công ty' } satisfies LocalizedText,
      factoryAddress: {
        en: 'Processing Plant (Factory)',
        vi: 'Địa chỉ nhà xưởng sản xuất',
      } satisfies LocalizedText,
      hours: { en: 'Working Hours', vi: 'Giờ làm việc' } satisfies LocalizedText,
    },
    workingHours: {
      en: 'Mon – Sat: 07:30 – 17:00 ICT (GMT+7)',
      vi: 'Thứ 2 – Thứ 7: 07:30 – 17:00 (GMT+7)',
    } satisfies LocalizedText,
    workingHoursNote: {
      en: 'International inquiries outside ICT hours are answered first thing the next business morning.',
      vi: 'Các yêu cầu ngoài giờ hành chính sẽ được phản hồi ưu tiên vào đầu giờ làm việc tiếp theo.',
    } satisfies LocalizedText,
  },

  mapCard: {
    eyebrow: {
      en: 'Factory Location',
      vi: 'Vị Trí Nhà Xưởng',
    } satisfies LocalizedText,
    title: {
      en: 'Processing Plant — Rach Gia, An Giang',
      vi: 'Nhà Xưởng Sản Xuất — Rạch Giá, An Giang',
    } satisfies LocalizedText,
    subtitle: {
      en: 'Located in An Giang’s Mekong Delta fruit belt with direct logistics links to Ho Chi Minh City ports and Mekong distribution hubs.',
      vi: 'Tọa lạc tại Rạch Giá, tỉnh An Giang — vùng nguyên liệu trái cây Đồng bằng sông Cửu Long, thuận tiện vận chuyển nội địa và kết nối cảng xuất khẩu TP.HCM.',
    } satisfies LocalizedText,
    embedUrl:
      'https://maps.google.com/maps?q=C%C3%94NG+TY+TNHH+MTV+PH%C3%9AC+L%E1%BB%98C+AN+GIANG@9.9853428,105.1729469&ll=9.9853428,105.1729469&z=16&ie=UTF8&iwloc=A&output=embed',
    openUrl:
      'https://www.google.com/maps?q=C%C3%94NG+TY+TNHH+MTV+PH%C3%9AC+L%E1%BB%98C+AN+GIANG,+397+170,+R%E1%BA%A1ch+Gi%C3%A1,+An+Giang&ftid=0x31a0b7002322943b:0x95010d8e2f51233d',
    gpsCoordinates: '9.9853428, 105.1729469',
    plusCode: 'X5PF+45 Rạch Giá, An Giang',
    iframeTitle: {
      en: 'Google Maps location of Phuc Loc An Giang processing plant in Rach Gia, An Giang',
      vi: 'Bản đồ vị trí nhà xưởng Phúc Lộc An Giang tại Rạch Giá, An Giang',
    } satisfies LocalizedText,
    openButton: {
      en: 'Open in Google Maps',
      vi: 'Mở trên Google Maps',
    } satisfies LocalizedText,
  },

  form: {
    eyebrow: {
      en: 'Request Quote & Samples',
      vi: 'Yêu Cầu Báo Giá & Mẫu Thử',
    } satisfies LocalizedText,
    heading: {
      en: 'Send Your Inquiry',
      vi: 'Gửi Yêu Cầu Báo Giá',
    } satisfies LocalizedText,
    subHeading: {
      en: 'Share your target product, packaging preference, and destination market so our team can prepare an accurate quotation.',
      vi: 'Vui lòng cung cấp dòng sản phẩm, quy cách đóng gói và thị trường nhận hàng để chúng tôi gửi báo giá chi tiết.',
    } satisfies LocalizedText,
    fields: {
      name: {
        label: { en: 'Full Name', vi: 'Họ và tên' } satisfies LocalizedText,
        placeholder: { en: 'e.g., Nguyen Minh Anh', vi: 'VD: Nguyễn Minh Anh' } satisfies LocalizedText,
      },
      company: {
        label: { en: 'Company / Store', vi: 'Công ty / Cửa hàng' } satisfies LocalizedText,
        placeholder: {
          en: 'Company, distributor, or store name (optional)',
          vi: 'Tên công ty, nhà phân phối hoặc cửa hàng (không bắt buộc)',
        } satisfies LocalizedText,
      },
      countryOrProvince: {
        label: { en: 'Country / Province', vi: 'Quốc gia / Tỉnh thành' } satisfies LocalizedText,
        placeholder: {
          en: 'e.g., Ho Chi Minh City, Vietnam or Tokyo, Japan',
          vi: 'VD: TP. Hồ Chí Minh, Việt Nam hoặc Tokyo, Nhật Bản',
        } satisfies LocalizedText,
      },
      email: {
        label: { en: 'Email Address', vi: 'Địa chỉ Email' } satisfies LocalizedText,
        placeholder: { en: 'name@company.com', vi: 'name@company.com' } satisfies LocalizedText,
      },
      phone: {
        label: { en: 'WhatsApp / Zalo / Phone', vi: 'WhatsApp / Zalo / Số điện thoại' } satisfies LocalizedText,
        placeholder: { en: '+84 9xx xxx xxx', vi: '+84 9xx xxx xxx' } satisfies LocalizedText,
      },
      product: {
        label: { en: 'Product of Interest', vi: 'Sản phẩm quan tâm' } satisfies LocalizedText,
      },
      estimatedQuantity: {
        label: { en: 'Estimated Quantity', vi: 'Sản lượng dự kiến' } satisfies LocalizedText,
        placeholder: {
          en: 'e.g., 100 kg trial / 500 retail pouches / 1x20ft container',
          vi: 'VD: 100 kg dùng thử / 500 túi bán lẻ / 1 container 20ft',
        } satisfies LocalizedText,
      },
      message: {
        label: { en: 'Message & Requirements', vi: 'Nội dung & yêu cầu chi tiết' } satisfies LocalizedText,
        placeholder: {
          en: 'Specify packaging format (100g–500g retail pouch, 5kg/10kg bulk carton, OEM label), sweetness preference, target delivery port/province, or sample request...',
          vi: 'Ghi rõ quy cách đóng gói (túi bán lẻ 100g–500g, thùng sỉ 5kg/10kg, nhãn riêng OEM), độ ngọt mong muốn, nơi giao hàng hoặc nhu cầu mẫu thử...',
        } satisfies LocalizedText,
      },
    },
    requiredNote: {
      en: '* Required fields. Direct factory confidentiality guaranteed.',
      vi: '* Thông tin bắt buộc. Cam kết bảo mật thông tin khách hàng.',
    } satisfies LocalizedText,
    submitLabel: {
      en: 'Submit Quote Request',
      vi: 'Gửi Yêu Cầu Báo Giá',
    } satisfies LocalizedText,
    submittingLabel: {
      en: 'Sending Inquiry...',
      vi: 'Đang Gửi Yêu Cầu...',
    } satisfies LocalizedText,
    errors: {
      validationFallback: {
        en: 'Please fill in all required fields with a valid email address.',
        vi: 'Vui lòng điền đầy đủ các trường bắt buộc và địa chỉ email hợp lệ.',
      } satisfies LocalizedText,
      networkError: {
        en: 'Could not send your request right now. Please try again or reach us directly via Email, WhatsApp, or Zalo.',
        vi: 'Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc liên hệ trực tiếp qua Email / WhatsApp / Zalo.',
      } satisfies LocalizedText,
    },
    success: {
      title: {
        en: 'Inquiry Received Successfully',
        vi: 'Đã Tiếp Nhận Yêu Cầu Thành Công',
      } satisfies LocalizedText,
      body: {
        en: 'Thank you for contacting PHUC LOC AN GIANG ONE MEMBER CO., LTD. Our sales and export team has logged your inquiry and will reply within 24 business hours.',
        vi: 'Cảm ơn Quý khách đã liên hệ CÔNG TY TNHH MTV PHÚC LỘC AN GIANG. Bộ phận kinh doanh đã tiếp nhận thông tin và sẽ phản hồi trong vòng 24 giờ làm việc.',
      } satisfies LocalizedText,
      resetButton: {
        en: 'Send Another Inquiry',
        vi: 'Gửi Yêu Cầu Khác',
      } satisfies LocalizedText,
    },
  },
};

export const FLOATING_CTA_CONTENT = {
  triggerLabel: {
    en: 'Quick Contact',
    vi: 'Liên Hệ Nhanh',
  } satisfies LocalizedText,
  popoverTitle: {
    en: 'Direct Factory Support',
    vi: 'Hỗ Trợ Trực Tiếp Nhà Máy',
  } satisfies LocalizedText,
  popoverSubtitle: {
    en: 'Chat via WhatsApp, Zalo, or email our sales desk.',
    vi: 'Nhắn tin WhatsApp, Zalo hoặc gửi email trực tiếp.',
  } satisfies LocalizedText,
  emailLabel: {
    en: 'Send Email',
    vi: 'Gửi Email',
  } satisfies LocalizedText,
  quoteLinkLabel: {
    en: 'Open Quote Form',
    vi: 'Mở Form Báo Giá',
  } satisfies LocalizedText,
  closeAria: {
    en: 'Close quick contact menu',
    vi: 'Đóng menu liên hệ nhanh',
  } satisfies LocalizedText,
};
