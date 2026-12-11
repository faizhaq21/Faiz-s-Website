import React, { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Award, BarChart3, Sparkles, SlidersHorizontal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Language, ProjectItem } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { PORTFOLIO_SECTION_COUNTS } from '../data/homeData';
import { PageId } from '../lib/navigation';
import { pickLang } from '../lib/i18n';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';

interface FeaturedProjectsSpotlightProps {
  lang: Language;
  onOpenProject: (projectId: string) => void;
  onNavigate: (page: PageId) => void;
  onPrefetchPage?: (page: PageId) => void;
}

const FLAGSHIP_ORDER = [
  'power-bi-enterprise-intelligence',
  'marine-patrol-boat-ar',
  'diabetes-helper-app'
] as const;

export const FeaturedProjectsSpotlight: React.FC<FeaturedProjectsSpotlightProps> = React.memo(
  ({ lang, onOpenProject, onNavigate, onPrefetchPage }) => {
    const prefersReducedMotion = useReducedMotion();

    const flagshipProjects = useMemo<ProjectItem[]>(() => {
      return FLAGSHIP_ORDER.map((id) => PROJECTS.find((p) => p.id === id)).filter(
        (p): p is ProjectItem => Boolean(p)
      );
    }, []);

    const [leadProject, ...secondaryProjects] = flagshipProjects;

    if (!leadProject) return null;

    return (
      <section
        id="featured-projects"
        className="py-16 lg:py-24 relative bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Spotlight Header Strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.45, ease: PREMIUM_EASE }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800/80"
          >
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-teal-600 dark:text-teal-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {pickLang(
                    lang,
                    '02 · Flagship Work Spotlight',
                    '02 · Sorotan Karya Unggulan',
                    '02 · Öne Çıkan Amiral Projeler'
                  )}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                {pickLang(
                  lang,
                  'Proof in Practice: Flagship BI & National Gold-Medal Builds',
                  'Bukti Nyata: Dashboard BI & Karya Peraih Emas Nasional',
                  'Uygulamalı Kanıt: Kurumsal İş Zekâsı ve Ulusal Altın Madalya Projeleri'
                )}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {pickLang(
                  lang,
                  'Inspect three signature case studies directly from here—spanning PL-300 enterprise analytics, autonomous maritime AR, and healthcare prediction.',
                  'Jelajahi tiga studi kasus unggulan langsung dari beranda—mulai dari analitik PL-300, sistem maritim AR, hingga prediksi kesehatan.',
                  'PL-300 kurumsal analitiği, otonom denizcilik AR ve sağlık tahmini alanlarındaki üç amiral vaka çalışmasını doğrudan inceleyin.'
                )}
              </p>
            </div>

            <button
              type="button"
              onMouseEnter={() => onPrefetchPage?.('projects')}
              onFocus={() => onPrefetchPage?.('projects')}
              onClick={() => onNavigate('projects')}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-teal-500 dark:bg-slate-800/90 dark:hover:bg-teal-500 text-white hover:text-slate-950 font-semibold text-xs sm:text-sm border border-slate-800 dark:border-slate-700 hover:border-teal-400 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
            >
              <span>
                {pickLang(
                  lang,
                  `View All ${PORTFOLIO_SECTION_COUNTS.projects} Projects`,
                  `Lihat Semua ${PORTFOLIO_SECTION_COUNTS.projects} Proyek`,
                  `Tüm ${PORTFOLIO_SECTION_COUNTS.projects} Projeyi Gör`
                )}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Asymmetric 1 + 2 Bento Editorial Grid */}
          <motion.div
            variants={createStaggerContainer(0.08, 0.12)}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7"
          >
            {/* 1. Lead Flagship Card (Full-width architectural horizontal split on desktop) */}
            <motion.article
              variants={staggerItemVariants}
              whileHover={prefersReducedMotion ? undefined : { y: -4, transition: { duration: 0.22, ease: PREMIUM_EASE } }}
              onClick={() => onOpenProject(leadProject.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenProject(leadProject.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={leadProject.title[lang]}
              className="group relative md:col-span-2 lg:col-span-12 rounded-3xl bg-slate-50/70 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800/90 hover:border-teal-500/60 overflow-hidden cursor-pointer shadow-sm hover:shadow-[0_22px_50px_-14px_rgba(20,184,166,0.18)] dark:hover:shadow-[0_22px_50px_-14px_rgba(20,184,166,0.22)] transition-[border-color,box-shadow] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {/* Subtle top-edge highlight sweep */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Media Frame */}
                <div className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-slate-950 overflow-hidden">
                  <img
                    src={leadProject.image}
                    alt={leadProject.title[lang]}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

                  {/* Corner Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-teal-500/40 text-[11px] font-semibold text-teal-300">
                      <BarChart3 className="w-3.5 h-3.5 text-teal-400" />
                      <span>{leadProject.awardBadge?.[lang]}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-500/90 text-slate-950 text-[11px] font-bold">
                      <SlidersHorizontal className="w-3 h-3" />
                      <span>
                        {pickLang(
                          lang,
                          'Interactive KPI Preview',
                          'Pratinjau KPI Interaktif',
                          'Etkileşimli KPI Önizleme'
                        )}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Narrative & Key Metrics Column */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="text-xs font-mono font-semibold text-teal-600 dark:text-teal-400">
                      <span>{leadProject.categoryLabel[lang]}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300 dark:text-slate-600">·</span>
                      <span className="text-slate-500 dark:text-slate-400 font-medium">
                        {leadProject.industryLabel[lang]}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {leadProject.title[lang]}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {leadProject.summary[lang]}
                    </p>

                    {/* 3 Clean Tabular Metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-3 p-3.5 rounded-2xl bg-white dark:bg-slate-950/75 border border-slate-200/90 dark:border-slate-800/80">
                      {leadProject.metrics.map((metric, idx) => (
                        <div key={idx} className="min-w-0">
                          <div className="text-sm sm:text-base font-bold font-mono text-teal-600 dark:text-teal-400 tabular-nums truncate">
                            {metric.value}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {metric.label[lang]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {leadProject.tags.slice(0, 3).map((tag, idx) => (
                        <React.Fragment key={tag}>
                          <span>{tag}</span>
                          {idx < 2 && <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>}
                        </React.Fragment>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors whitespace-nowrap shrink-0">
                      <span>
                        {pickLang(lang, 'Explore Case Study', 'Buka Studi Kasus', 'Vaka Analizini Aç')}
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* 2. Secondary Flagship Gold-Medal Works (Side-by-side equal gallery cards) */}
            {secondaryProjects.map((project) => (
              <motion.article
                key={project.id}
                variants={staggerItemVariants}
                whileHover={prefersReducedMotion ? undefined : { y: -4, transition: { duration: 0.22, ease: PREMIUM_EASE } }}
                onClick={() => onOpenProject(project.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProject(project.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={project.title[lang]}
                className="group relative md:col-span-1 lg:col-span-6 flex flex-col rounded-3xl bg-white dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800/90 hover:border-teal-500/60 overflow-hidden cursor-pointer shadow-sm hover:shadow-[0_20px_44px_-12px_rgba(20,184,166,0.16)] dark:hover:shadow-[0_20px_44px_-12px_rgba(20,184,166,0.2)] transition-[border-color,box-shadow] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                {/* Top-edge highlight sweep */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

                <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />

                  {project.awardBadge && (
                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-amber-500/40 text-[11px] font-semibold text-amber-300">
                      <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{project.awardBadge[lang]}</span>
                    </div>
                  )}

                  {/* Bottom headline metric overlay */}
                  {project.metrics[0] && (
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="text-xs font-mono text-slate-300">
                        {project.categoryLabel[lang]}
                      </div>
                      <div className="px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700/70 text-xs font-mono font-bold text-teal-300 tabular-nums">
                        {project.metrics[0].value}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {project.industryLabel[lang]}
                    </div>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {project.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <React.Fragment key={tag}>
                          <span>{tag}</span>
                          {idx < 2 && <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>}
                        </React.Fragment>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                      <span>{pickLang(lang, 'Case Study', 'Studi Kasus', 'Vaka Analizi')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    );
  }
);

FeaturedProjectsSpotlight.displayName = 'FeaturedProjectsSpotlight';
