import React from 'react';
import Image from 'next/image';
import type { ImageFitMode } from '@/types/i18n';

interface FramedImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  fit?: ImageFitMode;
  objectPosition?: string;
  className?: string;
  paddingClassName?: string;
}

export function FramedImage({
  src,
  alt,
  sizes,
  priority = false,
  fit = 'contain',
  objectPosition,
  className = '',
  paddingClassName = 'p-1.5',
}: FramedImageProps) {
  const isContain = fit === 'contain';

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      style={
        !isContain && objectPosition
          ? { objectPosition }
          : undefined
      }
      className={`${
        isContain ? `object-contain ${paddingClassName}` : 'object-cover'
      } ${className}`.trim()}
    />
  );
}
