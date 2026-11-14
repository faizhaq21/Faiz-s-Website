import React from 'react';
import { Language } from '../../types/portfolio';
import { PageId, getPageMeta } from '../../lib/navigation';
import { pickLang } from '../../lib/i18n';

interface PageSkeletonProps {
  pageId: PageId;
  lang?: Language;
}

const ACCENT_BANNER_CLASSES: Record<'teal' | 'blue' | 'amber' | 'emerald' | 'indigo', string> = {
  teal: 'from-teal-50/80 via-white to-cyan-50/50 dark:from-teal-950/30 dark:via-slate-900/90 dark:to-slate-950 border-teal-200/80 dark:border-teal-500/20',
  blue: 'from-blue-50/80 via-white to-sky-50/50 dark:from-blue-950/30 dark:via-slate-900/90 dark:to-slate-950 border-blue-200/80 dark:border-blue-500/20',
  amber: 'from-amber-50/80 via-white to-orange-50/45 dark:from-amber-950/25 dark:via-slate-900/90 dark:to-slate-950 border-amber-200/80 dark:border-amber-500/20',
  emerald: 'from-emerald-50/80 via-white to-teal-50/50 dark:from-emerald-950/30 dark:via-slate-900/90 dark:to-slate-950 border-emerald-200/80 dark:border-emerald-500/20',
  indigo: 'from-indigo-50/80 via-white to-blue-50/50 dark:from-indigo-950/30 dark:via-slate-900/90 dark:to-slate-950 border-indigo-200/80 dark:border-indigo-500/20'
};

const ACCENT_BAR_CLASSES: Record<'teal' | 'blue' | 'amber' | 'emerald' | 'indigo', string> = {
  teal: 'from-teal-500 via-cyan-500 to-blue-500',
  blue: 'from-blue-600 via-sky-500 to-teal-500',
  amber: 'from-amber-500 via-orange-500 to-teal-500',
  emerald: 'from-emerald-500 via-teal-500 to-cyan-500',
  indigo: 'from-indigo-500 via-blue-500 to-teal-500'
};

const SkeletonBlock: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`skeleton-shimmer bg-slate-200/85 dark:bg-slate-800/80 rounded-xl ${className}`}
    aria-hidden="true"
  />
);

