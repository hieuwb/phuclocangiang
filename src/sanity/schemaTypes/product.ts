import { defineArrayMember, defineField, defineType } from 'sanity';

export const productType = defineType({
  name: 'product',
  title: 'Sản phẩm (Product)',
  type: 'document',
  groups: [
    { name: 'basic', title: 'Thông tin cơ bản', default: true },
    { name: 'media', title: 'Hình ảnh & Album' },
    { name: 'specs', title: 'Thông số kỹ thuật' },
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Tên sản phẩm (VI / EN)',
      type: 'localizedString',
      group: 'basic',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Đường dẫn URL (Slug)',
      type: 'slug',
      group: 'basic',
      options: {
        source: (doc) => {
          const nameObj = doc.name as { en?: string; vi?: string } | undefined;
          return nameObj?.en || nameObj?.vi || '';
        },
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'categoryId',
      title: 'Nhóm danh mục',
      type: 'string',
      group: 'basic',
      options: {
        list: [
          { title: 'Xoài sấy dẻo truyền thống / Classic Soft-Dried', value: 'soft-dried' },
          { title: 'Xoài sấy gia vị đặc sản / Seasoned Specialty', value: 'seasoned' },
          { title: 'Túi bán lẻ & OEM / Retail & OEM', value: 'oem-retail' },
          { title: 'Thùng sỉ & Nguyên liệu F&B / Bulk & Foodservice', value: 'bulk-foodservice' },
        ],
      },
      initialValue: 'soft-dried',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'categoryLabel',
      title: 'Nhãn hiển thị danh mục (VI / EN)',
      type: 'localizedString',
      group: 'basic',
    }),
    defineField({
      name: 'orderRank',
      title: 'Thứ tự hiển thị (nhỏ xếp trước)',
      type: 'number',
      group: 'basic',
      initialValue: 10,
    }),
    defineField({
      name: 'shortDescription',
      title: 'Mô tả ngắn (VI / EN)',
      type: 'localizedText',
      group: 'basic',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'fullDescription',
      title: 'Mô tả chi tiết sản phẩm (VI / EN)',
      type: 'localizedText',
      group: 'basic',
    }),
    defineField({
      name: 'highlights',
      title: 'Điểm nổi bật (VI / EN)',
      type: 'array',
      group: 'basic',
      of: [defineArrayMember({ type: 'localizedString' })],
    }),
    defineField({
      name: 'mainImage',
      title: 'Ảnh đại diện chính',
      type: 'image',
      group: 'media',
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
      title: 'Cách hiển thị ảnh trong khung website',
      description: 'Chọn "Hiển thị trọn ảnh" để không bao giờ bị cắt mất chi tiết sản phẩm.',
      type: 'string',
      group: 'media',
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
      name: 'gallery',
      title: 'Album hình ảnh sản phẩm',
      type: 'array',
      group: 'media',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Mô tả ảnh',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'specs',
      title: 'Bảng thông số kỹ thuật (VI / EN)',
      type: 'object',
      group: 'specs',
      fields: [
        defineField({
          name: 'ingredients',
          title: 'Thành phần (Ingredients)',
          type: 'localizedString',
        }),
        defineField({
          name: 'moisture',
          title: 'Độ ẩm (Moisture)',
          type: 'localizedString',
        }),
        defineField({
          name: 'brix',
          title: 'Độ ngọt Brix',
          type: 'localizedString',
        }),
        defineField({
          name: 'shelfLife',
          title: 'Hạn sử dụng (Shelf Life)',
          type: 'localizedString',
        }),
        defineField({
          name: 'packaging',
          title: 'Quy cách đóng gói (Retail Pouch / Bulk Carton)',
          type: 'localizedString',
        }),
        defineField({
          name: 'moq',
          title: 'Số lượng đặt tối thiểu (MOQ)',
          type: 'localizedString',
        }),
        defineField({
          name: 'origin',
          title: 'Xuất xứ (Origin)',
          type: 'localizedString',
        }),
        defineField({
          name: 'storage',
          title: 'Hướng dẫn bảo quản (Storage)',
          type: 'localizedString',
        }),
      ],
    }),
    defineField({
      name: 'cutStyle',
      title: 'Kiểu cắt lát (Cut Format)',
      type: 'localizedString',
      group: 'specs',
    }),
    defineField({
      name: 'tradeTerms',
      title: 'Điều kiện giao hàng (Delivery Terms)',
      type: 'localizedString',
      group: 'specs',
    }),
    defineField({
      name: 'nutritionPer100g',
      title: 'Thông tin dinh dưỡng / 100g (tùy chọn)',
      type: 'localizedString',
      group: 'specs',
    }),
    defineField({
      name: 'tcbspCode',
      title: 'Số Tự công bố sản phẩm (TCBSP - tùy chọn)',
      type: 'string',
      group: 'specs',
    }),
  ],
  orderings: [
    {
      title: 'Thứ tự hiển thị',
      name: 'orderRankAsc',
      by: [{ field: 'orderRank', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      titleVi: 'name.vi',
      titleEn: 'name.en',
      category: 'categoryId',
      media: 'mainImage',
    },
    prepare({ titleVi, titleEn, category, media }) {
      return {
        title: titleVi || titleEn || 'Sản phẩm chưa đặt tên',
        subtitle: [titleEn, category].filter(Boolean).join(' • '),
        media,
      };
    },
  },
});
