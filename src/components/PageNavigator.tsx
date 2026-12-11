import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Home,
  ChevronRight,
  GraduationCap,
  Cpu,
  Layers,
  ShieldCheck,
  Trophy,
  Briefcase,
  Users,
  Linkedin,
  UserCheck,
  Mail,
  User,
  Compass
} from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { PORTFOLIO_PAGES, PageId, getPageMeta, getPrevNextPages } from '../lib/navigation';
import { PERSONAL_INFO } from '../data/homeData';
import {
  createStaggerContainer,
  staggerItemVariants,
  SECTION_VIEWPORT,
  SHARED_LAYOUT_TRANSITION
} from '../lib/motion';
import { pickLang } from '../lib/i18n';

export function getPageIcon(pageId: PageId, className = 'w-4 h-4') {
  switch (pageId) {
    case 'home':
      return <User className={className} />;
    case 'education':
      return <GraduationCap className={className} />;
    case 'skills':
      return <Cpu className={className} />;
    case 'projects':
      return <Layers className={className} />;
    case 'credentials':
      return <ShieldCheck className={className} />;
    case 'awards':
      return <Trophy className={className} />;
    case 'experience':
      return <Briefcase className={className} />;
    case 'activities':
      return <Users className={className} />;
    case 'recommendations':
      return <Linkedin className={className} />;
    case 'references':
      return <UserCheck className={className} />;
    case 'contact':
      return <Mail className={className} />;
  }
}

const ACCENT_ICON_CLASSES: Record<'teal' | 'blue' | 'amber' | 'emerald' | 'indigo', string> = {
  teal: 'bg-teal-500/10 border-teal-500/25 text-teal-600 dark:text-teal-400',
  blue: 'bg-blue-500/10 border-blue-500/25 text-blue-600 dark:text-blue-400',
  amber: 'bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-amber-400',
  emerald: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400',
  indigo: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-600 dark:text-indigo-400'
};

interface PageBreadcrumbBarProps {
  currentPage: PageId;
  lang: Language;
  onNavigate: (page: PageId) => void;
  onPrefetchPage?: (page: PageId) => void;
}

