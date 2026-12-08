import React from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  onError?: () => void;
}

export function LazyImage({
  src,
  alt,
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 420px',
  className = '',
  onError,
}: LazyImageProps) {
  const isJpg = src.endsWith('.jpg');
  const base = isJpg ? src.slice(0, -4) : src;
  const webpSrcSet = isJpg ? `${base}-640w.webp 640w, ${base}.webp ${width}w` : undefined;

  return (
    <picture className="block w-full h-full">
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'low'}
        referrerPolicy="no-referrer"
        onError={onError}
        className={className}
      />
    </picture>
  );
}
