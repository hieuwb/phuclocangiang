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

const portableTextComponents: Partial<PortableTextReactComponents> = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-7 mb-3 text-xl font-extrabold text-[#1B4D2E] sm:text-2xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-6 mb-2.5 text-lg font-extrabold text-[#1B4D2E] sm:text-xl">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-5 mb-2 text-base font-extrabold text-[#1B4D2E]">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="mb-4 text-base leading-relaxed text-[#485C50]">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-5 rounded-r-xl border-l-4 border-[#C9A24B] bg-[#F8FAF7] px-5 py-3.5 text-base italic leading-relaxed text-[#14261B]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-5 list-disc space-y-2 pl-6 text-base leading-relaxed text-[#485C50]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-5 list-decimal space-y-2 pl-6 text-base leading-relaxed text-[#485C50]">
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
      <strong className="font-bold text-[#14261B]">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const linkValue = value as LinkMarkValue | undefined;
      const href = linkValue?.href || '#';
      const isExternal = href.startsWith('http');
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="font-semibold text-[#1B4D2E] underline decoration-[#C9A24B] underline-offset-2 transition-colors hover:text-[#9E7B2F]"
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
        <figure className="my-6 overflow-hidden rounded-2xl border border-[#E2EAE3] bg-[#F8FAF7]">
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
            <figcaption className="border-t border-[#E2EAE3] bg-[#FFFFFF] px-4 py-2.5 text-center text-xs font-medium text-[#485C50]">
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
