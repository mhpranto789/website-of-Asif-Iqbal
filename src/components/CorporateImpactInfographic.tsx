import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Language } from '../types';
import { AnimatedCounter } from './AnimatedCounter';

interface CorporateImpactInfographicProps {
  language: Language;
}

const TOTAL_SHWAPNO_STORES = 59;
const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const CorporateImpactInfographic: React.FC<CorporateImpactInfographicProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.18 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      ref={containerRef}
      className="bg-white border border-[#E8E6E1] p-5 sm:p-8 lg:p-10 space-y-7 sm:space-y-8"
    >
      {/* Infographic Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E8E6E1] pb-5">
        <div className="space-y-1">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#A67C37] font-medium">
            Impact At A Glance · Verified Historical Scale
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141413]">
            Turnaround & Venture Metrics
          </h3>
        </div>
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#6E6C66] tabular-nums">
          30+ Years · 12 Industry Verticals
        </span>
      </div>

      {/* Three Visual Data Exhibits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 lg:divide-x divide-[#E8E6E1]">
        {/* Exhibit 01: Meghna Group Revenue Expansion ($88M -> $388M) */}
        <div className="lg:pr-8 space-y-4 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.16em] text-[#6E6C66]">
              <span className="text-[#A67C37] font-semibold">Exhibit 01</span>
              <span className="tabular-nums">4.4× Expansion</span>
            </div>
            <h4 className="font-display text-xl sm:text-2xl font-medium text-[#141413]">
              Meghna Group Revenue Scale
            </h4>
            <p className="text-xs text-[#575550] leading-relaxed">
              Commercial restructuring and brand expansion recorded during executive leadership.
            </p>
          </div>

          {/* Proportional SVG Bar Comparison with animated growth */}
          <div className="bg-[#FAFAF8] border border-[#EFECE7] p-4 sm:p-5">
            <svg
              viewBox="0 0 280 154"
              className="w-full h-auto"
              role="img"
              aria-label="Meghna Group revenue grew from 88 million USD to 388 million USD, a 4.4 times expansion"
            >
              {/* Subtle horizontal reference grid */}
              <line x1="20" y1="26" x2="260" y2="26" stroke="#EAE7E0" strokeWidth="1" strokeDasharray="2 3" />
              <line x1="20" y1="74" x2="260" y2="74" stroke="#EAE7E0" strokeWidth="1" strokeDasharray="2 3" />
              <line x1="20" y1="122" x2="260" y2="122" stroke="#DCD9D2" strokeWidth="1.2" />

              {/* Animated Growth Arc Arrow */}
              <motion.path
                d="M 86 96 Q 134 38 174 34"
                fill="none"
                stroke="#A67C37"
                strokeWidth="1.4"
                strokeDasharray="3 3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 1 } : undefined}
                transition={{ duration: 0.85, delay: 0.55, ease: EASE_EDITORIAL }}
              />
              <motion.polygon
                points="174,34 166,31 168,39"
                fill="#A67C37"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={isInView ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: 0.3, delay: 1.25, ease: EASE_EDITORIAL }}
                style={{ originX: '170px', originY: '35px' }}
              />
              <motion.text
                x="126"
                y="46"
                textAnchor="middle"
                fill="#A67C37"
                fontSize="10"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
                initial={{ opacity: 0, y: 6 }}
                animate={isInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.45, delay: 0.95, ease: EASE_EDITORIAL }}
              >
                +$300M
              </motion.text>

              {/* Baseline Bar: $88M (height = 22px, grows upward from y=122) */}
              <motion.rect
                x="46"
                width="54"
                fill="#CFCBC2"
                initial={{ y: 122, height: 0 }}
                animate={isInView ? { y: 100, height: 22 } : undefined}
                transition={{ duration: 0.65, delay: 0.15, ease: EASE_EDITORIAL }}
              />
              <motion.text
                x="73"
                y="93"
                textAnchor="middle"
                fill="#575550"
                fontSize="12"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
                initial={{ opacity: 0, y: 6 }}
                animate={isInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.45, delay: 0.5, ease: EASE_EDITORIAL }}
              >
                $88M
              </motion.text>
              <text
                x="73"
                y="139"
                textAnchor="middle"
                fill="#6E6C66"
                fontSize="9.5"
                letterSpacing="0.8"
                fontFamily="Inter, sans-serif"
              >
                BASELINE
              </text>

              {/* Peak Bar: $388M (height = 96px — exact 4.41x proportion, grows smoothly upward) */}
              <motion.rect
                x="176"
                width="54"
                fill="#141413"
                initial={{ y: 122, height: 0 }}
                animate={isInView ? { y: 26, height: 96 } : undefined}
                transition={{ duration: 0.95, delay: 0.35, ease: EASE_EDITORIAL }}
              />
              <motion.rect
                x="176"
                width="54"
                height="4"
                fill="#A67C37"
                initial={{ y: 122, opacity: 0 }}
                animate={isInView ? { y: 26, opacity: 1 } : undefined}
                transition={{ duration: 0.95, delay: 0.35, ease: EASE_EDITORIAL }}
              />
              <motion.text
                x="203"
                y="19"
                textAnchor="middle"
                fill="#141413"
                fontSize="13"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
                initial={{ opacity: 0, y: 8 }}
                animate={isInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.45, delay: 0.95, ease: EASE_EDITORIAL }}
              >
                $388M
              </motion.text>
              <text
                x="203"
                y="139"
                textAnchor="middle"
                fill="#141413"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="0.8"
                fontFamily="Inter, sans-serif"
              >
                EXPANDED
              </text>
            </svg>
          </div>
        </div>

        {/* Exhibit 02: Shwapno Retail Rollout (0 -> 59 Stores in < 24 Months) */}
        <div className="lg:px-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#EFECE7] space-y-4 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.16em] text-[#6E6C66]">
              <span className="text-[#A67C37] font-semibold">Exhibit 02</span>
              <span className="tabular-nums">&lt; 24 Months</span>
            </div>
            <h4 className="font-display text-xl sm:text-2xl font-medium text-[#141413]">
              Shwapno Retail Velocity
            </h4>
            <p className="text-xs text-[#575550] leading-relaxed">
              Each mark represents one operational grocery outlet built from inception to 59 stores.
            </p>
          </div>

          {/* 59-Outlet Architectural Matrix with staggered materialization */}
          <div className="bg-[#FAFAF8] border border-[#EFECE7] p-4 sm:p-5 space-y-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-3xl font-medium text-[#141413] tabular-nums leading-none">
                0 → <AnimatedCounter value={TOTAL_SHWAPNO_STORES} duration={1.4} />
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#A67C37] font-semibold">
                Operational Outlets
              </span>
            </div>

            <div
              className="grid grid-cols-10 gap-1.5"
              role="img"
              aria-label="Dot matrix showing 59 operational Shwapno retail stores built in under two years"
            >
              {Array.from({ length: 60 }).map((_, idx) => {
                const isStore = idx < TOTAL_SHWAPNO_STORES;
                const isHighlight = idx >= 49 && isStore;
                return (
                  <motion.span
                    key={idx}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.35 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : undefined}
                    whileHover={isStore ? { scale: 1.25 } : undefined}
                    transition={{
                      duration: 0.28,
                      delay: prefersReducedMotion ? 0 : 0.1 + idx * 0.015,
                      ease: EASE_EDITORIAL,
                    }}
                    className={`aspect-square block ${
                      !isStore
                        ? 'border border-dashed border-[#DCD9D2] bg-transparent'
                        : isHighlight
                        ? 'bg-[#A67C37]'
                        : 'bg-[#141413]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em] text-[#6E6C66] pt-1 border-t border-[#EFECE7]">
              <span>1 Square = 1 Store</span>
              <span className="tabular-nums">Under 2 Years</span>
            </div>
          </div>
        </div>

        {/* Exhibit 03: ASIX Global Artisan Bridge */}
        <div className="lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#EFECE7] space-y-4 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.16em] text-[#6E6C66]">
              <span className="text-[#A67C37] font-semibold">Exhibit 03</span>
              <span className="tabular-nums">Direct Fair Trade</span>
            </div>
            <h4 className="font-display text-xl sm:text-2xl font-medium text-[#141413]">
              ASIX Artisan-to-Global Bridge
            </h4>
            <p className="text-xs text-[#575550] leading-relaxed">
              Connecting rural Bangladeshi handloom weavers directly to international markets.
            </p>
          </div>

          {/* Architectural Flow Diagram with continuous luminous export pulse */}
          <div className="bg-[#121211] text-[#FAFAF8] p-4 sm:p-5 space-y-4">
            <svg
              viewBox="0 0 280 124"
              className="w-full h-auto"
              role="img"
              aria-label="Flow diagram showing 900 plus rural women artisans connected via ASIX fair trade to over 20 export countries"
            >
              {/* Connecting Flow Line drawing smoothly */}
              <motion.line
                x1="84"
                y1="54"
                x2="196"
                y2="54"
                stroke="#C9A461"
                strokeWidth="1.4"
                strokeDasharray="3 3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 0.75 } : undefined}
                transition={{ duration: 0.9, delay: 0.3, ease: EASE_EDITORIAL }}
              />
              <polygon points="116,54 110,50.5 110,57.5" fill="#C9A461" fillOpacity="0.85" />
              <polygon points="196,54 190,50.5 190,57.5" fill="#C9A461" fillOpacity="0.85" />

              {/* Continuous gliding value-flow pulse dots from Artisans -> ASIX -> Countries */}
              {!prefersReducedMotion && isInView && (
                <>
                  <motion.circle
                    cy="54"
                    r="2.4"
                    fill="#E4C589"
                    initial={{ cx: 84, opacity: 0 }}
                    animate={{ cx: [84, 115], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
                  />
                  <motion.circle
                    cy="54"
                    r="2.4"
                    fill="#E4C589"
                    initial={{ cx: 164, opacity: 0 }}
                    animate={{ cx: [164, 195], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 1.8,
                      delay: 0.9,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      repeatDelay: 0.4,
                    }}
                  />
                </>
              )}

              {/* Left Node: 900+ Artisans */}
              <motion.g
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE_EDITORIAL }}
              >
                <rect x="8" y="24" width="76" height="60" fill="#1C1B18" stroke="#3A3834" strokeWidth="1" />
                <text
                  x="46"
                  y="51"
                  textAnchor="middle"
                  fill="#FAFAF8"
                  fontSize="16"
                  fontWeight="600"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                >
                  900+
                </text>
                <text
                  x="46"
                  y="68"
                  textAnchor="middle"
                  fill="#C9A461"
                  fontSize="8"
                  letterSpacing="1"
                  fontFamily="Inter, sans-serif"
                >
                  ARTISANS
                </text>
              </motion.g>

              {/* Center Hub: ASIX with breathing halo */}
              <motion.g
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: 0.6, delay: 0.35, ease: EASE_EDITORIAL }}
                style={{ originX: '140px', originY: '54px' }}
              >
                {!prefersReducedMotion && (
                  <motion.circle
                    cx="140"
                    cy="54"
                    fill="none"
                    stroke="#C9A461"
                    strokeWidth="1"
                    animate={{ r: [24, 30], strokeOpacity: [0.5, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <circle cx="140" cy="54" r="24" fill="#121211" stroke="#C9A461" strokeWidth="1.5" />
                <text
                  x="140"
                  y="58"
                  textAnchor="middle"
                  fill="#E4C589"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="1.6"
                  fontFamily="Inter, sans-serif"
                >
                  ASIX
                </text>
              </motion.g>

              {/* Right Node: 20+ Countries */}
              <motion.g
                initial={{ opacity: 0, x: 10 }}
                animate={isInView ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.6, delay: 0.5, ease: EASE_EDITORIAL }}
              >
                <rect
                  x="196"
                  y="24"
                  width="76"
                  height="60"
                  fill="#1C1B18"
                  stroke="#C9A461"
                  strokeOpacity="0.6"
                  strokeWidth="1"
                />
                <text
                  x="234"
                  y="51"
                  textAnchor="middle"
                  fill="#FAFAF8"
                  fontSize="16"
                  fontWeight="600"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                >
                  20+
                </text>
                <text
                  x="234"
                  y="68"
                  textAnchor="middle"
                  fill="#C9A461"
                  fontSize="8"
                  letterSpacing="1"
                  fontFamily="Inter, sans-serif"
                >
                  COUNTRIES
                </text>
              </motion.g>

              {/* Bottom caption inside SVG */}
              <text
                x="140"
                y="109"
                textAnchor="middle"
                fill="#9E9B93"
                fontSize="8.5"
                letterSpacing="1.2"
                fontFamily="Inter, sans-serif"
              >
                RURAL HANDLOOM · DIRECT ETHICAL EXPORT
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
