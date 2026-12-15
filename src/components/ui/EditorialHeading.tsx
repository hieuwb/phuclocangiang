import React from 'react';

interface MangoDividerProps {
  className?: string;
}

export function MangoDivider({ className = '' }: MangoDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-[#0B214B]/35 sm:w-16" />
      <svg
        width="30"
        height="22"
        viewBox="0 0 36 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-float-gentle h-5 w-7 shrink-0"
      >
        {/* Back mango */}
        <path
          d="M21.5 5.5C26.2 4.2 31.2 7.5 31.5 13.1C31.8 18.2 27.6 22.8 22.8 22.5C18.6 22.2 16.5 17.8 17.2 12.8C17.8 8.8 19.2 6.1 21.5 5.5Z"
          fill="#D9990C"
        />
        {/* Front mango */}
        <path
          d="M11.8 7.5C16.8 6.4 22.1 10.1 21.9 16.1C21.7 21.4 16.8 25.1 11.7 24.4C7.2 23.8 4.4 19.3 5.5 14.3C6.4 10.4 8.6 8.2 11.8 7.5Z"
          fill="#F4AF12"
        />
        {/* Stem & leaf */}
        <path
          d="M14.2 7.6C14.7 5.2 16.2 3.5 18.4 2.8"
          stroke="#0B214B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M17.8 3.2C20.2 1.8 23.1 2.2 24.5 3.9C22.2 4.9 19.7 4.9 17.8 3.2Z"
          fill="#8AC254"
        />
      </svg>
      <span className="h-px w-12 bg-[#0B214B]/35 sm:w-16" />
    </div>
  );
}

interface EditorialHeadingProps {
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  className?: string;
}

export function EditorialHeading({
  title,
  subtitle,
  as: Tag = 'h2',
  className = '',
}: EditorialHeadingProps) {
  return (
    <div className={`text-center ${className}`.trim()}>
      <Tag className="text-2xl font-extrabold tracking-tight text-[#0B214B] sm:text-3xl">
        {title}
      </Tag>

      <MangoDivider className="mt-3" />

      {subtitle ? (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
