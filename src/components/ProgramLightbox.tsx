import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Language } from '../types';
import { getDrivePhotoUrl } from '../data/programGallery';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface LightboxPhoto {
  photoId: string;
  titleEn: string;
  titleBn: string;
  subtitleEn?: string;
  subtitleBn?: string;
  folderId?: string;
}

interface ProgramLightboxProps {
  photos: LightboxPhoto[];
  currentIndex: number;
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onOpenFolder?: (folderId: string) => void;
}

export const ProgramLightbox: React.FC<ProgramLightboxProps> = ({
  photos,
  currentIndex,
  isOpen,
  language,
  onClose,
  onChangeIndex,
  onOpenFolder,
}) => {
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const total = photos.length;
  const activePhoto = photos[currentIndex];

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    onChangeIndex((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    onChangeIndex((currentIndex + 1) % total);
  }, [currentIndex, total, onChangeIndex]);

  // Preload adjacent high-res plates
  useEffect(() => {
    if (!isOpen || total <= 1) return;
    const nextPhoto = photos[(currentIndex + 1) % total];
    const prevPhoto = photos[(currentIndex - 1 + total) % total];
    [nextPhoto, prevPhoto].forEach((item) => {
      if (!item) return;
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = getDrivePhotoUrl(item.photoId, 1800);
    });
  }, [isOpen, currentIndex, photos, total]);

  // Keyboard navigation and scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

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
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 42) {
      if (dx > 0) handlePrev();
      else handleNext();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activePhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'en' ? activePhoto.titleEn : activePhoto.titleBn}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 h-[100dvh] z-50 bg-[#121211]/96 backdrop-blur-md text-[#FAFAF8] flex flex-col"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Exhibition Bar */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-8 h-15 sm:h-16 border-b border-[#262522] shrink-0">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="text-xs font-medium tabular-nums tracking-[0.14em] text-[#C9A461] shrink-0">
                {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="h-3.5 w-px bg-[#2F2E2A] shrink-0" aria-hidden="true" />
              <span className="font-display text-base sm:text-lg text-[#FAFAF8] truncate">
                {language === 'en' ? activePhoto.titleEn : activePhoto.titleBn}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {activePhoto.folderId && onOpenFolder && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFolder(activePhoto.folderId!);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[36px] border border-[#2F2E2A] hover:border-[#C9A461] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#D8D5CE] hover:text-[#C9A461] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{language === 'en' ? 'Open Work' : 'কাজ দেখুন'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label={language === 'en' ? 'Close viewer' : 'বন্ধ করুন'}
                className="w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center border border-[#2F2E2A] hover:border-[#C9A461] text-[#FAFAF8] hover:text-[#C9A461] transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Center Photo Stage */}
          <div
            className="flex-1 relative flex items-center justify-center px-4 sm:px-16 py-6 overflow-hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {total > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label={language === 'en' ? 'Previous photograph' : 'পূর্ববর্তী ছবি'}
                className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center bg-[#121211]/85 border border-[#2F2E2A] hover:border-[#C9A461] text-[#FAFAF8] hover:text-[#C9A461] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div className="relative max-w-5xl max-h-full w-full h-full flex items-center justify-center">
              {failedId === activePhoto.photoId ? (
                <div className="px-8 py-12 bg-[#1B1A18] border border-[#2E2D29] text-center space-y-3 max-w-md">
                  <ImageIcon className="w-7 h-7 text-[#C9A461] mx-auto" />
                  <p className="font-display text-xl text-[#FAFAF8]">
                    {language === 'en' ? activePhoto.titleEn : activePhoto.titleBn}
                  </p>
                  <p className="text-xs text-[#A5A29B]">
                    {language === 'en'
                      ? 'Photograph preview temporarily unavailable.'
                      : 'ছবিটি এই মুহূর্তে প্রদর্শিত হচ্ছে না।'}
                  </p>
                </div>
              ) : (
                <>
                  {loadedId !== activePhoto.photoId && (
                    <div
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      aria-hidden="true"
                    >
                      <div className="w-7 h-7 border border-[#2F2E2A] border-t-[#C9A461] rounded-full animate-spin" />
                    </div>
                  )}
                  <img
                    key={activePhoto.photoId}
                    src={getDrivePhotoUrl(activePhoto.photoId, 1800)}
                    alt={language === 'en' ? activePhoto.titleEn : activePhoto.titleBn}
                    referrerPolicy="no-referrer"
                    onLoad={() => setLoadedId(activePhoto.photoId)}
                    onError={() => setFailedId(activePhoto.photoId)}
                    className={`max-w-full max-h-[calc(100vh-11rem)] object-contain shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-opacity duration-200 ${
                      loadedId === activePhoto.photoId ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              )}
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label={language === 'en' ? 'Next photograph' : 'পরবর্তী ছবি'}
                className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center bg-[#121211]/85 border border-[#2F2E2A] hover:border-[#C9A461] text-[#FAFAF8] hover:text-[#C9A461] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom Caption & Mobile Controls */}
          <div className="px-4 sm:px-8 py-3.5 sm:py-4 pb-[max(0.875rem,env(safe-area-inset-bottom,0px))] border-t border-[#262522] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 bg-[#121211]">
            <p className="font-editorial italic text-sm text-[#C8C5BD] truncate">
              {language === 'en'
                ? activePhoto.subtitleEn || activePhoto.titleEn
                : activePhoto.subtitleBn || activePhoto.titleBn}
            </p>

            {total > 1 && (
              <div className="flex sm:hidden items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex-1 min-h-[44px] py-2.5 border border-[#2F2E2A] active:border-[#C9A461] text-xs uppercase tracking-[0.14em] text-[#FAFAF8] inline-flex items-center justify-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{language === 'en' ? 'Prev' : 'পূর্ববর্তী'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 min-h-[44px] py-2.5 border border-[#2F2E2A] active:border-[#C9A461] text-xs uppercase tracking-[0.14em] text-[#FAFAF8] inline-flex items-center justify-center gap-1.5"
                >
                  <span>{language === 'en' ? 'Next' : 'পরবর্তী'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
