import { COMPANY_INFO } from '@/data/company';
import { SITE_URL } from '@/lib/seo';
import { getNewsArticles } from '@/sanity/lib/fetchers';

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toRfc2822Date(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return new Date('2026-12-28T00:00:00.000Z').toUTCString();
  }
  return parsed.toUTCString();
}

export async function GET(): Promise<Response> {
  const articles = await getNewsArticles();
  const sorted = [...articles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  const feedUrl = `${SITE_URL}/feed.xml`;
  const lastBuildDate = sorted.length
    ? toRfc2822Date(sorted[0].publishedAt)
    : new Date('2026-12-28T00:00:00.000Z').toUTCString();

  const itemsXml = sorted
    .map((article) => {
      const articleUrl = `${SITE_URL}/news/${article.slug}`;
      return [
        '    <item>',
        `      <title>${escapeXml(article.title.vi)}</title>`,
        `      <link>${escapeXml(articleUrl)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(articleUrl)}</guid>`,
        `      <pubDate>${escapeXml(toRfc2822Date(article.publishedAt))}</pubDate>`,
        `      <category>${escapeXml(article.categoryLabel.vi)}</category>`,
        `      <description>${escapeXml(article.excerpt.vi)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`${COMPANY_INFO.brandName.vi} | Tin tức & Kiến thức Trái cây sấy`)}</title>`,
    `    <link>${escapeXml(SITE_URL)}</link>`,
    `    <description>${escapeXml('Cập nhật công nghệ sấy lạnh, giá sỉ xoài sấy dẻo, gia công OEM và tiêu chuẩn xuất khẩu từ nhà máy Phúc Lộc An Giang.')}</description>`,
    '    <language>vi</language>',
    `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
