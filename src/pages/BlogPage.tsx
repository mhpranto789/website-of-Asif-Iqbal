import React, { useState } from 'react';
import { RoutePath, Language } from '../types';
import { translations } from '../data/translations';
import { blogArticles } from '../data/siteContent';
import { calculateReadingTime } from '../utils/readingTime';
import { Clock, ArrowRight, ArrowLeft, Share2, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollSection, StaggerContainer, StaggerItem } from '../components/ScrollReveal';

interface BlogPageProps {
  onNavigate: (route: RoutePath) => void;
  language: Language;
}

export const BlogPage: React.FC<BlogPageProps> = ({ language }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const t = translations[language].blog;

  const activeArticle = blogArticles.find((a) => a.id === selectedArticleId);

  const categories = [
    'all',
    ...Array.from(new Set(blogArticles.map((a) => (language === 'en' ? a.categoryEn : a.categoryBn)))),
  ];

  const filteredArticles = blogArticles.filter((article) => {
    if (activeCategory === 'all') return true;
    const cat = language === 'en' ? article.categoryEn : article.categoryBn;
    return cat === activeCategory;
  });

  const handleCopyLink = (articleId: string) => {
    const url = `${window.location.origin}/blog#${articleId}`;
    navigator.clipboard.writeText(url);
    setCopiedId(articleId);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Single Essay Reading View
  if (activeArticle) {
    const articleText = (language === 'en' ? activeArticle.paragraphsEn : activeArticle.paragraphsBn).join(' ');
    const readingStats = calculateReadingTime(articleText, language);

    return (
      <div className="bg-[#FAFAF8] text-[#141413] py-10 sm:py-14 lg:py-20 pb-20 sm:pb-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">
          <div>
            <button
              onClick={() => setSelectedArticleId(null)}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#575550] hover:text-[#141413] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.backToList}</span>
            </button>
          </div>

          <motion.article
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-8"
          >
            {/* Editorial Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E6C66]">
              <span className="font-medium uppercase tracking-[0.16em] text-[#A67C37]">
                {language === 'en' ? activeArticle.categoryEn : activeArticle.categoryBn}
              </span>
              <span aria-hidden="true">·</span>
              <span>{language === 'en' ? activeArticle.publishDateEn : activeArticle.publishDateBn}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#141413]">
                <Clock className="w-3.5 h-3.5 text-[#A67C37]" />
                <span>{readingStats.text}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{readingStats.wordCountText}</span>
            </div>

            {/* Title & Deck */}
            <div className="space-y-4 pb-8 border-b border-[#E8E6E1]">
              <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#141413] tracking-tight leading-[1.1]">
                {language === 'en' ? activeArticle.titleEn : activeArticle.titleBn}
              </h1>
              <p className="font-editorial italic text-lg sm:text-xl text-[#575550] leading-relaxed">
                “{language === 'en' ? activeArticle.subtitleEn : activeArticle.subtitleBn}”
              </p>
            </div>

            {/* Essay Body */}
            <div className="max-w-prose space-y-6 text-base sm:text-[17px] text-[#3B3A37] leading-[1.82]">
              {(language === 'en' ? activeArticle.paragraphsEn : activeArticle.paragraphsBn).map((p, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 && language === 'en'
                      ? 'first-letter:font-display first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#141413]'
                      : ''
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Bottom Controls */}
            <div className="pt-8 border-t border-[#E8E6E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                onClick={() => setSelectedArticleId(null)}
                className="min-h-[44px] text-xs font-medium uppercase tracking-[0.16em] text-[#575550] hover:text-[#141413] inline-flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t.backToList}</span>
              </button>

              <button
                onClick={() => handleCopyLink(activeArticle.id)}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#DCD9D2] bg-white hover:border-[#A67C37] text-xs font-medium uppercase tracking-[0.12em] text-[#141413] transition-colors cursor-pointer"
              >
                {copiedId === activeArticle.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#A67C37]" />
                    <span className="text-[#A67C37]">{t.copiedLink}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-[#A67C37]" />
                    <span>{t.shareArticle}</span>
                  </>
                )}
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    );
  }

  const leadArticle = filteredArticles[0];
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <div className="bg-[#FAFAF8] text-[#141413] space-y-12 sm:space-y-16 lg:space-y-20 py-10 sm:py-14 lg:py-20 pb-20 sm:pb-28">
      {/* Page Header */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="max-w-3xl space-y-4 sm:space-y-5 pb-8 sm:pb-10 border-b border-[#E8E6E1]">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C37] font-medium">
            {t.eyebrow}
          </div>
          <h1 className="font-display text-[34px] sm:text-5xl lg:text-[56px] font-medium text-[#141413] tracking-[-0.02em] leading-[1.08]">
            {t.heading}
          </h1>
          <p className="text-sm sm:text-base text-[#575550] leading-relaxed max-w-2xl">
            {t.subheading}
          </p>
        </div>
      </ScrollSection>

      {/* Category Filter Strip */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-x-6 sm:gap-x-7 border-b border-[#E8E6E1]">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            const label = cat === 'all' ? t.filterAll : cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[44px] flex items-center text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer border-b-2 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'border-[#A67C37] text-[#141413] font-semibold'
                    : 'border-transparent text-[#6E6C66] hover:text-[#141413]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </ScrollSection>

      {/* Editorial Front-Page Layout */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-7 sm:space-y-10">
        {/* Tier 1: Lead Featured Essay */}
        {leadArticle && (() => {
          const leadText = (language === 'en' ? leadArticle.paragraphsEn : leadArticle.paragraphsBn).join(' ');
          const leadStats = calculateReadingTime(leadText, language);

          return (
            <article className="bg-white border border-[#E8E6E1] p-5 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E6C66]">
                  <span className="font-medium uppercase tracking-[0.16em] text-[#A67C37]">
                    {language === 'en' ? leadArticle.categoryEn : leadArticle.categoryBn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{language === 'en' ? leadArticle.publishDateEn : leadArticle.publishDateBn}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#141413]">
                    <Clock className="w-3.5 h-3.5 text-[#A67C37]" />
                    <span>{leadStats.text}</span>
                  </span>
                </div>

                <h2
                  onClick={() => setSelectedArticleId(leadArticle.id)}
                  className="font-display text-3xl sm:text-4xl font-medium text-[#141413] hover:text-[#A67C37] transition-colors cursor-pointer leading-tight"
                >
                  {language === 'en' ? leadArticle.titleEn : leadArticle.titleBn}
                </h2>

                <p className="font-editorial italic text-base sm:text-lg text-[#575550]">
                  {language === 'en' ? leadArticle.subtitleEn : leadArticle.subtitleBn}
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[#EFECE7] lg:pl-8 space-y-6 flex flex-col justify-between h-full">
                <p className="text-sm sm:text-[15px] text-[#3B3A37] leading-relaxed">
                  {language === 'en' ? leadArticle.excerptEn : leadArticle.excerptBn}
                </p>

                <div className="pt-4 border-t border-[#EFECE7] flex items-center justify-between gap-4">
                  <button
                    onClick={() => setSelectedArticleId(leadArticle.id)}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{t.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleCopyLink(leadArticle.id)}
                    className="text-xs text-[#6E6C66] hover:text-[#141413] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {copiedId === leadArticle.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#A67C37]" />
                        <span className="text-[#A67C37] font-medium">{t.copiedLink}</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>{t.shareArticle}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })()}

        {/* Tier 2: Secondary Essays Grid */}
        {secondaryArticles.length > 0 && (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {secondaryArticles.map((article) => {
              const articleText = (language === 'en' ? article.paragraphsEn : article.paragraphsBn).join(' ');
              const readingStats = calculateReadingTime(articleText, language);

              return (
                <StaggerItem key={article.id}>
                  <article className="h-full p-5 sm:p-8 bg-white border border-[#E8E6E1] hover:border-[#A67C37]/50 transition-colors flex flex-col justify-between space-y-5 sm:space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E6C66]">
                        <span className="font-medium uppercase tracking-[0.16em] text-[#A67C37]">
                          {language === 'en' ? article.categoryEn : article.categoryBn}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{language === 'en' ? article.publishDateEn : article.publishDateBn}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#141413]">
                          <Clock className="w-3.5 h-3.5 text-[#A67C37]" />
                          <span>{readingStats.text}</span>
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h2
                          onClick={() => setSelectedArticleId(article.id)}
                          className="font-display text-2xl sm:text-[26px] font-medium text-[#141413] hover:text-[#A67C37] transition-colors cursor-pointer leading-snug"
                        >
                          {language === 'en' ? article.titleEn : article.titleBn}
                        </h2>
                        <p className="font-editorial italic text-sm text-[#575550]">
                          {language === 'en' ? article.subtitleEn : article.subtitleBn}
                        </p>
                      </div>

                      <p className="text-sm text-[#3B3A37] leading-relaxed">
                        {language === 'en' ? article.excerptEn : article.excerptBn}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFECE7] flex items-center justify-between gap-4">
                      <button
                        onClick={() => setSelectedArticleId(article.id)}
                        className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141413] hover:text-[#A67C37] inline-flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>{t.readArticle}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleCopyLink(article.id)}
                        className="text-xs text-[#6E6C66] hover:text-[#141413] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        {copiedId === article.id ? (
                          <>
                            <Check className="w-3 h-3 text-[#A67C37]" />
                            <span className="text-[#A67C37] font-medium">{t.copiedLink}</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3 h-3" />
                            <span>{t.shareArticle}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}
      </ScrollSection>
    </div>
  );
};
