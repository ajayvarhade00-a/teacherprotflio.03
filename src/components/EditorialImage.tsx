import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export default function EditorialImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  fallbackLabel,
  loading = 'lazy',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#ECE8DF] text-[#4B5A70] p-6 text-center ${containerClassName}`}
      >
        <BookOpen className="h-7 w-7 text-[#8A6421] mb-2" aria-hidden="true" />
        <p className="font-serif text-lg text-[#10233F]">{fallbackLabel || alt}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#ECE8DF] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
