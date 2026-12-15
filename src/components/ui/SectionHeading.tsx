import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#9E7B2F] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-0.5 w-6 bg-[#C9A24B]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B214B] sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
