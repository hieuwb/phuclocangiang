import { defineArrayMember, defineField, defineType } from 'sanity';

const imageFitField = defineField({
  name: 'imageFit',
  title: 'Chế độ khung hình',
  description: 'Chọn "Hiển thị trọn ảnh" để không cắt ảnh, hoặc "Phủ kín khung" kết hợp vùng cắt Hotspot trên ảnh.',
  type: 'string',
  options: {
    layout: 'radio',
    list: [
      { title: 'Hiển thị trọn ảnh (Không cắt)', value: 'contain' },
      { title: 'Phủ kín khung theo Hotspot', value: 'cover' },
    ],
  },
  initialValue: 'contain',
});

export const siteMediaType = defineType({
  name: 'siteMedia',
  title: 'Ảnh Trang Chủ & Khung Hình (Site Media)',
  type: 'document',
  fields: [
    defineField({
      name: 'heroSlides',
      title: 'Ảnh Slider Hero đầu Trang chủ',
      description: 'Bỏ trống nếu muốn giữ 3 slide mặc định. Bấm vào biểu tượng cây bút trên ảnh để tự cắt/chọn tâm điểm.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'heroSlideItem',
          title: 'Slide Hero',
          fields: [
            defineField({
              name: 'tag',
              title: 'Nhãn nhỏ phía trên (VI / EN)',
              type: 'localizedString',
            }),
            defineField({
              name: 'title',
              title: 'Tiêu đề chính (VI / EN)',
              type: 'localizedString',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'subtitle',
              title: 'Mô tả ngắn (VI / EN)',
              type: 'localizedText',
            }),
            defineField({
              name: 'primaryHref',
              title: 'Đường dẫn nút CTA chính (VD: /products)',
              type: 'string',
              initialValue: '/products',
            }),
            defineField({
              name: 'primaryLabel',
              title: 'Chữ nút CTA chính (VI / EN)',
              type: 'localizedString',
            }),
            defineField({
              name: 'mainImage',
              title: 'Ảnh chính bên trái khung Hero (4:3)',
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
              name: 'secondaryImage',
              title: 'Ảnh phụ đứng bên phải khung Hero (3:4 - tùy chọn)',
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Mô tả ảnh phụ Alt (VI / EN)',
                  type: 'localizedString',
                }),
              ],
            }),
            imageFitField,
          ],
          preview: {
            select: {
              titleVi: 'title.vi',
              titleEn: 'title.en',
              media: 'mainImage',
            },
            prepare({ titleVi, titleEn, media }) {
              return {
                title: titleVi || titleEn || 'Slide Hero',
                subtitle: titleEn,
                media,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'homeAboutPhotos',
      title: 'Bộ 3 ảnh khu vực Giới thiệu trên Trang chủ',
      type: 'array',
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'homeAboutPhotoItem',
          title: 'Ảnh Giới thiệu',
          fields: [
            defineField({
              name: 'image',
              title: 'Hình ảnh (bấm cây bút để cắt/Hotspot)',
              type: 'image',
              options: { hotspot: true },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'alt',
              title: 'Mô tả ảnh (VI / EN)',
              type: 'localizedString',
            }),
            imageFitField,
          ],
          preview: {
            select: {
              titleVi: 'alt.vi',
              titleEn: 'alt.en',
              media: 'image',
            },
            prepare({ titleVi, titleEn, media }) {
              return {
                title: titleVi || titleEn || 'Ảnh Giới thiệu',
                media,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'homeFactoryTiles',
      title: 'Bộ 4 ảnh Nhà máy & Vùng nguyên liệu trên Trang chủ',
      type: 'array',
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'homeFactoryTileItem',
          title: 'Ảnh Nhà máy',
          fields: [
            defineField({
              name: 'image',
              title: 'Hình ảnh (bấm cây bút để cắt/Hotspot)',
              type: 'image',
              options: { hotspot: true },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Chú thích ngắn (VI / EN)',
              type: 'localizedString',
              validation: (rule) => rule.required(),
            }),
            imageFitField,
          ],
          preview: {
            select: {
              titleVi: 'caption.vi',
              titleEn: 'caption.en',
              media: 'image',
            },
            prepare({ titleVi, titleEn, media }) {
              return {
                title: titleVi || titleEn || 'Ảnh Nhà máy',
                media,
              };
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Ảnh Trang Chủ & Căn Khung Hình',
        subtitle: 'Chỉnh sửa ảnh Hero, 3 ảnh giới thiệu và 4 ảnh nhà máy',
      };
    },
  },
});
