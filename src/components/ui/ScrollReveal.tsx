'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right' | 'none';
  delay?: number;
  className?: string;
}

const HIDDEN_DIRECTION_CLASS: Record<NonNullable<ScrollRevealProps['direction']>, string> = {
  up: 'opacity-0 translate-y-6',
  left: 'opacity-0 -translate-x-6',
  right: 'opacity-0 translate-x-6',
  none: 'opacity-0',
};

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -36px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const stateClass = isVisible
    ? 'scroll-reveal-visible'
    : HIDDEN_DIRECTION_CLASS[direction];

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`scroll-reveal ${stateClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
