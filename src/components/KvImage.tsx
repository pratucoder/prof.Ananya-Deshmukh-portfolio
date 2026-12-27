import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface KvImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function KvImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = 'h-full w-full object-cover object-center',
  loading = 'lazy',
}: KvImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--surface-subtle)] p-6 text-center text-[var(--ink-muted)] ${className}`}
      >
        <BookOpen className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
        <span className="text-xs font-medium text-[var(--ink-secondary)]">{title}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[var(--surface-subtle)] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
