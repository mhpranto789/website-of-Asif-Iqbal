import React from 'react';
import { RoutePath, Language } from '../types';
import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (route: RoutePath) => void;
  language: Language;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate, language }) => {
  return (
    <div className="bg-[#FAFAF8] text-[#141413]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24 sm:py-32 flex flex-col items-center text-center space-y-6">
        <div className="w-14 h-14 bg-white border border-[#E8E6E1] flex items-center justify-center text-[#A67C37]">
          <Compass className="w-6 h-6" />
        </div>

        <div className="space-y-3 max-w-lg">
          <span className="text-xs uppercase tracking-[0.22em] text-[#A67C37] font-medium block tabular-nums">
            404
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141413]">
            {language === 'en' ? 'Page Not Found' : 'পৃষ্ঠাটি খুঁজে পাওয়া যায়নি'}
          </h1>
          <p className="text-sm sm:text-base text-[#575550] leading-relaxed">
            {language === 'en'
              ? 'The requested destination does not exist or may have been relocated. Return to the homepage to explore the archives of work, music, and ideas.'
              : 'আপনার কাঙ্ক্ষিত পৃষ্ঠাটি পাওয়া যায়নি। মূলপাতায় ফিরে গিয়ে কাজ, গান ও চিন্তন সম্পর্কিত বিষয়গুলো দেখুন।'}
          </p>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="px-6 py-3.5 bg-[#141413] hover:bg-[#A67C37] text-[#FAFAF8] text-xs font-medium uppercase tracking-[0.14em] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Return to Homepage' : 'মূলপাতায় ফিরে যান'}</span>
          </button>
          <button
            onClick={() => onNavigate('work')}
            className="px-6 py-3.5 bg-white border border-[#DCD9D2] text-[#141413] hover:border-[#A67C37] text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            <span>{language === 'en' ? 'Explore Work' : 'কাজের বিবরণ'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
