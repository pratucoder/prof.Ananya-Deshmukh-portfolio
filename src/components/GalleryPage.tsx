import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/kvData';
import { KvImage } from './KvImage';

export function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex]);

  const activeItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;
  const [leadItem, ...restItems] = GALLERY_ITEMS;

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 md:px-10 md:py-16 animate-page-enter">
      <div className="border-b border-[var(--border-hairline)] pb-6">
        <p className="text-xs font-semibold tracking-[0.08em] text-[var(--brass)] mb-2">
          Visual Archive
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink-primary)] text-balance">
          Academic Spaces &amp; Campus Archive
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[var(--ink-secondary)]">
          Photographs from the Principal’s Office, laboratories, library, and lecture halls at Kanya Vidyalaya.
        </p>
      </div>

      {/* Magazine-style Featured Plate */}
      <button
        type="button"
        onClick={() => setSelectedIndex(0)}
        className="group mt-10 block w-full text-left cursor-pointer"
      >
        <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-2">
          <KvImage
            src={leadItem.imageUrl}
            alt={leadItem.alt}
            title={leadItem.title}
            className="aspect-[16/8] w-full rounded-xl"
            imgClassName="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
              {leadItem.title}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">{leadItem.caption}</p>
          </div>
          <p className="text-xs text-[var(--brass)] shrink-0">
            {leadItem.category} · {leadItem.date}
          </p>
        </div>
      </button>

      {/* Balanced 2-Column Editorial Diptych Grid */}
      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {restItems.map((item, offset) => {
          const idx = offset + 1;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group block text-left cursor-pointer"
            >
              <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-2">
                <KvImage
                  src={item.imageUrl}
                  alt={item.alt}
                  title={item.title}
                  className="aspect-[4/3] w-full rounded-xl"
                  imgClassName="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3.5 border-t border-[var(--border-hairline)] pt-3">
                <p className="text-xs text-[var(--brass)]">
                  {item.category} · {item.location} · {item.date}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo lightbox: ${activeItem.title}`}
        >
          <button
            type="button"
            aria-label="Close lightbox overlay"
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
          />

          <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#181114] text-white shadow-2xl">
            <div className="relative bg-black">
              <KvImage
                src={activeItem.imageUrl}
                alt={activeItem.alt}
                title={activeItem.title}
                className="max-h-[65vh] w-full flex items-center justify-center bg-black"
                imgClassName="max-h-[65vh] w-auto mx-auto object-contain"
              />
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs text-white/65">
                  {activeItem.category} · {activeItem.location} · {activeItem.date}
                </p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  {activeItem.title}
                </h2>
                <p className="mt-1 text-sm text-white/80">{activeItem.caption}</p>
              </div>
              <p className="font-mono-data text-xs text-white/60 shrink-0">
                {selectedIndex + 1} / {GALLERY_ITEMS.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
