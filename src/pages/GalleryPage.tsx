import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, RoutePath } from '../types';
import {
  programFolders,
  GalleryTheme,
  TOTAL_PROGRAM_PHOTOS,
  getDrivePhotoUrl,
  ProgramFolder,
} from '../data/programGallery';
import { ProgramLightbox, LightboxPhoto } from '../components/ProgramLightbox';
import { ScrollSection } from '../components/ScrollReveal';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Images,
} from 'lucide-react';

interface GalleryPageProps {
  onNavigate: (route: RoutePath) => void;
  language: Language;
  initialFolderId?: string;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  language,
  initialFolderId,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<'all' | GalleryTheme>('all');
  const [activeFolderId, setActiveFolderId] = useState<string | null>(initialFolderId || null);
  const [activeSubFolderId, setActiveSubFolderId] = useState<string>('all');
  const [lightboxState, setLightboxState] = useState<{
    photos: LightboxPhoto[];
    index: number;
  } | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialFolderId) {
      setActiveFolderId(initialFolderId);
      setActiveSubFolderId('all');
    }
  }, [initialFolderId]);

  const activeFolder: ProgramFolder | undefined = useMemo(
    () => programFolders.find((f) => f.id === activeFolderId),
    [activeFolderId]
  );

  const filteredFolders = useMemo(() => {
    if (selectedTheme === 'all') return programFolders;
    return programFolders.filter((f) => f.theme === selectedTheme);
  }, [selectedTheme]);

  const themeLabels: Record<'all' | GalleryTheme, { en: string; bn: string }> = {
    all: { en: 'All Works', bn: 'সকল কাজ' },
    corporate: { en: 'Corporate & Consulting', bn: 'করপোরেট ও কনসাল্টিং' },
    academic: { en: 'Universities & Summits', bn: 'বিশ্ববিদ্যালয় ও সামিট' },
    community: { en: 'Community & Debate', bn: 'সামাজিক ও বিতর্ক' },
  };

  const themeCounts = useMemo(
    () => ({
      all: programFolders.length,
      corporate: programFolders.filter((f) => f.theme === 'corporate').length,
      academic: programFolders.filter((f) => f.theme === 'academic').length,
      community: programFolders.filter((f) => f.theme === 'community').length,
    }),
    []
  );

  const handleSelectFolder = (folderId: string) => {
    setActiveFolderId(folderId);
    setActiveSubFolderId('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const visibleFolderPhotos = useMemo(() => {
    if (!activeFolder) return [];
    if (!activeFolder.subFolders || activeSubFolderId === 'all') {
      return activeFolder.photos;
    }
    return activeFolder.photos.filter((p) => p.subFolderId === activeSubFolderId);
  }, [activeFolder, activeSubFolderId]);

  const openPhotoInLightbox = (folder: ProgramFolder, index: number, subset = folder.photos) => {
    const photos: LightboxPhoto[] = subset.map((p, idx) => {
      const sub = folder.subFolders?.find((s) => s.id === p.subFolderId);
      return {
        photoId: p.id,
        titleEn: sub ? `${folder.titleEn} · ${sub.titleEn}` : folder.titleEn,
        titleBn: sub ? `${folder.titleBn} · ${sub.titleBn}` : folder.titleBn,
        subtitleEn: `${folder.locationEn} — Frame ${idx + 1} of ${subset.length}`,
        subtitleBn: `${folder.locationBn} — ছবি ${idx + 1} / ${subset.length}`,
      };
    });
    setLightboxState({ photos, index });
  };

  return (
    <AnimatePresence mode="wait">
      {activeFolder ? (
        <motion.div
          key={`work-${activeFolder.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 sm:space-y-12 lg:space-y-16 py-8 sm:py-12 lg:py-20 pb-16 sm:pb-24"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-7 sm:space-y-10">
            {/* Back Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-[#E8E6E1]">
              <button
                type="button"
                onClick={() => {
                  setActiveFolderId(null);
                  setActiveSubFolderId('all');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 min-h-[44px] text-xs font-medium uppercase tracking-[0.16em] text-[#575550] hover:text-[#141413] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                <span>
                  {language === 'en'
                    ? `All ${programFolders.length} Works`
                    : `সকল ${programFolders.length}টি কাজ`}
                </span>
              </button>

              <div className="text-xs text-[#6E6C66] tabular-nums">
                {visibleFolderPhotos.length}{' '}
                {language === 'en'
                  ? visibleFolderPhotos.length === 1
                    ? 'Photograph'
                    : 'Photographs'
                  : 'টি আলোকচিত্র'}
              </div>
            </div>

            {/* Work Exhibition Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end pb-7 sm:pb-10 border-b border-[#E8E6E1]">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E6C66]">
                  <span className="uppercase tracking-[0.18em] text-[#A67C37] font-medium">
                    {themeLabels[activeFolder.theme][language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{language === 'en' ? activeFolder.locationEn : activeFolder.locationBn}</span>
                </div>

                <h1 className="font-display text-[34px] sm:text-5xl lg:text-[3.5rem] font-medium text-[#141413] tracking-[-0.015em] leading-[1.08]">
                  {language === 'en' ? activeFolder.titleEn : activeFolder.titleBn}
                </h1>

                <p className="text-sm sm:text-base text-[#575550] leading-relaxed max-w-2xl">
                  {language === 'en' ? activeFolder.descEn : activeFolder.descBn}
                </p>
              </div>

              {/* Sub-session filter tabs (e.g., LHB Kickoff & RBBS Kickoff) */}
              {activeFolder.subFolders && activeFolder.subFolders.length > 0 && (
                <div className="lg:col-span-4 flex items-center lg:justify-end gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
                  <button
                    type="button"
                    onClick={() => setActiveSubFolderId('all')}
                    className={`min-h-[42px] px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeSubFolderId === 'all'
                        ? 'bg-[#141413] text-white border-[#141413]'
                        : 'bg-white text-[#575550] border-[#E8E6E1] hover:border-[#A67C37] hover:text-[#141413]'
                    }`}
                  >
                    {language === 'en' ? 'All' : 'সব'} ({activeFolder.photos.length})
                  </button>
                  {activeFolder.subFolders.map((sf) => (
                    <button
                      key={sf.id}
                      type="button"
                      onClick={() => setActiveSubFolderId(sf.id)}
                      className={`min-h-[42px] px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeSubFolderId === sf.id
                          ? 'bg-[#A67C37] text-white border-[#A67C37]'
                          : 'bg-white text-[#575550] border-[#E8E6E1] hover:border-[#A67C37] hover:text-[#141413]'
                      }`}
                    >
                      {language === 'en' ? sf.titleEn : sf.titleBn} ({sf.count})
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quiet Horizontal Work Switcher */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
              {programFolders.map((folder) => {
                const isCurrent = folder.id === activeFolder.id;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => handleSelectFolder(folder.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#141413] text-white border-[#141413] font-medium'
                        : 'bg-white text-[#575550] border-[#E8E6E1] hover:border-[#A67C37] hover:text-[#141413]'
                    }`}
                  >
                    <span>{language === 'en' ? folder.titleEn : folder.titleBn}</span>
                    <span className="ml-1.5 opacity-65 tabular-nums">{folder.photos.length}</span>
                  </button>
                );
              })}
            </div>

            {/* True Natural-Aspect Borderless Museum Masonry Wall (2-Col on Mobile, 3-Col on Desktop) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFolder.id}-${activeSubFolderId}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className={
                  visibleFolderPhotos.length === 1
                    ? 'max-w-4xl mx-auto'
                    : 'columns-2 lg:columns-3 gap-2.5 sm:gap-5 space-y-2.5 sm:space-y-5'
                }
              >
                {visibleFolderPhotos.map((photo, idx) => {
                  const subFolder = activeFolder.subFolders?.find((s) => s.id === photo.subFolderId);
                  const isFailed = failedImages[photo.id];
                  const captionLabel = subFolder
                    ? language === 'en'
                      ? subFolder.titleEn
                      : subFolder.titleBn
                    : language === 'en'
                      ? activeFolder.titleEn
                      : activeFolder.titleBn;

                  return (
                    <figure
                      key={photo.id}
                      className="break-inside-avoid group relative overflow-hidden bg-[#F3F2EE]"
                    >
                      <button
                        type="button"
                        onClick={() => openPhotoInLightbox(activeFolder, idx, visibleFolderPhotos)}
                        className="relative block w-full text-left cursor-pointer focus-visible:outline-none"
                        aria-label={`${language === 'en' ? 'Open photograph' : 'ছবি দেখুন'} ${idx + 1}: ${captionLabel}`}
                      >
                        {isFailed ? (
                          <div className="aspect-[4/3] w-full flex flex-col items-center justify-center p-8 text-center space-y-2 bg-[#F3F2EE]">
                            <Images className="w-5 h-5 text-[#A67C37]" />
                            <span className="text-xs text-[#6E6C66]">{captionLabel}</span>
                          </div>
                        ) : (
                          <img
                            src={getDrivePhotoUrl(photo.id, idx < 3 ? 1000 : 640)}
                            alt={`${captionLabel} — ${idx + 1}`}
                            loading={idx < 4 ? 'eager' : 'lazy'}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                            }
                            className="w-full h-auto block object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
                          />
                        )}

                        {/* Subtle hover-only museum scrim & expand icon */}
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#121211]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4"
                          aria-hidden="true"
                        >
                          <div className="min-w-0 pr-3">
                            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#C9A461] tabular-nums">
                              {String(idx + 1).padStart(2, '0')} / {String(visibleFolderPhotos.length).padStart(2, '0')}
                            </span>
                            <span className="block text-xs text-[#FAFAF8] truncate mt-0.5">
                              {captionLabel}
                            </span>
                          </div>
                          <span className="w-8 h-8 bg-[#121211]/70 backdrop-blur-sm text-white flex items-center justify-center shrink-0">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    </figure>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <ProgramLightbox
            photos={lightboxState?.photos || []}
            currentIndex={lightboxState?.index || 0}
            isOpen={Boolean(lightboxState)}
            language={language}
            onClose={() => setLightboxState(null)}
            onChangeIndex={(nextIdx) =>
              setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
            }
          />
        </motion.div>
      ) : (
        <motion.div
          key="gallery-directory"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10 sm:space-y-14 lg:space-y-20 py-10 sm:py-14 lg:py-22 pb-16 sm:pb-24"
        >
          {/* Exhibition Monograph Header */}
          <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-[#E8E6E1]">
              <div className="max-w-3xl space-y-3.5 sm:space-y-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E6C66]">
                  <span className="uppercase tracking-[0.2em] text-[#A67C37] font-medium">
                    {language === 'en' ? 'Photographic Archive' : 'আলোকচিত্র সংগ্রহশালা'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {programFolders.length}{' '}
                    {language === 'en' ? 'Works' : 'টি কাজ ও আয়োজন'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {TOTAL_PROGRAM_PHOTOS}{' '}
                    {language === 'en' ? 'Photographs' : 'টি আলোকচিত্র'}
                  </span>
                </div>

                <h1 className="font-display text-[34px] sm:text-5xl lg:text-[3.75rem] font-medium text-[#141413] tracking-[-0.015em] leading-[1.06]">
                  {language === 'en'
                    ? 'Works, Lectures & Executive Gatherings'
                    : 'কর্মযাত্রা, বক্তৃতা ও প্রাতিষ্ঠানিক আয়োজনের গ্যালারি'}
                </h1>

                <p className="text-sm sm:text-lg text-[#575550] leading-relaxed max-w-2xl">
                  {language === 'en'
                    ? 'Curated by work—spanning corporate transformation kickoffs, university lectures, youth summits, debate forums, and community initiatives.'
                    : 'প্রতিটি কাজ ও আয়োজন অনুযায়ী সাজানো সম্পূর্ণ আলোকচিত্র সংগ্রহ—করপোরেট কর্মশালা, বিশ্ববিদ্যালয়ের শ্রেণিকক্ষ, জাতীয় সামিট এবং সামাজিক আয়োজন।'}
                </p>
              </div>
            </div>
          </ScrollSection>

          {/* Theme Filter Strip with Gliding Muted Gold Underline (Horizontally Scrollable on Mobile) */}
          <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
            <div className="flex items-center gap-x-6 sm:gap-x-8 overflow-x-auto no-scrollbar border-b border-[#E8E6E1] -mx-4 px-4 sm:mx-0 sm:px-0">
              {(['all', 'corporate', 'academic', 'community'] as const).map((themeKey) => {
                const isSelected = selectedTheme === themeKey;
                return (
                  <button
                    key={themeKey}
                    type="button"
                    onClick={() => setSelectedTheme(themeKey)}
                    className={`relative min-h-[44px] pb-3.5 pt-1 text-xs uppercase tracking-[0.14em] sm:tracking-[0.15em] transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'text-[#141413] font-semibold'
                        : 'text-[#6E6C66] hover:text-[#141413]'
                    }`}
                  >
                    <span>{themeLabels[themeKey][language]}</span>
                    <span className="tabular-nums opacity-65">({themeCounts[themeKey]})</span>
                    {isSelected && (
                      <motion.span
                        layoutId="gallery-theme-brass-rule"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute bottom-[-1px] inset-x-0 h-[2px] bg-[#A67C37]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </ScrollSection>

          {/* Borderless Museum Catalog Grid (2-Col Mobile, 3-Col Desktop) */}
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTheme}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-2 lg:grid-cols-3 gap-x-3.5 gap-y-8 sm:gap-x-9 sm:gap-y-14"
              >
                {filteredFolders.map((folder, index) => (
                  <article key={folder.id} className="group flex flex-col space-y-2.5 sm:space-y-4">
                    {/* Borderless Full-Bleed 4:3 Lead Photograph */}
                    <button
                      type="button"
                      onClick={() => handleSelectFolder(folder.id)}
                      className="relative block w-full aspect-[4/3] bg-[#F3F2EE] overflow-hidden cursor-pointer text-left"
                      aria-label={`${language === 'en' ? 'Open work' : 'কাজ দেখুন'}: ${
                        language === 'en' ? folder.titleEn : folder.titleBn
                      }`}
                    >
                      <img
                        src={getDrivePhotoUrl(folder.coverPhotoId, 1000)}
                        alt={language === 'en' ? folder.titleEn : folder.titleBn}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.035] transition-transform duration-700 ease-out"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-gradient-to-t from-[#121211]/75 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-2.5 sm:bottom-3.5 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#FAFAF8]">
                        <span className="tabular-nums text-[#C9A461] font-medium">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="tabular-nums font-medium">
                          {folder.photos.length}{' '}
                          {language === 'en'
                            ? folder.photos.length === 1
                              ? 'Photo'
                              : 'Photos'
                            : 'টি ছবি'}
                        </span>
                      </div>
                    </button>

                    {/* Quiet Unboxed Exhibition Metadata */}
                    <div className="space-y-1.5 sm:space-y-2 pt-0.5">
                      <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#A67C37] font-medium truncate">
                        {themeLabels[folder.theme][language]}
                      </div>

                      <h2 className="font-display text-lg sm:text-[28px] font-medium text-[#141413] leading-[1.15]">
                        <button
                          type="button"
                          onClick={() => handleSelectFolder(folder.id)}
                          className="text-left group-hover:text-[#A67C37] transition-colors cursor-pointer line-clamp-2"
                        >
                          {language === 'en' ? folder.titleEn : folder.titleBn}
                        </button>
                      </h2>

                      <div className="text-[11px] sm:text-xs text-[#6E6C66] line-clamp-1">
                        {language === 'en' ? folder.locationEn : folder.locationBn}
                      </div>

                      {folder.subFolders && folder.subFolders.length > 0 && (
                        <div className="hidden sm:block text-[11px] text-[#575550] pt-0.5">
                          <span className="font-medium text-[#141413]">
                            {language === 'en' ? 'Sessions:' : 'সেশনসমূহ:'}
                          </span>{' '}
                          {folder.subFolders
                            .map((sf) => `${language === 'en' ? sf.titleEn : sf.titleBn} (${sf.count})`)
                            .join(' · ')}
                        </div>
                      )}

                      <p className="hidden sm:block text-sm text-[#575550] leading-relaxed line-clamp-2 pt-0.5">
                        {language === 'en' ? folder.descEn : folder.descBn}
                      </p>

                      <div className="pt-1 sm:pt-2">
                        <button
                          type="button"
                          onClick={() => handleSelectFolder(folder.id)}
                          className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] sm:tracking-[0.15em] text-[#141413] group-hover:text-[#A67C37] inline-flex items-center gap-1.5 transition-colors cursor-pointer py-1"
                        >
                          <span>{language === 'en' ? 'Open Work' : 'কাজ দেখুন'}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
