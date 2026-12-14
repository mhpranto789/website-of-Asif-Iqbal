import React, { useState } from 'react';
import { Language } from '../types';

interface PortraitSlotProps {
  photoUrl?: string | null;
  altText: string;
  className?: string;
  language: Language;
  variant?: 'hero' | 'editorial' | 'compact';
}

export const PortraitSlot: React.FC<PortraitSlotProps> = ({
  photoUrl,
  altText,
  className = '',
  language,
}) => {
  const [imgError, setImgError] = useState(false);
  const resolvedUrl = photoUrl || '/images/asif-hero-poster.jpg';

  if (resolvedUrl && !imgError) {
    return (
      <figure className={`space-y-3 ${className}`}>
        <div className="overflow-hidden bg-[#F3F2EE]">
          <img
            src={resolvedUrl}
            alt={altText}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            referrerPolicy="no-referrer"
            className="w-full h-full min-h-[400px] sm:min-h-[460px] object-cover object-top"
          />
        </div>
        <figcaption className="flex items-center justify-between gap-2 text-xs text-[#6E6C66] pt-0.5">
          <span className="font-editorial italic">
            {language === 'en'
              ? 'Asif Iqbal — Dhaka, Bangladesh'
              : 'আসিফ ইকবাল — ঢাকা, বাংলাদেশ'}
          </span>
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#A67C37]">
            {language === 'en' ? 'Portrait' : 'প্রতিকৃতি'}
          </span>
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className={`bg-[#F3F2EE] border border-[#E8E6E1] p-8 flex flex-col justify-between min-h-[380px] ${className}`}
      aria-label={altText}
    >
      <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37]">
        {language === 'en' ? 'Biographical Monograph' : 'জীবন ও কর্মের আলেখ্য'}
      </div>

      <div className="py-10 space-y-3">
        <div className="font-display text-3xl font-medium text-[#141413]">
          {language === 'en' ? 'Asif Iqbal' : 'আসিফ ইকবাল'}
        </div>
        <p className="font-editorial italic text-base text-[#575550] leading-relaxed">
          “
          {language === 'en'
            ? 'Where strategy meets soul, and profit serves purpose.'
            : 'যেখানে কৌশলের সাথে আত্মার মেলবন্ধন, আর মুনাফা নিয়োজিত মহৎ উদ্দেশ্যে।'}
          ”
        </p>
      </div>

      <div className="pt-4 border-t border-[#E8E6E1] text-xs text-[#6E6C66]">
        {language === 'en'
          ? '30+ Years Corporate · 42+ Years Lyricism · 900+ Artisans'
          : '৩০+ বছর নেতৃত্ব · ৪২+ বছর গীতিকবিতা · ৯০০+ কারুশিল্পী'}
      </div>
    </div>
  );
};