export const PageBreadcrumbBar: React.FC<PageBreadcrumbBarProps> = ({
  currentPage,
  lang,
  onNavigate,
  onPrefetchPage
}) => {
  const currentMeta = getPageMeta(currentPage);

  return (
    <div className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-22 sm:pt-26 pb-3 space-y-3">
      {/* Top Row: Shared Profile Header Lockup + Active Section Breadcrumb + Back to Home */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 min-w-0">
          {/* Persistent Compact Profile Header (shared layoutId from Home Hero) */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 transition-colors cursor-pointer shadow-2xs group shrink-0"
            title={pickLang(lang, 'Return to Home Overview', 'Kembali ke Beranda', 'Ana Sayfaya Dön')}
          >
            <motion.div
              layoutId="shared-profile-avatar"
              transition={SHARED_LAYOUT_TRANSITION}
              className="w-7 h-7 rounded-lg overflow-hidden border border-teal-500/30 shrink-0 bg-slate-100 dark:bg-slate-950"
            >
              <img
                src={PERSONAL_INFO.heroPortrait}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.span
              layoutId="shared-profile-name"
              layout="position"
              transition={SHARED_LAYOUT_TRANSITION}
              className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors whitespace-nowrap inline-block"
            >
              {PERSONAL_INFO.name}
            </motion.span>
          </button>

          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />

          {/* Active Dedicated Section Indicator (shared layoutId from Home SectionDirectory) */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs min-w-0">
            <motion.div
              key={`icon-${currentPage}`}
              layoutId={`shared-section-icon-${currentPage}`}
              transition={SHARED_LAYOUT_TRANSITION}
              className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${ACCENT_ICON_CLASSES[currentMeta.accent]}`}
            >
              {getPageIcon(currentPage, 'w-3.5 h-3.5')}
            </motion.div>
            <motion.span
              key={`title-${currentPage}`}
              layoutId={`shared-section-title-${currentPage}`}
              layout="position"
              transition={SHARED_LAYOUT_TRANSITION}
              className="font-bold text-slate-900 dark:text-slate-100 truncate inline-block"
            >
              {currentMeta.label[lang]}
            </motion.span>
          </nav>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500/60 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors cursor-pointer shadow-2xs shrink-0"
        >
          <Home className="w-3.5 h-3.5" />
          <span>{pickLang(lang, 'Back to Home', 'Kembali ke Beranda', 'Ana Sayfaya Dön')}</span>
        </button>
      </div>

      {/* Horizontal Page Jump Strip with sliding layoutId pill */}
      <div className="flex items-center gap-2 sm:gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
        {PORTFOLIO_PAGES.map((page) => {
          const isActive = page.id === currentPage;
          return (
            <button
              key={page.id}
              type="button"
              onMouseEnter={() => onPrefetchPage?.(page.id)}
              onFocus={() => onPrefetchPage?.(page.id)}
              onClick={() => onNavigate(page.id)}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2.5 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                isActive
                  ? 'text-slate-950 border-teal-400 font-bold'
                  : 'bg-white/90 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-400 font-semibold'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="breadcrumb-active-tab"
                  transition={SHARED_LAYOUT_TRANSITION}
                  className="absolute inset-0 rounded-[11px] bg-teal-500 shadow-xs"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {getPageIcon(page.id, 'w-3.5 h-3.5 shrink-0')}
                <span>{page.label[lang]}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface PageFooterNavigatorProps {
  currentPage: PageId;
  lang: Language;
  onNavigate: (page: PageId) => void;
  onPrefetchPage?: (page: PageId) => void;
}

export const PageFooterNavigator: React.FC<PageFooterNavigatorProps> = ({
  currentPage,
  lang,
  onNavigate,
  onPrefetchPage
}) => {
  const { prev, next } = getPrevNextPages(currentPage);

  return (
    <section
      aria-label="Page Navigation"
      className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-4"
    >
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/70 p-5 sm:p-7 shadow-sm space-y-6">
        {/* Previous / Next Page Steppers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prev ? (
            <button
              type="button"
              onMouseEnter={() => onPrefetchPage?.(prev.id)}
              onFocus={() => onPrefetchPage?.(prev.id)}
              onClick={() => onNavigate(prev.id)}
              className="group p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-teal-500/60 text-left transition-all cursor-pointer flex items-center gap-3.5"
            >
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 group-hover:text-teal-600 dark:group-hover:text-teal-400 group-hover:-translate-x-0.5 transition-all shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {pickLang(lang, 'Previous Page', 'Halaman Sebelumnya', 'Önceki Sayfa')}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 truncate transition-colors">
                  {prev.label[lang]}
                </div>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next && (
            <button
              type="button"
              onMouseEnter={() => onPrefetchPage?.(next.id)}
              onFocus={() => onPrefetchPage?.(next.id)}
              onClick={() => onNavigate(next.id)}
              className="group p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-teal-500/60 text-right transition-all cursor-pointer flex items-center justify-end gap-3.5"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {pickLang(lang, 'Next Page', 'Halaman Berikutnya', 'Sonraki Sayfa')}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 truncate transition-colors">
                  {next.label[lang]}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 group-hover:text-teal-600 dark:group-hover:text-teal-400 group-hover:translate-x-0.5 transition-all shrink-0">
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          )}
        </div>

        {/* All Section Pages Quick Directory */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span>{pickLang(lang, 'Jump to Any Portfolio Page', 'Pindah ke Halaman Lain', 'Herhangi Bir Sayfaya Geç')}</span>
            </span>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
            >
              {pickLang(lang, 'Home Overview', 'Beranda', 'Ana Sayfa Özeti')}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_PAGES.map((page) => {
              const isCurrent = page.id === currentPage;
              return (
                <button
                  key={page.id}
                  type="button"
                  onMouseEnter={() => onPrefetchPage?.(page.id)}
                  onFocus={() => onPrefetchPage?.(page.id)}
                  onClick={() => onNavigate(page.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/40 font-bold'
                      : 'bg-slate-50 dark:bg-slate-950/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-400'
                  }`}
                >
                  {getPageIcon(page.id, 'w-3.5 h-3.5 shrink-0')}
                  <span>{page.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

interface SectionDirectoryProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onPrefetchPage?: (page: PageId) => void;
}

export const SectionDirectory: React.FC<SectionDirectoryProps> = ({
  lang,
  onNavigate,
  onPrefetchPage
}) => {
  const detailPages = PORTFOLIO_PAGES.filter((p) => p.id !== 'home');

  return (
    <div id="explore-pages" className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-800/80 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            <Compass className="w-3.5 h-3.5" />
            <span>{pickLang(lang, 'Explore Portfolio Sections', 'Jelajahi Halaman Portofolio', 'Portfolyo Bölümlerini Keşfet')}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {pickLang(
              lang,
              'Select Any Dedicated Page for Full Details',
              'Pilih Halaman Bagian untuk Melihat Detail Lengkap',
              'Tam Detaylar İçin İlgili Bölümü Seçin'
            )}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
          {pickLang(
            lang,
            'Each portfolio area has its own dedicated page with filters, verifiable credentials, and interactive previews.',
            'Setiap topik portofolio kini memiliki halaman khusus lengkap dengan filter, bukti terverifikasi, dan pratinjau interaktif.',
            'Her portfolyo alanı; filtreler, doğrulanabilir belgeler ve etkileşimli önizlemeler içeren özel bir sayfaya sahiptir.'
          )}
        </p>
      </div>

      <motion.div
        variants={createStaggerContainer(0.05, 0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
      >
        {detailPages.map((page) => (
          <motion.button
            key={page.id}
            type="button"
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            onMouseEnter={() => onPrefetchPage?.(page.id)}
            onFocus={() => onPrefetchPage?.(page.id)}
            onClick={() => onNavigate(page.id)}
            className="group relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-teal-500/60 shadow-sm hover:shadow-xl hover:shadow-teal-500/8 text-left transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <motion.div
                  layoutId={`shared-section-icon-${page.id}`}
                  transition={SHARED_LAYOUT_TRANSITION}
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${ACCENT_ICON_CLASSES[page.accent]}`}
                >
                  {getPageIcon(page.id, 'w-5 h-5')}
                </motion.div>
                <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                  {page.sectionNumber} · {page.highlightStat[lang]}
                </span>
              </div>

              <div>
                <motion.h4
                  layoutId={`shared-section-title-${page.id}`}
                  layout="position"
                  transition={SHARED_LAYOUT_TRANSITION}
                  className="inline-block text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors"
                >
                  {page.label[lang]}
                </motion.h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {page.shortDesc[lang]}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-teal-600 dark:text-teal-400">
              <span>{pickLang(lang, 'Open section page', 'Buka halaman', 'Bölüm sayfasını aç')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};
