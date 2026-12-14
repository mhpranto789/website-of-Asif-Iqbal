import React, { useState } from 'react';
import { RoutePath, Language, EnquiryCategory } from '../types';
import { translations } from '../data/translations';
import { assetConfig } from '../data/assetConfig';
import { PortraitSlot } from '../components/PortraitSlot';
import { ScrollSection } from '../components/ScrollReveal';
import { calculateReadingTime } from '../utils/readingTime';
import { CareerTreeDiagram } from '../components/CareerTreeDiagram';
import { ProgramPhotoPlate } from '../components/ProgramPhotoPlate';
import { ProgramLightbox } from '../components/ProgramLightbox';
import { contextualPagePhotos } from '../data/programGallery';
import { ArrowRight } from 'lucide-react';

interface StoryChapterData {
  id: string;
  chapterNumber: string;
  chapterNumberBn: string;
  titleEn: string;
  titleBn: string;
  categoryEn: string;
  categoryBn: string;
  paragraphsEn: string[];
  paragraphsBn: string[];
}

interface StoryPageProps {
  onNavigate: (route: RoutePath, preselectedCategory?: EnquiryCategory) => void;
  onOpenGallery?: (folderId?: string) => void;
  language: Language;
}

const storyChapters: StoryChapterData[] = [
  {
    id: 'chapter-1',
    chapterNumber: 'Chapter 01',
    chapterNumberBn: 'অধ্যায় ০১',
    titleEn: 'The Moral Compass and Foundation of Empathy',
    titleBn: 'নৈতিকতার শেকড় ও সহমর্মিতার পাঠ',
    categoryEn: 'Formative Roots',
    categoryBn: 'প্রাথমিক ভিত্তি',
    paragraphsEn: [
      'The foundation of Asif Iqbal’s worldview was forged in a family where values were lived, not merely discussed. Growing up with the living memory of Bangladesh’s 1971 Liberation War—in which his father, a dedicated police officer, joined the struggle as a freedom fighter—he learned that true dignity lies in courage and service to one’s community.',
      'During his student years, Asif committed himself to the Bangladesh Red Crescent Society, organizing blood donation drives and flood relief operations. This early volunteerism was not a pastime; it was an education in empathy. It taught him that institutions exist to serve human beings, and that the ultimate measure of any enterprise is its impact on the most vulnerable.'
    ],
    paragraphsBn: [
      'আসিফ ইকবালের জীবনের দর্শন গড়ে উঠেছিল এমন এক পারিবারিক আবহে, যেখানে মূল্যবোধ কেবল কথার কথা ছিল না, ছিল দৈনন্দিন চর্চার অংশ। ১৯৭১ সালের মহান মুক্তিযুদ্ধে তাঁর বাবা—এক নির্ভীক পুলিশ কর্মকর্তা—সরাসরি অংশ নিয়েছিলেন। বাবার এই আত্মত্যাগ আসিফের মনে দেশপ্রেম, সাহস ও আত্মমর্যাদার এক স্থায়ী ভিত্তি তৈরি করে দেয়।',
      'ছাত্রজীবনেই তিনি জড়িয়ে পড়েন বাংলাদেশ রেড ক্রিসেন্ট সোসাইটির স্বেচ্ছাসেবামূলক কার্যক্রমে। বন্যা ও দুর্যোগে আর্তমানবতার সেবা এবং রক্তদান কর্মসূচির নেতৃত্ব দিতে গিয়ে তিনি উপলব্ধি করেন মানুষের দুর্দশা কতটা গভীর হতে পারে। এই অভিজ্ঞতা থেকেই তাঁর ভেতরে জন্ম নেয় গভীর সহমর্মিতা—যা পরবর্তীকালে তাঁর প্রতিটি করপোরেট ও মানবিক সিদ্ধান্তের মূল চালিকাশক্তি হয়ে ওঠে।'
    ]
  },
  {
    id: 'chapter-2',
    chapterNumber: 'Chapter 02',
    chapterNumberBn: 'অধ্যায় ০২',
    titleEn: 'The Art of Enterprise Turnaround and Ethical Scale',
    titleBn: 'করপোরেট রূপান্তর ও নৈতিক নেতৃত্বের দৃষ্টান্ত',
    categoryEn: 'Corporate Leadership',
    categoryBn: 'প্রাতিষ্ঠানিক নেতৃত্ব',
    paragraphsEn: [
      'After completing his MBA at the Institute of Business Administration (IBA), University of Dhaka, Asif Iqbal embarked on a corporate career that would redefine market dynamics in Bangladesh. Beginning at Unilever, he honed the discipline of rigorous brand strategy, operational excellence, and organizational agility over more than a decade.',
      'His defining corporate achievements came in orchestrating high-stakes corporate turnarounds. At Meghna Group of Industries, City Group, and as CEO of Shwapno, he led complex transformations that revived brand equity, created thousands of direct employment opportunities, and proved that a business could achieve rapid profitability while adhering strictly to ethical standards and fair partnerships.'
    ],
    paragraphsBn: [
      'ঢাকা বিশ্ববিদ্যালয়ের ব্যবসায় প্রশাসন ইনস্টিটিউট (IBA) থেকে এমবিএ সম্পন্ন করে আসিফ ইকবাল করপোরেট জগতে প্রবেশ করেন। বহুজাতিক প্রতিষ্ঠান ইউনিলিভারে তাঁর দীর্ঘ পথচলা তাঁকে শিখিয়েছে কৌশলগত নিখুঁত পরিকল্পনা, বিশ্বমানের কার্যপদ্ধতি ও দলগত ঐক্যের গুরুত্ব।',
      'পরবর্তীতে তিনি মেঘনা গ্রুপ অব ইন্ডাস্ট্রিজ ও সিটি গ্রুপের মতো শীর্ষস্থানীয় দেশীয় কংগ্লোমারেটে রূপান্তরমূলক নেতৃত্ব দেন। এছাড়া দেশের শীর্ষ রিটেইল চেইন ‘স্বপ্ন’-এর প্রধান নির্বাহী (CEO) হিসেবে তিনি প্রতিষ্ঠানটির অভাবনীয় পুনরুজ্জীবন ঘটান। তাঁর নেতৃত্বে হাজার হাজার মানুষের কর্মসংস্থান সৃষ্টি হয় এবং প্রমাণ হয় যে সততা ও মানবিক মূল্যবোধ বজায় রেখেও ব্যবসায়িক শ্রেষ্ঠত্ব অর্জন সম্ভব।'
    ]
  },
  {
    id: 'chapter-3',
    chapterNumber: 'Chapter 03',
    chapterNumberBn: 'অধ্যায় ০৩',
    titleEn: 'Melodies of the Bengali Soul and the Creative Sanctuary',
    titleBn: 'বাংলা গানের সুর ও সৃষ্টিশীলতার আশ্রয়',
    categoryEn: 'Artistic Identity',
    categoryBn: 'শিল্পচেতনা ও সাধনা',
    paragraphsEn: [
      'Behind the intense pace of boardrooms and corporate meetings lived an artist whose words touched millions. Since penning the iconic track "Anonna" in 1988, Asif Iqbal has remained one of Bangladesh’s most celebrated lyricists and composers, crafting timeless melodies sung by legends including Runa Laila, Subir Nandi, James, and Habib Wahid.',
      'For Asif, music is not an escape from reality; it is a sacred space of clarity, emotional truth, and cultural preservation. Through songs celebrating human vulnerability, love, spiritual seeking, and patriotic devotion, his lyrics gave voice to the inner lives of generations of listeners across Bangladesh and the global diaspora.'
    ],
    paragraphsBn: [
      'সারাদিনের কর্মব্যস্ততা ও মিটিংয়ের চাপের পেছনে লুকিয়ে ছিল এক সংবেদনশীল শিল্পীর মন। ১৯৮৮ সালে কালজয়ী গান ‘অনন্যা’ রচনার মধ্য দিয়ে যে সুরের যাত্রা শুরু হয়েছিল, তা আজ চার দশক ধরে সমৃদ্ধ করে চলেছে বাংলা গানের ভুবনকে। রুনা লায়লা, সুবীর নন্দী, নগরবাউল জেমস থেকে শুরু করে হাবিব ওয়াহিদ—দেশের প্রায় সব কিংবদন্তি ও শীর্ষ কণ্ঠশিল্পীর কণ্ঠে তাঁর লেখা গান অমরত্ব পেয়েছে।',
      'আসিফ ইকবালের কাছে সংগীত কেবল বিনোদন নয়; এটি মানবাত্মার সত্য প্রকাশ ও আত্মশুদ্ধির মাধ্যম। প্রেম, বিরহ, আধ্যাত্মিক জিজ্ঞাসা এবং দেশপ্রেমের অনুভূতিকে তিনি যে অনন্য কাব্যে রূপ দিয়েছেন, তা স্পর্শ করেছে কোটি শ্রোতার হৃদয়।'
    ]
  },
  {
    id: 'chapter-4',
    chapterNumber: 'Chapter 04',
    chapterNumberBn: 'অধ্যায় ০৪',
    titleEn: 'Building Beyond Self: Enterprises, Mentorship, and Legacy',
    titleBn: 'বৃহত্তরের কল্যাণে: নতুন উদ্যোগ ও প্রজন্ম বিনির্মাণ',
    categoryEn: 'Lasting Impact',
    categoryBn: 'স্থায়ী অবদান ও ভবিষ্যৎ',
    paragraphsEn: [
      'Driven by the belief that true success must be shared, Asif Iqbal founded multiple pioneering enterprises: Achieve Consulting to guide national businesses through digital and organizational transformation; ACIS to fuse technology with human-centered strategy; Gaanchill Music to protect artists’ intellectual property rights; and ASIX to connect over 900 rural women handloom artisans to global markets.',
      'Whether teaching MBA candidates at IBA, writing books on leadership mindset, or coordinating emergency healthcare supplies during national crises, Asif’s mission remains rooted in a singular principle: leadership is judged not by what you accumulate, but by what you build for the flourishing of others.'
    ],
    paragraphsBn: [
      'করপোরেট সাফল্যের ঊর্ধ্বে উঠে মানুষের স্থায়ী কল্যাণে কিছু করার তাগিদ থেকে তিনি প্রতিষ্ঠা করেন নতুন নতুন উদ্যোগ: কৌশলগত রূপান্তরের জন্য ‘অ্যাচিভ কনসাল্টিং’, প্রযুক্তি ও সৃজনশীলতার মেলবন্ধনে ‘ACIS’, বাংলা গান ও শিল্পীদের অধিকার সুরক্ষায় ‘গানচিল মিউজিক’, এবং ৯০০+ গ্রামীণ নারী কারুশিল্পীর বিশ্বায়নে ‘এসিক্স’।',
      'ঢাকা বিশ্ববিদ্যালয়ের আইবিএ-র শ্রেণিকক্ষে পাঠদান হোক কিংবা করোনা মহামারির সময় জরুরি চিকিৎসা সহায়তা প্রদান—আসিফ ইকবালের বিশ্বাস অবিচল: অন্যের জন্য কিছু করতে পারার মাঝেই নেতৃত্বের আসল সার্থকতা।'
    ]
  }
];

