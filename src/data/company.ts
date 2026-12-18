import type { LocalizedText } from '@/types/i18n';

export interface ContactNumber {
  label: LocalizedText;
  display: string;
  href: string;
}

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export interface CertificationItem {
  id: string;
  badge: string;
  code?: string;
  logo: string;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface CertificationLogoItem {
  id: string;
  src: string;
  name: LocalizedText;
  sublabel: LocalizedText;
}

export const COMPANY_INFO = {
  legalName: {
    vi: 'CÔNG TY TNHH MTV PHÚC LỘC AN GIANG',
    en: 'PHUC LOC AN GIANG ONE MEMBER CO., LTD',
  } satisfies LocalizedText,
  brandName: {
    vi: 'Phúc Lộc An Giang',
    en: 'Phuc Loc An Giang',
  } satisfies LocalizedText,
  brandTagline: {
    vi: 'Nhà máy sản xuất trái cây sấy - Xoài sấy dẻo',
    en: 'Dried Fruit & Soft-Dried Mango Factory',
  } satisfies LocalizedText,
  brandFull: {
    vi: 'Phúc Lộc An Giang – Nhà máy sản xuất trái cây sấy - Xoài sấy dẻo',
    en: 'Phuc Loc An Giang – Dried Fruit & Soft-Dried Mango Factory',
  } satisfies LocalizedText,
  taxCode: '1702360950',
  address: {
    vi: 'Số 443 ấp Phước Lợi, Xã Thạnh Lộc, Tỉnh An Giang, Việt Nam',
    en: 'No. 443 Phuoc Loi Hamlet, Thanh Loc Commune, An Giang Province, Vietnam',
  } satisfies LocalizedText,
  factoryAddress: {
    vi: '397 170, Rạch Giá, Tỉnh An Giang, Việt Nam',
    en: '397 170, Rach Gia, An Giang Province, Vietnam',
  } satisfies LocalizedText,
  factoryMapUrl:
    'https://www.google.com/maps?q=C%C3%94NG+TY+TNHH+MTV+PH%C3%9AC+L%E1%BB%98C+AN+GIANG,+397+170,+R%E1%BA%A1ch+Gi%C3%A1,+An+Giang&ftid=0x31a0b7002322943b:0x95010d8e2f51233d',
  factoryGeo: {
    latitude: 9.9853428,
    longitude: 105.1729469,
  },
  factoryPlusCode: 'X5PF+45 Rạch Giá, An Giang, Việt Nam',
  regionShort: {
    vi: 'An Giang, Việt Nam',
    en: 'An Giang, Vietnam',
  } satisfies LocalizedText,
  // TODO: Update email and domain after purchasing your official business domain.
  contact: {
    email: 'sales@phuclocangiang.com',
    hotlines: [
      {
        label: { en: 'Hotline 1', vi: 'SĐT 1' },
        display: '+84 378 763 462',
        href: 'tel:+84378763462',
      },
      {
        label: { en: 'Hotline 2', vi: 'SĐT 2' },
        display: '+84 397 132 572',
        href: 'tel:+84397132572',
      },
    ] satisfies ContactNumber[],
    whatsapps: [
      {
        label: { en: 'WhatsApp 1', vi: 'WhatsApp 1' },
        display: '+84 378 763 462',
        href: 'https://wa.me/84378763462',
      },
      {
        label: { en: 'WhatsApp 2', vi: 'WhatsApp 2' },
        display: '+84 397 132 572',
        href: 'https://wa.me/84397132572',
      },
    ] satisfies ContactNumber[],
    zalos: [
      {
        label: { en: 'Zalo 1', vi: 'Zalo 1' },
        display: '+84 378 763 462',
        href: 'https://zalo.me/0378763462',
      },
      {
        label: { en: 'Zalo 2', vi: 'Zalo 2' },
        display: '+84 397 132 572',
        href: 'https://zalo.me/0397132572',
      },
    ] satisfies ContactNumber[],
    website: 'https://phuclocangiang.com',
  },
  assets: {
    logo: '/images/logo.svg',
  },
  navigation: [
    {
      id: 'home',
      href: '/',
      label: { en: 'Home', vi: 'Trang chủ' },
    },
    {
      id: 'about',
      href: '/about',
      label: { en: 'About Us', vi: 'Về chúng tôi' },
    },
    {
      id: 'factory',
      href: '/factory',
      label: { en: 'Factory', vi: 'Nhà máy' },
    },
    {
      id: 'products',
      href: '/products',
      label: { en: 'Products', vi: 'Sản phẩm' },
    },
    {
      id: 'news',
      href: '/news',
      label: { en: 'News', vi: 'Tin tức' },
    },
    {
      id: 'gallery',
      href: '/gallery',
      label: { en: 'Gallery', vi: 'Thư viện' },
    },
    {
      id: 'contact',
      href: '/contact',
      label: { en: 'Contact', vi: 'Liên hệ' },
    },
  ] satisfies NavItem[],
  policyLinks: [
    {
      id: 'terms',
      href: '/policies/terms',
      label: { en: 'Terms of Use', vi: 'Điều khoản sử dụng' },
    },
    {
      id: 'privacy',
      href: '/policies/privacy',
      label: { en: 'Privacy Policy', vi: 'Chính sách bảo mật' },
    },
    {
      id: 'returns',
      href: '/policies/returns',
      label: { en: 'Return & Refund Policy', vi: 'Chính sách đổi trả' },
    },
    {
      id: 'payment-shipping',
      href: '/policies/payment-shipping',
      label: {
        en: 'Payment & Shipping Policy',
        vi: 'Chính sách thanh toán & vận chuyển',
      },
    },
  ] satisfies NavItem[],
  certifications: [
    {
      id: 'iso-22000',
      badge: 'ISO 22000:2018',
      code: 'No. 10282026CN',
      logo: '/images/certs/iso-22000.svg',
      title: {
        en: 'ISO 22000:2018 Quality Management',
        vi: 'Hệ thống An toàn Thực phẩm ISO 22000:2018',
      },
      subtitle: {
        en: 'Certified by SAINCO for agricultural processing & soft-dried tropical fruits.',
        vi: 'Chứng nhận bởi SAINCO cho sản xuất nông sản & trái cây sấy dẻo.',
      },
    },
    {
      id: 'iaf-boa',
      badge: 'IAF • BoA',
      code: 'VICAS 096-FSMS',
      logo: '/images/certs/iaf-boa.svg',
      title: {
        en: 'IAF & BoA International Accreditation',
        vi: 'Công nhận Quốc tế IAF & BoA',
      },
      subtitle: {
        en: 'Internationally recognized food safety management accreditation (VICAS 096-FSMS).',
        vi: 'Hệ thống đánh giá được công nhận đa phương quốc tế (VICAS 096-FSMS).',
      },
    },
    {
      id: 'haccp',
      badge: 'HACCP',
      logo: '/images/certs/haccp.svg',
      title: {
        en: 'HACCP Food Safety System',
        vi: 'Hệ thống Kiểm soát Mối nguy HACCP',
      },
      subtitle: {
        en: 'Hazard analysis and critical control points across raw intake, cold drying, and packing.',
        vi: 'Kiểm soát mối nguy nghiêm ngặt từ tiếp nhận nguyên liệu, sấy lạnh đến đóng gói.',
      },
    },
    {
      id: 'fda',
      badge: 'FDA',
      logo: '/images/certs/fda.svg',
      title: {
        en: 'FDA Export Readiness',
        vi: 'Tiêu Chuẩn Tuân Thủ Xuất Khẩu FDA',
      },
      subtitle: {
        en: 'Facility sanitation, allergen control, and US Nutrition Facts labeling support.',
        vi: 'Đáp ứng điều kiện vệ sinh nhà xưởng, kiểm soát dị ứng và nhãn dinh dưỡng Hoa Kỳ.',
      },
    },
  ] satisfies CertificationItem[],
} as const;

export const CERTIFICATION_LOGOS: CertificationLogoItem[] = [
  {
    id: 'iso-22000',
    src: '/images/certs/iso-22000.svg',
    name: { en: 'ISO 22000:2018', vi: 'ISO 22000:2018' },
    sublabel: { en: 'No. 10282026CN', vi: 'Số 10282026CN' },
  },
  {
    id: 'iaf-boa',
    src: '/images/certs/iaf-boa.svg',
    name: { en: 'IAF • BoA Accredited', vi: 'Công nhận IAF • BoA' },
    sublabel: { en: 'VICAS 096-FSMS', vi: 'VICAS 096-FSMS' },
  },
  {
    id: 'haccp',
    src: '/images/certs/haccp.svg',
    name: { en: 'HACCP Certified', vi: 'Chuẩn HACCP' },
    sublabel: { en: 'Critical Control', vi: 'Kiểm soát mối nguy' },
  },
  {
    id: 'fda',
    src: '/images/certs/fda.svg',
    name: { en: 'FDA Export Ready', vi: 'Sẵn sàng FDA' },
    sublabel: { en: 'US Labeling Prep', vi: 'Chuẩn nhãn Hoa Kỳ' },
  },
];
