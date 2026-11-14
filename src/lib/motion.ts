import type { Variants } from 'motion/react';

export const PREMIUM_EASE = [0.16, 1, 0.3, 1] as const;

export const SHARED_LAYOUT_TRANSITION = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 32,
  mass: 0.9
};

export const SECTION_VIEWPORT = {
  once: true,
  amount: 0.01
} as const;

export const HEADER_VIEWPORT = {
  once: true,
  amount: 0.05
} as const;

export function createStaggerContainer(
  staggerChildren = 0.08,
  delayChildren = 0.14
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren
      }
    }
  };
}

export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.985
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: PREMIUM_EASE
    }
  }
};

export function createDelayedReveal(delay = 0.16, y = 24): Variants {
  return {
    hidden: {
      opacity: 0,
      y
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        delay,
        ease: PREMIUM_EASE
      }
    }
  };
}

export const PAGE_FADE_SLIDE_VARIANTS: Variants = {
  initial: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 18 : -18,
    y: 8
  }),
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.28,
      ease: PREMIUM_EASE
    }
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -14 : 14,
    y: -6,
    transition: {
      duration: 0.16,
      ease: [0.4, 0, 1, 1]
    }
  })
};
