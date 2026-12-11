import React, { useCallback, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  FilterX,
  FolderKanban,
  Layers,
  PieChart,
  Radar,
  RotateCcw,
  Target,
  Wrench
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ProjectItem, ProjectAnalyticsCategory, Language } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { Pagination, DEFAULT_ITEMS_PER_PAGE } from './ui/Pagination';
import { SectionHeader } from './ui/SectionHeader';
import { AnimatedTabBar } from './ui/AnimatedTabBar';
import { InfoTooltip } from './ui/Tooltip';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { getProjectPath } from '../lib/navigation';

interface ProjectsProps {
  lang: Language;
  selectedProjectId?: string | null;
  onSelectProjectId?: (projectId: string | null) => void;
}

type ProjectFilterId = 'all' | ProjectAnalyticsCategory;

const PROJECT_PAGINATION_ITEM_NAME = { en: 'projects', id: 'proyek', tr: 'proje' } as const;
const CARD_HOVER_TRANSITION = {
  y: -6,
  scale: 1.008,
  transition: { type: 'spring' as const, stiffness: 360, damping: 26, mass: 0.7 }
};
const CARD_TAP_TRANSITION = {
  y: -2,
  scale: 0.994,
  transition: { duration: 0.12 }
};
const SNAPSHOT_TRANSITION = { duration: 0.45, ease: PREMIUM_EASE };
const PROJECTS_GRID_VARIANTS = createStaggerContainer(0.09, 0.14);

interface ProjectSnapshotStripProps {
  lang: Language;
  totalProjects: number;
  recognizedCount: number;
  uniqueToolsCount: number;
}

