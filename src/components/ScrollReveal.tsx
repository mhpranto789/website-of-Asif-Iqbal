import React, { useRef } from 'react';
import { motion, HTMLMotionProps, Variants, useInView, useScroll, useSpring } from 'motion/react';

// Fluid architectural editorial reveal — GPU-composited transform & opacity only
interface ScrollSectionProps extends HTMLMotionProps<'section'> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
  once?: boolean;
  amount?: number | 'some' | 'all';
}

export const ScrollSection: React.FC<ScrollSectionProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
  duration = 0.56,
  once = true,
  amount = 0.08,
  ...props
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: Math.min(yOffset, 28) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: Math.min(duration, 0.62),
        delay: Math.min(delay, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
};

interface ScrollRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'zoom' | 'none';
  distance?: number;
  duration?: number;
  once?: boolean;
  amount?: number | 'some' | 'all';
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 18,
  duration = 0.5,
  once = true,
  amount = 0.08,
  ...props
}) => {
  const d = Math.min(distance, 24);
  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: d, x: 0, scale: 1 };
      case 'down':
        return { opacity: 0, y: -d, x: 0, scale: 1 };
      case 'left':
        return { opacity: 0, x: d, y: 0, scale: 1 };
      case 'right':
        return { opacity: 0, x: -d, y: 0, scale: 1 };
      case 'zoom':
        return { opacity: 0, x: 0, y: 8, scale: 0.97 };
      case 'none':
      default:
        return { opacity: 0, x: 0, y: 0, scale: 1 };
    }
  };

  return (
    <motion.div
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount }}
      transition={{
        duration: Math.min(duration, 0.58),
        delay: Math.min(delay, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  viewportMargin?: string;
  once?: boolean;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  viewportMargin = '0px',
  once = true,
  ...props
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.06, margin: viewportMargin }}
      variants={staggerContainerVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<HTMLMotionProps<'div'>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <motion.div variants={staggerItemVariants} className={className} {...props}>
      {children}
    </motion.div>
  );
};

export const ScrollProgressBar: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className={`h-[2px] bg-[#A67C37] origin-left pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
};

export const useIntersectionReveal = (options?: {
  once?: boolean;
  amount?: number | 'some' | 'all';
  margin?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: options?.once ?? true,
    amount: options?.amount ?? 0.12,
  });

  return { ref, isInView };
};
