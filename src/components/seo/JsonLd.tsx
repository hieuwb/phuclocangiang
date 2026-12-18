import React from 'react';

interface JsonLdProps {
  data: unknown;
}

/**
 * Renders an XSS-safe Schema.org JSON-LD script block.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
