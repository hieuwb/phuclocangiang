import { defineArrayMember, defineField, defineType } from 'sanity';

export const localizedStringType = defineType({
  name: 'localizedString',
  title: 'Văn bản ngắn song ngữ (VI / EN)',
  type: 'object',
  options: { columns: 2 },
  fields: [
    defineField({
      name: 'vi',
      title: 'Tiếng Việt (VI)',
      type: 'string',
    }),
    defineField({
      name: 'en',
      title: 'English (EN)',
      type: 'string',
    }),
  ],
});

export const localizedTextType = defineType({
  name: 'localizedText',
  title: 'Đoạn văn song ngữ (VI / EN)',
  type: 'object',
  fields: [
    defineField({
      name: 'vi',
      title: 'Tiếng Việt (VI)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'en',
      title: 'English (EN)',
      type: 'text',
      rows: 3,
    }),
  ],
});

export const blockContentType = defineType({
  name: 'blockContent',
  title: 'Nội dung Rich-Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Văn bản thường (Normal)', value: 'normal' },
        { title: 'Tiêu đề H2', value: 'h2' },
        { title: 'Tiêu đề H3', value: 'h3' },
        { title: 'Tiêu đề H4', value: 'h4' },
        { title: 'Trích dẫn (Quote)', value: 'blockquote' },
      ],
      lists: [
        { title: 'Danh sách chấm (Bullet)', value: 'bullet' },
        { title: 'Danh sách số (Numbered)', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'In đậm (Bold)', value: 'strong' },
          { title: 'In nghiêng (Italic)', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Liên kết (URL)',
            fields: [
              defineField({
                name: 'href',
                title: 'Đường dẫn URL',
                type: 'url',
                validation: (rule) =>
                  rule.uri({
                    allowRelative: true,
                    scheme: ['http', 'https', 'mailto', 'tel'],
                  }),
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      title: 'Hình ảnh minh họa',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Mô tả ảnh (Alt text)',
          type: 'string',
        }),
        defineField({
          name: 'caption',
          title: 'Chú thích dưới ảnh',
          type: 'string',
        }),
      ],
    }),
  ],
});

export const localizedBlockContentType = defineType({
  name: 'localizedBlockContent',
  title: 'Nội dung Rich-Text song ngữ (VI / EN)',
  type: 'object',
  fields: [
    defineField({
      name: 'vi',
      title: 'Nội dung Tiếng Việt (VI)',
      type: 'blockContent',
    }),
    defineField({
      name: 'en',
      title: 'Nội dung English (EN)',
      type: 'blockContent',
    }),
  ],
});
