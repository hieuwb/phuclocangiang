import { defineField, defineType } from 'sanity';

export const policyPageType = defineType({
  name: 'policyPage',
  title: 'Chính sách CSKH (Policy Page)',
  type: 'document',
  fields: [
    defineField({
      name: 'policyKey',
      title: 'Trang chính sách tương ứng',
      type: 'string',
      options: {
        list: [
          { title: 'Điều khoản sử dụng (/policies/terms)', value: 'terms' },
          { title: 'Chính sách bảo mật (/policies/privacy)', value: 'privacy' },
          { title: 'Chính sách đổi trả (/policies/returns)', value: 'returns' },
          {
            title: 'Chính sách thanh toán & vận chuyển (/policies/payment-shipping)',
            value: 'payment-shipping',
          },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Tiêu đề chính trang (VI / EN)',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortTitle',
      title: 'Tiêu đề ngắn ở thanh bên & breadcrumb (VI / EN)',
      type: 'localizedString',
    }),
    defineField({
      name: 'subtitle',
      title: 'Mô tả mở đầu (VI / EN)',
      type: 'localizedText',
    }),
    defineField({
      name: 'lastUpdated',
      title: 'Ngày cập nhật',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
    }),
    defineField({
      name: 'body',
      title: 'Nội dung chi tiết Rich-Text (VI / EN)',
      type: 'localizedBlockContent',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      titleVi: 'title.vi',
      titleEn: 'title.en',
      policyKey: 'policyKey',
    },
    prepare({ titleVi, titleEn, policyKey }) {
      return {
        title: titleVi || titleEn || 'Trang chính sách',
        subtitle: policyKey ? `/policies/${policyKey}` : undefined,
      };
    },
  },
});
