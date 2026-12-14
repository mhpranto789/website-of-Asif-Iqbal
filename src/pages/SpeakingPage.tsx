import React, { useState } from 'react';
import { RoutePath, Language, EnquiryCategory } from '../types';
import { speakingThemes, educationAndService } from '../data/siteContent';
import { contextualPagePhotos } from '../data/programGallery';
import { ProgramPhotoPlate } from '../components/ProgramPhotoPlate';
import { ProgramLightbox } from '../components/ProgramLightbox';
import { ArrowUpRight, ArrowRight, Calendar } from 'lucide-react';
import { ScrollSection, ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';

interface SpeakingPageProps {
  onNavigate: (route: RoutePath, preselectedCategory?: EnquiryCategory) => void;
  onOpenGallery?: (folderId?: string) => void;
  language: Language;
}

export const SpeakingPage: React.FC<SpeakingPageProps> = ({ onNavigate, onOpenGallery, language }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openGallery = (folderId?: string) => {
    if (onOpenGallery) onOpenGallery(folderId);
    else onNavigate('gallery');
  };
  const speakingLightboxPhotos = contextualPagePhotos.speaking.map((p) => ({
    photoId: p.photoId,
    titleEn: p.captionEn,
    titleBn: p.captionBn,
    folderId: p.folderId,
  }));

  return (
    <div className="space-y-14 sm:space-y-20 lg:space-y-28 py-10 sm:py-16 lg:py-22 pb-20 sm:pb-28">
      {/* Editorial Header */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="max-w-3xl space-y-4 sm:space-y-5 pb-8 sm:pb-12 border-b border-[#E8E6E1]">
          <div className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Keynotes & Academic Dialogue' : 'বক্তৃতা ও অ্যাকাডেমিক সম্পৃক্ততা'}
          </div>

          <h1 className="font-display text-[34px] sm:text-5xl lg:text-[60px] font-medium text-[#141413] tracking-[-0.02em] leading-[1.06]">
            {language === 'en' ? 'Speaking Themes & Dialogue' : 'মূল বক্তব্য ও ভাবনার বিনিময়'}
          </h1>

          <p className="text-sm sm:text-lg text-[#575550] leading-relaxed max-w-2xl">
            {language === 'en'
              ? 'Addressing executive leadership summits, university business cohorts, and national youth forums on the intersection of strategic rigor, creative storytelling, and personal resilience.'
              : 'কৌশলগত দূরদর্শিতা, সৃজনশীল নেতৃত্ব এবং মানসিক শক্তির বিকাশ নিয়ে করপোরেট শীর্ষ সম্মেলন ও বিশ্ববিদ্যালয়ের শিক্ষার্থীদের সাথে নিয়মিত মতবিনিময়।'}
          </p>
        </div>
      </ScrollSection>

      {/* PART 1: CORE SPEAKING THEMES */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-7 sm:space-y-10">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-[#E8E6E1]">
          <div className="space-y-1">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#A67C37] font-medium">
              {language === 'en' ? 'Keynote Repertoire' : 'মূল বক্তব্যের তালিকা'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
              {language === 'en' ? 'Proposed Keynote Topics' : 'বক্তৃতার মূল বিষয়সমূহ'}
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.14em] text-[#6E6C66]">
            {language === 'en' ? 'Bespoke Curations' : 'অনুরোধ অনুযায়ী নির্বাচিত'}
          </span>
        </ScrollReveal>

        <StaggerContainer className="divide-y divide-[#E8E6E1] border-y border-[#E8E6E1] bg-white">
          {speakingThemes.map((theme, idx) => (
            <StaggerItem key={theme.id}>
              <div className="p-5 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                <div className="lg:col-span-4 space-y-3">
                  <div className="text-xs tabular-nums uppercase tracking-[0.18em] text-[#A67C37] font-medium">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-2xl sm:text-[28px] font-medium text-[#141413] leading-snug">
                    {language === 'en' ? theme.titleEn : theme.titleBn}
                  </h3>
                  <div className="text-xs text-[#575550] pt-1 leading-relaxed">
                    <span className="font-medium text-[#141413]">
                      {language === 'en' ? 'Ideal Audiences:' : 'উপযুক্ত শ্রোতা:'}
                    </span>{' '}
                    {language === 'en' ? theme.audienceEn : theme.audienceBn}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <p className="text-sm sm:text-[15px] text-[#3B3A37] leading-relaxed">
                    {language === 'en' ? theme.summaryEn : theme.summaryBn}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-[#EFECE7]">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E6C66] block">
                      {language === 'en' ? 'Core Takeaways' : 'মূল শিক্ষণীয় বিষয়'}
                    </span>
                    <ul className="space-y-2 text-xs sm:text-[13px] text-[#575550]">
                      {(language === 'en' ? theme.takeawaysEn : theme.takeawaysBn).map((item, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2.5">
                          <span className="text-[#A67C37] select-none" aria-hidden="true">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end pt-2 lg:pt-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', 'speaking')}
                    className="btn-primary w-full lg:w-auto"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{language === 'en' ? 'Invite for Topic' : 'এই বিষয়ে আমন্ত্রণ'}</span>
                  </button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </ScrollSection>

      {/* PART 1B: FROM THE PODIUM & UNIVERSITY CAMPUSES */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-7 sm:space-y-10">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-5 border-b border-[#E8E6E1]">
          <div className="space-y-1">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#A67C37] font-medium">
              {language === 'en' ? 'On Stage & Campus' : 'মঞ্চ ও বিশ্ববিদ্যালয়ের মুহূর্ত'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
              {language === 'en'
                ? 'Selected Summits & University Sessions'
                : 'জাতীয় সম্মেলন ও বিশ্ববিদ্যালয় সেশনের আলোকচিত্র'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openGallery()}
            className="min-h-[40px] text-xs font-medium uppercase tracking-[0.14em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>{language === 'en' ? 'Full Speaking Gallery' : 'সম্পূর্ণ গ্যালারি দেখুন'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8">
          {contextualPagePhotos.speaking.map((item, idx) => (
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

      {/* PART 2: ACADEMIC & SOCIAL COMMITMENT */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="p-6 sm:p-12 lg:p-16 bg-[#121211] text-[#FAFAF8] border border-[#262522] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <ScrollReveal className="lg:col-span-8 space-y-4 sm:space-y-5">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#C9A461] font-medium block">
              {language === 'en' ? 'Faculty & Public Service' : 'অ্যাকাডেমিক ও সামাজিক অঙ্গীকার'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#FAFAF8] tracking-tight leading-tight">
              {language === 'en' ? 'Teaching, Mentorship & Public Service' : 'শিক্ষকতা, দিকনির্দেশনা ও জনসেবা'}
            </h2>
            <p className="text-sm sm:text-base text-[#D8D5CE] leading-relaxed">
              {language === 'en' ? educationAndService.academicEn : educationAndService.academicBn}
            </p>
            <p className="text-xs sm:text-sm text-[#A5A29B] leading-relaxed pt-3 border-t border-[#262522]">
              {language === 'en' ? educationAndService.humanitarianEn : educationAndService.humanitarianBn}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-4 flex flex-col gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('contact', 'speaking')}
              className="btn-champagne group w-full"
            >
              <span>{language === 'en' ? 'University Lecture Inquiry' : 'বিশ্ববিদ্যালয়ে বক্তৃতা আমন্ত্রণ'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'media')}
              className="btn-ghost-dark w-full"
            >
              {language === 'en' ? 'Press & Media Inquiry' : 'মিডিয়া ও প্রেস যোগাযোগ'}
            </button>
          </ScrollReveal>
        </div>
      </ScrollSection>

      <ProgramLightbox
        photos={speakingLightboxPhotos}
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
