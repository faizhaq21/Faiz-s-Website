import React from 'react';
import { motion } from 'motion/react';

export interface AnimatedTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  activePillClassName?: string;
  activeTextClassName?: string;
}

interface AnimatedTabBarProps {
  layoutId: string;
  tabs: AnimatedTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  defaultActivePillClassName?: string;
  defaultActiveTextClassName?: string;
  containerClassName?: string;
}

export const AnimatedTabBar: React.FC<AnimatedTabBarProps> = ({
  layoutId,
  tabs,
  activeId,
  onChange,
  defaultActivePillClassName = 'bg-teal-600',
  defaultActiveTextClassName = 'text-white',
  containerClassName = 'rounded-xl'
}) => {
  return (
    <div
      className={`print-tab-bar flex flex-wrap items-center gap-1.5 p-1 bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit max-w-full shadow-2xs ${containerClassName}`}
    >
      {tabs.map((tab) => {
        const isActive = activeId === tab.id;
        const pillClass = tab.activePillClassName || defaultActivePillClassName;
        const textClass = tab.activeTextClassName || defaultActiveTextClassName;

        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={isActive}
            data-active={isActive ? 'true' : 'false'}
            onClick={() => onChange(tab.id)}
            className={`print-tab-item relative px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              isActive
                ? textClass
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className={`absolute inset-0 rounded-lg shadow-sm ${pillClass}`}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {tab.icon}
              <span>{tab.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default AnimatedTabBar;
