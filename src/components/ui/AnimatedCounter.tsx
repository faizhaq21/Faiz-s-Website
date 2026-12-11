import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { PREMIUM_EASE } from '../../lib/motion';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
  highlightOnComplete?: boolean;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.35,
  delay = 0,
  highlightOnComplete = true,
  className = ''
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const [hasCompleted, setHasCompleted] = useState<boolean>(Boolean(prefersReducedMotion));
  const [displayValue, setDisplayValue] = useState<string>(() =>
    prefersReducedMotion ? value.toFixed(decimals) : (0).toFixed(decimals)
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value.toFixed(decimals));
      setHasCompleted(true);
      return;
    }

    if (!isInView) return;

    setHasCompleted(false);
    const controls = animate(0, value, {
      duration,
      delay,
      ease: PREMIUM_EASE,
      onUpdate: (latest) => {
        setDisplayValue(latest.toFixed(decimals));
      },
      onComplete: () => {
        setDisplayValue(value.toFixed(decimals));
        setHasCompleted(true);
      }
    });

    return () => controls.stop();
  }, [isInView, value, decimals, duration, delay, prefersReducedMotion]);

  return (
    <motion.span
      ref={ref}
      animate={
        !prefersReducedMotion && highlightOnComplete && hasCompleted
          ? { scale: [1, 1.055, 1] }
          : undefined
      }
      transition={{ duration: 0.36, ease: PREMIUM_EASE }}
      className={`inline-flex items-baseline tabular-nums origin-left ${className}`}
    >
      {prefix && <span>{prefix}</span>}
      <span>{displayValue}</span>
      {suffix && (
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0.45, y: 2 }}
          animate={
            prefersReducedMotion
              ? undefined
              : hasCompleted
                ? { opacity: 1, y: 0 }
                : { opacity: 0.65, y: 1 }
          }
          transition={{ duration: 0.25, ease: PREMIUM_EASE }}
        >
          {suffix}
        </motion.span>
      )}
    </motion.span>
  );
};

export default AnimatedCounter;
