'use client';

import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#ECEFEB] via-[#E4EAE7] to-[#D9E2DE] p-8 text-center ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-4 text-[#1E4740]/60"
        >
          <rect
            x="4"
            y="4"
            width="32"
            height="32"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M12 26L18 19L23 24L27 20L32 26"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="14" r="2" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <p className="font-display text-xl text-[#171C1A]">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-[#53605B]">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECEFEB] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
