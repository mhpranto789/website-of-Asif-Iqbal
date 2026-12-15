import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RoutePath, Language, EnquiryCategory } from '../types';
import { translations } from '../data/translations';
import { fourVentures, publishedBooks, musicItems } from '../data/siteContent';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PolymathMatrix } from '../components/PolymathMatrix';
import { PolymathConvergenceInfographic } from '../components/PolymathConvergenceInfographic';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { ScrollSection, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { HeroBackgroundVideo } from '../components/HeroBackgroundVideo';
import { EditorialCoverflow3D } from '../components/EditorialCoverflow3D';
import { CustomSongCard } from '../components/CustomSongCard';
import { programFolders, getDrivePhotoUrl, TOTAL_PROGRAM_PHOTOS } from '../data/programGallery';

interface HomePageProps {
  onNavigate: (route: RoutePath, preselectedCategory?: EnquiryCategory) => void;
  onOpenGallery?: (folderId?: string) => void;
  language: Language;
}

const ROTATING_DISCIPLINES = [
  { en: 'Business Transformation Architect', bn: 'করপোরেট রূপান্তর ও কৌশলবিদ' },
  { en: '1,000+ Song Bengali Lyricist', bn: '১,০০০+ কালজয়ী গানের গীতিকবি' },
  { en: 'Institution & Venture Builder', bn: 'প্রতিষ্ঠান ও উদ্যোগ নির্মাতা' },
  { en: 'IBA Adjunct Faculty & Author', bn: 'আইবিএ শিক্ষক ও লেখক' },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenGallery, language }) => {
  const t = translations[language];
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [activePlayingSongId, setActivePlayingSongId] = useState<string | null>(null);
  const [roleIdx, setRoleIdx] = useState(0);

  const openGallery = (folderId?: string) => {
    if (onOpenGallery) onOpenGallery(folderId);
    else onNavigate('gallery');
  };

  // Kinetic discipline cadence in hero
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROTATING_DISCIPLINES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const featuredFolderIds = [
    'achieve-consulting',
    'nusdf-skill-development-summit',
    'uap-behind-the-brand',
    'as-sunnah-foundation',
  ];
  const featuredFolders = featuredFolderIds
    .map((id) => programFolders.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  const leadArchiveFolder = featuredFolders[0];
  const secondaryArchiveFolders = featuredFolders.slice(1);

  const leadVenture = fourVentures[0];
  const otherVentures = fourVentures.slice(1);

  useEffect(() => {
    if (!activeVideoId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideoId(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeVideoId]);

  const activeSong = musicItems.find((m) => m.youtubeId === activeVideoId);
  const activeRole = ROTATING_DISCIPLINES[roleIdx];

  const milestones = [
    {
      value: 30,
      suffix: '+',
      labelEn: 'Years in Corporate Turnaround',
      labelBn: 'বছর করপোরেট রূপান্তর',
      detail: 'Unilever · Meghna · Shwapno · City Group',
    },
    {
      value: 1000,
      suffix: '+',
      labelEn: 'Recorded Lyric Compositions',
      labelBn: 'রেকর্ডকৃত আধুনিক গান',
      detail: language === 'en' ? '42+ years of Bengali lyricism' : '৪২+ বছরের গীতিকাব্য সাধনা',
    },
    {
      value: 900,
      suffix: '+',
      labelEn: 'Rural Women Artisans Empowered',
      labelBn: 'নারী কারুশিল্পীর ক্ষমতায়ন',
      detail: language === 'en' ? 'ASIX exports to 20+ countries' : 'এসিক্স-এর মাধ্যমে ২০+ দেশে রপ্তানি',
    },
    {
      value: 12,
      suffix: 'M+',
      labelEn: 'Listeners, Readers & Students',
      labelBn: 'শ্রোতা, পাঠক ও শিক্ষার্থী',
      detail: language === 'en' ? 'Songs, books & IBA classrooms' : 'গান, গ্রন্থ ও আইবিএ শ্রেণিকক্ষ',
    },
  ];

  const inquiryPathways: {
    category: EnquiryCategory;
    labelEn: string;
    labelBn: string;
    titleEn: string;
    titleBn: string;
    descEn: string;
    descBn: string;
  }[] = [
    {
      category: 'business',
      labelEn: 'Advisory',
      labelBn: 'পরামর্শ',
      titleEn: 'Business Transformation',
      titleBn: 'করপোরেট রূপান্তর',
      descEn: 'Enterprise turnaround & executive mentoring',
      descBn: 'প্রাতিষ্ঠানিক রূপান্তর ও নেতৃত্ব বিকাশ',
    },
    {
      category: 'speaking',
      labelEn: 'Lectures',
      labelBn: 'বক্তৃতা',
      titleEn: 'Speaking & Keynotes',
      titleBn: 'সম্মেলন ও বক্তৃতা',
      descEn: 'Universities, leadership forums & summits',
      descBn: 'বিশ্ববিদ্যালয়, সম্মেলন ও আমন্ত্রিত বক্তব্য',
    },
    {
      category: 'creative',
      labelEn: 'Culture',
      labelBn: 'সংস্কৃতি',
      titleEn: 'Music & Publishing',
      titleBn: 'সংগীত ও সাহিত্য',
      descEn: 'Gaanchill collaborations & lyrical projects',
      descBn: 'গানচিল ও সৃজনশীল সংগীত উদ্যোগ',
    },
    {
      category: 'media',
      labelEn: 'Press',
      labelBn: 'গণমাধ্যম',
      titleEn: 'Journalism & Media',
      titleBn: 'গণমাধ্যম ও তথ্য',
      descEn: 'Interviews, profiles & archival requests',
      descBn: 'সাক্ষাৎকার ও প্রাতিষ্ঠানিক তথ্য',
    },
  ];

  return (
    <div className="bg-[#FAFAF8] text-[#141413]">
      {/* SECTION 1: EDITORIAL VIDEO HERO */}
      <section className="relative overflow-hidden bg-[#121211] text-[#FAFAF8] border-b border-[#262522]">
        <HeroBackgroundVideo language={language} />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5 sm:space-y-7"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10.5px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#C9A461] font-medium">
              <span>{t.brand.eyebrow}</span>
              <span className="text-[#EAE8E3]/30" aria-hidden="true">/</span>
              <div className="h-5 overflow-hidden relative inline-flex items-center min-w-0 max-w-full">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="font-extralight text-[#F5F4F0] tracking-[0.16em] sm:tracking-[0.18em] truncate"
                  >
                    {language === 'en' ? activeRole.en : activeRole.bn}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-medium tracking-[-0.02em] text-[#FAFAF8] leading-[1.03] text-balance">
                {language === 'en' ? (
                  <>
                    <span className="font-signature block font-medium tracking-normal text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.12] py-1 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                      Asif Iqbal
                    </span>
                    <span className="font-stylish-bengali block text-xl sm:text-3xl font-normal text-[#D8D5CE] pt-1">
                      আসিফ ইকবাল
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-stylish-bengali block font-semibold">আসিফ ইকবাল</span>
                    <span className="font-signature block text-3xl sm:text-4xl font-normal tracking-normal text-[#D8D5CE] pt-2">
                      Asif Iqbal
                    </span>
                  </>
                )}
              </h1>

              <p className="text-[15px] sm:text-lg text-[#EAE8E3] font-normal pt-1 max-w-2xl leading-snug">
                {t.brand.positioning}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#C8C5BD] leading-relaxed max-w-xl">
              {t.brand.heroSummary}
            </p>

            {/* Editorial Pull-Quote (Top & Bottom Hairlines) */}
            <blockquote className="py-3.5 sm:py-4 border-y border-[#C9A461]/40 max-w-xl font-editorial italic text-[17px] sm:text-xl text-[#E4C589] leading-relaxed">
              “{t.brand.brandLine}”
            </blockquote>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="btn-gold group w-full sm:w-auto"
              >
                <span>{t.brand.ctaWork}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="btn-ghost-dark group w-full sm:w-auto"
              >
                <span>{t.brand.ctaStory}</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-60 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: KINETIC ARCHITECTURAL MILESTONES STRIP */}
      <section className="bg-white border-b border-[#E8E6E1]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 border-collapse">
            {milestones.map((item, idx) => (
              <StaggerItem
                key={idx}
                className={`group relative py-6 sm:py-10 px-3 sm:px-7 first:pl-0 sm:first:pl-0 last:pr-0 space-y-1.5 sm:space-y-2 transition-colors duration-300 hover:bg-[#FAFAF8] ${
                  idx % 2 === 1 ? 'border-l border-[#E8E6E1] pl-4 sm:pl-7' : 'pr-4 sm:pr-7'
                } ${idx >= 2 ? 'border-t border-[#E8E6E1] lg:border-t-0 lg:border-l' : ''}`}
              >
                <span
                  className="hidden sm:block absolute top-0 inset-x-0 h-[2px] bg-[#A67C37] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                  aria-hidden="true"
                />
                <div className="font-display text-3xl sm:text-[46px] font-medium tracking-[-0.02em] text-[#141413] group-hover:text-[#A67C37] transition-colors tabular-nums leading-none">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </div>
                <div className="text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#A67C37] pt-0.5 sm:pt-1 leading-snug">
                  {language === 'en' ? item.labelEn : item.labelBn}
                </div>
                <p className="text-[11px] sm:text-xs text-[#6E6C66] leading-relaxed">
                  {item.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 3: FOUR POLYMATH PILLARS */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-24 lg:py-28 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end">
          <div className="lg:col-span-8 space-y-2.5 sm:space-y-3">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
              {language === 'en' ? 'Convergence of Disciplines' : 'চারটি মূল শক্তির মেলবন্ধন'}
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#141413] leading-[1.1] tracking-[-0.015em] text-balance">
              {t.home.connectingIdeaHeading}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#575550] leading-relaxed">
              {t.home.connectingIdeaParagraph}
            </p>
          </div>
        </div>

        <PolymathMatrix language={language} onNavigate={onNavigate} onOpenGallery={openGallery} />

        <PolymathConvergenceInfographic language={language} onNavigate={onNavigate} />
      </ScrollSection>

      {/* SECTION 4: ASYMMETRIC EDITORIAL VENTURES SHOWCASE */}
      <ScrollSection className="bg-[#F3F2EE]/75 border-y border-[#E8E6E1] py-14 sm:py-24 lg:py-28 content-auto">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DCD9D2]">
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
                {language === 'en' ? 'Operating Architecture' : 'প্রতিষ্ঠিত উদ্যোগসমূহ'}
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#141413] tracking-[-0.015em]">
                {t.home.venturesHeading}
              </h2>
              <p className="text-sm text-[#575550] max-w-xl">
                {t.home.venturesSubheading}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="group text-xs font-medium uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <span>{language === 'en' ? 'View all ventures' : 'সকল উদ্যোগ দেখুন'}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Lead Flagship Venture Spotlight (12-Col Horizontal Split with Verified Documentary Photo) */}
          {leadVenture && (
            <article className="group bg-white border border-[#E8E6E1] hover:border-[#A67C37]/60 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
              <div className="lg:col-span-6 p-5 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 sm:space-y-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-[#A67C37] tabular-nums font-semibold tracking-[0.12em]">
                        01
                      </span>
                      <span className="uppercase tracking-[0.16em] text-[#6E6C66] font-medium">
                        {language === 'en' ? leadVenture.relationshipEn : leadVenture.relationshipBn}
                      </span>
                    </div>
                    {leadVenture.officialUrl && (
                      <a
                        href={leadVenture.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#A67C37] hover:text-[#141413] font-medium transition-colors"
                      >
                        <span>Website</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#141413] group-hover:text-[#A67C37] transition-colors">
                    {language === 'en' ? leadVenture.name : leadVenture.nameBn}
                  </h3>

                  <div className="text-xs uppercase tracking-[0.12em] font-medium text-[#A67C37]">
                    {language === 'en' ? leadVenture.taglineEn : leadVenture.taglineBn}
                  </div>

                  <p className="text-sm sm:text-base text-[#575550] leading-relaxed pt-1 max-w-2xl">
                    {language === 'en' ? leadVenture.descriptionEn : leadVenture.descriptionBn}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#EFECE7] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('work')}
                    className="text-xs font-medium uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>{language === 'en' ? 'Read full dossier' : 'বিস্তারিত জানুন'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openGallery('achieve-consulting')}
                    className="text-xs uppercase tracking-[0.14em] text-[#A67C37] hover:text-[#141413] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>{language === 'en' ? 'Workshop Work (50 Photos)' : 'কর্মশালার ছবি (৫০টি)'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openGallery('achieve-consulting')}
                className="lg:col-span-6 relative min-h-[280px] lg:min-h-[380px] bg-[#F3F2EE] overflow-hidden block text-left cursor-pointer"
                aria-label={language === 'en' ? 'Open Achieve Consulting workshop archive' : 'অ্যাচিভ কনসাল্টিং কাজ দেখুন'}
              >
                <img
                  src={getDrivePhotoUrl('1dYNlSFqoccljSceywEFUn3_BlZM1JIXN', 1000)}
                  alt="Achieve Consulting Executive Workshop"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121211]/80 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#FAFAF8]">
                  <span>{language === 'en' ? 'LHB & RBBS Kickoff Series' : 'এলএইচবি ও আরবিবিএস কিকঅফ'}</span>
                  <span className="text-[#C9A461] tabular-nums">50 {language === 'en' ? 'Photos' : 'ছবি'}</span>
                </div>
              </button>
            </article>
          )}

          {/* Secondary 3 Ventures Architectural Row */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
            {otherVentures.map((venture, idx) => (
              <StaggerItem key={venture.id}>
                <article className="group relative h-full bg-white border border-[#E8E6E1] hover:border-[#A67C37]/70 p-5 sm:p-8 flex flex-col justify-between space-y-5 sm:space-y-6 transition-all duration-300 hover:-translate-y-0.5">
                  <span
                    className="absolute top-0 inset-x-0 h-[2px] bg-[#A67C37] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                    aria-hidden="true"
                  />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[11px] text-[#A67C37] tabular-nums font-semibold tracking-[0.12em]">
                          {String(idx + 2).padStart(2, '0')}
                        </span>
                        <span className="uppercase tracking-[0.14em] text-[#6E6C66] font-medium">
                          {language === 'en' ? venture.relationshipEn : venture.relationshipBn}
                        </span>
                      </div>
                      {venture.officialUrl && (
                        <a
                          href={venture.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#A67C37] hover:text-[#141413] font-medium transition-colors"
                        >
                          <span>
                            {venture.officialUrl.includes('youtube.com') ? 'YouTube' : 'Website'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[#141413] group-hover:text-[#A67C37] transition-colors">
                      {language === 'en' ? venture.name : venture.nameBn}
                    </h3>

                    <div className="text-xs font-medium text-[#A67C37]">
                      {language === 'en' ? venture.taglineEn : venture.taglineBn}
                    </div>

                    <p className="text-sm text-[#575550] leading-relaxed pt-1">
                      {language === 'en' ? venture.descriptionEn : venture.descriptionBn}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#EFECE7]">
                    <button
                      type="button"
                      onClick={() => onNavigate('work')}
                      className="text-xs font-medium uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>{language === 'en' ? 'Read dossier' : 'বিস্তারিত জানুন'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ScrollSection>

      {/* SECTION 4B: CURVED 3D EDITORIAL COVERFLOW (TOP 12 PROGRAM PHOTOS) */}
      <section
        id="program-showcase-3d"
        aria-label={language === 'en' ? 'Featured Program Photography 3D Showcase' : 'নির্বাচিত ১২টি কর্মসূচির ত্রিমাত্রিক প্রদর্শনী'}
      >
        <EditorialCoverflow3D language={language} onOpenGallery={openGallery} />
      </section>

      {/* SECTION 4C: ASYMMETRIC 1+3 BORDERLESS WORK ARCHIVE MOSAIC */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-24 lg:py-28 space-y-8 sm:space-y-12 content-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E8E6E1]">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#A67C37] font-medium">
              {language === 'en'
                ? `Organized By Work · ${programFolders.length} Works · ${TOTAL_PROGRAM_PHOTOS} Photos`
                : `কর্মযাত্রাভিত্তিক সংগ্রহ · ${programFolders.length}টি কাজ · ${TOTAL_PROGRAM_PHOTOS}টি ছবি`}
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#141413] tracking-[-0.015em]">
              {language === 'en' ? 'Inside the Work Archive' : 'কর্মযাত্রা ও আয়োজনের সংগ্রহশালা'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openGallery()}
            className="group text-xs font-medium uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 py-1"
          >
            <span>
              {language === 'en'
                ? `Browse all ${programFolders.length} works`
                : `সব ${programFolders.length}টি কাজ দেখুন`}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-stretch">
          {/* Left 6 Cols: Featured Full-Bleed Borderless Lead Work */}
          {leadArchiveFolder && (
            <button
              type="button"
              onClick={() => openGallery(leadArchiveFolder.id)}
              className="group lg:col-span-6 relative min-h-[320px] sm:min-h-[380px] lg:min-h-[490px] bg-[#121211] overflow-hidden text-left cursor-pointer flex flex-col justify-end"
            >
              <img
                src={getDrivePhotoUrl(leadArchiveFolder.coverPhotoId, 1000)}
                alt={language === 'en' ? leadArchiveFolder.titleEn : leadArchiveFolder.titleBn}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121211]/92 via-[#121211]/40 to-transparent pointer-events-none" />

              <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#FAFAF8]">
                <span className="text-[#C9A461] font-medium">
                  {language === 'en' ? 'Featured Work' : 'প্রধান কাজ'}
                </span>
                <span className="tabular-nums text-[#EAE8E3]">
                  {leadArchiveFolder.photos.length} {language === 'en' ? 'Photos' : 'ছবি'}
                </span>
              </div>

              <div className="relative z-10 p-7 sm:p-9 space-y-2.5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#C9A461] font-medium">
                  {language === 'en' ? leadArchiveFolder.locationEn : leadArchiveFolder.locationBn}
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#FAFAF8] group-hover:text-[#C9A461] transition-colors">
                  {language === 'en' ? leadArchiveFolder.titleEn : leadArchiveFolder.titleBn}
                </h3>
                {leadArchiveFolder.subFolders && leadArchiveFolder.subFolders.length > 0 && (
                  <p className="text-xs text-[#D8D5CE]">
                    {leadArchiveFolder.subFolders
                      .map((sf) => `${language === 'en' ? sf.titleEn : sf.titleBn} (${sf.count})`)
                      .join(' · ')}
                  </p>
                )}
                <div className="pt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#FAFAF8] font-medium">
                  <span>{language === 'en' ? 'Open full work' : 'সম্পূর্ণ কাজ দেখুন'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C9A461] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </button>
          )}

          {/* Right 6 Cols: 3 Airy Editorial Work Rows */}
          <StaggerContainer className="lg:col-span-6 flex flex-col justify-between gap-5">
            {secondaryArchiveFolders.map((folder, idx) => (
              <StaggerItem key={folder.id} className="flex-1">
                <button
                  type="button"
                  onClick={() => openGallery(folder.id)}
                  className="group w-full h-full text-left bg-white border border-[#E8E6E1] hover:border-[#A67C37]/70 transition-all duration-300 overflow-hidden flex items-stretch cursor-pointer"
                >
                  <div className="relative w-28 sm:w-48 shrink-0 bg-[#F3F2EE] overflow-hidden">
                    <img
                      src={getDrivePhotoUrl(folder.coverPhotoId, 640)}
                      alt={language === 'en' ? folder.titleEn : folder.titleBn}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between gap-2 min-w-0">
                    <div className="space-y-1 sm:space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[#A67C37] font-medium tabular-nums">
                        <span>{String(idx + 2).padStart(2, '0')}</span>
                        <span className="text-[#6E6C66]">
                          {folder.photos.length} {language === 'en' ? 'Photos' : 'ছবি'}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-2xl font-medium text-[#141413] group-hover:text-[#A67C37] transition-colors line-clamp-2 sm:line-clamp-1 leading-snug">
                        {language === 'en' ? folder.titleEn : folder.titleBn}
                      </h3>
                      <p className="text-xs text-[#6E6C66] line-clamp-1">
                        {language === 'en' ? folder.locationEn : folder.locationBn}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#141413] group-hover:text-[#A67C37] font-medium pt-1">
                      <span>{language === 'en' ? 'Open work' : 'কাজ দেখুন'}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#A67C37] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ScrollSection>

      {/* SECTION 5: ASIF IQBAL'S MASTERPIECE SONGS (DEEP GALLERY OBSIDIAN BAND) */}
      <ScrollSection className="bg-[#121211] text-[#FAFAF8] py-14 sm:py-24 lg:py-28 content-auto">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-10 sm:space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-[#262522]">
            <div className="space-y-2.5 sm:space-y-3">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#C9A461] font-medium">
                {language === 'en' ? 'Lyrical Heritage · 42+ Years' : 'চার দশকের কালজয়ী গীতিকবিতা'}
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#FAFAF8] leading-[1.1] tracking-[-0.015em]">
                {language === 'en' ? 'Asif Iqbal’s Selected Songs' : 'Asif Iqbal এর সেরা গানসমূহ'}
              </h2>
              <p className="text-sm sm:text-base text-[#A5A29B] max-w-2xl leading-relaxed">
                {language === 'en'
                  ? 'From foundational Bengali rock poetry with James and Ayub Bachchu to generational anthems and beloved film ballads—written by lyricist Asif Iqbal.'
                  : 'ঐতিহাসিক ব্যান্ড ক্লাসিক থেকে শুরু করে চলচ্চিত্র ও কোটি মানুষের কণ্ঠে ফেরা রোমান্টিক মেলোডি—গীতিকবি আসিফ ইকবালের রচিত শীর্ষ গানসমূহ।'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('music')}
              className="btn-gold group shrink-0 w-full sm:w-auto sm:self-end"
            >
              <span>{language === 'en' ? 'Full Music Archive' : 'সকল গান ও অডিও শুনুন'}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Clean 2-Column Selected Songs Grid with Custom Controls */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {musicItems.map((song, idx) => (
              <StaggerItem key={song.id}>
                <CustomSongCard
                  song={song}
                  index={idx}
                  language={language}
                  isActive={activePlayingSongId === song.id}
                  onActivate={() => setActivePlayingSongId(song.id)}
                  onOpenTheater={() => {
                    setActivePlayingSongId(null);
                    setActiveVideoId(song.youtubeId || null);
                  }}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="pt-8 border-t border-[#262522] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-editorial italic text-lg sm:text-xl text-[#EAE8E3] max-w-2xl">
              “
              {language === 'en'
                ? 'Songwriting is not an escape from business; it is the emotional compass that keeps leadership deeply human.'
                : 'গান আমার কর্মজীবনের ছায়া নয়, বরং হৃদয়ের স্পন্দন যা নেতৃত্বকে গভীর সংবেদনশীল রাখে।'}
              ”
            </p>
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="group text-xs font-medium uppercase tracking-[0.14em] text-[#C9A461] hover:text-[#FAFAF8] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
            >
              <span>{language === 'en' ? 'Read Biographical Chapter' : 'জীবনের গল্প পড়ুন'}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </ScrollSection>

      {/* SECTION 6: TACTILE 3D BOOK SHOWCASE & INTELLECTUAL FRAMEWORKS */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-24 lg:py-28 space-y-8 sm:space-y-12 content-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E8E6E1]">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
              {language === 'en' ? 'Publications & Thought' : 'বই ও বুদ্ধিবৃত্তিক কাজ'}
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#141413] tracking-[-0.015em]">
              {t.home.ideasPreviewHeading}
            </h2>
            <p className="text-sm text-[#575550] max-w-xl">
              {t.home.ideasPreviewSubheading}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ideas')}
            className="group text-xs font-medium uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 py-1"
          >
            <span>{language === 'en' ? 'Explore frameworks' : 'ভাবনা ও মডেল'}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {publishedBooks.map((book, idx) => (
            <StaggerItem key={book.id}>
              <article
                className="group relative h-full bg-white border border-[#E8E6E1] hover:border-[#A67C37] shadow-[0_8px_28px_rgba(20,20,19,0.04)] hover:shadow-[0_20px_48px_rgba(20,20,19,0.11)] flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                {/* Top Brass Focus Bar */}
                <span
                  className="absolute top-0 inset-x-0 h-[2.5px] bg-[#A67C37] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20"
                  aria-hidden="true"
                />

                <div>
                  {/* Illuminated Museum Plinth for Book Cover */}
                  <div className="book-stage relative w-full h-[310px] sm:h-[360px] bg-gradient-to-b from-[#1A1917] via-[#131211] to-[#1D1B17] flex items-center justify-center p-6 sm:p-7 overflow-hidden">
                    {/* Subtle Warm Spotlight behind the book */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(201,164,97,0.26)_0%,rgba(201,164,97,0.06)_42%,transparent_72%)] opacity-85 group-hover:opacity-100 transition-opacity duration-500"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Subtle Edition Index */}
                    <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] text-[#C9A461]/85 font-medium tabular-nums z-10">
                      0{idx + 1} · {language === 'en' ? book.statusEn : book.statusBn}
                    </span>

                    {book.coverImage ? (
                      <div className="book-volume relative z-10 h-[86%] aspect-[2/3] shadow-[0_24px_48px_rgba(0,0,0,0.62)] ring-1 ring-[#C9A461]/35 group-hover:ring-[#E4C589]/70 overflow-hidden bg-[#0E0E0D] transition-all duration-500">
                        <img
                          src={book.coverImage}
                          alt={language === 'en' ? book.titleEn : book.titleBn}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                        {/* Crisp Book Spine Highlight */}
                        <div
                          className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/15 to-transparent"
                          aria-hidden="true"
                        />
                      </div>
                    ) : (
                      <div className="book-volume relative z-10 h-[86%] aspect-[2/3] bg-gradient-to-br from-[#23201B] via-[#161513] to-[#0E0E0D] border border-[#C9A461]/45 shadow-[0_24px_48px_rgba(0,0,0,0.65)] p-5 flex flex-col justify-between text-center">
                        <div className="text-[9px] uppercase tracking-[0.22em] text-[#C9A461] pt-1">
                          Asif Iqbal
                        </div>
                        <div className="space-y-3 py-3 border-y border-[#C9A461]/30">
                          <span className="font-stylish-bengali block text-lg sm:text-xl text-[#F5EFE2] leading-snug">
                            বৃক্ষ তোমার নাম কী?
                          </span>
                          <span className="block text-[9px] uppercase tracking-[0.2em] text-[#C9A461]/90">
                            {language === 'en' ? 'Manuscript Edition' : 'পাণ্ডুলিপি সংস্করণ'}
                          </span>
                        </div>
                        <div className="text-[9px] uppercase tracking-[0.18em] text-[#A5A29B]">
                          {language === 'en' ? 'Draft Monograph' : 'অপ্রকাশিত পাণ্ডুলিপি'}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Highlighted Book Title & Focused Editorial Copy */}
                  <div className="p-5 sm:p-7 space-y-3">
                    <div className="space-y-2">
                      <h3 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#141413] group-hover:text-[#966D28] transition-colors leading-[1.14] tracking-[-0.015em]">
                        {language === 'en' ? book.titleEn : book.titleBn}
                      </h3>
                      <div
                        className="w-10 h-[2px] bg-[#A67C37] group-hover:w-16 transition-all duration-300"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-xs sm:text-[13px] font-medium text-[#8E6727] leading-snug">
                      {language === 'en' ? book.subtitleEn : book.subtitleBn}
                    </p>

                    <p className="text-[13px] text-[#6E6C66] leading-relaxed line-clamp-2 pt-0.5">
                      {language === 'en' ? book.themeEn : book.themeBn}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-7 pb-5 sm:pb-6 pt-4 border-t border-[#EFECE7] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('ideas')}
                    className="min-h-[36px] text-xs font-semibold uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>{language === 'en' ? 'Read overview' : 'বিস্তারিত পড়ুন'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  {book.orderUrl && (
                    <a
                      href={book.orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A67C37] hover:text-[#141413] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>{language === 'en' ? 'Order' : 'অর্ডার'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </ScrollSection>

      {/* SECTION 7: ASYMMETRIC 12-COL CORRESPONDENCE DIRECTORY */}
      <ScrollSection className="bg-[#F3F2EE] border-t border-[#E8E6E1] py-14 sm:py-24 lg:py-28 content-auto">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-3 sm:space-y-4">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
                {language === 'en' ? 'Correspondence' : 'সরাসরি যোগাযোগ'}
              </div>
              <h2 className="font-display text-3xl sm:text-[42px] font-medium text-[#141413] tracking-[-0.015em] leading-[1.12]">
                {t.home.closingHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#575550] leading-relaxed">
                {t.home.closingSubheading}
              </p>
            </div>

            <StaggerContainer className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {inquiryPathways.map((item, idx) => (
                <StaggerItem key={item.category}>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', item.category)}
                    className="group relative w-full h-full bg-white border border-[#E8E6E1] hover:border-[#A67C37] p-5 sm:p-7 text-left transition-all duration-300 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between space-y-5 sm:space-y-6"
                  >
                    <span
                      className="absolute top-0 inset-x-0 h-[2px] bg-[#A67C37] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#A67C37] font-medium">
                        <span>{language === 'en' ? item.labelEn : item.labelBn}</span>
                        <span className="text-[#6E6C66] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="font-display text-2xl font-medium text-[#141413] group-hover:text-[#A67C37] transition-colors">
                        {language === 'en' ? item.titleEn : item.titleBn}
                      </div>
                      <p className="text-xs text-[#6E6C66] leading-relaxed">
                        {language === 'en' ? item.descEn : item.descBn}
                      </p>
                    </div>

                    <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#141413] inline-flex items-center gap-1.5">
                      <span>{language === 'en' ? 'Inquire' : 'বার্তা পাঠান'}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#A67C37] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </ScrollSection>

      {/* CLEAN THEATER LIGHTBOX MODAL FOR YOUTUBE VIDEO */}
      <AnimatePresence>
        {activeVideoId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Video Player"
            className="fixed inset-0 z-50 bg-[#121211]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveVideoId(null)}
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
                  {activeSong
                    ? language === 'en'
                      ? activeSong.titleEn
                      : activeSong.titleBn
                    : 'YouTube Video'}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideoId(null)}
                  className="p-1.5 text-[#A5A29B] hover:text-[#FAFAF8] cursor-pointer transition-colors"
                  aria-label="Close video player"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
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
