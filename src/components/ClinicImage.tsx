import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ClinicImage({ src, alt, fallbackTitle, className = '' }: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-teal-50/60 to-slate-100 text-slate-600 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-8 h-8 text-teal-700/70 mb-2" strokeWidth={1.5} />
        <span className="text-sm font-medium text-slate-700">{fallbackTitle}</span>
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
