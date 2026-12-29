import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectScreenshot } from '../types/portfolio';

interface ImageLightboxProps {
  images: ProjectScreenshot[];
  currentIndex: number;
  projectTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function ImageLightbox({
  images,
  currentIndex,
  projectTitle,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const current = images[currentIndex];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % images.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, hasMultiple, images.length, onChangeIndex, onClose]);

  if (!current) return null;

  const goPrev = () => onChangeIndex((currentIndex - 1 + images.length) % images.length);
  const goNext = () => onChangeIndex((currentIndex + 1) % images.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot viewer`}
      className="fixed inset-0 z-50 bg-[#050706]/96 flex flex-col justify-between p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#F2EFE8]/12 pb-3 shrink-0">
        <div className="min-w-0">
          <p className="text-[12px] font-mono-tech text-[#84C09C] truncate">
            {projectTitle} · {currentIndex + 1} / {images.length}
          </p>
          <p className="font-display text-[16px] sm:text-[18px] text-[#F2EFE8] truncate">
            {current.label}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[42px] text-[13px] font-medium text-[#F2EFE8] border border-[#F2EFE8]/20 hover:border-[#84C09C] hover:text-[#84C09C] rounded-sm cursor-pointer transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
          <span className="hidden sm:inline">Close</span>
        </button>
      </div>

      {/* Main Media Frame */}
      <div
        className="relative flex-1 min-h-0 flex items-center justify-center my-4 select-none"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || !hasMultiple) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          if (Math.abs(delta) > 45) {
            if (delta < 0) goNext();
            else goPrev();
          }
          touchStartX.current = null;
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 absolute left-0 top-1/2 -translate-y-1/2 bg-[#141816] border border-[#F2EFE8]/20 text-[#F2EFE8] hover:border-[#84C09C] hover:text-[#84C09C] rounded-sm cursor-pointer transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.alt}
          referrerPolicy="no-referrer"
          className="max-w-full max-h-[68vh] w-auto h-auto object-contain border border-[#F2EFE8]/10 bg-[#0B0D0C]"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 absolute right-0 top-1/2 -translate-y-1/2 bg-[#141816] border border-[#F2EFE8]/20 text-[#F2EFE8] hover:border-[#84C09C] hover:text-[#84C09C] rounded-sm cursor-pointer transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Caption & Mobile Navigation / Thumbnails */}
      <div className="border-t border-[#F2EFE8]/12 pt-3 shrink-0">
        <div className="max-w-[920px] mx-auto text-center">
          <p className="text-[13.5px] sm:text-[14.5px] text-[#DEDAD0] leading-relaxed">
            {current.caption}
          </p>
          {current.sourceNote && (
            <p className="mt-1 text-[11.5px] text-[#8E958F]">
              {current.sourceNote}
            </p>
          )}
        </div>

        {hasMultiple && (
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="sm:hidden inline-flex items-center justify-center gap-1 px-4 py-2.5 min-h-[44px] text-[13px] text-[#F2EFE8] border border-[#F2EFE8]/20 rounded-sm cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>

            <div className="flex items-center gap-2 overflow-x-auto max-w-[60vw]">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => onChangeIndex(i)}
                  aria-label={`View screenshot ${i + 1}: ${img.label}`}
                  className={`w-14 h-9 sm:w-16 sm:h-10 overflow-hidden border rounded-sm cursor-pointer transition-opacity shrink-0 ${
                    i === currentIndex
                      ? 'border-[#84C09C] opacity-100'
                      : 'border-[#F2EFE8]/20 opacity-50 hover:opacity-85'
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              className="sm:hidden inline-flex items-center justify-center gap-1 px-4 py-2.5 min-h-[44px] text-[13px] text-[#F2EFE8] border border-[#F2EFE8]/20 rounded-sm cursor-pointer"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
