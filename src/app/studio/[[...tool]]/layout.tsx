import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sanity Studio | Phúc Lộc An Giang CMS',
  description: 'Hệ thống quản trị nội dung Phúc Lộc An Giang',
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
