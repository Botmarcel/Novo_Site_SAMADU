import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-crust-light to-surface-container-high text-espresso-dark p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-4xl text-terracotta mb-2">
          bakery_dining
        </span>
        <span className="font-headline-sm text-headline-sm text-espresso-dark">
          {fallbackTitle || 'Samadu Massas Artesanais'}
        </span>
        <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
          Tradição artesanal de Jundiaí
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
