import { useState } from 'react';
import { BrandMark } from './BrandMark';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  focusClass?: string;
  loading?: 'lazy' | 'eager';
  label?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  focusClass = 'object-center',
  loading = 'lazy',
  label,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECE2CF] via-[#F7F1E5] to-[#E2D4BA] text-[#193B2B] p-6 text-center ${className}`}
      >
        <BrandMark className="w-10 h-10 mb-3" />
        <span className="font-serif-display text-sm font-medium text-[#193B2B]/85 max-w-[18ch]">
          {label || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setHasError(true)}
      className={`object-cover ${focusClass} transition-opacity duration-500 ${
        loaded ? 'opacity-100' : 'opacity-90'
      } ${className}`}
    />
  );
}
