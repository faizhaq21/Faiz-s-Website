import React from 'react';
import { motion, type Variants } from 'motion/react';
import { HashHeading } from './HashHeading';
import { HEADER_VIEWPORT, PREMIUM_EASE } from '../../lib/motion';

export type SectionAccent = 'teal' | 'blue' | 'emerald' | 'amber' | 'indigo';

interface SectionHeaderProps {
  id: string;
  title: string;
  subtitle?: string;
  kicker: string;
  icon: React.ReactNode;
  sectionNumber?: string;
  accent?: SectionAccent;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

const ACCENT_STYLES: Record<
  SectionAccent,
  {
    container: string;
    topBar: string;
    glow: string;
    iconBox: string;
    kickerText: string;
    numberText: string;
  }
> = {
  teal: {
    container:
      'bg-white dark:bg-slate-900/85 border-slate-200/90 dark:border-slate-800/90',
    topBar: 'from-teal-500 via-cyan-500 to-blue-500',
    glow: 'bg-teal-500/10 dark:bg-teal-500/10',
    iconBox:
      'bg-teal-500/10 dark:bg-teal-500/15 border-teal-500/25 dark:border-teal-500/30 text-teal-700 dark:text-teal-300',
    kickerText: 'text-teal-700 dark:text-teal-400',
    numberText: 'text-slate-500 dark:text-slate-400'
  },
  blue: {
    container:
      'bg-white dark:bg-slate-900/85 border-slate-200/90 dark:border-slate-800/90',
    topBar: 'from-blue-600 via-sky-500 to-teal-500',
    glow: 'bg-blue-500/10 dark:bg-blue-500/10',
    iconBox:
      'bg-blue-500/10 dark:bg-blue-500/15 border-blue-500/25 dark:border-blue-500/30 text-blue-700 dark:text-blue-300',
    kickerText: 'text-blue-700 dark:text-blue-400',
    numberText: 'text-slate-500 dark:text-slate-400'
  },
  emerald: {
    container:
      'bg-white dark:bg-slate-900/85 border-slate-200/90 dark:border-slate-800/90',
    topBar: 'from-emerald-500 via-teal-500 to-cyan-500',
    glow: 'bg-emerald-500/10 dark:bg-emerald-500/10',
    iconBox:
      'bg-emerald-500/10 dark:bg-emerald-500/15 border-emerald-500/25 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
    kickerText: 'text-emerald-700 dark:text-emerald-400',
    numberText: 'text-slate-500 dark:text-slate-400'
  },
  amber: {
    container:
      'bg-white dark:bg-slate-900/85 border-slate-200/90 dark:border-slate-800/90',
    topBar: 'from-amber-500 via-orange-500 to-teal-500',
    glow: 'bg-amber-500/10 dark:bg-amber-500/10',
    iconBox:
      'bg-amber-500/10 dark:bg-amber-500/15 border-amber-500/25 dark:border-amber-500/30 text-amber-700 dark:text-amber-300',
    kickerText: 'text-amber-700 dark:text-amber-400',
    numberText: 'text-slate-500 dark:text-slate-400'
  },
  indigo: {
    container:
      'bg-white dark:bg-slate-900/85 border-slate-200/90 dark:border-slate-800/90',
    topBar: 'from-indigo-500 via-blue-500 to-teal-500',
    glow: 'bg-indigo-500/10 dark:bg-indigo-500/10',
    iconBox:
      'bg-indigo-500/10 dark:bg-indigo-500/15 border-indigo-500/25 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300',
    kickerText: 'text-indigo-700 dark:text-indigo-400',
    numberText: 'text-slate-500 dark:text-slate-400'
  }
};

const headerContainerVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: PREMIUM_EASE,
      when: 'beforeChildren',
      staggerChildren: 0.06
    }
  }
};

const ribbonVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0.4 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.6, ease: PREMIUM_EASE }
  }
};

const emblemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.45, ease: PREMIUM_EASE }
  }
};

const copyItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: PREMIUM_EASE }
  }
};

const controlsVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, delay: 0.08, ease: PREMIUM_EASE }
  }
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  id,
  title,
  subtitle,
  kicker,
  icon,
  sectionNumber,
  accent = 'teal',
  actions,
  children
}) => {
  const styles = ACCENT_STYLES[accent];

  return (
    <motion.div
      variants={headerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={HEADER_VIEWPORT}
      className={`print-section-header relative rounded-3xl border shadow-sm overflow-hidden transition-colors ${styles.container}`}
    >
      {/* Top Architectural Accent Hairline (GPU scaleX sweep) */}
      <motion.div
        variants={ribbonVariants}
        className={`print-hide-decor h-[3px] w-full origin-left bg-gradient-to-r ${styles.topBar}`}
        aria-hidden="true"
      />

      {/* Subtle Ambient Corner Glow & Architectural Coordinate Grid */}
      <div
        className={`print-hide-decor absolute -top-24 -right-20 w-80 h-80 rounded-full blur-3xl pointer-events-none ${styles.glow}`}
        aria-hidden="true"
      />
      <div
        className="print-hide-decor bg-editorial-grid absolute inset-y-0 right-0 w-3/5 pointer-events-none opacity-80"
        style={{
          maskImage: 'linear-gradient(to left, rgba(0,0,0,0.85), transparent)',
          WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.85), transparent)'
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 p-5 sm:p-7 lg:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
            {/* Desktop / Tablet Representative Section Icon Emblem */}
            <motion.div
              variants={emblemVariants}
              className={`hidden sm:flex w-13 h-13 md:w-14 md:h-14 rounded-2xl border items-center justify-center shrink-0 shadow-xs ring-1 ring-inset ring-white/60 dark:ring-white/5 mt-0.5 ${styles.iconBox} [&_svg]:w-6 [&_svg]:h-6 md:[&_svg]:w-7 md:[&_svg]:h-7`}
              aria-hidden="true"
            >
              {icon}
            </motion.div>

            <div className="space-y-2.5 min-w-0">
              {/* Editorial Kicker Row with Compact Mobile Icon & Section Index */}
              <motion.div variants={copyItemVariants} className="flex flex-wrap items-center gap-2.5">
                <div
                  className={`sm:hidden w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 shadow-xs ${styles.iconBox} [&_svg]:w-4 [&_svg]:h-4`}
                  aria-hidden="true"
                >
                  {icon}
                </div>
                <div className={`text-xs font-bold uppercase tracking-wider ${styles.kickerText}`}>
                  {kicker}
                </div>
                {sectionNumber && (
                  <>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      /
                    </span>
                    <span className={`text-xs font-mono font-bold tabular-nums ${styles.numberText}`}>
                      {sectionNumber}
                    </span>
                  </>
                )}
              </motion.div>

              <motion.div variants={copyItemVariants}>
                <HashHeading id={id} title={title} />
              </motion.div>

              {subtitle && (
                <motion.p
                  variants={copyItemVariants}
                  className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl"
                >
                  {subtitle}
                </motion.p>
              )}
            </div>
          </div>

          {actions && (
            <motion.div variants={controlsVariants} className="shrink-0 flex flex-wrap items-center gap-2">
              {actions}
            </motion.div>
          )}
        </div>

        {/* Optional Embedded Filter Controls / Tabs */}
        {children && (
          <motion.div variants={controlsVariants} className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
            {children}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default SectionHeader;
