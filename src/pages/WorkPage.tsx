import React, { useState } from 'react';
import { RoutePath, Language, EnquiryCategory } from '../types';
import { fourVentures, careerMilestones } from '../data/siteContent';
import { contextualPagePhotos } from '../data/programGallery';
import { ProgramPhotoPlate } from '../components/ProgramPhotoPlate';
import { ProgramLightbox } from '../components/ProgramLightbox';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { ScrollSection } from '../components/ScrollReveal';
import { CorporateImpactInfographic } from '../components/CorporateImpactInfographic';

interface WorkPageProps {
  onNavigate: (route: RoutePath, preselectedCategory?: EnquiryCategory) => void;
  onOpenGallery?: (folderId?: string) => void;
  language: Language;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate, onOpenGallery, language }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openGallery = (folderId?: string) => {
    if (onOpenGallery) onOpenGallery(folderId);
    else onNavigate('gallery');
  };
  const workLightboxPhotos = contextualPagePhotos.work.map((p) => ({
    photoId: p.photoId,
    titleEn: p.captionEn,
    titleBn: p.captionBn,
    folderId: p.folderId,
  }));

  return (
    <div className="bg-[#FAFAF8] text-[#141413] py-10 sm:py-16 lg:py-22 pb-20 sm:pb-28 space-y-16 sm:space-y-24">
      {/* Header */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Enterprise & Leadership' : 'উদ্যোগ ও করপোরেট নেতৃত্ব'}
          </div>

          <h1 className="font-display text-[34px] sm:text-5xl lg:text-[60px] font-medium text-[#141413] leading-[1.06] tracking-[-0.02em]">
            {language === 'en' ? 'Ventures & Corporate Transformation' : 'উদ্যোগসমূহ ও বাণিজ্যিক রূপান্তর'}
          </h1>

          <p className="text-sm sm:text-base text-[#575550] leading-relaxed">
            {language === 'en'
              ? 'Delineating active entrepreneurial ventures founded and co-founded by Asif Iqbal from three decades of executive corporate turnaround leadership across twelve industry verticals.'
              : 'আসিফ ইকবালের প্রতিষ্ঠিত ও পরিচালিত চারটি প্রাতিষ্ঠানিক উদ্যোগ এবং তিন দশকের শীর্ষ করপোরেট নেতৃত্বের বাস্তব অভিজ্ঞতার চালচিত্র।'}
          </p>
        </div>
      </ScrollSection>

      {/* PART 1: THE FOUR ACTIVE VENTURES */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">
        <div className="border-b border-[#E8E6E1] pb-5 sm:pb-6 space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Part I' : 'প্রথম অংশ'}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
            {language === 'en' ? 'Active Entrepreneurial Ventures' : 'সক্রিয় প্রাতিষ্ঠানিক উদ্যোগসমূহ'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {fourVentures.map((venture) => (
            <article
              key={venture.id}
              className="p-5 sm:p-10 bg-white border border-[#E8E6E1] hover:border-[#A67C37]/70 flex flex-col justify-between space-y-6 sm:space-y-8 transition-colors"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#6E6C66] font-medium">
                    {language === 'en' ? venture.relationshipEn : venture.relationshipBn}
                  </span>
                  {venture.officialUrl && (
                    <a
                      href={venture.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#A67C37] hover:text-[#141413] font-medium transition-colors"
                    >
                      <span>
                        {venture.officialUrl.includes('youtube.com')
                          ? language === 'en'
                            ? 'YouTube'
                            : 'ইউটিউব'
                          : language === 'en'
                          ? 'Website'
                          : 'ওয়েবসাইট'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-3xl font-medium text-[#141413]">
                    {language === 'en' ? venture.name : venture.nameBn}
                  </h3>
                  <p className="text-xs font-medium text-[#A67C37]">
                    {language === 'en' ? venture.taglineEn : venture.taglineBn}
                  </p>
                </div>

                <p className="text-sm text-[#575550] leading-relaxed">
                  {language === 'en' ? venture.descriptionEn : venture.descriptionBn}
                </p>

                <div className="pt-5 border-t border-[#EFECE7] space-y-1.5">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#141413]">
                    {language === 'en' ? 'Operating Philosophy' : 'পরিচালনা দর্শন'}
                  </div>
                  <p className="text-xs sm:text-sm text-[#575550] leading-relaxed">
                    {language === 'en' ? venture.operatingModelEn : venture.operatingModelBn}
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E6C66]">
                    {language === 'en' ? 'Core Capabilities' : 'মূল কার্যক্রম'}
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#3B3A37]">
                    {(language === 'en' ? venture.keyHighlightsEn : venture.keyHighlightsBn).map((h, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-2.5 h-px bg-[#A67C37] mt-2.5 shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 sm:pt-6 border-t border-[#EFECE7] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', venture.enquiryType)}
                  className="btn-primary group w-full sm:w-auto"
                >
                  <span>{language === 'en' ? 'Inquire / Collaborate' : 'পরামর্শ / যোগাযোগ'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </ScrollSection>

      {/* FIELD PRACTICE: CORPORATE WORKSHOPS & CONSULTING PHOTOGRAPHY */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-7 sm:space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-5 sm:pb-6 border-b border-[#E8E6E1]">
          <div className="space-y-1.5">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#A67C37] font-medium">
              {language === 'en' ? 'In Practice · Workshops & Kickoffs' : 'বাস্তব কর্মশালা ও প্রশিক্ষণ'}
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
              {language === 'en'
                ? 'Executive Transformation in Action'
                : 'করপোরেট রূপান্তর ও নেতৃত্ব কর্মশালা'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openGallery('achieve-consulting')}
            className="min-h-[40px] text-xs font-medium uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>{language === 'en' ? 'Explore Consulting Works' : 'কর্মশালার সব ছবি দেখুন'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-7">
          {contextualPagePhotos.work.map((item, idx) => (
            <ProgramPhotoPlate
              key={item.photoId}
              photoId={item.photoId}
              captionEn={item.captionEn}
              captionBn={item.captionBn}
              figureNumber={`0${idx + 1}`}
              width={640}
              language={language}
              onInspect={() => setLightboxIndex(idx)}
              onOpenAlbum={() => openGallery(item.folderId)}
            />
          ))}
        </div>
      </ScrollSection>

      {/* PART 2: CORPORATE LEADERSHIP RECORD */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">
        <div className="border-b border-[#E8E6E1] pb-5 sm:pb-6 space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Part II' : 'দ্বিতীয় অংশ'}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
            {language === 'en' ? 'Corporate Leadership Record' : 'করপোরেট নেতৃত্বের বাস্তব অভিজ্ঞতা'}
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6C66] pt-1">
            {language === 'en'
              ? 'Documented context, executive contribution, and historical outcomes across selected organisations.'
              : 'প্রতিষ্ঠানের প্রেক্ষাপট, নেতৃত্বমূলক ভূমিকা এবং বাস্তব ফলাফল সংক্রান্ত ঐতিহাসিক তথ্য।'}
          </p>
        </div>

        <CorporateImpactInfographic language={language} />

        <div className="space-y-5 sm:space-y-7">
          {careerMilestones.map((milestone) => (
            <article
              key={milestone.id}
              className="p-5 sm:p-10 bg-white border border-[#E8E6E1] space-y-5 sm:space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#EFECE7] pb-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-[28px] font-medium text-[#141413]">
                    {language === 'en' ? milestone.organisation : milestone.organisationBn}
                  </h3>
                  <div className="text-xs text-[#A67C37] font-medium pt-1">
                    {language === 'en' ? milestone.periodOrRoleEn : milestone.periodOrRoleBn}
                  </div>
                </div>

                {milestone.isHistoricalNote && (
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#6E6C66]">
                    {language === 'en' ? 'Historical Record' : 'ঐতিহাসিক মাইলফলক'}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-sm">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E6C66]">
                    {language === 'en' ? 'Market Context' : 'বাজার প্রেক্ষাপট'}
                  </div>
                  <p className="text-[#575550] text-xs sm:text-sm leading-relaxed">
                    {language === 'en' ? milestone.contextEn : milestone.contextBn}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#141413]">
                    {language === 'en' ? 'Executive Contribution' : 'নেতৃত্ব ও ভূমিকা'}
                  </div>
                  <p className="text-[#3B3A37] text-xs sm:text-sm leading-relaxed">
                    {language === 'en' ? milestone.contributionEn : milestone.contributionBn}
                  </p>
                </div>

                <div className="space-y-1.5 p-4 sm:p-5 bg-[#F3F2EE]">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A67C37]">
                    {language === 'en' ? 'Reported Outcome' : 'অর্জিত ফলাফল'}
                  </div>
                  <p className="font-display text-lg font-medium text-[#141413] leading-snug">
                    {language === 'en' ? milestone.reportedOutcomeEn : milestone.reportedOutcomeBn}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </ScrollSection>

      {/* EDITORIAL TRANSPARENCY NOTICE */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="p-5 sm:p-7 bg-[#F3F2EE] border border-[#E8E6E1] text-xs text-[#575550] space-y-2">
          <div className="font-medium text-[#141413] uppercase tracking-[0.16em]">
            {language === 'en' ? 'Editorial Note' : 'সম্পাদকীয় বিজ্ঞপ্তি'}
          </div>
          <p className="leading-relaxed max-w-4xl">
            {language === 'en'
              ? 'Corporate achievements and revenue milestones presented here reflect historical executive records sourced from February 2026 documentation and distinguish executive leadership roles from institutional ownership.'
              : 'এই পৃষ্ঠায় উল্লেখিত করপোরেট সাফল্য ও রাজস্ব প্রবৃদ্ধির পরিসংখ্যান ফেব্রুয়ারি ২০২৬-এর তথ্যের ভিত্তিতে পরিবেশিত এবং শীর্ষ নেতৃত্বমূলক ভূমিকার সাথে প্রাতিষ্ঠানিক মালিকানার পার্থক্য বজায় রাখা হয়েছে।'}
          </p>
        </div>
      </ScrollSection>

      <ProgramLightbox
        photos={workLightboxPhotos}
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
