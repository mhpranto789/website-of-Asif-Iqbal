import React, { useState } from 'react';
import { Language, RoutePath } from '../types';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AnimatedCounter } from './AnimatedCounter';
import { getDrivePhotoUrl } from '../data/programGallery';

interface PolymathMatrixProps {
  language: Language;
  onNavigate: (route: RoutePath) => void;
  onOpenGallery?: (folderId?: string) => void;
}

export const PolymathMatrix: React.FC<PolymathMatrixProps> = ({
  language,
  onNavigate,
  onOpenGallery,
}) => {
  const [activeTab, setActiveTab] = useState<'enterprise' | 'culture' | 'craft' | 'education'>('enterprise');

  const pillars = [
    {
      id: 'enterprise' as const,
      index: '01',
      titleEn: 'Enterprise & Turnaround',
      titleBn: 'করপোরেট রূপান্তর ও নেতৃত্ব',
      taglineEn: 'Turning Strategy into Operational Victory',
      taglineBn: 'কৌশলগত অন্তর্দৃষ্টি ও নিখুঁত বাস্তবায়ন',
      statNumber: 30,
      statSuffix: '+',
      statLabelEn: 'Years in Top Executive Leadership',
      statLabelBn: 'শীর্ষ নির্বাহী নেতৃত্বের অভিজ্ঞতা (বছর)',
      ventureEn: 'Achieve Consulting & ACIS',
      ventureBn: 'অ্যাচিভ কনসাল্টিং ও এসিআইএস',
      photoId: '1dYNlSFqoccljSceywEFUn3_BlZM1JIXN',
      photoCaptionEn: 'Achieve Consulting · Executive Kickoff',
      photoCaptionBn: 'অ্যাচিভ কনসাল্টিং · নির্বাহী কর্মশালা',
      folderId: 'achieve-consulting',
      highlightsEn: [
        'Proprietary four-pillar transformation framework tested across FMCG giants and conglomerates',
        'Executive mental skill development through AIM (Achieve Ignite Mentoring)',
        'Directly spearheaded business turnaround at Meghna Group of Industries and City Group',
      ],
      highlightsBn: [
        'এফএমসিজি ও বৃহৎ শিল্পগ্রুপে সফলভাবে প্রয়োগকৃত রূপান্তর কৌশল',
        'এইম (AIM)-এর মাধ্যমে শীর্ষ কর্মকর্তাদের মানসিক ও কৌশলগত দক্ষতা বৃদ্ধি',
        'মেঘনা গ্রুপ অব ইন্ডাস্ট্রিজ ও সিটি গ্রুপের রূপান্তরে সরাসরি নেতৃত্ব',
      ],
      ctaRoute: 'work' as RoutePath,
      ctaTextEn: 'Explore Enterprise Ventures',
      ctaTextBn: 'উদ্যোগ ও রূপান্তর দেখুন',
    },
    {
      id: 'culture' as const,
      index: '02',
      titleEn: 'Songwriting & Gaanchill',
      titleBn: 'গীতিকবিতা ও সংস্কৃতি',
      taglineEn: '42+ Years of Poetic Craftsmanship',
      taglineBn: 'চার দশকেরও বেশি সময় ধরে আধুনিক গানের রূপরেখা',
      statNumber: 1000,
      statSuffix: '+',
      statLabelEn: 'Recorded Lyric Compositions',
      statLabelBn: 'রেকর্ডকৃত কালজয়ী আধুনিক গান',
      ventureEn: 'Gaanchill Music',
      ventureBn: 'গানচিল মিউজিক',
      photoId: '1Gqp44NJGhwIe3RmCbSDajd4a1KUBj1am',
      photoCaptionEn: 'Behind the Brand · Storytelling & Creative Identity',
      photoCaptionBn: 'বিহাইন্ড দ্য ব্র্যান্ড · গল্প ও সৃজনশীলতা',
      folderId: 'uap-behind-the-brand',
      highlightsEn: [
        'Penned iconic classics including “Anonna” (1988) and multi-generational Bengali anthems',
        'Founded Gaanchill Music, discovering and launching breakthrough Bangladeshi musical talent',
        'Strictly credited as lyricist, championing intellectual property rights and lyrical depth',
      ],
      highlightsBn: [
        'আইয়ুব বাচ্চুর ‘অনন্যা’ (১৯৮৮) থেকে শুরু করে অসংখ্য জনপ্রিয় গানের গীতিকার',
        'গানচিল মিউজিকের মাধ্যমে নতুন প্রজন্মের অসাধারণ সংগীত প্রতিভা অন্বেষণ ও বিকাশ',
        'বাংলা গানের সমৃদ্ধ সাহিত্যমান ও শিল্পীস্বত্ব সুরক্ষায় অবিচল ভূমিকা',
      ],
      ctaRoute: 'music' as RoutePath,
      ctaTextEn: 'Discover Song Archive',
      ctaTextBn: 'সংগীত ক্যাটালগ দেখুন',
    },
    {
      id: 'craft' as const,
      index: '03',
      titleEn: 'Artisan Heritage & ASIX',
      titleBn: 'দেশীয় কারুশিল্প ও জীবিকায়ন',
      taglineEn: 'Empowering 900+ Rural Women Artisans',
      taglineBn: '৯০০+ গ্রামীণ নারীর টেকসই জীবিকা',
      statNumber: 20,
      statSuffix: '+',
      statLabelEn: 'Export Destination Countries',
      statLabelBn: 'রপ্তানিকৃত আন্তর্জাতিক দেশ',
      ventureEn: 'ASIX Bangladesh',
      ventureBn: 'এসিক্স (ASIX)',
      photoId: '15_VPnsKenv3Zs5qo-qt2fPVsGvKebpWP',
      photoCaptionEn: 'As Sunnah Foundation · Community & Ethical Impact',
      photoCaptionBn: 'আস-সুন্নাহ ফাউন্ডেশন · মানবিক ও নৈতিক উদ্যোগ',
      folderId: 'as-sunnah-foundation',
      highlightsEn: [
        'Co-founded ASIX to bridge indigenous Bangladeshi handloom craft with global lifestyle buyers',
        'Fair-trade social enterprise providing dignified economic independence to rural craftswomen',
        'Preserving endangered natural dyeing, Jamdani, and traditional weaving techniques',
      ],
      highlightsBn: [
        'বাংলার লোকজ তাঁত ও কারুশিল্পকে বিশ্ববাজারে তুলে ধরতে এসিক্স-এর প্রতিষ্ঠা',
        'ন্যায্য মজুরি ও টেকসই জীবিকার মাধ্যমে প্রান্তিক নারী শিল্পীদের অর্থনৈতিক ক্ষমতায়ন',
        'ঐতিহ্যবাহী জামদানি ও দেশীয় সুতা প্রক্রিয়াজাতকরণের ঐতিহ্য সংরক্ষণ',
      ],
      ctaRoute: 'work' as RoutePath,
      ctaTextEn: 'Explore ASIX Social Enterprise',
      ctaTextBn: 'এসিক্স উদ্যোগের বিস্তারিত',
    },
    {
      id: 'education' as const,
      index: '04',
      titleEn: 'Education & Mentorship',
      titleBn: 'শিক্ষা ও তরুণ নেতৃত্ব',
      taglineEn: 'Shaping Tomorrow’s Visionary Builders',
      taglineBn: 'আগামীর নেতৃত্ব ও সমাজ বিনির্মাণ',
      statNumber: 15,
      statSuffix: '+',
      statLabelEn: 'Years Adjunct Faculty at IBA, University of Dhaka',
      statLabelBn: 'আইবিএ ঢাকা বিশ্ববিদ্যালয়ে শিক্ষকতা (বছর)',
      ventureEn: 'IBA University of Dhaka & Drishty',
      ventureBn: 'আইবিএ ও দৃষ্টি চট্টগ্রাম',
      photoId: '1SUE0xxrXwfq5vJTi2CIMlGmzRyne5_nC',
      photoCaptionEn: 'University of Dhaka · Classroom Dialogue',
      photoCaptionBn: 'ঢাকা বিশ্ববিদ্যালয় · শ্রেণিকক্ষে পাঠদান',
      folderId: 'du-class',
      highlightsEn: [
        'Adjunct faculty member at the Institute of Business Administration (IBA), University of Dhaka',
        'President of Drishty Chittagong, pioneering youth debate, public speaking, and ideation',
        'Author of career mentorship books and transformation guides grounded in practice',
      ],
      highlightsBn: [
        'আইবিএ, ঢাকা বিশ্ববিদ্যালয়ে দীর্ঘ দেড় দশক ধরে নিয়মিত পাঠদান ও মেন্টরিং',
        'দৃষ্টি চট্টগ্রামের সভাপতি হিসেবে তরুণদের বিতর্ক, উপস্থাপনা ও মেধা বিকাশের নেতৃত্ব',
        'লক্ষ্যনিষ্ঠ জীবন ও প্রাতিষ্ঠানিক রূপান্তর বিষয়ক জনপ্রিয় গ্রন্থের প্রণেতা',
      ],
      ctaRoute: 'ideas' as RoutePath,
      ctaTextEn: 'Read Books & Frameworks',
      ctaTextBn: 'বই ও চিন্তন রূপরেখা দেখুন',
    },
  ];

  const currentPillar = pillars.find((p) => p.id === activeTab)!;

  return (
    <div className="bg-white border border-[#E8E6E1] overflow-hidden">
      {/* Editorial Hairline Tab Strip with Gliding Gold Indicator */}
      <div
        role="tablist"
        aria-label="Four Pillars of Practice"
        className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#E8E6E1]"
      >
        {pillars.map((pillar, idx) => {
          const isActive = activeTab === pillar.id;
          return (
            <button
              key={pillar.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(pillar.id)}
              className={`relative px-4 py-4 sm:px-6 sm:py-5 text-left transition-colors cursor-pointer min-h-[72px] ${
                idx % 2 === 1 ? 'border-l border-[#E8E6E1]' : ''
              } ${idx >= 2 ? 'border-t border-[#E8E6E1] lg:border-t-0 lg:border-l' : ''} ${
                isActive
                  ? 'bg-[#FAFAF8] text-[#141413]'
                  : 'bg-white text-[#6E6C66] hover:bg-[#FAFAF8]/70 hover:text-[#141413]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#A67C37] font-medium tabular-nums">
                  {pillar.index}
                </span>
                <span
                  className={`text-[11px] tabular-nums transition-opacity ${
                    isActive ? 'opacity-90 text-[#141413]' : 'opacity-45'
                  }`}
                >
                  {pillar.statNumber}
                  {pillar.statSuffix}
                </span>
              </div>
              <div className="mt-1.5 text-[13px] sm:text-sm font-medium leading-snug">
                {language === 'en' ? pillar.titleEn : pillar.titleBn}
              </div>
              {isActive && (
                <motion.span
                  layoutId="polymath-tab-brass-rule"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#A67C37]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Animated Active Pillar Content Plate */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPillar.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Narrative Column */}
          <div className="lg:col-span-7 p-5 sm:p-10 lg:p-14 flex flex-col justify-between space-y-6 sm:space-y-8">
            <div className="space-y-5 sm:space-y-6">
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-[0.16em] text-[#A67C37] font-medium">
                  {language === 'en' ? currentPillar.ventureEn : currentPillar.ventureBn}
                </div>
                <h3 className="font-display text-2xl sm:text-4xl text-[#141413] font-medium leading-[1.12] tracking-[-0.015em]">
                  {language === 'en' ? currentPillar.taglineEn : currentPillar.taglineBn}
                </h3>
              </div>

              <ul className="space-y-3.5 sm:space-y-4 pt-1">
                {(language === 'en' ? currentPillar.highlightsEn : currentPillar.highlightsBn).map(
                  (item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-start gap-3 sm:gap-3.5 text-sm sm:text-[15px] text-[#3B3A37] leading-relaxed"
                    >
                      <span
                        className="w-3 h-px bg-[#A67C37] mt-3 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </motion.li>
                  )
                )}
              </ul>
            </div>

            <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 sm:gap-5 border-t border-[#EFECE7]">
              <button
                onClick={() => onNavigate(currentPillar.ctaRoute)}
                className="btn-primary group w-full sm:w-auto"
              >
                <span>{language === 'en' ? currentPillar.ctaTextEn : currentPillar.ctaTextBn}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>

              {currentPillar.id === 'enterprise' && (
                <a
                  href="https://www.achieveconsultingbd.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium uppercase tracking-[0.1em] text-[#6E6C66] hover:text-[#A67C37] inline-flex items-center gap-1 underline underline-offset-4 decoration-[#DCD9D2] hover:decoration-[#A67C37] transition-colors"
                >
                  <span>{language === 'en' ? 'Achieve Consulting' : 'অ্যাচিভ কনসাল্টিং'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {currentPillar.id === 'culture' && (
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="https://open.spotify.com/track/6j1FTv81yFdARO7LQPfwsj?si=11dedbc2f7fb4051"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium uppercase tracking-[0.1em] text-[#6E6C66] hover:text-[#A67C37] inline-flex items-center gap-1 underline underline-offset-4 decoration-[#DCD9D2] hover:decoration-[#A67C37] transition-colors"
                  >
                    <span>Spotify · Anonna</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://youtu.be/KUff03C8Ki0?si=gaXZ6MDOQuWoQb0O"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium uppercase tracking-[0.1em] text-[#6E6C66] hover:text-[#A67C37] inline-flex items-center gap-1 underline underline-offset-4 decoration-[#DCD9D2] hover:decoration-[#A67C37] transition-colors"
                  >
                    <span>YouTube · Priyotoma</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Documentary Visual + Archival Metric Plate */}
          <div className="lg:col-span-5 bg-[#121211] text-white border-t lg:border-t-0 lg:border-l border-[#E8E6E1] relative overflow-hidden flex flex-col justify-between min-h-[290px] sm:min-h-[360px] group">
            <img
              src={getDrivePhotoUrl(currentPillar.photoId, 1000)}
              alt={language === 'en' ? currentPillar.photoCaptionEn : currentPillar.photoCaptionBn}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-top opacity-72 group-hover:scale-[1.04] transition-transform duration-700"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#121211]/95 via-[#121211]/45 to-[#121211]/25"
              aria-hidden="true"
            />

            <div className="relative z-10 p-5 sm:p-9 flex items-center justify-between gap-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C9A461] font-medium">
                {language === 'en' ? 'Record of Practice' : 'প্রমাণিত প্রভাব'}
              </span>
              {onOpenGallery && (
                <button
                  type="button"
                  onClick={() => onOpenGallery(currentPillar.folderId)}
                  className="text-[11px] uppercase tracking-[0.14em] text-[#EAE8E3] hover:text-[#C9A461] inline-flex items-center gap-1 cursor-pointer transition-colors py-1"
                >
                  <span>{language === 'en' ? 'View Work' : 'কাজ দেখুন'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative z-10 p-5 sm:p-9 space-y-3 sm:space-y-4">
              <div>
                <div className="font-display text-5xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.02em] text-[#FAFAF8] tabular-nums leading-none">
                  <AnimatedCounter
                    value={currentPillar.statNumber}
                    suffix={currentPillar.statSuffix}
                  />
                </div>
                <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#EAE8E3] font-medium max-w-xs leading-snug">
                  {language === 'en' ? currentPillar.statLabelEn : currentPillar.statLabelBn}
                </p>
              </div>

              <div className="pt-3 border-t border-white/15 text-xs font-editorial italic text-[#D8D5CE]">
                {language === 'en' ? currentPillar.photoCaptionEn : currentPillar.photoCaptionBn}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
