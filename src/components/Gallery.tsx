import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { invitationData } from '../data/invitation';
import {
  CornerFloralArabesque,
  OrnamentalDivider,
  ResilientImage,
} from './OrnamentArt';

export function Gallery() {
  const photos = invitationData.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(diffX) > 45) {
      if (diffX > 0) {
        showPrev();
      } else {
        showNext();
      }
    }
  };

  return (
    <section
      id="galeri"
      data-band="gallery"
      className="relative w-full bg-[#FEFBF4] text-[#1E2D42] py-16 sm:py-24 px-5 overflow-hidden"
    >
      <CornerFloralArabesque className="pointer-events-none absolute top-4 left-4 w-20 h-20 text-[#9A7637]/45 mck-sway" />
      <CornerFloralArabesque
        className="pointer-events-none absolute top-4 right-4 w-20 h-20 text-[#9A7637]/45 mck-sway"
        flipX
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#6B5A2E]">
              Moments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2D42] mt-2">
              Galeri Kebahagiaan
            </h2>
          </motion.div>
          <OrnamentalDivider />
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 max-w-2xl mx-auto">
          {photos.map((photo, index) => {
            const isFullBody = photo.id === 'moment-1';
            const isClosePortrait = photo.id === 'moment-2';
            const isEven = index % 2 === 0;

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                initial={{
                  opacity: 0,
                  y: 20,
                  x: isEven ? -16 : 16,
                  rotate: isEven ? -1.4 : 1.4,
                }}
                whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.68,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-[12px] border border-[#5B7480]/26 bg-[#F6F3EC] p-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2D42] cursor-pointer"
                aria-label={`Lihat foto: ${photo.caption}`}
              >
                <div className="w-full aspect-[3/4] overflow-hidden rounded-[8px] bg-[#FFFFFF]">
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.caption}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      isFullBody
                        ? 'object-contain p-2'
                        : isClosePortrait
                        ? 'object-cover object-top'
                        : 'object-cover'
                    }`}
                  />
                </div>
                <p className="mt-2 px-1 pb-0.5 text-xs text-[#4A6270] font-serif truncate">
                  {photo.caption}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 bg-[#16233A]/95 backdrop-blur-sm overscroll-contain flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau Foto Galeri"
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-20 min-w-[44px] min-h-[44px] rounded-[10px] flex items-center justify-center border border-[#C4A55F]/50 text-[#F6F3EC] bg-[#1E2D42]/85 hover:bg-[#C4A55F] hover:text-[#16233A] transition-colors cursor-pointer"
              aria-label="Tutup galeri"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-[10px] flex items-center justify-center border border-[#C4A55F]/45 text-[#F6F3EC] bg-[#1E2D42]/80 hover:bg-[#C4A55F] hover:text-[#16233A] transition-colors cursor-pointer"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={photos[activeIndex].id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl max-h-[85vh] flex flex-col items-center"
            >
              <div className="rounded-[12px] border border-[#C4A55F]/55 p-1.5 bg-[#1E2D42]">
                <ResilientImage
                  src={photos[activeIndex].src}
                  alt={photos[activeIndex].alt}
                  fallbackTitle={photos[activeIndex].caption}
                  className="max-h-[68dvh] max-w-[88vw] w-auto object-contain rounded-[8px]"
                />
              </div>
              <div className="mt-4 text-center px-4">
                <p className="font-serif text-lg sm:text-xl text-[#F6F3EC]">
                  {photos[activeIndex].caption}
                </p>
                <p className="mt-1 text-xs text-[#D9C38C]/85 tabular-nums tracking-widest">
                  {activeIndex + 1} / {photos.length}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-[10px] flex items-center justify-center border border-[#C4A55F]/45 text-[#F6F3EC] bg-[#1E2D42]/80 hover:bg-[#C4A55F] hover:text-[#16233A] transition-colors cursor-pointer"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
