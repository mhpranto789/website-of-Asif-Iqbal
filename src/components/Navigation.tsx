import React, { useState, useEffect, useRef } from 'react';
import { RoutePath, Language } from '../types';
import { translations } from '../data/translations';
import {
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollProgressBar } from './ScrollReveal';

interface NavigationProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  language: Language;
}

interface NavItemMeta {
  route: RoutePath;
  label: string;
  subtitleEn: string;
  subtitleBn: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentRoute,
  onNavigate,
  language,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = translations[language];

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    let lastScrolled = window.scrollY > 18;
    setIsScrolled(lastScrolled);

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentlyScrolled = window.scrollY > 18;
          if (currentlyScrolled !== lastScrolled) {
            setIsScrolled(currentlyScrolled);
            lastScrolled = currentlyScrolled;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        openButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems: NavItemMeta[] = [
    {
      route: 'story',
      label: t.nav.story,
      subtitleEn: 'Biography, narrative & career lineage',
      subtitleBn: 'জীবনগাথা ও কর্মযাত্রা',
    },
    {
      route: 'work',
      label: t.nav.work,
      subtitleEn: 'Corporate transformation & operating ventures',
      subtitleBn: 'করপোরেট রূপান্তর ও প্রতিষ্ঠিত উদ্যোগ',
    },
    {
      route: 'music',
      label: t.nav.music,
      subtitleEn: 'Four decades of Bengali lyricism & Gaanchill',
      subtitleBn: 'চার দশকের গীতিকবিতা ও গানচিল',
    },
    {
      route: 'ideas',
      label: t.nav.ideas,
      subtitleEn: 'Published books & leadership frameworks',
      subtitleBn: 'প্রকাশিত গ্রন্থ ও নেতৃত্ব দর্শন',
    },
    {
      route: 'speaking',
      label: t.nav.speaking,
      subtitleEn: 'Keynotes, IBA lectures & conversations',
      subtitleBn: 'বক্তৃতা, আইবিএ শিক্ষকতা ও পডকাস্ট',
    },
    {
      route: 'gallery',
      label: t.nav.gallery,
      subtitleEn: '13 curated works & 155 event photographs',
      subtitleBn: '১৩টি কাজ ও ১৫৫টি আলোকচিত্র সংগ্রহ',
    },
    {
      route: 'blog',
      label: t.nav.blog,
      subtitleEn: 'Essays, columns & perspectives',
      subtitleBn: 'প্রবন্ধ, কলাম ও বিশ্লেষণ',
    },
  ];

  const handleNavClick = (route: RoutePath) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Elevated Editorial Masthead Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-[#FAFAF8]/92 backdrop-blur-xl border-[#E8E6E1] shadow-[0_8px_28px_rgba(20,20,19,0.045)]'
            : 'bg-white/98 backdrop-blur-md border-[#ECEAE5]'
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 z-50 px-4 py-2 bg-[#141413] text-white text-sm font-medium rounded-[2px]"
        >
          Skip to main content
        </a>

        <div
          className={`max-w-[1280px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? 'h-[48px] sm:h-[52px]' : 'h-[52px] sm:h-[58px]'
          }`}
        >
          {/* Left Zone: Monogram + Editorial Serif Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer focus-visible:outline-none shrink-0"
            aria-label="Asif Iqbal – Homepage"
          >
            <span className="w-7 h-7 rounded-[2px] border border-[#141413]/15 bg-[#FAFAF8] group-hover:border-[#A67C37] group-hover:bg-[#141413] flex items-center justify-center transition-all duration-300 shrink-0">
              <span className="font-display text-[15px] font-semibold leading-none text-[#141413] group-hover:text-[#C9A461] transition-colors">
                A
              </span>
            </span>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <span className="font-display text-[18px] sm:text-[20px] font-medium tracking-[-0.015em] text-[#141413] group-hover:text-[#A67C37] transition-colors leading-none whitespace-nowrap">
                Asif Iqbal
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-[#DCD9D2]" aria-hidden="true" />
              <span className="hidden sm:inline-block font-stylish-bengali text-[12px] text-[#6E6C66] group-hover:text-[#141413] transition-colors leading-none whitespace-nowrap">
                আসিফ ইকবাল
              </span>
            </div>
          </button>

          {/* Center Zone: Precision Tracked Editorial Links */}
          <nav
            className="hidden lg:flex items-center gap-5 xl:gap-7"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`group/nav relative py-1.5 text-[11px] font-medium uppercase tracking-[0.13em] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#141413] font-semibold'
                      : 'text-[#575550] hover:text-[#141413]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-brass-rule"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#A67C37]"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#A67C37]/45 origin-left scale-x-0 group-hover/nav:scale-x-100 transition-transform duration-300 ease-out"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Zone: Fine-Tuned Connect Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`group hidden sm:inline-flex items-center gap-1.5 rounded-[2px] px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.14em] uppercase transition-all duration-300 ease-out cursor-pointer select-none active:scale-[0.98] ${
                currentRoute === 'contact'
                  ? 'bg-[#A67C37] text-white border border-[#A67C37] shadow-[0_4px_14px_rgba(166,124,55,0.25)]'
                  : 'bg-[#141413] text-[#FAFAF8] border border-[#141413] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-[#A67C37] hover:border-[#A67C37] hover:-translate-y-[1px] hover:shadow-[0_4px_14px_rgba(166,124,55,0.22)]'
              }`}
            >
              <span>{t.nav.contact}</span>
              <ArrowUpRight
                className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            {/* Mobile/Tablet Menu Trigger */}
            <button
              ref={openButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-[2px] border border-[#E8E6E1] bg-[#FAFAF8] hover:border-[#A67C37] text-[#141413] hover:text-[#A67C37] flex items-center justify-center transition-colors cursor-pointer active:scale-[0.97]"
              aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
        <ScrollProgressBar className="absolute bottom-0 inset-x-0" />
      </header>

      {/* Editorial Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            className="fixed inset-0 z-50 lg:hidden flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#121211]/50 backdrop-blur-[2px] cursor-pointer"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[340px] sm:max-w-sm bg-white text-[#141413] h-[100dvh] flex flex-col z-10 border-l border-[#E8E6E1] shadow-2xl"
            >
              <div className="px-5 h-[52px] flex items-center justify-between border-b border-[#E8E6E1] shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-[2px] border border-[#141413]/15 bg-[#FAFAF8] flex items-center justify-center font-display text-base font-semibold text-[#141413]">
                    A
                  </span>
                  <span className="font-display text-xl font-medium text-[#141413]">
                    Asif Iqbal
                  </span>
                  <span className="h-3.5 w-px bg-[#DCD9D2]" aria-hidden="true" />
                  <span className="font-stylish-bengali text-xs text-[#6E6C66]">
                    আসিফ ইকবাল
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-11 h-11 rounded-[2px] border border-[#E8E6E1] text-[#575550] hover:text-[#141413] hover:border-[#A67C37] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={t.nav.menuClose}
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-3 divide-y divide-[#EFECE7]">
                <button
                  type="button"
                  onClick={() => handleNavClick('home')}
                  className={`group w-full min-h-[56px] py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
                    currentRoute === 'home' ? 'text-[#A67C37]' : 'text-[#141413] hover:text-[#A67C37]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-display text-[22px] font-medium leading-tight">{t.nav.home}</div>
                    <div className="text-xs text-[#6E6C66] truncate mt-0.5">Frontispiece & overview</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </button>

                {navItems.map((item) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleNavClick(item.route)}
                      className={`group w-full min-h-[56px] py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
                        isActive ? 'text-[#A67C37]' : 'text-[#141413] hover:text-[#A67C37]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-display text-[22px] font-medium leading-tight">{item.label}</div>
                        <div className="text-xs text-[#6E6C66] truncate mt-0.5">{item.subtitleEn}</div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </button>
                  );
                })}
              </div>

              {/* Anchored Thumb-Zone Connect Action */}
              <div className="p-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] border-t border-[#E8E6E1] bg-[#FAFAF8] shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="btn-primary group w-full"
                >
                  <span>{t.nav.contact}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
