import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import { Language } from '../types';
import { AnimatedCounter } from './AnimatedCounter';

interface LyricalTimelineInfographicProps {
  language: Language;
}

interface TimelineMilestone {
  id: string;
  year: string;
  era: string;
  title: string;
  collaborators: string;
  impact: string;
}

const LYRICAL_MILESTONES: TimelineMilestone[] = [
  {
    id: '1988-anonna',
    year: '1988',
    era: 'Band Rock Breakthrough',
    title: '“Anonna” Debuts',
    collaborators: 'James / Ayub Bachchu · Souls & Nagar Baul',
    impact:
      'Marked a turning point in modern Bengali rock poetry, introducing literary introspection to the golden era of band music.',
  },
  {
    id: '1999-porobase',
    year: '1999',
    era: 'Diaspora Classic',
    title: '“Ei Dur Porobase”',
    collaborators: 'Ayub Bachchu / Partha Barua',
    impact:
      'Captured the quiet longing of expatriate Bengalis across the world, becoming an enduring concert and radio staple.',
  },
  {
    id: '2007-gaanchill',
    year: '2007',
    era: 'Institution Building',
    title: 'Founding Gaanchill Music',
    collaborators: 'Independent Label & IP Stewardship',
    impact:
      'Established a dedicated platform to nurture emerging voices while advocating fair digital copyright and royalty protection for lyricists.',
  },
  {
    id: '2008-lokkho',
    year: '2008',
    era: 'National Anthem Era',
    title: '“Jodi Lokkho Thake Otut”',
    collaborators: 'Partha Barua, Bappa Mazumder & Ensemble',
    impact:
      'Became a generational rallying anthem of resilience and determination sung at sports venues, campuses, and national milestones.',
  },
  {
    id: '2021-boruna',
    year: '2021',
    era: 'Literary Revival',
    title: '“Tumi Boruna Hole”',
    collaborators: 'Imran Mahmudul & Konal',
    impact:
      'Bridged classic Bengali literary nostalgia with contemporary duet orchestration for a new streaming generation.',
  },
  {
    id: '2023-cinema',
    year: '2023',
    era: 'Modern Cinema Record',
    title: '“Priyotoma” & “Megher Nouka”',
    collaborators: 'Balam, Imran Mahmudul & Konal',
    impact:
      'Delivered record-breaking contemporary film melodies, cementing four continuous decades of cultural resonance.',
  },
];

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const LyricalTimelineInfographic: React.FC<LyricalTimelineInfographicProps> = () => {
  const [selectedId, setSelectedId] = useState<string>(LYRICAL_MILESTONES[0].id);
  const [direction, setDirection] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.18 });
  const prefersReducedMotion = useReducedMotion();

  const selectedIdx = LYRICAL_MILESTONES.findIndex((m) => m.id === selectedId);
  const selected = LYRICAL_MILESTONES[selectedIdx] || LYRICAL_MILESTONES[0];

  const handleSelect = (id: string, nextIdx: number) => {
    setDirection(nextIdx >= selectedIdx ? 1 : -1);
    setSelectedId(id);
  };

  return (
    <div
      ref={containerRef}
      className="bg-white border border-[#E8E6E1] p-5 sm:p-8 lg:p-10 space-y-7 sm:space-y-9"
    >
      {/* Header + Verified Key Totals with Animated Counters */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#E8E6E1] pb-6">
        <div className="space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            Chronological Infographic · 1988 — Present
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#141413]">
            Four Decades of Bengali Lyricism
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <div>
            <span className="font-display text-2xl font-medium text-[#141413] tabular-nums mr-1.5">
              <AnimatedCounter value={1000} suffix="+" duration={1.4} />
            </span>
            <span className="uppercase tracking-[0.14em] text-[#6E6C66] text-[10px]">
              Recorded Songs
            </span>
          </div>
          <span className="text-[#DCD9D2]" aria-hidden="true">|</span>
          <div>
            <span className="font-display text-2xl font-medium text-[#141413] tabular-nums mr-1.5">
              <AnimatedCounter value={42} suffix="+" duration={1.2} />
            </span>
            <span className="uppercase tracking-[0.14em] text-[#6E6C66] text-[10px]">
              Years Active
            </span>
          </div>
          <span className="text-[#DCD9D2]" aria-hidden="true">|</span>
          <div>
            <span className="font-display text-2xl font-medium text-[#A67C37] tabular-nums mr-1.5">
              <AnimatedCounter value={4} duration={0.9} />
            </span>
            <span className="uppercase tracking-[0.14em] text-[#6E6C66] text-[10px]">
              Generations
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Interactive Timeline Rail (Scrollable on narrow mobile) */}
      <div className="overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
        <div className="relative min-w-[600px] pt-3 pb-2">
          {/* Continuous Track Line */}
          <motion.div
            className="absolute top-[25px] left-[4%] right-[4%] h-px bg-[#DCD9D2] origin-left"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : undefined}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            aria-hidden="true"
          />
          <motion.div
            className="absolute top-[25px] left-[4%] h-[2px] bg-[#A67C37]"
            animate={{
              width: `${(selectedIdx / (LYRICAL_MILESTONES.length - 1)) * 92}%`,
            }}
            transition={{ type: 'spring', stiffness: 180, damping: 26 }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-6 gap-2">
            {LYRICAL_MILESTONES.map((item, idx) => {
              const isSelected = item.id === selectedId;
              const isPassed = idx <= selectedIdx;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id, idx)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.07,
                    ease: EASE_EDITORIAL,
                  }}
                  whileTap={{ scale: 0.96 }}
                  className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none min-h-[78px]"
                  aria-pressed={isSelected}
                >
                  <span className="relative w-6 h-6 flex items-center justify-center">
                    {isSelected && !prefersReducedMotion && (
                      <motion.span
                        className="absolute inset-0 border border-[#A67C37]"
                        initial={{ scale: 1, opacity: 0.6 }}
                        animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
                        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
                        aria-hidden="true"
                      />
                    )}
                    <motion.span
                      animate={{
                        scale: isSelected ? 1.12 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                      className={`relative w-6 h-6 flex items-center justify-center border transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#141413] border-[#A67C37]'
                          : isPassed
                          ? 'bg-[#FAFAF8] border-[#A67C37]'
                          : 'bg-white border-[#CFCBC2] group-hover:border-[#A67C37]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 block transition-colors duration-200 ${
                          isSelected
                            ? 'bg-[#C9A461]'
                            : isPassed
                            ? 'bg-[#A67C37]'
                            : 'bg-[#CFCBC2] group-hover:bg-[#A67C37]'
                        }`}
                      />
                    </motion.span>
                  </span>

                  <span
                    className={`mt-3 font-display text-lg sm:text-xl font-medium tabular-nums transition-colors duration-200 ${
                      isSelected ? 'text-[#A67C37]' : 'text-[#141413] group-hover:text-[#A67C37]'
                    }`}
                  >
                    {item.year}
                  </span>

                  <span className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-[#6E6C66] line-clamp-1 px-1">
                    {item.era.split(' ')[0]} {item.era.split(' ')[1] || ''}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Era Inspection Plate with directional slide & crossfade */}
      <div className="p-5 sm:p-7 bg-[#FAFAF8] border border-[#E8E6E1] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : direction * 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: prefersReducedMotion ? 0 : direction * -14 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center"
          >
            <div className="lg:col-span-4 space-y-1.5 border-b lg:border-b-0 lg:border-r border-[#E8E6E1] pb-4 lg:pb-0 lg:pr-6">
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#A67C37] font-semibold tabular-nums">
                {selected.year} · {selected.era}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] leading-snug">
                {selected.title}
              </h3>
              <div className="text-xs text-[#6E6C66] pt-0.5">
                {selected.collaborators}
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-sm sm:text-[15px] text-[#3B3A37] leading-relaxed">
                {selected.impact}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
