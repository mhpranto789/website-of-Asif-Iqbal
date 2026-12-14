/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RoutePath, Language, EnquiryCategory } from './types';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { PageLoader } from './components/PageLoader';
import { HomePage } from './pages/HomePage';

// Code-split non-critical routes for lightning-fast initial load & minimal bundle
const StoryPage = lazy(() => import('./pages/StoryPage').then(m => ({ default: m.StoryPage })));
const WorkPage = lazy(() => import('./pages/WorkPage').then(m => ({ default: m.WorkPage })));
const MusicPage = lazy(() => import('./pages/MusicPage').then(m => ({ default: m.MusicPage })));
const IdeasPage = lazy(() => import('./pages/IdeasPage').then(m => ({ default: m.IdeasPage })));
const SpeakingPage = lazy(() => import('./pages/SpeakingPage').then(m => ({ default: m.SpeakingPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

export default function App() {
  const language: Language = 'en';

  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() => {
    try {
      const path = window.location.pathname.replace(/^\/+/g, '').split('/')[0].toLowerCase();
      if (!path || path === '' || path === 'index.html') return 'home';
      if (['home', 'story', 'work', 'music', 'ideas', 'speaking', 'gallery', 'blog', 'contact'].includes(path)) {
        return path as RoutePath;
      }
      // Also check hash fallback
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      if (['home', 'story', 'work', 'music', 'ideas', 'speaking', 'gallery', 'blog', 'contact'].includes(hash)) {
        return hash as RoutePath;
      }
    } catch (e) {
      // Safe fallback
    }
    return 'home';
  });

  const [isNotFound, setIsNotFound] = useState(false);
  const [preselectedCategory, setPreselectedCategory] = useState<EnquiryCategory | undefined>(undefined);
  const [preselectedGalleryFolder, setPreselectedGalleryFolder] = useState<string | undefined>(undefined);

  // Sync route from browser URL history & popstate
  useEffect(() => {
    const handlePopState = () => {
      try {
        const path = window.location.pathname.replace(/^\/+/g, '').split('/')[0].toLowerCase();
        if (!path || path === '' || path === 'index.html') {
          setCurrentRoute('home');
          setIsNotFound(false);
        } else if (['home', 'story', 'work', 'music', 'ideas', 'speaking', 'gallery', 'blog', 'contact'].includes(path)) {
          setCurrentRoute(path as RoutePath);
          setIsNotFound(false);
        } else {
          setIsNotFound(true);
        }
      } catch (e) {
        setCurrentRoute('home');
        setIsNotFound(false);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update HTML lang attribute and page title on state changes
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('asif_iqbal_lang', language);
    } catch (e) {
      // Ignore storage errors
    }

    // Dynamic Title
    const titles: Record<RoutePath, { en: string; bn: string }> = {
      home: {
        en: 'Asif Iqbal – The Polymath Builder | আসিফ ইকবাল',
        bn: 'আসিফ ইকবাল – The Polymath Builder | মূলপাতা',
      },
      story: {
        en: 'Story – Asif Iqbal | Biographical Narrative',
        bn: 'জীবনগাথা – আসিফ ইকবাল',
      },
      work: {
        en: 'Work & Ventures – Asif Iqbal | Business Transformation',
        bn: 'উদ্যোগ ও রূপান্তর – আসিফ ইকবাল',
      },
      music: {
        en: 'Music & Songwriting – Asif Iqbal | Lyrical Archive',
        bn: 'সংগীত ও গীতিকবিতা – আসিফ ইকবাল',
      },
      ideas: {
        en: 'Ideas, Books & Frameworks – Asif Iqbal',
        bn: 'বই ও চিন্তন রূপরেখা – আসিফ ইকবাল',
      },
      speaking: {
        en: 'Speaking & Keynotes – Asif Iqbal',
        bn: 'বক্তৃতা ও কি-নোট – আসিফ ইকবাল',
      },
      gallery: {
        en: 'Program Gallery & Photo Archive – Asif Iqbal',
        bn: 'কর্মসূচি ও আলোকচিত্র গ্যালারি – আসিফ ইকবাল',
      },
      blog: {
        en: 'Essays & Perspectives – Asif Iqbal | Articles',
        bn: 'প্রবন্ধ ও চিন্তন – আসিফ ইকবাল',
      },
      contact: {
        en: 'Connect & Inquiries – Asif Iqbal',
        bn: 'যোগাযোগ ও বার্তা – আসিফ ইকবাল',
      },
    };

    if (isNotFound) {
      document.title = language === 'en' ? 'Page Not Found – Asif Iqbal' : 'পৃষ্ঠা পাওয়া যায়নি – আসিফ ইকবাল';
    } else {
      document.title = titles[currentRoute]?.[language] || titles.home[language];
    }
  }, [language, currentRoute, isNotFound]);

  const handleNavigate = (route: RoutePath, category?: EnquiryCategory) => {
    setCurrentRoute(route);
    setIsNotFound(false);
    if (category) {
      setPreselectedCategory(category);
    } else {
      setPreselectedCategory(undefined);
    }
    if (route !== 'gallery') {
      setPreselectedGalleryFolder(undefined);
    }

    const targetPath = route === 'home' ? '/' : `/${route}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGallery = (folderId?: string) => {
    setPreselectedGalleryFolder(folderId);
    handleNavigate('gallery');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#141413] font-body">
      {/* Editorial Top Bar */}
      <Navigation
        currentRoute={isNotFound ? 'home' : currentRoute}
        onNavigate={handleNavigate}
        language={language}
      />

      {/* Semantic Main Content Area */}
      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        <AnimatePresence mode="wait">
          {isNotFound ? (
            <motion.div
              key="notfound"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <Suspense fallback={<PageLoader />}>
                <NotFoundPage onNavigate={handleNavigate} language={language} />
              </Suspense>
            </motion.div>
          ) : (
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {currentRoute === 'home' && (
                <HomePage
                  onNavigate={handleNavigate}
                  onOpenGallery={handleOpenGallery}
                  language={language}
                />
              )}
              {currentRoute !== 'home' && (
                <Suspense fallback={<PageLoader />}>
                  {currentRoute === 'story' && (
                    <StoryPage
                      onNavigate={handleNavigate}
                      onOpenGallery={handleOpenGallery}
                      language={language}
                    />
                  )}
                  {currentRoute === 'work' && (
                    <WorkPage
                      onNavigate={handleNavigate}
                      onOpenGallery={handleOpenGallery}
                      language={language}
                    />
                  )}
                  {currentRoute === 'music' && (
                    <MusicPage onNavigate={handleNavigate} language={language} />
                  )}
                  {currentRoute === 'ideas' && (
                    <IdeasPage onNavigate={handleNavigate} language={language} />
                  )}
                  {currentRoute === 'speaking' && (
                    <SpeakingPage
                      onNavigate={handleNavigate}
                      onOpenGallery={handleOpenGallery}
                      language={language}
                    />
                  )}
                  {currentRoute === 'gallery' && (
                    <GalleryPage
                      onNavigate={handleNavigate}
                      language={language}
                      initialFolderId={preselectedGalleryFolder}
                    />
                  )}
                  {currentRoute === 'blog' && (
                    <BlogPage onNavigate={handleNavigate} language={language} />
                  )}
                  {currentRoute === 'contact' && (
                    <ContactPage initialCategory={preselectedCategory} language={language} />
                  )}
                </Suspense>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Editorial Footer Colophon */}
      <Footer onNavigate={handleNavigate} language={language} />
    </div>
  );
}