const ProjectSnapshotStrip: React.FC<ProjectSnapshotStripProps> = React.memo(
  ({ lang, totalProjects, recognizedCount, uniqueToolsCount }) => (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={SNAPSHOT_TRANSITION}
      className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 flex items-center gap-4 shadow-xs">
        <InfoTooltip
          content={pickLang(
            lang,
            'Count of published end-to-end portfolio projects & national award case studies.',
            'Jumlah total proyek analitik dan studi kasus juara nasional terpublikasi.',
            'Yayınlanmış uçtan uca proje ve ulusal ödüllü vaka çalışması sayısı.'
          )}
        >
          <span
            tabIndex={0}
            className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 cursor-help"
          >
            <FolderKanban className="w-5 h-5" />
          </span>
        </InfoTooltip>
        <div className="min-w-0">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {pickLang(lang, 'Total Projects', 'Total Proyek', 'Toplam Proje')}
          </div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
              {totalProjects}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {pickLang(
                lang,
                `${recognizedCount} recognized works`,
                `${recognizedCount} karya berprestasi`,
                `${recognizedCount} ödüllü / sertifikalı`
              )}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 flex items-center gap-4 shadow-xs">
        <InfoTooltip
          content={pickLang(
            lang,
            'Unique technical languages, BI suites, SQL engines, and hardware tools applied across projects.',
            'Jumlah bahasa pemrograman, platform BI, SQL, & teknologi unik dalam proyek.',
            'Projeler genelinde kullanılan benzersiz yazılım, BI, SQL ve donanım teknolojileri.'
          )}
        >
          <span
            tabIndex={0}
            className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0 cursor-help"
          >
            <Wrench className="w-5 h-5" />
          </span>
        </InfoTooltip>
        <div className="min-w-0">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {pickLang(lang, 'Tools Used Count', 'Jumlah Alat & Teknologi', 'Kullanılan Araç Sayısı')}
          </div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
              {uniqueToolsCount}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              Power BI · Python · SQL · DAX
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 flex items-center gap-4 shadow-xs">
        <InfoTooltip
          content={pickLang(
            lang,
            'BI (Business Intelligence) & Predictive Analytics: Transforming raw telemetry into executive KPIs and forecasts.',
            'BI (Business Intelligence) & Analitik Prediktif: Mengubah data mentah menjadi KPI eksekutif & prediksi.',
            'BI (İş Zekâsı) ve Tahminleyici Analitik: Ham verileri yönetici KPI’larına ve öngörülere dönüştürme.'
          )}
        >
          <span
            tabIndex={0}
            className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 cursor-help"
          >
            <Target className="w-5 h-5" />
          </span>
        </InfoTooltip>
        <div className="min-w-0">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {pickLang(lang, 'Primary Focus Area', 'Fokus Utama', 'Ana Odak Alanı')}
          </div>
          <div className="mt-0.5 text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
            {pickLang(
              lang,
              'BI & Predictive Analytics',
              'BI & Analitik Prediktif',
              'İş Zekâsı ve Tahminleyici Analitik'
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
);

ProjectSnapshotStrip.displayName = 'ProjectSnapshotStrip';

interface ProjectCardProps {
  project: ProjectItem;
  lang: Language;
  onOpen: (projectId: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = React.memo(({ project, lang, onOpen }) => {
  const shouldReduceMotion = useReducedMotion();
  const detailPath = useMemo(() => getProjectPath(project.id), [project.id]);
  const tagsPreview = useMemo(() => project.tags.slice(0, 2).join(' · '), [project.tags]);

  const handleCardClick = useCallback(() => {
    onOpen(project.id);
  }, [onOpen, project.id]);

  const handleCardKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onOpen(project.id);
      }
    },
    [onOpen, project.id]
  );

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
        e.preventDefault();
        e.stopPropagation();
        onOpen(project.id);
      }
    },
    [onOpen, project.id]
  );

  return (
    <motion.div
      variants={staggerItemVariants}
      whileHover={shouldReduceMotion ? undefined : CARD_HOVER_TRANSITION}
      whileTap={shouldReduceMotion ? undefined : CARD_TAP_TRANSITION}
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      aria-label={project.title[lang]}
      className="group relative rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-teal-500/40 dark:hover:border-teal-400/35 transition-[border-color,box-shadow] duration-300 ease-out overflow-hidden flex flex-col cursor-pointer shadow-md shadow-slate-900/5 dark:shadow-slate-950/35 hover:shadow-[0_22px_48px_-12px_rgba(15,23,42,0.16),0_12px_24px_-8px_rgba(20,184,166,0.18)] dark:hover:shadow-[0_24px_54px_-12px_rgba(2,6,23,0.78),0_12px_28px_-8px_rgba(45,212,191,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 will-change-transform"
    >
      {/* Subtle Hover Edge Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
      />

      {/* Media Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <img
          src={project.image}
          alt={project.title[lang]}
          className="relative z-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

        {/* Award Badge Ribbon if available */}
        {project.awardBadge && (
          <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/95 dark:bg-slate-950/90 backdrop-blur-md border border-amber-500/40 text-[11px] font-bold text-amber-600 dark:text-amber-300 shadow-md">
            <Award className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
            <span>{project.awardBadge[lang]}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Category unboxed metadata */}
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="text-teal-600 dark:text-teal-400 font-semibold">{project.categoryLabel[lang]}</span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
            <span className="truncate">{tagsPreview}</span>
          </div>

          {/* Title */}
          <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors tracking-tight line-clamp-2">
            {project.title[lang]}
          </h3>

          {/* Summary */}
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
            {project.summary[lang]}
          </p>
        </div>

        {/* Bottom Card Footer: Unboxed tags & Action CTA */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
          <div className="text-slate-500 dark:text-slate-400 font-mono">
            {project.metrics[0].value} {project.metrics[0].label[lang]}
          </div>

          <a
            href={detailPath}
            onClick={handleLinkClick}
            className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 font-semibold group-hover:translate-x-1 transition-transform"
          >
            <span>{pickLang(lang, 'View Details', 'Studi Kasus', 'Detayları Gör')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
});

ProjectCard.displayName = 'ProjectCard';

const ProjectsComponent: React.FC<ProjectsProps> = ({
  lang,
  selectedProjectId,
  onSelectProjectId
}) => {
  const [filter, setFilter] = useState<ProjectFilterId>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [localSelectedProjectId, setLocalSelectedProjectId] = useState<string | null>(null);

  const itemsPerPage = DEFAULT_ITEMS_PER_PAGE;

  const activeProjectId = onSelectProjectId ? selectedProjectId : localSelectedProjectId;
  const selectedProject: ProjectItem | null = useMemo(
    () => (activeProjectId ? PROJECTS.find((p) => p.id === activeProjectId) || null : null),
    [activeProjectId]
  );

  const handleOpenProject = useCallback(
    (projectId: string) => {
      if (onSelectProjectId) {
        onSelectProjectId(projectId);
      } else {
        setLocalSelectedProjectId(projectId);
      }
    },
    [onSelectProjectId]
  );

  const handleCloseProject = useCallback(() => {
    if (onSelectProjectId) {
      onSelectProjectId(null);
    } else {
      setLocalSelectedProjectId(null);
    }
  }, [onSelectProjectId]);

  const handleFilterChange = useCallback((newFilter: ProjectFilterId) => {
    setFilter(newFilter);
    setCurrentPage(1);
  }, []);

  const handleTabChange = useCallback(
    (id: string) => {
      handleFilterChange(id as ProjectFilterId);
    },
    [handleFilterChange]
  );

  const handleResetFilter = useCallback(() => {
    handleFilterChange('all');
  }, [handleFilterChange]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    const elem = document.getElementById('projects');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const { categoryCounts, uniqueToolsCount, recognizedCount } = useMemo(() => {
    const counts: Record<ProjectFilterId, number> = {
      all: PROJECTS.length,
      'data-visualization': 0,
      'machine-learning': 0,
      'power-bi': 0,
      sql: 0,
      'spatial-iot': 0
    };
    const tools = new Set<string>();
    let recognized = 0;

    for (const p of PROJECTS) {
      for (const cat of p.analyticsCategories) {
        counts[cat] = (counts[cat] || 0) + 1;
      }
      for (const tag of p.tags) {
        tools.add(tag);
      }
      if (p.awardBadge) {
        recognized += 1;
      }
    }

    return {
      categoryCounts: counts,
      uniqueToolsCount: tools.size,
      recognizedCount: recognized
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.analyticsCategories.includes(filter));
  }, [filter]);

  const totalPages = useMemo(
    () => Math.ceil(filteredProjects.length / itemsPerPage),
    [filteredProjects.length, itemsPerPage]
  );

  const paginatedProjects = useMemo(
    () =>
      filteredProjects.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      ),
    [filteredProjects, currentPage, itemsPerPage]
  );

  const filterTabs = useMemo(
    () => [
      {
        id: 'all' as ProjectFilterId,
        name: pickLang(lang, 'All Projects', 'Semua Proyek', 'Tüm Projeler'),
        label: `${pickLang(lang, 'All Projects', 'Semua Proyek', 'Tüm Projeler')} (${categoryCounts.all})`,
        icon: <Layers className="w-3.5 h-3.5" />,
        tooltip: pickLang(
          lang,
          'Display every analytics, BI, ML, and marine technology case study.',
          'Tampilkan seluruh studi kasus analitik, BI, ML, dan teknologi kelautan.',
          'Tüm analitik, BI, ML ve deniz teknolojisi vaka çalışmalarını görüntüle.'
        )
      },
      {
        id: 'data-visualization' as ProjectFilterId,
        name: pickLang(lang, 'Data Visualization', 'Visualisasi Data', 'Veri Görselleştirme'),
        label: `${pickLang(lang, 'Data Visualization', 'Visualisasi Data', 'Veri Görselleştirme')} (${categoryCounts['data-visualization']})`,
        icon: <BarChart3 className="w-3.5 h-3.5" />,
        tooltip: pickLang(
          lang,
          'Filter interactive dashboards, telemetry overlays, and visual KPI storytelling projects.',
          'Filter proyek dashboard interaktif, telemetri visual & penyajian KPI.',
          'Etkileşimli panoları, telemetri katmanlarını ve KPI görselleştirme projelerini filtrele.'
        )
      },
      {
        id: 'machine-learning' as ProjectFilterId,
        name: pickLang(lang, 'Machine Learning', 'Machine Learning', 'Makine Öğrenmesi'),
        label: `${pickLang(lang, 'Machine Learning', 'Machine Learning', 'Makine Öğrenmesi')} (${categoryCounts['machine-learning']})`,
        icon: <BrainCircuit className="w-3.5 h-3.5" />,
        tooltip: pickLang(
          lang,
          'Filter ML (Machine Learning) & NLP prediction engines built with Python & Scikit-learn.',
          'Filter model prediksi ML (Machine Learning) & NLP berbasis Python.',
          'Python ve Scikit-learn ile geliştirilen ML ve Doğal Dil İşleme (NLP) projelerini filtrele.'
        )
      },
      {
        id: 'power-bi' as ProjectFilterId,
        name: 'Power BI',
        label: `Power BI (${categoryCounts['power-bi']})`,
        icon: <PieChart className="w-3.5 h-3.5" />,
        tooltip: pickLang(
          lang,
          'Filter enterprise BI (Business Intelligence) work featuring DAX & SQL star-schema models.',
          'Filter karya BI (Business Intelligence) dengan pemodelan DAX & SQL star-schema.',
          'DAX ve SQL yıldız şema modelleri içeren kurumsal İş Zekâsı (BI) çalışmalarını filtrele.'
        )
      },
      {
        id: 'sql' as ProjectFilterId,
        name: 'SQL',
        label: `SQL (${categoryCounts.sql})`,
        icon: <Database className="w-3.5 h-3.5" />,
        tooltip: pickLang(
          lang,
          'Filter SQL (Structured Query Language) database modeling, CTEs & analytical pipeline projects.',
          'Filter proyek pemodelan database SQL, CTE & pipeline analitik.',
          'SQL veritabanı modelleme, CTE ve analitik veri hattı projelerini filtrele.'
        )
      },
      {
        id: 'spatial-iot' as ProjectFilterId,
        name: pickLang(lang, 'Spatial & IoT', 'Spasial & IoT', 'Mekânsal ve IoT'),
        label: `${pickLang(lang, 'Spatial & IoT', 'Spasial & IoT', 'Mekânsal ve IoT')} (${categoryCounts['spatial-iot']})`,
        icon: <Radar className="w-3.5 h-3.5" />,
        tooltip: pickLang(
          lang,
          'Filter IoT (Internet of Things), AR telemetry, AUV robotics & spatial routing innovations.',
          'Filter inovasi IoT (Internet of Things), telemetri AR, robotik AUV & rute spasial.',
          'IoT (Nesnelerin İnterneti), AR telemetrisi, AUV robotik ve mekânsal rota projelerini filtrele.'
        )
      }
    ],
    [lang, categoryCounts]
  );

  const tabBarItems = useMemo(
    () => filterTabs.map(({ id, label, icon, tooltip }) => ({ id, label, icon, tooltip })),
    [filterTabs]
  );

  const activeCategoryName = useMemo(
    () => filterTabs.find((t) => t.id === filter)?.name || '',
    [filterTabs, filter]
  );

  const isFilterActive = filter !== 'all';

  const clearAllTooltip = useMemo(
    () =>
      isFilterActive
        ? pickLang(
            lang,
            'Clear active category filter and show all projects.',
            'Hapus filter kategori aktif dan tampilkan semua proyek.',
            'Aktif kategori filtresini temizle ve tüm projeleri göster.'
          )
        : pickLang(
            lang,
            'All project categories are currently shown.',
            'Semua kategori proyek sedang ditampilkan.',
            'Şu anda tüm proje kategorileri gösteriliyor.'
          ),
    [isFilterActive, lang]
  );

  const projectCountSummary = useMemo(() => {
    const shown = filteredProjects.length;
    const total = PROJECTS.length;

    if (lang === 'id') {
      return (
        <>
          Menampilkan{' '}
          <strong className="font-bold text-slate-900 dark:text-white tabular-nums">{shown}</strong> dari{' '}
          <strong className="font-bold text-slate-900 dark:text-white tabular-nums">{total}</strong> proyek
        </>
      );
    }

    if (lang === 'tr') {
      return (
        <>
          <strong className="font-bold text-slate-900 dark:text-white tabular-nums">{total}</strong> projeden{' '}
          <strong className="font-bold text-slate-900 dark:text-white tabular-nums">{shown}</strong> gösteriliyor
        </>
      );
    }

    return (
      <>
        Showing{' '}
        <strong className="font-bold text-slate-900 dark:text-white tabular-nums">{shown}</strong> of{' '}
        <strong className="font-bold text-slate-900 dark:text-white tabular-nums">{total}</strong>{' '}
        {total === 1 ? 'project' : 'projects'}
      </>
    );
  }, [filteredProjects.length, lang]);

  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="projects"
          sectionNumber="04"
          accent="indigo"
          icon={<Code2 />}
          kicker={pickLang(lang, 'Selected Works & Case Studies', 'Karya & Studi Kasus Pilihan', 'Seçilmiş Projeler ve Vaka Çalışmaları')}
          title={pickLang(
            lang,
            'Award-Winning Innovations & Enterprise Dashboards',
            'Inovasi Juara Nasional & Dashboard Perusahaan',
            'Ödüllü İnovasyonlar ve Kurumsal Paneller'
          )}
          subtitle={pickLang(
            lang,
            'Filter by analytics specialty—including Data Visualization, Machine Learning, Power BI, and Spatial & IoT telemetry—to explore relevant case studies.',
            'Filter berdasarkan spesialisasi analitik—seperti Visualisasi Data, Machine Learning, Power BI, dan telemetri Spasial & IoT—untuk meninjau studi kasus yang relevan.',
            'İlgili vaka çalışmalarını keşfetmek için Veri Görselleştirme, Makine Öğrenmesi, Power BI ve Mekânsal/IoT telemetrisi kategorilerine göre filtreleyin.'
          )}
        >
          {/* Interactive Analytics Category Filter Tabs + Count Indicator & Clear All */}
          <div className="no-print flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <AnimatedTabBar
              layoutId="projectsTabPill"
              tabs={tabBarItems}
              activeId={filter}
              onChange={handleTabChange}
              defaultActivePillClassName="bg-indigo-600"
            />

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-2 px-3.5 py-2 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 shadow-2xs"
              >
                <Layers
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isFilterActive
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-teal-600 dark:text-teal-400'
                  }`}
                />
                <span>{projectCountSummary}</span>
              </div>

              <InfoTooltip content={clearAllTooltip}>
                <span className="inline-flex">
                  <button
                    type="button"
                    onClick={handleResetFilter}
                    disabled={!isFilterActive}
                    aria-label={pickLang(
                      lang,
                      'Clear all active project category filters',
                      'Hapus semua filter kategori proyek yang aktif',
                      'Tüm aktif proje kategori filtrelerini temizle'
                    )}
                    className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                      isFilterActive
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600 shadow-sm cursor-pointer active:scale-[0.98]'
                        : 'bg-white/70 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500 border-slate-200/80 dark:border-slate-800/80 opacity-75 cursor-not-allowed'
                    }`}
                  >
                    <FilterX className="w-3.5 h-3.5" />
                    <span>{pickLang(lang, 'Clear All', 'Hapus Semua', 'Tümünü Temizle')}</span>
                  </button>
                </span>
              </InfoTooltip>
            </div>
          </div>
        </SectionHeader>

        {/* Quick Technical Output Snapshot */}
        <ProjectSnapshotStrip
          lang={lang}
          totalProjects={PROJECTS.length}
          recognizedCount={recognizedCount}
          uniqueToolsCount={uniqueToolsCount}
        />

        {/* Active Category Result Strip */}
        {isFilterActive && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-500/25 text-xs">
            <div className="text-slate-700 dark:text-slate-300">
              {projectCountSummary}{' '}
              {pickLang(lang, 'in', 'dalam kategori', '—')}{' '}
              <span className="font-bold text-indigo-700 dark:text-indigo-300">{activeCategoryName}</span>
            </div>
            <InfoTooltip content={clearAllTooltip}>
              <button
                type="button"
                onClick={handleResetFilter}
                className="no-print inline-flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-white font-semibold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{pickLang(lang, 'Clear All', 'Hapus Semua', 'Tümünü Temizle')}</span>
              </button>
            </InfoTooltip>
          </div>
        )}

        {/* Projects Grid with Staggered Scroll Reveal */}
        <motion.div
          key={`${filter}-${currentPage}`}
          variants={PROJECTS_GRID_VARIANTS}
          initial="hidden"
          animate={currentPage > 1 ? 'visible' : undefined}
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {paginatedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              onOpen={handleOpenProject}
            />
          ))}
        </motion.div>

        {/* Multi-page Pagination Controls */}
        <div className="no-print">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalItems={filteredProjects.length}
            itemsPerPage={itemsPerPage}
            itemName={PROJECT_PAGINATION_ITEM_NAME}
            lang={lang}
          />
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={handleCloseProject}
      />
    </section>
  );
};

export const Projects = React.memo(ProjectsComponent);
Projects.displayName = 'Projects';
