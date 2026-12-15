import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { RoutePath, Language } from '../types';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface PolymathConvergenceInfographicProps {
  language: Language;
  onNavigate: (route: RoutePath) => void;
}

interface SphereNode {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  metric: string;
  submetric: string;
  summary: string;
  route: RoutePath;
  cta: string;
  cx: number;
  cy: number;
  textX: number;
  textYBase: number;
  orbitAngle: number;
}

const SPHERES: SphereNode[] = [
  {
    id: 'enterprise',
    index: '01',
    title: 'Enterprise Turnaround',
    shortLabel: 'ENTERPRISE',
    metric: '30+ Years',
    submetric: '12 Industry Verticals',
    summary:
      'Executive transformation across Unilever, Meghna Group ($88M to $388M), Shwapno (59 stores), and Achieve Consulting.',
    route: 'work',
    cta: 'Explore Work & Ventures',
    cx: 170,
    cy: 138,
    textX: 142,
    textYBase: 108,
    orbitAngle: -135,
  },
  {
    id: 'music',
    index: '02',
    title: 'Bengali Lyricism',
    shortLabel: 'LYRICISM',
    metric: '1,000+ Songs',
    submetric: '42+ Years of Craft',
    summary:
      'From the 1988 rock classic “Anonna” to contemporary cinema anthems and founding Gaanchill Music to safeguard artists’ rights.',
    route: 'music',
    cta: 'Explore Music Archive',
    cx: 330,
    cy: 138,
    textX: 358,
    textYBase: 108,
    orbitAngle: -45,
  },
  {
    id: 'craft',
    index: '03',
    title: 'Artisan Social Impact',
    shortLabel: 'ARTISAN IMPACT',
    metric: '900+ Women',
    submetric: '20+ Export Countries',
    summary:
      'Co-founding ASIX to connect rural Bangladeshi handloom weavers directly with global markets through dignified, fair trade.',
    route: 'work',
    cta: 'View ASIX Impact',
    cx: 170,
    cy: 282,
    textX: 142,
    textYBase: 274,
    orbitAngle: 135,
  },
  {
    id: 'ideas',
    index: '04',
    title: 'Mentorship & Books',
    shortLabel: 'MENTORSHIP',
    metric: 'IBA & 2 Books',
    submetric: 'Cognitive Frameworks',
    summary:
      'Teaching graduate cohorts at IBA, University of Dhaka, and authoring books on focus, decision-making, and mental resilience.',
    route: 'ideas',
    cta: 'Explore Books & Models',
    cx: 330,
    cy: 282,
    textX: 358,
    textYBase: 274,
    orbitAngle: 45,
  },
];

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
const AUTO_CYCLE_MS = 4500;

