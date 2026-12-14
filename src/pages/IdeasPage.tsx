import React from 'react';
import { RoutePath, Language, EnquiryCategory } from '../types';
import { publishedBooks, strategicPillars, aimFrameworks } from '../data/siteContent';
import { InteractiveFramework } from '../components/InteractiveFramework';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ScrollSection } from '../components/ScrollReveal';

interface IdeasPageProps {
  onNavigate: (route: RoutePath, preselectedCategory?: EnquiryCategory) => void;
  language: Language;
}

export const IdeasPage: React.FC<IdeasPageProps> = ({ onNavigate, language }) => {
  const publishedWorks = publishedBooks.filter((b) => b.type === 'published');

  return (
    <div className="bg-[#FAFAF8] text-[#141413] py-10 sm:py-14 lg:py-20 pb-20 sm:pb-28 space-y-16 sm:space-y-24">
      {/* Header */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="max-w-3xl space-y-4 sm:space-y-5">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Intellectual Architecture' : 'বুদ্ধিবৃত্তিক চিন্তন ও দর্শন'}
          </div>

          <h1 className="font-display text-[34px] sm:text-5xl lg:text-[56px] font-medium text-[#141413] leading-[1.08] tracking-[-0.02em]">
            {language === 'en' ? 'Books, Strategic Pillars & Models' : 'বই, কৌশলগত স্তম্ভ ও চিন্তার রূপরেখা'}
          </h1>

          <p className="text-sm sm:text-base text-[#575550] leading-relaxed">
            {language === 'en'
              ? 'Published books on focus and decision-making, core transformation pillars, executive mentoring frameworks, and the contemplative manuscript model “সাফল্যের পথ নক্সা”.'
              : 'মানসিক দক্ষতার উন্নয়ন ও সিদ্ধান্ত গ্রহণের ওপর প্রকাশিত গ্রন্থ, চার কৌশলগত স্তম্ভ এবং পাণ্ডুলিপিভিত্তিক চিন্তন রূপরেখা।'}
          </p>
        </div>
      </ScrollSection>

      {/* PART 1: PUBLISHED BOOKS */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">
        <div className="border-b border-[#E8E6E1] pb-5 space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Part I' : 'প্রথম অংশ'}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
            {language === 'en' ? 'Published Books' : 'প্রকাশিত গ্রন্থসমূহ'}
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6C66] pt-1">
            {language === 'en'
              ? 'Works translating lived leadership experience and Bengali proverbs into cognitive frameworks.'
              : 'বাস্তব জীবনের অভিজ্ঞতা ও বাঙালির চিরায়ত প্রজ্ঞার সমন্বয়ে রচিত গ্রন্থসমূহ।'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {publishedWorks.map((book) => (
            <article
              key={book.id}
              className="p-5 sm:p-9 bg-white border border-[#E8E6E1] hover:border-[#A67C37]/60 flex flex-col justify-between space-y-6 sm:space-y-8 transition-colors"
            >
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                {book.coverImage && (
                  <div className="shrink-0 mx-auto sm:mx-0 bg-[#F3F2EE] p-3.5">
                    <div className="w-36 sm:w-44 aspect-[2/3] shadow-[0_12px_28px_rgba(20,20,19,0.14)] overflow-hidden bg-[#121211]">
                      <img
                        src={book.coverImage}
                        alt={language === 'en' ? book.titleEn : book.titleBn}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                )}

                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#6E6C66] border-b border-[#EFECE7] pb-2.5">
                    <span className="text-[#A67C37] font-semibold">
                      {language === 'en' ? book.statusEn : book.statusBn}
                    </span>
                    <span>Asif Iqbal</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] leading-snug">
                      {language === 'en' ? book.titleEn : book.titleBn}
                    </h3>
                    <p className="text-xs font-medium text-[#A67C37]">
                      {language === 'en' ? book.subtitleEn : book.subtitleBn}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#575550] leading-relaxed">
                    {language === 'en' ? book.descriptionEn : book.descriptionBn}
                  </p>

                  <div className="pt-2 space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                      {language === 'en' ? 'Core Themes' : 'মূল প্রতিপাদ্য বিষয়'}
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#575550]">
                      {(language === 'en' ? book.keyTakeawaysEn : book.keyTakeawaysBn).map((takeaway, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-2.5 h-px bg-[#A67C37] mt-2 shrink-0" aria-hidden="true" />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#EFECE7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <span className="text-[#6E6C66]">
                  {language === 'en' ? 'Available via Rokomari' : 'রকমারিতে পাওয়া যাচ্ছে'}
                </span>

                {book.orderUrl ? (
                  <a
                    href={book.orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary group w-full sm:w-auto"
                  >
                    <span>{language === 'en' ? 'Order on Rokomari' : 'রকমারি থেকে অর্ডার করুন'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <button
                    onClick={() => onNavigate('contact')}
                    className="min-h-[40px] text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>{language === 'en' ? 'Inquire about copies' : 'বই সংক্রান্ত তথ্য'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </ScrollSection>

      {/* PART 2: INTERACTIVE MANUSCRIPT FRAMEWORK */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-10">
        <div className="border-b border-[#E8E6E1] pb-5 space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Part II' : 'দ্বিতীয় অংশ'}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
            {language === 'en' ? 'Manuscript Framework: A Path from Intention to Action' : 'পাণ্ডুলিপি চিন্তন: সাফল্যের পথ নক্সা'}
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6C66] pt-1">
            {language === 'en'
              ? 'An interactive reading model adapted from the manuscript introduction “বৃক্ষ তোমার নাম কী?”.'
              : 'আসিফ ইকবালের অপ্রকাশিত পাণ্ডুলিপি ‘বৃক্ষ তোমার নাম কী?’ থেকে গৃহীত রূপরেখা।'}
          </p>
        </div>

        <InteractiveFramework language={language} />
      </ScrollSection>

      {/* PART 3: FOUR STRATEGIC PILLARS */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-10">
        <div className="border-b border-[#E8E6E1] pb-5 space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Part III' : 'তৃতীয় অংশ'}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
            {language === 'en' ? 'Four Pillars of Strategic Transformation' : 'কৌশলগত রূপান্তরের চার ভিত্তি'}
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6C66] pt-1">
            {language === 'en'
              ? 'The governing pillars behind Achieve Consulting and executive advisory engagements.'
              : 'অ্যাচিভ কনসাল্টিং এবং নেতৃত্ব পরামর্শের মূল ভিত্তি।'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E8E6E1] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E8E6E1]">
          {strategicPillars.map((p) => (
            <div key={p.number} className="p-5 sm:p-8 space-y-2.5 sm:space-y-3">
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#A67C37] font-semibold tabular-nums">
                {String(p.number).padStart(2, '0')}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-medium text-[#141413]">
                {language === 'en' ? p.titleEn : p.titleBn}
              </h3>
              <p className="text-xs sm:text-sm text-[#575550] leading-relaxed">
                {language === 'en' ? p.descEn : p.descBn}
              </p>
            </div>
          ))}
        </div>
      </ScrollSection>

      {/* PART 4: AIM FRAMEWORKS */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-10">
        <div className="border-b border-[#E8E6E1] pb-5 space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Part IV' : 'চতুর্থ অংশ'}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
            {language === 'en' ? 'AIM Frameworks: Achieve Ignite Mentoring' : 'এইম (AIM) কাঠামোর রূপরেখা'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {aimFrameworks.map((fw, idx) => (
            <article
              key={idx}
              className="p-5 sm:p-7 bg-white border border-[#E8E6E1] space-y-2.5"
            >
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#A67C37] font-medium tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <h4 className="font-display text-xl sm:text-2xl font-medium text-[#141413]">{fw.name}</h4>
              <p className="text-xs sm:text-sm text-[#575550] leading-relaxed">
                {language === 'en' ? fw.focusEn : fw.focusBn}
              </p>
            </article>
          ))}
        </div>

        <div className="p-5 sm:p-7 bg-[#F3F2EE] border border-[#E8E6E1] text-xs sm:text-sm text-[#575550] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span>
            {language === 'en'
              ? 'Detailed proprietary toolkits are deployed exclusively during bespoke Achieve Consulting engagements.'
              : 'এই ফ্রেমওয়ার্কসমূহের বাস্তব প্রয়োগ ও ইন্টারনাল টুলকিট অ্যাচিভ কনসাল্টিংয়ের পরামর্শ সেবায় ব্যবহৃত হয়।'}
          </span>
          <a
            href="https://www.achieveconsultingbd.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] hover:text-[#A67C37] shrink-0 transition-colors"
          >
            <span>Achieve Consulting</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </ScrollSection>
    </div>
  );
};
