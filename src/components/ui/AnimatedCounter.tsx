import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { PREMIUM_EASE } from '../../lib/motion';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.25,
  className = ''
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(() =>
    prefersReducedMotion ? value.toFixed(decimals) : (0).toFixed(decimals)
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value.toFixed(decimals));
      return;
    }

    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: PREMIUM_EASE,
      onUpdate: (latest) => {
        setDisplayValue(latest.toFixed(decimals));
      },
      onComplete: () => {
        setDisplayValue(value.toFixed(decimals));
      }
    });

    return () => controls.stop();
  }, [isInView, value, decimals, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
