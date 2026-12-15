import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Quản lý Nội dung — Phúc Lộc An Giang')
    .items([
      S.listItem()
        .title('Ảnh Trang Chủ & Khung Hình (Site Media)')
        .id('site-media')
        .child(
          S.document()
            .schemaType('siteMedia')
            .documentId('site-media'),
        ),
      S.divider(),
      S.documentTypeListItem('product').title('Sản phẩm (Products)'),
      S.documentTypeListItem('post').title('Tin tức & Bài viết (News)'),
      S.documentTypeListItem('galleryItem').title('Thư viện Ảnh & Video (Gallery)'),
      S.divider(),
      S.listItem()
        .title('Chăm sóc khách hàng (CSKH)')
        .child(
          S.list()
            .title('4 Trang Chính Sách CSKH')
            .items([
              S.listItem()
                .title('Điều khoản sử dụng (Terms of Use)')
                .id('policy-terms')
                .child(
                  S.documentWithInitialValueTemplate('policy-terms-template')
                    .documentId('policy-terms'),
                ),
              S.listItem()
                .title('Chính sách bảo mật (Privacy Policy)')
                .id('policy-privacy')
                .child(
                  S.documentWithInitialValueTemplate('policy-privacy-template')
                    .documentId('policy-privacy'),
                ),
              S.listItem()
                .title('Chính sách đổi trả (Return Policy)')
                .id('policy-returns')
                .child(
                  S.documentWithInitialValueTemplate('policy-returns-template')
                    .documentId('policy-returns'),
                ),
              S.listItem()
                .title('Thanh toán & Vận chuyển (Payment & Shipping)')
                .id('policy-payment-shipping')
                .child(
                  S.documentWithInitialValueTemplate(
                    'policy-payment-shipping-template',
                  ).documentId('policy-payment-shipping'),
                ),
              S.divider(),
              S.documentTypeListItem('policyPage').title(
                'Tất cả tài liệu CSKH (All Policy Docs)',
              ),
            ]),
        ),
    ]);
