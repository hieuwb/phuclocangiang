import type { Metadata } from 'next';
import { ImageEditorClient } from '@/components/tools/ImageEditorClient';

export const metadata: Metadata = {
  title: 'Công cụ Chỉnh Khung Ảnh | Phúc Lộc An Giang',
  description:
    'Công cụ nội bộ giúp căn chỉnh, chọn vùng cắt và xuất ảnh WebP đúng kích thước khung website.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ImageEditorPage() {
  return <ImageEditorClient />;
}