export const StoryPage: React.FC<StoryPageProps> = ({ onNavigate, onOpenGallery, language }) => {
  const [activeTab, setActiveTab] = useState<'narrative' | 'architecture'>('narrative');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const t = translations[language];
  const openGallery = (folderId?: string) => {
    if (onOpenGallery) onOpenGallery(folderId);
    else onNavigate('gallery');
  };
  const storyLightboxPhotos = contextualPagePhotos.story.map((p) => ({
    photoId: p.photoId,
    titleEn: p.captionEn,
    titleBn: p.captionBn,
    folderId: p.folderId,
  }));

  const fullStoryText = storyChapters
    .map((ch) => (language === 'en' ? ch.paragraphsEn : ch.paragraphsBn).join(' '))
    .join(' ');
  const totalStats = calculateReadingTime(fullStoryText, language);

  return (
    <div className="bg-[#FAFAF8] text-[#141413] py-10 sm:py-16 lg:py-22 pb-20 sm:pb-28 space-y-12 sm:space-y-16">
      {/* Editorial Monograph Header */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-7 sm:space-y-9">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#6E6C66] font-medium">
            <span className="text-[#A67C37]">
              {language === 'en' ? 'Biographical Archive' : 'জীবন ও কর্মের ইতিহাস'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{totalStats.text}</span>
            <span aria-hidden="true">·</span>
            <span>
              {language === 'en'
                ? `4 Chapters (${totalStats.wordCountText})`
                : `৪টি অধ্যায় (${totalStats.wordCountText})`}
            </span>
          </div>

          <h1 className="font-display text-[34px] sm:text-5xl lg:text-[60px] font-medium text-[#141413] leading-[1.06] tracking-[-0.02em]">
            {language === 'en' ? 'The Journey of a Polymath Builder' : 'এক নির্মাতার জীবনগাথা'}
          </h1>

          <p className="font-editorial italic text-lg sm:text-2xl text-[#575550]">
            “{t.brand.brandLine}”
          </p>

          <p className="text-sm sm:text-base text-[#575550] leading-relaxed">
            {language === 'en'
              ? 'A journey bridging corporate boardrooms, creative studios, university lecture halls, and rural handloom clusters. Grounded in ethical conviction, cultural wisdom, and enduring public service.'
              : 'করপোরেট বোর্ডরুম, সুরের স্টুডিও, বিশ্ববিদ্যালয়ের শ্রেণিকক্ষ এবং গ্রামীণ তাঁতপল্লী—সবকিছুকে এক সূত্রে গেঁথে চলা এক জীবনের গল্প। বাঙালির সাংস্কৃতিক শেকড় ও নৈতিক মূল্যবোধে গড়া পথচলা।'}
          </p>
        </div>

        {/* Hairline View Tabs */}
        <div className="flex items-center gap-6 sm:gap-7 border-b border-[#E8E6E1] overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('narrative')}
            className={`relative min-h-[44px] flex items-center pb-2 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'narrative'
                ? 'text-[#141413] font-semibold'
                : 'text-[#6E6C66] hover:text-[#141413]'
            }`}
          >
            {language === 'en' ? 'Biographical Narrative' : 'জীবনগাথা'}
            {activeTab === 'narrative' && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#A67C37]" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('architecture')}
            className={`relative min-h-[44px] flex items-center pb-2 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'architecture'
                ? 'text-[#141413] font-semibold'
                : 'text-[#6E6C66] hover:text-[#141413]'
            }`}
          >
            {language === 'en' ? 'Career Architecture (মহীরূহ)' : 'কর্মযাত্রার মহীরূহ'}
            {activeTab === 'architecture' && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#A67C37]" />
            )}
          </button>
        </div>
      </ScrollSection>

      {/* VIEW 1: LONG-FORM MONOGRAPH */}
      {activeTab === 'narrative' && (
        <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Reading Column */}
            <div className="lg:col-span-8 space-y-10 sm:space-y-12">
              {storyChapters.map((chapter, idx) => {
                const chapterText = (language === 'en' ? chapter.paragraphsEn : chapter.paragraphsBn).join(' ');
                const chapterStats = calculateReadingTime(chapterText, language);

                return (
                  <article
                    key={chapter.id}
                    className="space-y-4 sm:space-y-5 pb-10 sm:pb-12 border-b border-[#E8E6E1] last:border-b-0"
                  >
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6E6C66] uppercase tracking-[0.16em]">
                      <span className="text-[#A67C37] font-semibold">
                        {language === 'en' ? chapter.chapterNumber : chapter.chapterNumberBn}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{chapterStats.text}</span>
                    </div>

                    <h2 className="font-display text-[26px] sm:text-[34px] font-medium text-[#141413] leading-snug">
                      {language === 'en' ? chapter.titleEn : chapter.titleBn}
                    </h2>

                    <div className="text-[15px] sm:text-base text-[#3B3A37] leading-[1.82] space-y-4 max-w-prose">
                      {(language === 'en' ? chapter.paragraphsEn : chapter.paragraphsBn).map((p, pIdx) => (
                        <p
                          key={pIdx}
                          className={
                            idx === 0 && pIdx === 0 && language === 'en'
                              ? 'first-letter:font-display first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#141413]'
                              : ''
                          }
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Editorial Sidebar */}
            <aside className="lg:col-span-4 space-y-6 sm:space-y-8">
              <PortraitSlot
                photoUrl={assetConfig.secondaryPortraitUrl || '/images/asif-hero-poster.jpg'}
                altText={language === 'en' ? 'Asif Iqbal – Editorial Portrait' : 'আসিফ ইকবাল'}
                className="w-full"
                language={language}
                variant="editorial"
              />

              <div className="p-5 sm:p-8 bg-white border border-[#E8E6E1] space-y-5 sm:space-y-6">
                <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#A67C37] border-b border-[#EFECE7] pb-3.5">
                  {language === 'en' ? 'Chronological Eras' : 'জীবনের মাইলফলক'}
                </h3>

                <ol className="space-y-5 text-xs">
                  {[
                    {
                      era: '1971 & Youth',
                      titleEn: 'Moral Anchor & Red Crescent Service',
                      titleBn: 'বাবার মুক্তিযুদ্ধ ও রেড ক্রিসেন্টে স্বেচ্ছাসেবা',
                    },
                    {
                      era: '1988',
                      titleEn: 'Songwriting Debut with “Anonna”',
                      titleBn: '‘অনন্যা’ গানের মধ্য দিয়ে সংগীত ভুবনে অভিষেক',
                    },
                    {
                      era: '1995 — 2020s',
                      titleEn: 'Unilever, Meghna, Shwapno & City Group',
                      titleBn: 'ইউনিলিভার, মেঘনা, স্বপ্ন ও সিটি গ্রুপের রূপান্তর',
                    },
                    {
                      era: 'Present',
                      titleEn: 'Achieve, Gaanchill, ASIX & IBA Mentorship',
                      titleBn: 'অ্যাচিভ, গানচিল, এসিক্স ও শিক্ষকতা',
                    },
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="pb-4 border-b border-[#EFECE7] last:border-b-0 last:pb-0 space-y-1"
                    >
                      <div className="text-[11px] uppercase tracking-[0.14em] text-[#A67C37] tabular-nums">
                        {item.era}
                      </div>
                      <div className="text-sm font-medium text-[#141413] leading-snug">
                        {language === 'en' ? item.titleEn : item.titleBn}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </ScrollSection>
      )}

      {/* VIEW 2: CAREER ARCHITECTURE */}
      {activeTab === 'architecture' && (
        <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <CareerTreeDiagram language={language} onNavigate={onNavigate} />
        </ScrollSection>
      )}

      {/* CONTEXTUAL DOCUMENTARY PLATES: CLASSROOM, DEBATE & COMMUNITY */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-4 sm:pt-8 space-y-7 sm:space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-5 sm:pb-6 border-b border-[#E8E6E1]">
          <div className="space-y-1.5">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
              {language === 'en' ? 'Documentary Plates' : 'জীবনের প্রামাণ্য আলোকচিত্র'}
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
              {language === 'en'
                ? 'In Classrooms, Debate Halls & Community Service'
                : 'শ্রেণিকক্ষ, বিতর্ক মঞ্চ ও সামাজিক অঙ্গনে'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openGallery()}
            className="min-h-[40px] text-xs font-medium uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>{language === 'en' ? 'Open Full Archive' : 'সম্পূর্ণ গ্যালারি দেখুন'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-8">
          {contextualPagePhotos.story.map((item, idx) => (
            <ProgramPhotoPlate
              key={item.photoId}
              photoId={item.photoId}
              captionEn={item.captionEn}
              captionBn={item.captionBn}
              figureNumber={`Fig. 0${idx + 1}`}
              language={language}
              onInspect={() => setLightboxIndex(idx)}
              onOpenAlbum={() => openGallery(item.folderId)}
            />
          ))}
        </div>
      </ScrollSection>

      <ProgramLightbox
        photos={storyLightboxPhotos}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        language={language}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
        onOpenFolder={(folderId) => openGallery(folderId)}
      />
    </div>
  );
};
