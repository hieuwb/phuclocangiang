'use client';

import React from 'react';
import Image from 'next/image';
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextReactComponents,
} from '@portabletext/react';
import { urlForImage } from '@/sanity/lib/image';

interface RichTextProps {
  value: PortableTextBlock[];
  className?: string;
}

interface ImageBlockValue {
  _type: 'image';
  asset?: unknown;
  alt?: string;
  caption?: string;
}

interface LinkMarkValue {
  _type: 'link';
  href?: string;
}

const SAFE_LINK_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);

function sanitizeHref(rawHref?: string): { href: string; isExternal: boolean } {
  const trimmed = rawHref?.trim() ?? '';
  if (!trimmed) {
    return { href: '#', isExternal: false };
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return { href: trimmed, isExternal: false };
  }
  if (trimmed.startsWith('#')) {
    return { href: trimmed, isExternal: false };
  }

  try {
    const parsed = new URL(trimmed);
    if (!SAFE_LINK_PROTOCOLS.has(parsed.protocol)) {
      return { href: '#', isExternal: false };
    }
    const isExternal =
      parsed.protocol === 'https:' || parsed.protocol === 'http:';
    return { href: parsed.toString(), isExternal };
  } catch {
    return { href: '#', isExternal: false };
  }
}

const portableTextComponents: Partial<PortableTextReactComponents> = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-7 mb-3 text-xl font-extrabold text-[#0B214B] sm:text-2xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-6 mb-2.5 text-lg font-extrabold text-[#0B214B] sm:text-xl">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-5 mb-2 text-base font-extrabold text-[#0B214B]">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="mb-4 text-base leading-relaxed text-[#475569]">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-5 rounded-r-xl border-l-4 border-[#C9A24B] bg-[#F5F7FB] px-5 py-3.5 text-base italic leading-relaxed text-[#0E1B33]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-5 list-disc space-y-2 pl-6 text-base leading-relaxed text-[#475569]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-5 list-decimal space-y-2 pl-6 text-base leading-relaxed text-[#475569]">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1">{children}</li>,
    number: ({ children }) => <li className="pl-1">{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-[#0E1B33]">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const linkValue = value as LinkMarkValue | undefined;
      const { href, isExternal } = sanitizeHref(linkValue?.href);
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="font-semibold text-[#0B214B] underline decoration-[#C9A24B] underline-offset-2 transition-colors hover:text-[#9E7B2F]"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const img = value as ImageBlockValue | undefined;
      const src = urlForImage(img, 1200);
      if (!src) return null;

      return (
        <figure className="my-6 overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB]">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={src}
              alt={img?.alt || ''}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          {img?.caption ? (
            <figcaption className="border-t border-[#DCE3EE] bg-[#FFFFFF] px-4 py-2.5 text-center text-xs font-medium text-[#475569]">
              {img.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
  },
};

export function RichText({ value, className = '' }: RichTextProps) {
  if (!Array.isArray(value) || value.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <PortableText value={value} components={portableTextComponents} />
    </div>
  );
}
