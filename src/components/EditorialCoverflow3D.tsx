import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Language } from '../types';
import {
  top12CoverflowSlides,
  getDrivePhotoUrl,
  TOTAL_PROGRAM_PHOTOS,
  programFolders,
} from '../data/programGallery';
import { ProgramLightbox, LightboxPhoto } from './ProgramLightbox';
import { ArrowRight, Maximize2, Briefcase } from 'lucide-react';

interface EditorialCoverflow3DProps {
  language: Language;
  onOpenGallery: (folderId?: string) => void;
}

// Smooth, brisk gallery cadence
const SLIDE_INTERVAL_MS = 2200;

export const EditorialCoverflow3D: React.FC<EditorialCoverflow3DProps> = ({
  language,
  onOpenGallery,
}) => {
  const total = top12CoverflowSlides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchResumeTimer = useRef<number | null>(null);

  const activeSlide = top12CoverflowSlides[activeIndex];

  // Pause off-screen so CPU/network stay calm
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Preload upcoming slides for smooth, flicker-free gliding
  useEffect(() => {
    const indicesToPreload = [
      (activeIndex + 1) % total,
      (activeIndex + 2) % total,
      (activeIndex - 1 + total) % total,
    ];
    indicesToPreload.forEach((idx) => {
      const slide = top12CoverflowSlides[idx];
      if (!slide) return;
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = getDrivePhotoUrl(slide.photoId, 1200);
    });
  }, [activeIndex, total]);

  const shouldTick = !prefersReducedMotion && !isHoverPaused && !isTouchPaused && isVisible && !lightboxOpen;

  // Soothing automatic slideshow interval
  useEffect(() => {
    if (!shouldTick) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldTick, total]);

  useEffect(() => {
    return () => {
      if (touchResumeTimer.current) window.clearTimeout(touchResumeTimer.current);
    };
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Circular shortest signed offset in range [-floor(total/2), +floor(total/2)]
  const getSignedOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const pauseBrieflyAfterTouch = () => {
    setIsTouchPaused(true);
    if (touchResumeTimer.current) window.clearTimeout(touchResumeTimer.current);
    touchResumeTimer.current = window.setTimeout(() => {
      setIsTouchPaused(false);
    }, 3400);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 34) {
      pauseBrieflyAfterTouch();
      if (dx > 0) handlePrev();
      else handleNext();
    }
  };

  const lightboxPhotos: LightboxPhoto[] = top12CoverflowSlides.map((s) => ({
    photoId: s.photoId,
    titleEn: s.titleEn,
    titleBn: s.titleBn,
    subtitleEn: s.subtitleEn,
    subtitleBn: s.subtitleBn,
    folderId: s.folderId,
  }));

  return (
    <div
      ref={stageRef}
      className="bg-[#121211] text-[#FAFAF8] border-y border-[#262522] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24 space-y-8 sm:space-y-12">
        {/* Exhibition Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-[#262522]">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#C9A461] font-medium">
              <span>{language === 'en' ? 'In The Field · Program Exhibition' : 'কর্মযাত্রার আলোকচিত্র প্রদর্শনী'}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {language === 'en'
                  ? `Top 12 of ${TOTAL_PROGRAM_PHOTOS} Photographs`
                  : `${TOTAL_PROGRAM_PHOTOS}টি ছবির মধ্যে নির্বাচিত ১২টি`}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#FAFAF8] leading-[1.1] tracking-[-0.015em]">
              {language === 'en'
                ? 'Moments Across Boardrooms, Campuses & Communities'
                : 'বোর্ডরুম, বিশ্ববিদ্যালয় ও জনসংলাপের নির্বাচিত মুহূর্ত'}
            </h2>
            <p className="text-sm sm:text-base text-[#A5A29B] leading-relaxed">
              {language === 'en'
                ? 'A curved 3D showcase gliding gently through 12 signature moments from workshops, national summits, university classrooms, and civic dialogues.'
                : 'কর্পোরেট কর্মশালা, জাতীয় সম্মেলন, বিশ্ববিদ্যালয় শ্রেণিকক্ষ এবং সামাজিক আয়োজনের নির্বাচিত ১২টি মুহূর্তের শান্ত ত্রিমাত্রিক প্রদর্শনী।'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenGallery()}
            className="btn-champagne group w-full sm:w-auto sm:self-start lg:self-end shrink-0"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>
              {language === 'en'
                ? `Explore All ${programFolders.length} Works`
                : `সব ${programFolders.length}টি কাজ দেখুন`}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Clean, Control-Free Curved 3D Editorial Coverflow Stage */}
        <div
          className="relative select-none touch-pan-y"
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Architectural Horizon Hairline Accent Behind Cards */}
          <div
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#2F2E2A] to-transparent"
            aria-hidden="true"
          />

          {/* 3D Perspective Viewport */}
          <div
            className="relative w-full h-[250px] sm:h-[390px] lg:h-[450px] flex items-center justify-center overflow-visible"
            style={{ perspective: '1350px', perspectiveOrigin: '50% 48%' }}
          >
            {top12CoverflowSlides.map((slide, index) => {
              const offset = getSignedOffset(index);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisibleSlot = absOffset <= 2;

              // Curved architectural 3D arc math
              let transform = 'translate3d(0px, 0px, -260px) scale(0.55)';
              let opacity = 0;
              let zIndex = 1;
              let filter = 'brightness(0.45)';

              if (offset === 0) {
                transform = 'translate3d(0%, 0px, 95px) rotateY(0deg) scale(1)';
                opacity = 1;
                zIndex = 30;
                filter = 'brightness(1)';
              } else if (offset === -1) {
                transform = 'translate3d(-56%, 10px, -35px) rotateY(32deg) scale(0.84)';
                opacity = 0.78;
                zIndex = 20;
                filter = 'brightness(0.72)';
              } else if (offset === 1) {
                transform = 'translate3d(56%, 10px, -35px) rotateY(-32deg) scale(0.84)';
                opacity = 0.78;
                zIndex = 20;
                filter = 'brightness(0.72)';
              } else if (offset === -2) {
                transform = 'translate3d(-98%, 22px, -175px) rotateY(50deg) scale(0.67)';
                opacity = 0.38;
                zIndex = 10;
                filter = 'brightness(0.48)';
              } else if (offset === 2) {
                transform = 'translate3d(98%, 22px, -175px) rotateY(-50deg) scale(0.67)';
                opacity = 0.38;
                zIndex = 10;
                filter = 'brightness(0.48)';
              } else {
                transform = `translate3d(${offset < 0 ? '-120%' : '120%'}, 30px, -260px) rotateY(${
                  offset < 0 ? '58deg' : '-58deg'
                }) scale(0.55)`;
                opacity = 0;
                zIndex = 1;
              }

              return (
                <div
                  key={slide.photoId}
                  style={{
                    transform,
                    opacity,
                    zIndex,
                    filter,
                    transformStyle: 'preserve-3d',
                    transition:
                      'transform 750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease-in-out, filter 600ms ease-in-out',
                  }}
                  aria-hidden={!isVisibleSlot}
                  className={`absolute w-[84%] sm:w-[58%] lg:w-[48%] max-w-[580px] aspect-[4/3] ${
                    isVisibleSlot ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <button
                    type="button"
                    tabIndex={isCenter ? 0 : -1}
                    onClick={() => {
                      if (isCenter) {
                        setLightboxOpen(true);
                      } else {
                        setActiveIndex(index);
                      }
                    }}
                    className={`group relative block w-full h-full overflow-hidden bg-[#1B1A18] text-left cursor-pointer border transition-colors duration-700 ${
                      isCenter
                        ? 'border-[#C9A461]/80 shadow-[0_26px_64px_rgba(0,0,0,0.68)]'
                        : 'border-[#2E2D29] hover:border-[#827F78]'
                    }`}
                    aria-label={
                      isCenter
                        ? `${language === 'en' ? 'Expand photograph' : 'ছবি বড় করে দেখুন'}: ${
                            language === 'en' ? slide.titleEn : slide.titleBn
                          }`
                        : `${language === 'en' ? 'Focus slide' : 'ছবিটি সামনে আনুন'}: ${
                            language === 'en' ? slide.titleEn : slide.titleBn
                          }`
                    }
                  >
                    {failedSlides[slide.photoId] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2 bg-[#1B1A18]">
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#C9A461]">
                          {String(index + 1).padStart(2, '0')} / {total}
                        </span>
                        <span className="font-display text-xl text-[#FAFAF8]">
                          {language === 'en' ? slide.titleEn : slide.titleBn}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={getDrivePhotoUrl(slide.photoId, 1200)}
                        alt={language === 'en' ? slide.titleEn : slide.titleBn}
                        referrerPolicy="no-referrer"
                        loading={absOffset <= 1 ? 'eager' : 'lazy'}
                        decoding="async"
                        onError={() =>
                          setFailedSlides((prev) => ({ ...prev, [slide.photoId]: true }))
                        }
                        className="w-full h-full object-cover object-top"
                      />
                    )}

                    {/* Measured bottom scrim & exhibition plate on center slide */}
                    <div
                      className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#121211]/92 via-[#121211]/55 to-transparent transition-opacity duration-700 ${
                        isCenter ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[10px] uppercase tracking-[0.18em] text-[#C9A461] font-medium tabular-nums">
                            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                          </div>
                          <div className="font-display text-lg sm:text-2xl text-[#FAFAF8] truncate">
                            {language === 'en' ? slide.titleEn : slide.titleBn}
                          </div>
                        </div>
                        <span
                          className="w-8 h-8 border border-[#C9A461]/70 bg-[#121211]/80 text-[#FAFAF8] flex items-center justify-center shrink-0 group-hover:bg-[#C9A461] group-hover:text-[#121211] transition-colors"
                          aria-hidden="true"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quiet Minimal Caption Line */}
        <div className="pt-5 border-t border-[#262522] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-xs text-[#A5A29B]">
            <span className="tabular-nums font-semibold text-[#C9A461]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-display text-lg text-[#FAFAF8]">
              {language === 'en' ? activeSlide.titleEn : activeSlide.titleBn}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#A5A29B]">
            {language === 'en' ? activeSlide.subtitleEn : activeSlide.subtitleBn}
          </p>
        </div>
      </div>

      {/* Full-Resolution Lightbox */}
      <ProgramLightbox
        photos={lightboxPhotos}
        currentIndex={activeIndex}
        isOpen={lightboxOpen}
        language={language}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={(nextIdx) => setActiveIndex(nextIdx)}
        onOpenFolder={(folderId) => onOpenGallery(folderId)}
      />
    </div>
  );
};
