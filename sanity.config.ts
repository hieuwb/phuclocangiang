import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { apiVersion, dataset, projectId } from './src/sanity/env';
import { schemaTypes } from './src/sanity/schemaTypes';
import { structure } from './src/sanity/structure';

export default defineConfig({
  name: 'phuc-loc-an-giang',
  title: 'Phúc Lộc An Giang CMS',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev,
      {
        id: 'policy-terms-template',
        title: 'Điều khoản sử dụng',
        schemaType: 'policyPage',
        value: {
          policyKey: 'terms',
          title: { vi: 'Điều Khoản Sử Dụng', en: 'Terms of Use' },
          shortTitle: { vi: 'Điều khoản sử dụng', en: 'Terms of Use' },
        },
      },
      {
        id: 'policy-privacy-template',
        title: 'Chính sách bảo mật',
        schemaType: 'policyPage',
        value: {
          policyKey: 'privacy',
          title: { vi: 'Chính Sách Bảo Mật', en: 'Privacy Policy' },
          shortTitle: { vi: 'Chính sách bảo mật', en: 'Privacy Policy' },
        },
      },
      {
        id: 'policy-returns-template',
        title: 'Chính sách đổi trả',
        schemaType: 'policyPage',
        value: {
          policyKey: 'returns',
          title: { vi: 'Chính Sách Đổi Trả', en: 'Return & Refund Policy' },
          shortTitle: { vi: 'Chính sách đổi trả', en: 'Return & Refund Policy' },
        },
      },
      {
        id: 'policy-payment-shipping-template',
        title: 'Thanh toán & Vận chuyển',
        schemaType: 'policyPage',
        value: {
          policyKey: 'payment-shipping',
          title: {
            vi: 'Chính Sách Thanh Toán & Vận Chuyển',
            en: 'Payment & Shipping Policy',
          },
          shortTitle: {
            vi: 'Chính sách thanh toán & vận chuyển',
            en: 'Payment & Shipping Policy',
          },
        },
      },
    ],
  },
});
