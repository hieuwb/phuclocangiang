import { defineField, defineType } from 'sanity';

export const galleryItemType = defineType({
  name: 'galleryItem',
  title: 'Thư viện Ảnh & Video (Gallery)',
  type: 'document',
  fields: [
    defineField({
      name: 'mediaType',
      title: 'Loại nội dung',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          { title: 'Hình ảnh (Photo)', value: 'photo' },
          { title: 'Video YouTube', value: 'video' },
        ],
      },
      initialValue: 'photo',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Tiêu đề (VI / EN)',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'orderRank',
      title: 'Thứ tự hiển thị (nhỏ xếp trước)',
      type: 'number',
      initialValue: 10,
    }),

    // Photo fields
    defineField({
      name: 'photoCategory',
      title: 'Phân loại khu vực ảnh',
      type: 'string',
      options: {
        list: [
          { title: 'Tiếp đón khách hàng & Đối tác / Client & Partner Visits', value: 'visits' },
          { title: 'Vùng trồng & Tiếp nhận / Orchards & Intake', value: 'intake' },
          { title: 'Buồng sấy lạnh / Cold-Drying Chambers', value: 'drying' },
          { title: 'Phân loại & Kho thùng / Sorting & Warehouse', value: 'packing' },
          { title: 'Thành phẩm xoài sấy / Finished Products', value: 'products' },
        ],
      },
      initialValue: 'products',
      hidden: ({ document }) => document?.mediaType === 'video',
    }),
    defineField({
      name: 'image',
      title: 'File hình ảnh',
      type: 'image',
      options: { hotspot: true },
      hidden: ({ document }) => document?.mediaType === 'video',
    }),
    defineField({
      name: 'objectPosition',
      title: 'Căn khung ảnh',
      type: 'string',
      options: {
        list: [
          { title: 'Giữa khung (Center)', value: 'center' },
          { title: 'Ưu tiên phần trên (Top)', value: 'top' },
        ],
      },
      initialValue: 'center',
      hidden: ({ document }) => document?.mediaType === 'video',
    }),
    defineField({
      name: 'imageFit',
      title: 'Cách hiển thị ảnh trong khung lưới',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          { title: 'Hiển thị trọn ảnh (Không cắt)', value: 'contain' },
          { title: 'Phủ kín khung theo vùng cắt / tâm điểm (Hotspot)', value: 'cover' },
        ],
      },
      initialValue: 'contain',
      hidden: ({ document }) => document?.mediaType === 'video',
    }),
    defineField({
      name: 'caption',
      title: 'Chú thích ảnh (VI / EN)',
      type: 'localizedText',
      hidden: ({ document }) => document?.mediaType === 'video',
    }),

    // YouTube video fields
    defineField({
      name: 'youtubeUrl',
      title: 'Link hoặc ID Video YouTube',
      description: 'Dán link YouTube đầy đủ (VD: https://www.youtube.com/watch?v=...) hoặc mã ID.',
      type: 'string',
      hidden: ({ document }) => document?.mediaType !== 'video',
    }),
    defineField({
      name: 'videoPoster',
      title: 'Ảnh bìa Video (tùy chọn — tự lấy từ YouTube nếu bỏ trống)',
      type: 'image',
      options: { hotspot: true },
      hidden: ({ document }) => document?.mediaType !== 'video',
    }),
    defineField({
      name: 'duration',
      title: 'Thời lượng hiển thị (VD: 02:15)',
      type: 'string',
      initialValue: '02:00',
      hidden: ({ document }) => document?.mediaType !== 'video',
    }),
    defineField({
      name: 'videoCategoryLabel',
      title: 'Nhãn chủ đề Video (VI / EN)',
      type: 'localizedString',
      hidden: ({ document }) => document?.mediaType !== 'video',
    }),
    defineField({
      name: 'description',
      title: 'Mô tả Video (VI / EN)',
      type: 'localizedText',
      hidden: ({ document }) => document?.mediaType !== 'video',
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
      titleVi: 'title.vi',
      titleEn: 'title.en',
      mediaType: 'mediaType',
      image: 'image',
      videoPoster: 'videoPoster',
    },
    prepare({ titleVi, titleEn, mediaType, image, videoPoster }) {
      const typeLabel = mediaType === 'video' ? '🎬 Video YouTube' : '📷 Hình ảnh';
      return {
        title: titleVi || titleEn || 'Mục thư viện mới',
        subtitle: [typeLabel, titleEn].filter(Boolean).join(' • '),
        media: mediaType === 'video' ? videoPoster : image,
      };
    },
  },
});
