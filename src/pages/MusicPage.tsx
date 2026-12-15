import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RoutePath, Language, EnquiryCategory } from '../types';
import { musicItems, culturalAppointments } from '../data/siteContent';
import { X } from 'lucide-react';
import { GaanChillSoundLounge } from '../components/GaanChillSoundLounge';
import { CustomSongCard } from '../components/CustomSongCard';
import { ScrollSection } from '../components/ScrollReveal';
import { LyricalTimelineInfographic } from '../components/LyricalTimelineInfographic';

interface MusicPageProps {
  onNavigate: (route: RoutePath, preselectedCategory?: EnquiryCategory) => void;
  language: Language;
}

export const MusicPage: React.FC<MusicPageProps> = ({ language }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'classic' | 'modern' | 'anthem'>('all');
  const [activePlayingSongId, setActivePlayingSongId] = useState<string | null>(null);
  const [theaterVideoId, setTheaterVideoId] = useState<string | null>(null);

  useEffect(() => {
    if (!theaterVideoId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTheaterVideoId(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [theaterVideoId]);

  const filterOptions = [
    { id: 'all' as const, labelEn: 'All Selected Works', labelBn: 'সকল নির্বাচিত গান' },
    { id: 'classic' as const, labelEn: 'Band Classics', labelBn: 'কালজয়ী ব্যান্ড গান' },
    { id: 'modern' as const, labelEn: 'Contemporary Melodies', labelBn: 'আধুনিক মেলোডি' },
    { id: 'anthem' as const, labelEn: 'Anthems', labelBn: 'অনুপ্রেরণামূলক সংগীত' },
  ];

  const filteredSongs = musicItems.filter((song) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'classic') {
      return (
        song.titleEn.toLowerCase().includes('anonna') ||
        song.artistCredit.toLowerCase().includes('souls') ||
        song.artistCredit.toLowerCase().includes('bachchu') ||
        song.artistCredit.toLowerCase().includes('partha')
      );
    }
    if (selectedFilter === 'anthem') {
      return (
        song.titleEn.toLowerCase().includes('lokkho') ||
        song.contextEn.toLowerCase().includes('anthem')
      );
    }
    if (selectedFilter === 'modern') {
      return !song.titleEn.toLowerCase().includes('anonna');
    }
    return true;
  });

  const activeTheaterSong = musicItems.find((m) => m.youtubeId === theaterVideoId);

  return (
    <div className="bg-[#FAFAF8] text-[#141413] py-10 sm:py-14 lg:py-20 pb-16 sm:pb-24 space-y-14 sm:space-y-20 lg:space-y-24">
      {/* Header */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="max-w-3xl space-y-4 sm:space-y-5">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Lyrical Heritage · 42+ Years' : 'গীতিকবিতা ও সুরের সাধনা'}
          </div>

          <h1 className="font-display text-[34px] sm:text-5xl lg:text-[56px] font-medium text-[#141413] leading-[1.08] tracking-[-0.02em]">
            {language === 'en' ? 'Songwriting & Cultural Archive' : 'চার দশকের গীতিকবিতা ও সংস্কৃতি'}
          </h1>

          <p className="text-sm sm:text-base text-[#575550] leading-relaxed">
            {language === 'en'
              ? 'Over 42 years of dedication to the craft of Bengali lyricism. From the seminal 1988 rock ballad “Anonna” to contemporary multi-generational anthems, Asif Iqbal’s poetry explores human vulnerability, love, and resilient hope.'
              : '৪২ বছরেরও বেশি সময় ধরে বাংলা গীতিকবিতার নিভৃত সাধনা। ১৯৮৮ সালের ঐতিহাসিক ব্যান্ড ক্লাসিক ‘অনন্যা’ থেকে সাম্প্রতিক প্রজন্মের হৃদয়স্পর্শী আধুনিক গান—আসিফ ইকবালের গীতিভাষায় ফুটে উঠেছে প্রেম, বিরহ ও আশাবাদের চিরন্তন আকুতি।'}
          </p>

          <div className="py-4 border-y border-[#E8E6E1] text-xs sm:text-sm text-[#3B3A37] leading-relaxed">
            <span className="font-semibold text-[#141413] uppercase tracking-[0.12em] mr-2">
              {language === 'en' ? 'Credit Note:' : 'উল্লেখ্য:'}
            </span>
            {language === 'en'
              ? 'Asif Iqbal is credited strictly as a lyricist across his discography (never as vocalist, composer, or producer).'
              : 'কর্মজীবনে বহু মর্যাদাপূর্ণ পুরস্কারে ভূষিত আসিফ ইকবাল তাঁর সকল গানে একনিষ্ঠ গীতিকার হিসেবেই কাজ করেছেন।'}
          </div>
        </div>
      </ScrollSection>

      {/* Four-Decade Lyrical Timeline Infographic */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <LyricalTimelineInfographic language={language} />
      </ScrollSection>

      {/* Studio Listening Room */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <GaanChillSoundLounge language={language} />
      </ScrollSection>

      {/* PART 1: CURATED CATALOGUE (2-Column Grid with Custom Controls) */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-5 border-b border-[#E8E6E1] pb-5 sm:pb-6">
          <div className="space-y-1.5">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
              {language === 'en' ? 'Selected Discography' : 'নির্বাচিত গীতবিতান'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413]">
              {language === 'en' ? 'Selected Canonical Works' : 'নির্বাচিত কালজয়ী গানসমূহ'}
            </h2>
          </div>

          <div className="flex flex-nowrap sm:flex-wrap gap-1 border border-[#E8E6E1] bg-white p-1 overflow-x-auto no-scrollbar max-w-full">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => {
                  setSelectedFilter(opt.id);
                  setActivePlayingSongId(null);
                }}
                className={`min-h-[40px] sm:min-h-0 px-3.5 py-2 sm:py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedFilter === opt.id
                    ? 'bg-[#141413] text-[#FAFAF8]'
                    : 'text-[#575550] hover:text-[#141413]'
                }`}
              >
                {language === 'en' ? opt.labelEn : opt.labelBn}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredSongs.map((song, idx) => (
            <CustomSongCard
              key={song.id}
              song={song}
              index={idx}
              language={language}
              variant="light"
              isActive={activePlayingSongId === song.id}
              onActivate={() => setActivePlayingSongId(song.id)}
              onOpenTheater={() => {
                setActivePlayingSongId(null);
                setTheaterVideoId(song.youtubeId || null);
              }}
            />
          ))}
        </div>
      </ScrollSection>

      {/* PART 2: CULTURAL APPOINTMENTS */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-10">
        <div className="border-b border-[#E8E6E1] pb-5 space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Industry Governance' : 'প্রাতিষ্ঠানিক ভূমিকা'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413]">
            {language === 'en' ? 'Music Industry Stewardship & Platforms' : 'সংগীত শিল্পের প্রাতিষ্ঠানিক নেতৃত্ব'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {culturalAppointments.map((item, idx) => (
            <article
              key={idx}
              className="p-5 sm:p-8 bg-white border border-[#E8E6E1] space-y-3"
            >
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#A67C37] font-medium">
                {language === 'en' ? item.roleEn : item.roleBn}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-medium text-[#141413] leading-snug">
                {language === 'en' ? item.titleEn : item.titleBn}
              </h3>
              <p className="text-xs sm:text-sm text-[#575550] leading-relaxed">
                {language === 'en' ? item.descEn : item.descBn}
              </p>
            </article>
          ))}
        </div>
      </ScrollSection>

      {/* THEATER LIGHTBOX MODAL */}
      <AnimatePresence>
        {theaterVideoId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Video Player"
            className="fixed inset-0 z-50 bg-[#121211]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setTheaterVideoId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl bg-[#1B1A18] border border-[#2E2D29] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-[#262522] flex items-center justify-between gap-4">
                <div className="text-sm font-medium text-[#FAFAF8] truncate">
                  {activeTheaterSong
                    ? language === 'en'
                      ? activeTheaterSong.titleEn
                      : activeTheaterSong.titleBn
                    : 'YouTube Video'}
                </div>
                <button
                  type="button"
                  onClick={() => setTheaterVideoId(null)}
                  className="p-1.5 text-[#A5A29B] hover:text-[#FAFAF8] cursor-pointer transition-colors"
                  aria-label="Close video player"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${theaterVideoId}?autoplay=1`}
                  title="YouTube video player"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
