import React, { useState } from 'react';
import { RoutePath, Language } from '../types';
import { translations } from '../data/translations';
import { assetConfig } from '../data/assetConfig';
import { ArrowUpRight, Check, ArrowRight, Loader2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, language }) => {
  const t = translations[language];

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setStatus('error');
      setErrorMessage(
        language === 'en'
          ? 'Please enter a valid email address.'
          : 'দয়া করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
      );
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      try {
        const stored = JSON.parse(localStorage.getItem('asif_newsletter_subscribers') || '[]');
        if (!stored.includes(cleanEmail)) {
          stored.push(cleanEmail);
          localStorage.setItem('asif_newsletter_subscribers', JSON.stringify(stored));
        }
      } catch {
        // Ignore storage errors
      }

      if (assetConfig.contactEndpointUrl) {
        try {
          await fetch(assetConfig.contactEndpointUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: 'Newsletter Subscriber',
              email: cleanEmail,
              enquiryType: 'newsletter',
              message: 'Subscribed to The Polymath Dispatch from Footer',
            }),
          });
        } catch {
          // Graceful fallback
        }
      }

      setTimeout(() => {
        setStatus('success');
        setEmail('');
      }, 300);
    } catch {
      setStatus('error');
      setErrorMessage(
        language === 'en'
          ? 'Unable to subscribe right now. Please try again.'
          : 'এখন যুক্ত হতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।'
      );
    }
  };

  return (
    <footer className="bg-[#121211] text-[#EAE8E3] border-t border-[#262522] pb-[env(safe-area-inset-bottom,0px)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24">
        {/* Quarterly Dispatch Subscription Strip */}
        <div className="pb-12 sm:pb-16 mb-12 sm:mb-16 border-b border-[#262522] grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-end">
          <div className="lg:col-span-6 space-y-2.5">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#C9A461] font-medium">
              {language === 'en' ? 'Quarterly Dispatch' : 'ত্রৈমাসিক পত্র'}
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#FAFAF8] tracking-[-0.015em]">
              {language === 'en'
                ? 'Strategic Essays & Cultural Reflections'
                : 'কৌশলগত চিন্তন ও সুরের ত্রৈমাসিক বার্তা'}
            </h3>
            <p className="text-sm text-[#A5A29B] leading-relaxed max-w-xl">
              {language === 'en'
                ? 'Occasional letters on enterprise transformation, Bengali lyricism, and resilient leadership. Unhurried reading, never spam.'
                : 'করপোরেট রূপান্তর, সংগীত সৃষ্টি ও নেতৃত্বের গভীর ভাবনা সরাসরি আপনার ইনবক্সে। কোনো অপ্রয়োজনীয় বার্তা নয়।'}
            </p>
          </div>

          <div className="lg:col-span-6">
            {status === 'success' ? (
              <div className="p-4 border border-[#C9A461]/40 bg-[#1B1A18] flex items-center gap-3 text-[#EAE8E3]">
                <Check className="w-4 h-4 text-[#C9A461] shrink-0" />
                <div className="text-sm">
                  {language === 'en'
                    ? 'Thank you — you are subscribed to the next quarterly dispatch.'
                    : 'ধন্যবাদ — পরবর্তী ত্রৈমাসিক সংস্করণের ভাবনা আপনার ইমেইলে পৌঁছে যাবে।'}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder={
                      language === 'en'
                        ? 'Your email address'
                        : 'আপনার ইমেইল ঠিকানা লিখুন'
                    }
                    className="flex-1 px-4 py-3 bg-[#1B1A18] border border-[#2E2D29] focus:border-[#C9A461] text-sm text-[#FAFAF8] placeholder-[#827F78] outline-none transition-colors"
                    aria-label={language === 'en' ? 'Email address for newsletter' : 'নিউজলেটারের জন্য ইমেইল'}
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-gold group py-3 w-full sm:w-auto shrink-0"
                  >
                    {status === 'loading' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>{language === 'en' ? 'Subscribe' : 'যুক্ত হোন'}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-xs text-[#E58A7B]">{errorMessage}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Main 3-Column Editorial Colophon */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-1">
              <div className="font-display text-3xl font-medium text-[#FAFAF8]">
                {language === 'en' ? 'Asif Iqbal' : 'আসিফ ইকবাল'}
              </div>
              <div className="font-stylish-bengali text-sm text-[#A5A29B]">
                {language === 'en' ? 'আসিফ ইকবাল' : 'Asif Iqbal'}
              </div>
            </div>
            <p className="font-editorial italic text-lg text-[#DEC083] max-w-sm leading-relaxed">
              “{t.footer.brandStatement}”
            </p>
            <p className="text-xs text-[#827F78] leading-relaxed max-w-md pt-1">
              {t.footer.editorialNotice}
            </p>
          </div>

          {/* Index Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9A461]">
              {t.footer.navigationHeader}
            </h3>
            <ul className="grid grid-cols-2 sm:block gap-x-4 gap-y-1 sm:space-y-2.5 text-sm">
              {(
                [
                  ['home', t.nav.home],
                  ['story', t.nav.story],
                  ['work', t.nav.work],
                  ['music', t.nav.music],
                  ['ideas', t.nav.ideas],
                  ['speaking', t.nav.speaking],
                  ['gallery', t.nav.gallery],
                  ['blog', t.nav.blog],
                  ['contact', t.nav.contact],
                ] as [RoutePath, string][]
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    onClick={() => onNavigate(route)}
                    className="py-1.5 sm:py-0 text-[#C8C5BD] hover:text-[#FAFAF8] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Ventures & Social Links */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9A461]">
              {t.footer.venturesHeader}
            </h3>
            <ul className="space-y-3 text-sm text-[#C8C5BD]">
              <li className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#22211E]">
                {assetConfig.ventureLinks.achieveConsulting ? (
                  <a
                    href={assetConfig.ventureLinks.achieveConsulting}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FAFAF8] transition-colors"
                  >
                    <span>Achieve Consulting</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A461]" />
                  </a>
                ) : (
                  <span>Achieve Consulting</span>
                )}
                <span className="text-xs text-[#827F78]">Transformation</span>
              </li>
              <li className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#22211E]">
                <span>ACIS</span>
                <span className="text-xs text-[#827F78]">Creative Strategy</span>
              </li>
              <li className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#22211E]">
                {assetConfig.ventureLinks.asix ? (
                  <a
                    href={assetConfig.ventureLinks.asix}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FAFAF8] transition-colors"
                  >
                    <span>ASIX</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A461]" />
                  </a>
                ) : (
                  <span>ASIX</span>
                )}
                <span className="text-xs text-[#827F78]">Artisan Craft</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                {assetConfig.ventureLinks.gaanChill ? (
                  <a
                    href={assetConfig.ventureLinks.gaanChill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FAFAF8] transition-colors"
                  >
                    <span>Gaanchill Music</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A461]" />
                  </a>
                ) : (
                  <span>Gaanchill Music</span>
                )}
                <span className="text-xs text-[#827F78]">Bangla Music</span>
              </li>
            </ul>

            <div className="pt-4 flex items-center gap-5 text-xs">
              {assetConfig.socialLinks.linkedin && (
                <a
                  href={assetConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C8C5BD] hover:text-[#FAFAF8] underline underline-offset-4 decoration-[#3A3935] hover:decoration-[#C9A461] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-[#C9A461]" />
                </a>
              )}
              {assetConfig.socialLinks.facebook && (
                <a
                  href={assetConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C8C5BD] hover:text-[#FAFAF8] underline underline-offset-4 decoration-[#3A3935] hover:decoration-[#C9A461] transition-colors"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="w-3 h-3 text-[#C9A461]" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Colophon Bar */}
        <div className="mt-12 sm:mt-16 pt-7 sm:pt-8 border-t border-[#262522] flex flex-col sm:flex-row items-center justify-between text-xs text-[#827F78] gap-3 text-center sm:text-left">
          <div>{t.footer.copyright}</div>
          <div className="flex items-center gap-3">
            <span>Dhaka · Chittagong · Global</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
