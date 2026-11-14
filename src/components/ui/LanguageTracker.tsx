import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../../types/portfolio';

export interface LanguageTrackerProps {
  currentLang: Language;
  onSelectLang?: (lang: Language) => void;
  onToggle?: () => void;
  className?: string;
  compact?: boolean;
  dropUp?: boolean;
}

const LANGUAGE_OPTIONS: Array<{
  code: Language;
  shortLabel: string;
  nativeName: string;
}> = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'id', shortLabel: 'ID', nativeName: 'Bahasa Indonesia' },
  { code: 'tr', shortLabel: 'TR', nativeName: 'Türkçe' }
];

export const LanguageTracker: React.FC<LanguageTrackerProps> = ({
  currentLang,
  onSelectLang,
  onToggle,
  className = '',
  dropUp = false
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleChoose = (lang: Language) => {
    setOpen(false);
    if (onSelectLang) {
      onSelectLang(lang);
    } else if (onToggle) {
      onToggle();
    }
  };

  const rotateAngle = currentLang === 'en' ? 0 : currentLang === 'id' ? 120 : 240;

  return (
    <div ref={containerRef} className={`relative shrink-0 ${className}`}>
      <motion.button
        type="button"
        onClick={() => {
          if (onSelectLang) {
            setOpen((prev) => !prev);
          } else if (onToggle) {
            onToggle();
          }
        }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 hover:border-teal-500/60 text-xs font-semibold text-slate-900 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 transition-colors cursor-pointer shadow-sm [perspective:400px]"
        title={
          currentLang === 'tr'
            ? 'Dil Seç (EN / ID / TR)'
            : currentLang === 'id'
              ? 'Pilih Bahasa (EN / ID / TR)'
              : 'Select Language (EN / ID / TR)'
        }
        aria-label="Select Portfolio Language"
      >
        <motion.span
          animate={{ rotate: rotateAngle }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="flex items-center justify-center shrink-0"
        >
          <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
        </motion.span>

        <span className="relative inline-flex items-center justify-center w-5 h-4 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={currentLang}
              initial={{ rotateX: -90, opacity: 0, y: -4 }}
              animate={{ rotateX: 0, opacity: 1, y: 0 }}
              exit={{ rotateX: 90, opacity: 0, y: 4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'center center' }}
              className="uppercase font-mono font-bold tracking-wider inline-block"
            >
              {currentLang}
            </motion.span>
          </AnimatePresence>
        </span>

        {onSelectLang && (
          <ChevronDown
            className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${
              open ? 'rotate-180 text-teal-500' : ''
            }`}
          />
        )}
      </motion.button>

      <AnimatePresence>
        {open && onSelectLang && (
          <motion.div
            role="listbox"
            aria-label="Language options"
            initial={{ opacity: 0, y: dropUp ? 6 : -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: dropUp ? 4 : -4, scale: 0.97 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className={`absolute ${dropUp ? 'bottom-full mb-2 left-0' : 'top-full mt-2 right-0'} w-48 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-900/15 dark:shadow-black/60 p-1.5 z-50`}
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isSelected = currentLang === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleChoose(option.code)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 font-bold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {option.shortLabel}
                    </span>
                    <span className="truncate">{option.nativeName}</span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
