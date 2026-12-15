import { defineArrayMember, defineField, defineType } from 'sanity';

export const postType = defineType({
  name: 'post',
  title: 'Tin tức & Bài viết (News / Post)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tiêu đề bài viết (VI / EN)',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Đường dẫn URL (Slug)',
      type: 'slug',
      options: {
        source: (doc) => {
          const titleObj = doc.title as { en?: string; vi?: string } | undefined;
          return titleObj?.en || titleObj?.vi || '';
        },
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Chuyên mục',
      type: 'string',
      options: {
        list: [
          { title: 'Công nghệ sấy lạnh / Cold-Drying Tech', value: 'production' },
          { title: 'Vùng nguyên liệu / Raw Material Zone', value: 'sourcing' },
          { title: 'Bao bì & OEM / Packaging & OEM', value: 'packaging' },
          { title: 'An toàn thực phẩm / Food Safety & QA', value: 'quality' },
        ],
      },
      initialValue: 'production',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'categoryLabel',
      title: 'Nhãn hiển thị chuyên mục (VI / EN)',
      type: 'localizedString',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Ngày đăng bài',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'readTimeMinutes',
      title: 'Thời gian đọc (phút)',
      type: 'number',
      initialValue: 4,
    }),
    defineField({
      name: 'coverImage',
      title: 'Ảnh bìa bài viết',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Mô tả ảnh Alt (VI / EN)',
          type: 'localizedString',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'imageFit',
      title: 'Cách hiển thị ảnh bìa trong khung website',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          { title: 'Hiển thị trọn ảnh (Không cắt)', value: 'contain' },
          { title: 'Phủ kín khung theo vùng cắt / tâm điểm (Hotspot)', value: 'cover' },
        ],
      },
      initialValue: 'contain',
    }),
    defineField({
      name: 'excerpt',
      title: 'Tóm tắt ngắn (VI / EN)',
      type: 'localizedText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'keyTakeaways',
      title: 'Các điểm chính nổi bật (tùy chọn)',
      type: 'array',
      of: [defineArrayMember({ type: 'localizedString' })],
    }),
    defineField({
      name: 'body',
      title: 'Nội dung chi tiết Rich-Text (VI / EN)',
      type: 'localizedBlockContent',
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      title: 'Mới nhất trước',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      titleVi: 'title.vi',
      titleEn: 'title.en',
      date: 'publishedAt',
      media: 'coverImage',
    },
    prepare({ titleVi, titleEn, date, media }) {
      const formattedDate = date ? String(date).slice(0, 10) : '';
      return {
        title: titleVi || titleEn || 'Bài viết mới',
        subtitle: [formattedDate, titleEn].filter(Boolean).join(' • '),
        media,
      };
    },
  },
});
