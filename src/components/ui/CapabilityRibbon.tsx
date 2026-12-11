import React from 'react';
import { useReducedMotion } from 'motion/react';
import { Language } from '../../types/portfolio';
import { pickLang } from '../../lib/i18n';

interface CapabilityRibbonProps {
  lang: Language;
}

export const CapabilityRibbon: React.FC<CapabilityRibbonProps> = React.memo(({ lang }) => {
  const prefersReducedMotion = useReducedMotion();

  const items = [
    pickLang(lang, 'Microsoft Certified Power BI (PL-300)', 'Microsoft Certified Power BI (PL-300)', 'Microsoft Sertifikalı Power BI (PL-300)'),
    'SQL & Star-Schema Modeling',
    'Python · Pandas · Scikit-Learn',
    'Tableau Executive Storyboards',
    'Azure Data & Cloud (DP-900 / AZ-900)',
    pickLang(lang, 'M.Sc. Mersin Üniversitesi (YTB Scholar)', 'M.Sc. Mersin Üniversitesi (Beasiswa YTB)', 'Mersin Üniversitesi YL (YTB Bursiyeri)'),
    pickLang(lang, 'Puspresnas National Gold Medalist', 'Peraih Medali Emas Puspresnas', 'Puspresnas Ulusal Altın Madalya'),
    'GIS & Satellite Oceanography'
  ];

  const renderTrack = (copyIndex: number) => (
    <div
      key={copyIndex}
      aria-hidden={copyIndex > 0}
      className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0"
    >
      {items.map((label, idx) => (
        <React.Fragment key={`${copyIndex}-${idx}`}>
          <span className="text-xs sm:text-[13px] font-medium tracking-wide text-slate-600 dark:text-slate-300 whitespace-nowrap">
            {label}
          </span>
          <span aria-hidden="true" className="text-teal-600/70 dark:text-teal-400/70 text-xs select-none">
            ·
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      aria-label={pickLang(lang, 'Core analytical capabilities', 'Kompetensi analitik utama', 'Temel analitik yetkinlikler')}
      className="no-print relative overflow-hidden border-y border-slate-200/80 dark:border-slate-800/80 bg-slate-50/90 dark:bg-slate-950/90 py-3.5 select-none"
    >
      {/* Left & Right Smooth Surface Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent z-10"
      />

      {prefersReducedMotion ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {items.map((label, idx) => (
            <React.Fragment key={idx}>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {label}
              </span>
              {idx < items.length - 1 && (
                <span aria-hidden="true" className="text-teal-600/70 dark:text-teal-400/70 text-xs">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      ) : (
        <div className="animate-capability-marquee">
          {renderTrack(0)}
          {renderTrack(1)}
        </div>
      )}
    </div>
  );
});

CapabilityRibbon.displayName = 'CapabilityRibbon';