const SectionHeaderSkeleton: React.FC<{
  accent: 'teal' | 'blue' | 'amber' | 'emerald' | 'indigo';
  tabCount?: number;
  hasActions?: boolean;
}> = ({ accent, tabCount = 0, hasActions = false }) => {
  return (
    <div
      className={`relative rounded-3xl border shadow-sm overflow-hidden bg-gradient-to-br ${ACCENT_BANNER_CLASSES[accent]}`}
    >
      <div className={`h-1 w-full bg-gradient-to-r opacity-70 ${ACCENT_BAR_CLASSES[accent]}`} />

      <div className="p-5 sm:p-7 lg:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="flex items-start gap-4 sm:gap-5 max-w-3xl w-full">
            <SkeletonBlock className="hidden sm:block w-14 h-14 rounded-2xl shrink-0" />
            <div className="space-y-3 flex-1 min-w-0">
              <div className="flex items-center gap-2.5">
                <SkeletonBlock className="sm:hidden w-8 h-8 rounded-xl shrink-0" />
                <SkeletonBlock className="h-3.5 w-36 rounded-md" />
                <SkeletonBlock className="h-3.5 w-8 rounded-md" />
              </div>
              <SkeletonBlock className="h-8 sm:h-9 w-3/4 max-w-xl rounded-xl" />
              <div className="space-y-2 pt-0.5">
                <SkeletonBlock className="h-4 w-full max-w-2xl rounded-lg" />
                <SkeletonBlock className="h-4 w-5/6 max-w-xl rounded-lg" />
              </div>
            </div>
          </div>

          {hasActions && (
            <div className="flex items-center gap-2 shrink-0">
              <SkeletonBlock className="h-9 w-24 rounded-xl" />
              <SkeletonBlock className="h-9 w-36 rounded-xl" />
            </div>
          )}
        </div>

        {tabCount > 0 && (
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-2">
            {Array.from({ length: tabCount }).map((_, idx) => (
              <SkeletonBlock
                key={idx}
                className={`h-9 rounded-xl ${idx === 0 ? 'w-28' : idx % 2 === 0 ? 'w-32' : 'w-36'}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const PaginationSkeleton: React.FC = () => (
  <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
    <SkeletonBlock className="h-4 w-44 rounded-md" />
    <div className="flex items-center gap-1.5">
      <SkeletonBlock className="w-9 h-9 rounded-xl" />
      <SkeletonBlock className="w-8 h-8 rounded-xl" />
      <SkeletonBlock className="w-8 h-8 rounded-xl" />
      <SkeletonBlock className="w-9 h-9 rounded-xl" />
    </div>
  </div>
);

export const PageSkeleton: React.FC<PageSkeletonProps> = ({ pageId, lang = 'en' }) => {
  const meta = getPageMeta(pageId);
  const loadingMessage = pickLang(
    lang,
    `Loading ${meta.label.en}...`,
    `Memuat ${meta.label.id}...`,
    `${meta.label.tr} yükleniyor...`
  );

  const renderPageBody = () => {
    switch (pageId) {
      case 'education':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton accent="blue" tabCount={4} />

            {/* Main Education Showcase Card */}
            <div className="mt-10 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 p-6 sm:p-8 lg:p-10 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
                <div className="space-y-3 flex-1 max-w-3xl">
                  <div className="flex flex-wrap gap-2.5">
                    <SkeletonBlock className="h-6 w-28 rounded-lg" />
                    <SkeletonBlock className="h-6 w-24 rounded-lg" />
                    <SkeletonBlock className="h-6 w-36 rounded-lg" />
                  </div>
                  <SkeletonBlock className="h-8 w-3/4 rounded-xl" />
                  <SkeletonBlock className="h-5 w-2/3 rounded-lg" />
                  <SkeletonBlock className="h-4 w-48 rounded-md" />
                </div>
                <SkeletonBlock className="h-11 w-44 rounded-xl shrink-0" />
              </div>

              <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <SkeletonBlock className="h-4 w-44 rounded-md" />
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <SkeletonBlock className="w-5 h-5 rounded-full shrink-0 mt-0.5" />
                        <SkeletonBlock className={`h-4 rounded-lg ${idx % 2 === 0 ? 'w-11/12' : 'w-4/5'}`} />
                      </div>
                    ))}
                  </div>
                  <div className="pt-3">
                    <SkeletonBlock className="h-24 w-full rounded-2xl" />
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <SkeletonBlock className="h-4 w-40 rounded-md" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <SkeletonBlock key={idx} className="h-12 rounded-xl" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton accent="emerald" tabCount={3} />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <SkeletonBlock className="w-8 h-8 rounded-lg shrink-0" />
                    <SkeletonBlock className="h-5 w-40 rounded-lg" />
                  </div>
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center justify-between">
                      <SkeletonBlock className="h-3.5 w-24 rounded-md" />
                      <SkeletonBlock className="h-3.5 w-16 rounded-md" />
                    </div>
                    <SkeletonBlock className="h-2 w-full rounded-full" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <SkeletonBlock className="h-20 w-full rounded-2xl" />
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton accent="indigo" tabCount={4} />

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 overflow-hidden flex flex-col shadow-sm"
                >
                  <SkeletonBlock className="aspect-[16/10] w-full rounded-none" />
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <SkeletonBlock className="h-3.5 w-28 rounded-md" />
                      <SkeletonBlock className="h-6 w-5/6 rounded-lg" />
                      <div className="space-y-2 pt-1">
                        <SkeletonBlock className="h-3.5 w-full rounded-md" />
                        <SkeletonBlock className="h-3.5 w-11/12 rounded-md" />
                        <SkeletonBlock className="h-3.5 w-3/4 rounded-md" />
                      </div>
                    </div>
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                      <SkeletonBlock className="h-4 w-32 rounded-md" />
                      <SkeletonBlock className="h-8 w-24 rounded-xl" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <PaginationSkeleton />
          </div>
        );

      case 'credentials':
        return (
          <div>
            {/* Sticky Credentials Filter Bar Placeholder */}
            <div className="py-3 bg-slate-50/90 dark:bg-slate-950/90 border-y border-slate-200/80 dark:border-slate-800/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
                <SkeletonBlock className="h-4 w-48 rounded-md" />
                <div className="flex items-center gap-2">
                  <SkeletonBlock className="h-8 w-36 rounded-lg" />
                  <SkeletonBlock className="h-8 w-32 rounded-lg" />
                  <SkeletonBlock className="h-8 w-36 rounded-lg" />
                </div>
                <SkeletonBlock className="hidden lg:block h-4 w-32 rounded-md" />
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-12 pb-10 lg:pb-14">
              <SectionHeaderSkeleton accent="blue" tabCount={4} hasActions />

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-5 shadow-sm"
                  >
                    <SkeletonBlock className="aspect-[16/10] w-full rounded-2xl" />
                    <div className="space-y-2.5">
                      <SkeletonBlock className="h-3.5 w-24 rounded-md" />
                      <SkeletonBlock className="h-5 w-4/5 rounded-lg" />
                      <SkeletonBlock className="h-3.5 w-2/3 rounded-md" />
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
                      <SkeletonBlock className="h-9 flex-1 rounded-xl" />
                      <SkeletonBlock className="h-9 w-24 rounded-xl" />
                    </div>
                  </div>
                ))}
              </div>

              <PaginationSkeleton />
            </div>
          </div>
        );

      case 'awards':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton accent="amber" tabCount={4} />

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <SkeletonBlock className="h-7 w-28 rounded-lg" />
                    <SkeletonBlock className="h-4 w-20 rounded-md" />
                  </div>
                  <SkeletonBlock className="aspect-[16/10] w-full rounded-2xl" />
                  <div className="space-y-2.5">
                    <SkeletonBlock className="h-6 w-5/6 rounded-lg" />
                    <SkeletonBlock className="h-4 w-2/3 rounded-md" />
                    <SkeletonBlock className="h-4 w-full rounded-md" />
                  </div>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
                    <SkeletonBlock className="h-9 w-36 rounded-xl" />
                    <SkeletonBlock className="h-9 w-28 rounded-xl" />
                  </div>
                </div>
              ))}
            </div>

            <PaginationSkeleton />
          </div>
        );

      case 'experience':
      case 'activities':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton
              accent={pageId === 'experience' ? 'indigo' : 'emerald'}
              tabCount={pageId === 'experience' ? 4 : 5}
            />

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {Array.from({ length: 2 }).map((_, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <SkeletonBlock className="h-6 w-32 rounded-lg" />
                    <SkeletonBlock className="h-4 w-24 rounded-md" />
                  </div>
                  <div className="space-y-2">
                    <SkeletonBlock className="h-7 w-4/5 rounded-xl" />
                    <SkeletonBlock className="h-4 w-3/5 rounded-md" />
                  </div>
                  <div className="space-y-2.5 pt-2">
                    {Array.from({ length: 4 }).map((_, lineIdx) => (
                      <div key={lineIdx} className="flex items-start gap-2.5">
                        <SkeletonBlock className="w-4 h-4 rounded-full shrink-0 mt-0.5" />
                        <SkeletonBlock className={`h-3.5 rounded-md ${lineIdx % 2 === 0 ? 'w-11/12' : 'w-4/5'}`} />
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <SkeletonBlock className="h-4 w-36 rounded-md" />
                    <SkeletonBlock className="h-4 w-20 rounded-md" />
                  </div>
                </div>
              ))}
            </div>

            <PaginationSkeleton />
          </div>
        );

      case 'recommendations':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton accent="blue" hasActions />

            <div className="mt-10 rounded-3xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800/80 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center gap-3">
                  <SkeletonBlock className="w-9 h-9 rounded-xl" />
                  <SkeletonBlock className="h-7 w-32 rounded-lg" />
                  <SkeletonBlock className="hidden sm:block h-4 w-24 rounded-md" />
                </div>
                <div className="flex items-center gap-2">
                  <SkeletonBlock className="h-4 w-12 rounded-md" />
                  <SkeletonBlock className="w-9 h-9 rounded-xl" />
                  <SkeletonBlock className="w-9 h-9 rounded-xl" />
                </div>
              </div>

              <div className="space-y-3 py-2">
                <SkeletonBlock className="h-5 w-full rounded-lg" />
                <SkeletonBlock className="h-5 w-11/12 rounded-lg" />
                <SkeletonBlock className="h-5 w-4/5 rounded-lg" />
              </div>

              <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <SkeletonBlock className="w-14 h-14 rounded-2xl shrink-0" />
                  <div className="space-y-2">
                    <SkeletonBlock className="h-5 w-44 rounded-lg" />
                    <SkeletonBlock className="h-3.5 w-36 rounded-md" />
                    <SkeletonBlock className="h-3 w-52 rounded-md" />
                  </div>
                </div>
                <SkeletonBlock className="h-10 w-36 rounded-xl shrink-0" />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <SkeletonBlock key={idx} className="h-9 w-36 rounded-xl" />
              ))}
            </div>
          </div>
        );

      case 'references':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton accent="amber" hasActions />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <SkeletonBlock className="w-10 h-10 rounded-xl" />
                    <SkeletonBlock className="h-6 w-32 rounded-lg" />
                  </div>
                  <div className="space-y-2.5">
                    <SkeletonBlock className="h-4 w-full rounded-md" />
                    <SkeletonBlock className="h-4 w-11/12 rounded-md" />
                    <SkeletonBlock className="h-4 w-4/5 rounded-md" />
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-4">
                    <SkeletonBlock className="w-12 h-12 rounded-2xl shrink-0" />
                    <div className="space-y-2 flex-1">
                      <SkeletonBlock className="h-4 w-40 rounded-md" />
                      <SkeletonBlock className="h-3.5 w-32 rounded-md" />
                      <SkeletonBlock className="h-3 w-48 rounded-md" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton accent="teal" />

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Info + QR Card Skeleton */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 space-y-5 shadow-sm">
                  <SkeletonBlock className="h-6 w-44 rounded-lg" />
                  <SkeletonBlock className="h-18 w-full rounded-2xl" />
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                    <SkeletonBlock className="h-12 w-full rounded-xl" />
                    <SkeletonBlock className="h-12 w-full rounded-xl" />
                  </div>
                  <SkeletonBlock className="h-11 w-full rounded-xl" />
                </div>

                <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <SkeletonBlock className="h-5 w-40 rounded-lg" />
                    <SkeletonBlock className="h-6 w-20 rounded-full" />
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
                    <SkeletonBlock className="w-36 h-36 rounded-2xl shrink-0" />
                    <div className="space-y-2.5 flex-1 w-full">
                      <SkeletonBlock className="h-4 w-3/4 rounded-md" />
                      <SkeletonBlock className="h-3.5 w-full rounded-md" />
                      <SkeletonBlock className="h-3.5 w-5/6 rounded-md" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Form Skeleton */}
              <div className="lg:col-span-7">
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 shadow-sm space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <SkeletonBlock className="h-6 w-40 rounded-lg" />
                      <SkeletonBlock className="h-3.5 w-64 rounded-md" />
                    </div>
                    <SkeletonBlock className="w-10 h-10 rounded-xl" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SkeletonBlock className="h-11 rounded-xl" />
                    <SkeletonBlock className="h-11 rounded-xl" />
                    <SkeletonBlock className="h-11 rounded-xl" />
                    <SkeletonBlock className="h-11 rounded-xl" />
                  </div>
                  <SkeletonBlock className="h-28 w-full rounded-xl" />
                  <SkeletonBlock className="h-12 w-full rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10 pb-10 lg:pb-14">
            <SectionHeaderSkeleton accent={meta.accent} />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, idx) => (
                <SkeletonBlock key={idx} className="h-64 rounded-3xl" />
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      aria-label={loadingMessage}
      className="bg-white dark:bg-slate-950 min-h-[55vh]"
    >
      <span className="sr-only">{loadingMessage}</span>
      {renderPageBody()}
    </div>
  );
};

export default PageSkeleton;
