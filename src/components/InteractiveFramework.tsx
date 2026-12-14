import React, { useState } from 'react';
import { Language } from '../types';
import { frameworkSteps } from '../data/siteContent';
import { translations } from '../data/translations';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface InteractiveFrameworkProps {
  language: Language;
}

export const InteractiveFramework: React.FC<InteractiveFrameworkProps> = ({ language }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [expandedMobileStep, setExpandedMobileStep] = useState<number | null>(0);
  const t = translations[language].framework;

  const currentStep = frameworkSteps[activeStepIndex];

  return (
    <div className="bg-white border border-[#E8E6E1] p-5 sm:p-10 lg:p-12 space-y-8 sm:space-y-12">
      {/* Title & Introduction */}
      <div className="space-y-3.5 sm:space-y-4 max-w-3xl">
        <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
          {language === 'en' ? 'Manuscript Model' : 'পাণ্ডুলিপিভিত্তিক রূপরেখা'}
        </div>
        <h3 className="font-display text-[26px] sm:text-4xl font-medium text-[#141413] leading-tight">
          {t.title}
        </h3>
        <p className="text-sm sm:text-base text-[#575550] leading-relaxed">
          {t.subtitle}
        </p>
        <blockquote className="py-3.5 sm:py-4 border-y border-[#EFECE7] text-sm sm:text-base text-[#3B3A37] leading-relaxed italic font-editorial">
          {t.intro}
        </blockquote>
      </div>

      {/* Part 1: Three Foundational Resources */}
      <div className="pt-1 sm:pt-2 space-y-4">
        <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E6C66]">
          {t.resourcesTitle}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#E8E6E1] divide-y md:divide-y-0 md:divide-x divide-[#E8E6E1] bg-[#FAFAF8]">
          {t.resourcesList.map((resourceText, idx) => (
            <div key={idx} className="p-4 sm:p-6 space-y-1.5 sm:space-y-2">
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#A67C37] font-semibold tabular-nums">
                0{idx + 1}
              </div>
              <p className="text-sm font-medium text-[#141413] leading-relaxed">
                {resourceText}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Three Forces */}
      <div className="pt-1 sm:pt-2 space-y-4">
        <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E6C66]">
          {t.forcesTitle}
        </h4>
        <p className="text-sm text-[#575550] max-w-3xl leading-relaxed">
          {t.forcesDesc}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 pt-2">
          {t.forcesItems.map((force, idx) => (
            <div
              key={idx}
              className={`p-5 sm:p-6 border space-y-2 ${
                idx === 2
                  ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                  : 'bg-[#FAFAF8] text-[#141413] border-[#E8E6E1]'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-xl font-medium">
                  {force.name}
                </span>
                {idx === 2 && (
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#C9A461]">
                    {language === 'en' ? 'Direct Control' : 'সরাসরি নিয়ন্ত্রণ'}
                  </span>
                )}
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${idx === 2 ? 'text-[#A5A29B]' : 'text-[#575550]'}`}>
                {force.note}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Part 3: The Eight Steps */}
      <div className="pt-4 border-t border-[#EFECE7] space-y-6">
        <div className="space-y-1">
          <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E6C66]">
            {t.stepsTitle}
          </h4>
          <p className="text-xs sm:text-sm text-[#6E6C66]">
            {t.stepsSubtitle}
          </p>
        </div>

        {/* Desktop Step Selector */}
        <div className="hidden lg:block space-y-6">
          <div className="grid grid-cols-8 border border-[#E8E6E1] bg-[#FAFAF8] divide-x divide-[#E8E6E1]">
            {frameworkSteps.map((step, idx) => {
              const isSelected = activeStepIndex === idx;
              return (
                <button
                  key={step.stepNumber}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-3.5 text-left transition-colors cursor-pointer relative ${
                    isSelected
                      ? 'bg-white text-[#141413]'
                      : 'text-[#6E6C66] hover:bg-white/70 hover:text-[#141413]'
                  }`}
                  aria-pressed={isSelected}
                >
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#A67C37] font-semibold tabular-nums">
                    0{step.stepNumber}
                  </div>
                  <div className="text-xs font-medium truncate pt-1">
                    {language === 'en' ? step.labelEn.split(' ')[0] : step.labelBn}
                  </div>
                  {isSelected && (
                    <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#A67C37]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-8 bg-[#F3F2EE]/70 border border-[#E8E6E1] space-y-6">
            <div className="flex items-center justify-between border-b border-[#E8E6E1] pb-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#A67C37] font-semibold tabular-nums">
                  Step 0{currentStep.stepNumber} / 08
                </div>
                <h5 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] pt-1">
                  {language === 'en' ? currentStep.labelEn : currentStep.labelBn}
                </h5>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeStepIndex === 0}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border border-[#DCD9D2] bg-white text-[#141413] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#A67C37] transition-colors cursor-pointer"
                >
                  Previous
                </button>
                <button
                  onClick={() => setActiveStepIndex((prev) => Math.min(frameworkSteps.length - 1, prev + 1))}
                  disabled={activeStepIndex === frameworkSteps.length - 1}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] bg-[#141413] text-[#FAFAF8] disabled:opacity-35 disabled:cursor-not-allowed hover:bg-[#A67C37] transition-colors cursor-pointer"
                >
                  Next Step
                </button>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E6C66]">
                  Summary Grounded in Manuscript
                </div>
                <p className="text-base text-[#141413] leading-relaxed pt-2 max-w-3xl">
                  {language === 'en' ? currentStep.summaryEn : currentStep.summaryBn}
                </p>
              </div>

              <div className="p-5 bg-white border border-[#E8E6E1] space-y-1.5">
                <div className="text-[11px] font-semibold text-[#A67C37] uppercase tracking-[0.16em]">
                  Reflection Prompt
                </div>
                <p className="text-sm sm:text-base font-editorial italic text-[#3B3A37]">
                  “{language === 'en' ? currentStep.reflectionPromptEn : currentStep.reflectionPromptBn}”
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="lg:hidden divide-y divide-[#E8E6E1] border border-[#E8E6E1] bg-white">
          {frameworkSteps.map((step, idx) => {
            const isExpanded = expandedMobileStep === idx;
            return (
              <div key={step.stepNumber}>
                <button
                  type="button"
                  onClick={() => setExpandedMobileStep(isExpanded ? null : idx)}
                  className="w-full px-4 py-3.5 min-h-[52px] flex items-center justify-between gap-3 text-left hover:bg-[#FAFAF8] transition-colors cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#A67C37] tabular-nums shrink-0">
                      0{step.stepNumber}
                    </span>
                    <span className="text-sm font-medium text-[#141413]">
                      {language === 'en' ? step.labelEn : step.labelBn}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#6E6C66] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#6E6C66] shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-4 bg-[#FAFAF8] border-t border-[#EFECE7] space-y-3">
                    <p className="text-xs sm:text-sm text-[#3B3A37] leading-relaxed">
                      {language === 'en' ? step.summaryEn : step.summaryBn}
                    </p>
                    <div className="p-3.5 bg-white border border-[#E8E6E1] text-xs sm:text-sm italic text-[#3B3A37] font-editorial">
                      “{language === 'en' ? step.reflectionPromptEn : step.reflectionPromptBn}”
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
