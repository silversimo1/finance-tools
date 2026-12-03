import React, { useEffect, useRef, useState } from 'react';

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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    if (priority || shouldLoad) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority, shouldLoad]);

  const isJpg = src.endsWith('.jpg');
  const base = isJpg ? src.slice(0, -4) : src;
  const webpSrcSet = isJpg ? `${base}-640w.webp 640w, ${base}.webp ${width}w` : undefined;

  return (
    <div ref={containerRef} className="w-full h-full">
      {shouldLoad ? (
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
            onLoad={() => setLoaded(true)}
            onError={onError}
            className={`${className} transition-opacity duration-300 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </picture>
      ) : (
        <div
          aria-hidden="true"
          className="w-full h-full bg-slate-100 dark:bg-slate-900"
        />
      )}
    </div>
  );
}