export const PolymathConvergenceInfographic: React.FC<PolymathConvergenceInfographicProps> = ({
  onNavigate,
}) => {
  const [activeId, setActiveId] = useState<string>('enterprise');
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [isHoveringStage, setIsHoveringStage] = useState<boolean>(false);
  const [pulseCount, setPulseCount] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.18 });
  const prefersReducedMotion = useReducedMotion();

  // Interactive 3D magnetic tilt values for the diagram stage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);

  const activeIndex = SPHERES.findIndex((s) => s.id === activeId);
  const active = SPHERES[activeIndex] || SPHERES[0];

  // Auto-cycle smoothly across disciplines when playing & not hovered
  useEffect(() => {
    if (prefersReducedMotion || !isAutoPlaying || isHoveringStage || !isInView) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = SPHERES.findIndex((s) => s.id === prev);
        return SPHERES[(idx + 1) % SPHERES.length].id;
      });
      setPulseCount((c) => c + 1);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isAutoPlaying, isHoveringStage, isInView]);

  const selectSphere = (id: string, pauseAuto = false) => {
    if (id !== activeId) {
      setActiveId(id);
      setPulseCount((c) => c + 1);
    }
    if (pauseAuto) {
      setIsAutoPlaying(false);
    }
  };

  const stepSphere = (delta: number) => {
    const nextIdx = (activeIndex + delta + SPHERES.length) % SPHERES.length;
    setActiveId(SPHERES[nextIdx].id);
    setPulseCount((c) => c + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normX);
    pointerY.set(normY);
  };

  const handlePointerLeave = () => {
    setIsHoveringStage(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={containerRef}
      className="bg-[#121211] text-[#FAFAF8] border border-[#262522] p-5 sm:p-8 lg:p-10 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Larger, Hyper-Interactive Architectural SVG Convergence Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsHoveringStage(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="lg:col-span-7 flex flex-col items-center"
        >
          {/* Top Diagram Bar with Interactive Playback & Step Controls */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-[#C9A461] pb-3.5 border-b border-[#262522]">
            <div className="flex items-center gap-2.5">
              <span>Visual Architecture</span>
              <span className="text-[#4E4C46]" aria-hidden="true">/</span>
              <span className="text-[#8F8C84] tabular-nums">Fig. 01 · Interactive Map</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => stepSphere(-1)}
                aria-label="Previous discipline"
                className="w-7 h-7 flex items-center justify-center border border-[#2B2925] text-[#A5A29B] hover:border-[#C9A461] hover:text-[#FAFAF8] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsAutoPlaying((p) => !p)}
                aria-label={isAutoPlaying ? 'Pause animation cycle' : 'Play animation cycle'}
                className={`h-7 px-2.5 flex items-center gap-1.5 border text-[9.5px] tracking-[0.16em] transition-colors cursor-pointer ${
                  isAutoPlaying
                    ? 'border-[#C9A461]/60 bg-[#C9A461]/10 text-[#E4C589]'
                    : 'border-[#2B2925] text-[#A5A29B] hover:border-[#C9A461] hover:text-[#FAFAF8]'
                }`}
              >
                {isAutoPlaying ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
                <span>{isAutoPlaying ? 'LIVE' : 'PLAY'}</span>
              </button>
              <button
                type="button"
                onClick={() => stepSphere(1)}
                aria-label="Next discipline"
                className="w-7 h-7 flex items-center justify-center border border-[#2B2925] text-[#A5A29B] hover:border-[#C9A461] hover:text-[#FAFAF8] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive 3D Tilting SVG Canvas — Significantly Larger Footprint */}
          <div className="w-full max-w-[600px] py-3 sm:py-5" style={{ perspective: 1000 }}>
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="w-full"
            >
              <svg
                viewBox="0 0 500 420"
                className="w-full h-auto select-none overflow-visible"
                role="img"
                aria-label="Interactive diagram showing four converging disciplines of Asif Iqbal: Enterprise Turnaround, Bengali Lyricism, Artisan Social Impact, and Mentorship & Books"
              >
                <defs>
                  {/* Dynamic warm radial ambient glow centered on the active sphere */}
                  <radialGradient id="activeSphereGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#C9A461" stopOpacity="0.28" />
                    <stop offset="55%" stopColor="#C9A461" stopOpacity="0.09" />
                    <stop offset="100%" stopColor="#C9A461" stopOpacity="0" />
                  </radialGradient>

                  {/* Core radiant sheen */}
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E4C589" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#121211" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Gliding Ambient Spotlight Behind Active Sphere */}
                <motion.circle
                  r="142"
                  fill="url(#activeSphereGlow)"
                  animate={{ cx: active.cx, cy: active.cy }}
                  transition={{ type: 'spring', stiffness: 90, damping: 20 }}
                />

                {/* Outer Continuously Rotating Compass Ring (Clockwise) */}
                <motion.g
                  style={{ originX: '250px', originY: '210px' }}
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
                >
                  <circle
                    cx="250"
                    cy="210"
                    r="188"
                    fill="none"
                    stroke="#2E2C27"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                  />
                  {/* Cardinal & Diagonal Brass Compass Ticks */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const isCardinal = deg % 90 === 0;
                    const r1 = isCardinal ? 182 : 185;
                    const r2 = isCardinal ? 194 : 191;
                    return (
                      <line
                        key={deg}
                        x1={250 + Math.cos(rad) * r1}
                        y1={210 + Math.sin(rad) * r1}
                        x2={250 + Math.cos(rad) * r2}
                        y2={210 + Math.sin(rad) * r2}
                        stroke="#C9A461"
                        strokeOpacity={isCardinal ? 0.55 : 0.25}
                        strokeWidth={isCardinal ? 1.2 : 0.9}
                      />
                    );
                  })}
                </motion.g>

                {/* Inner Counter-Rotating Orbital Ring (Counter-Clockwise) */}
                <motion.g
                  style={{ originX: '250px', originY: '210px' }}
                  animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                  transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                >
                  <circle
                    cx="250"
                    cy="210"
                    r="128"
                    fill="none"
                    stroke="#C9A461"
                    strokeOpacity="0.14"
                    strokeWidth="1"
                    strokeDasharray="1 9"
                  />
                  {/* Orbiting golden micro-satellites */}
                  <circle cx="378" cy="210" r="2.2" fill="#C9A461" fillOpacity="0.6" />
                  <circle cx="122" cy="210" r="1.8" fill="#E4C589" fillOpacity="0.45" />
                </motion.g>

                {/* Architectural Crosshairs */}
                <motion.line
                  x1="250"
                  y1="14"
                  x2="250"
                  y2="406"
                  stroke="#242320"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={isInView ? { pathLength: 1, opacity: 1 } : undefined}
                  transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                />
                <motion.line
                  x1="34"
                  y1="210"
                  x2="466"
                  y2="210"
                  stroke="#242320"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={isInView ? { pathLength: 1, opacity: 1 } : undefined}
                  transition={{ duration: 0.9, delay: 0.1, ease: EASE_EDITORIAL }}
                />

                {/* Synergy Network Lines Between Active Sphere & Sibling Spheres */}
                {SPHERES.filter((s) => s.id !== active.id).map((sibling) => (
                  <g key={`link-${active.id}-${sibling.id}`}>
                    <motion.line
                      x1={active.cx}
                      y1={active.cy}
                      x2={sibling.cx}
                      y2={sibling.cy}
                      stroke="#C9A461"
                      strokeWidth="1"
                      strokeDasharray="2 5"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.28 }}
                      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                    />
                    {!prefersReducedMotion && (
                      <motion.circle
                        r="2"
                        fill="#C9A461"
                        initial={{ cx: active.cx, cy: active.cy, opacity: 0 }}
                        animate={{
                          cx: [active.cx, sibling.cx],
                          cy: [active.cy, sibling.cy],
                          opacity: [0, 0.75, 0],
                        }}
                        transition={{
                          duration: 2.3,
                          repeat: Infinity,
                          repeatDelay: 0.5,
                          ease: 'easeInOut',
                        }}
                      />
                    )}
                  </g>
                ))}

                {/* Primary Luminous Energy Conduit: Active Sphere -> Central Core */}
                <motion.line
                  key={`conduit-${active.id}`}
                  x1={active.cx}
                  y1={active.cy}
                  x2="250"
                  y2="210"
                  stroke="#E4C589"
                  strokeWidth="1.6"
                  strokeDasharray="3 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.85 }}
                  transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                />
                {!prefersReducedMotion && (
                  <>
                    <motion.circle
                      key={`pulse-a-${active.id}`}
                      r="3.4"
                      fill="#E4C589"
                      initial={{ cx: active.cx, cy: active.cy, opacity: 0 }}
                      animate={{
                        cx: [active.cx, 250],
                        cy: [active.cy, 210],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 1.45,
                        repeat: Infinity,
                        repeatDelay: 0.35,
                        ease: 'easeInOut',
                      }}
                    />
                    <motion.circle
                      key={`pulse-b-${active.id}`}
                      r="2.2"
                      fill="#FAFAF8"
                      initial={{ cx: 250, cy: 210, opacity: 0 }}
                      animate={{
                        cx: [250, active.cx],
                        cy: [210, active.cy],
                        opacity: [0, 0.85, 0],
                      }}
                      transition={{
                        duration: 1.8,
                        delay: 0.7,
                        repeat: Infinity,
                        repeatDelay: 0.35,
                        ease: 'easeInOut',
                      }}
                    />
                  </>
                )}

                {/* Four Large Intersecting Discipline Spheres */}
                {SPHERES.map((node, idx) => {
                  const isSelected = node.id === activeId;
                  return (
                    <motion.g
                      key={node.id}
                      onMouseEnter={() => selectSphere(node.id, false)}
                      onClick={() => selectSphere(node.id, true)}
                      className="cursor-pointer focus:outline-none"
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.title}: ${node.metric}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectSphere(node.id, true);
                        }
                      }}
                      initial={{ opacity: 0, scale: 0.86 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : undefined}
                      transition={{
                        duration: 0.65,
                        delay: 0.1 + idx * 0.08,
                        ease: EASE_EDITORIAL,
                      }}
                      style={{ originX: `${node.cx}px`, originY: `${node.cy}px` }}
                    >
                      {/* Dual Concentric Expanding Pulse Rings on Active Sphere */}
                      {isSelected && !prefersReducedMotion && (
                        <>
                          <motion.circle
                            cx={node.cx}
                            cy={node.cy}
                            fill="none"
                            stroke="#C9A461"
                            strokeWidth="1.2"
                            initial={{ r: 102, opacity: 0.55 }}
                            animate={{ r: [102, 118], opacity: [0.55, 0] }}
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              ease: 'easeOut',
                            }}
                          />
                          <motion.circle
                            cx={node.cx}
                            cy={node.cy}
                            fill="none"
                            stroke="#E4C589"
                            strokeWidth="0.9"
                            initial={{ r: 102, opacity: 0.4 }}
                            animate={{ r: [102, 114], opacity: [0.4, 0] }}
                            transition={{
                              duration: 2.2,
                              delay: 1.1,
                              repeat: Infinity,
                              ease: 'easeOut',
                            }}
                          />
                        </>
                      )}

                      {/* Primary Sphere Disc */}
                      <motion.circle
                        cx={node.cx}
                        cy={node.cy}
                        animate={{
                          r: isSelected ? 102 : 95,
                          fill: isSelected
                            ? 'rgba(201, 164, 97, 0.16)'
                            : 'rgba(255, 255, 255, 0.025)',
                          stroke: isSelected ? '#E4C589' : '#3C3A35',
                          strokeWidth: isSelected ? 2 : 1.1,
                        }}
                        whileHover={{
                          r: isSelected ? 104 : 99,
                          fill: isSelected
                            ? 'rgba(201, 164, 97, 0.21)'
                            : 'rgba(201, 164, 97, 0.09)',
                          stroke: isSelected ? '#F0D59C' : '#9E824D',
                        }}
                        transition={{ type: 'spring', stiffness: 230, damping: 22 }}
                      />

                      {/* Inner Hairline Architectural Ring on Active Sphere */}
                      <motion.circle
                        cx={node.cx}
                        cy={node.cy}
                        fill="none"
                        stroke="#C9A461"
                        strokeDasharray="2 4"
                        animate={{
                          r: isSelected ? 93 : 88,
                          strokeOpacity: isSelected ? 0.45 : 0,
                        }}
                        transition={{ duration: 0.35 }}
                      />

                      {/* Orbiting luminous dot along active sphere perimeter */}
                      {isSelected && !prefersReducedMotion && (
                        <motion.g
                          style={{ originX: `${node.cx}px`, originY: `${node.cy}px` }}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
                        >
                          <circle cx={node.cx + 102} cy={node.cy} r="3" fill="#E4C589" />
                        </motion.g>
                      )}

                      {/* Sphere Typography — Cleanly Sized & Spaced */}
                      <text
                        x={node.textX}
                        y={node.textYBase}
                        textAnchor="middle"
                        fill={isSelected ? '#E4C589' : '#8F8C84'}
                        fontSize="10.5"
                        letterSpacing="2.2"
                        fontFamily="Inter, sans-serif"
                        style={{ transition: 'fill 260ms ease' }}
                      >
                        {node.index}
                      </text>
                      <text
                        x={node.textX}
                        y={node.textYBase + 24}
                        textAnchor="middle"
                        fill={isSelected ? '#FAFAF8' : '#D6D3CD'}
                        fontSize={isSelected ? '19' : '17.5'}
                        fontWeight="500"
                        fontFamily="Cormorant Garamond, Georgia, serif"
                        style={{ transition: 'all 260ms ease' }}
                      >
                        {node.metric}
                      </text>
                      <text
                        x={node.textX}
                        y={node.textYBase + 43}
                        textAnchor="middle"
                        fill={isSelected ? '#E4C589' : '#8F8C84'}
                        fontSize="9.2"
                        letterSpacing="1.2"
                        fontFamily="Inter, sans-serif"
                        style={{ transition: 'fill 260ms ease' }}
                      >
                        {node.shortLabel}
                      </text>
                    </motion.g>
                  );
                })}

                {/* Click-Triggered Core Shockwave Ripple */}
                <AnimatePresence>
                  {!prefersReducedMotion && (
                    <motion.circle
                      key={`shockwave-${pulseCount}`}
                      cx="250"
                      cy="210"
                      fill="none"
                      stroke="#E4C589"
                      strokeWidth="1.5"
                      initial={{ r: 48, opacity: 0.7 }}
                      animate={{ r: 108, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
                    />
                  )}
                </AnimatePresence>

                {/* Central Interactive Convergence Core (Click to Cycle Next) */}
                <motion.g
                  onClick={() => stepSphere(1)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label="Strategy meets Soul core — click to cycle next discipline"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      stepSphere(1);
                    }
                  }}
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : undefined}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  style={{ originX: '250px', originY: '210px' }}
                >
                  {/* Soft ambient core halo */}
                  <circle cx="250" cy="210" r="64" fill="url(#coreGlow)" />

                  {/* Breathing harmonic ring */}
                  {!prefersReducedMotion && (
                    <motion.circle
                      cx="250"
                      cy="210"
                      fill="none"
                      stroke="#C9A461"
                      strokeWidth="1.2"
                      animate={{
                        r: [48, 56, 48],
                        strokeOpacity: [0.45, 0.12, 0.45],
                      }}
                      transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  )}

                  {/* Rotating Directional Compass Needle Pointing to Active Sphere */}
                  <motion.g
                    style={{ originX: '250px', originY: '210px' }}
                    animate={{ rotate: active.orbitAngle }}
                    transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                  >
                    <polygon points="306,210 296,205.5 296,214.5" fill="#E4C589" />
                  </motion.g>

                  <circle
                    cx="250"
                    cy="210"
                    r="48"
                    fill="#121211"
                    stroke="#E4C589"
                    strokeWidth="1.75"
                  />
                  <circle
                    cx="250"
                    cy="210"
                    r="41"
                    fill="rgba(201, 164, 97, 0.12)"
                    stroke="#C9A461"
                    strokeOpacity="0.4"
                    strokeWidth="1"
                  />
                  <text
                    x="250"
                    y="206"
                    textAnchor="middle"
                    fill="#E4C589"
                    fontSize="14.5"
                    fontStyle="italic"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                  >
                    Strategy
                  </text>
                  <text
                    x="250"
                    y="223"
                    textAnchor="middle"
                    fill="#FAFAF8"
                    fontSize="14.5"
                    fontStyle="italic"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                  >
                    × Soul
                  </text>
                </motion.g>
              </svg>
            </motion.div>
          </div>

          {/* Subtle Auto-Cycle Progress Hairline Indicator */}
          <div className="w-full max-w-[540px] flex items-center gap-3 pt-1">
            <span className="text-[9.5px] uppercase tracking-[0.18em] text-[#7D7A72] shrink-0">
              Hover or click any sphere
            </span>
            <div className="flex-1 h-[2px] bg-[#242320] overflow-hidden">
              {isAutoPlaying && !isHoveringStage && !prefersReducedMotion ? (
                <motion.div
                  key={`progress-${active.id}-${pulseCount}`}
                  className="h-full bg-[#C9A461] origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }}
                />
              ) : (
                <div
                  className="h-full bg-[#C9A461]/70 transition-all duration-300"
                  style={{ width: `${((activeIndex + 1) / SPHERES.length) * 100}%` }}
                />
              )}
            </div>
            <span className="text-[10px] tabular-nums text-[#C9A461] font-medium shrink-0">
              0{activeIndex + 1} / 04
            </span>
          </div>
        </div>

        {/* Right: Interactive Discipline Selector & Verified Proof */}
        <div className="lg:col-span-5 space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#C9A461] font-medium">
              The Polymath Ecosystem
            </div>
            <h3 className="font-display text-2xl sm:text-[32px] font-medium text-[#FAFAF8] leading-[1.15]">
              Four Interlocking Disciplines, One Ethic of Building
            </h3>
            <p className="text-xs sm:text-sm text-[#A5A29B] leading-relaxed">
              Move across the orbital diagram or select a discipline below to inspect how commercial scale, lyricism, artisan empowerment, and mentorship converge.
            </p>
          </div>

          {/* Interactive 2x2 Quadrant Selector with shared-layout active accent */}
          <div className="grid grid-cols-2 gap-2.5">
            {SPHERES.map((node) => {
              const isSelected = node.id === activeId;
              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => selectSphere(node.id, false)}
                  onClick={() => selectSphere(node.id, true)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`relative p-3.5 text-left border transition-colors duration-300 cursor-pointer min-h-[72px] overflow-hidden ${
                    isSelected
                      ? 'bg-[#1D1C18] border-[#E4C589] text-[#FAFAF8]'
                      : 'bg-[#161513] border-[#262522] text-[#A5A29B] hover:border-[#49463E] hover:text-[#FAFAF8]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="polymath-active-accent"
                      className="absolute top-0 inset-x-0 h-[2px] bg-[#E4C589]"
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    />
                  )}
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
                    <span className={isSelected ? 'text-[#E4C589] font-semibold' : 'text-[#77746D]'}>
                      {node.index}
                    </span>
                    <span className="tabular-nums text-[#E4C589] font-medium">{node.metric}</span>
                  </div>
                  <div className="font-display text-base sm:text-lg font-medium mt-1 leading-tight">
                    {node.title}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Sphere Reading Panel with smooth crossfade & slide */}
          <div className="p-4 sm:p-5 bg-[#181715] border border-[#2D2B26] min-h-[164px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                className="space-y-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#262522] pb-2.5">
                  <span className="font-display text-xl sm:text-2xl font-medium text-[#FAFAF8]">
                    {active.title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#E4C589] tabular-nums">
                    {active.metric} · {active.submetric}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#D6D3CD] leading-relaxed">
                  {active.summary}
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate(active.route)}
                  className="group min-h-[38px] inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E4C589] hover:text-white transition-colors cursor-pointer"
                >
                  <span>{active.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
