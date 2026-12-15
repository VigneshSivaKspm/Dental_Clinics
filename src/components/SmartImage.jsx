import React, { useState } from 'react';

export default function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel = 'Lumora Dental Studio',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E4EEE8] via-[#FAF9F5] to-[#E9DFCE] p-6 text-center ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#23483D]/50"
        >
          <path
            d="M14 25C17.5 31.5 21 34 24 34C27 34 30.5 31.5 34 25"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M16.5 18.5C18.5 15.5 21.5 14.8 24 16.5C26.5 14.8 29.5 15.5 31.5 18.5"
            stroke="#91AFA0"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-heading text-xs font-medium uppercase tracking-[0.16em] text-[#23483D]/70">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
