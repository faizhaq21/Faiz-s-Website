import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Code2,
  FolderKanban,
  Layers,
  PieChart,
  Radar,
  RotateCcw,
  Target,
  Wrench
} from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectItem, ProjectAnalyticsCategory, Language } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { Pagination } from './ui/Pagination';
import { SectionHeader } from './ui/SectionHeader';
import { AnimatedTabBar } from './ui/AnimatedTabBar';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';
import { pickLang } from '../lib/i18n';

interface ProjectsProps {
  lang: Language;
}

type ProjectFilterId = 'all' | ProjectAnalyticsCategory;

export const Projects: React.FC<ProjectsProps> = ({ lang }) => {
  const [filter, setFilter] = useState<ProjectFilterId>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const ITEMS_PER_PAGE = 3;

  const handleFilterChange = (newFilter: ProjectFilterId) => {
    setFilter(newFilter);
    setCurrentPage(1);
  };

  const { categoryCounts, uniqueToolsCount, recognizedCount } = useMemo(() => {
    const counts: Record<ProjectFilterId, number> = {
      all: PROJECTS.length,
      'data-visualization': 0,
      'machine-learning': 0,
      'power-bi': 0,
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

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const filterTabs: Array<{
    id: ProjectFilterId;
    name: string;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'all',
      name: pickLang(lang, 'All Projects', 'Semua Proyek', 'Tüm Projeler'),
      label: `${pickLang(lang, 'All Projects', 'Semua Proyek', 'Tüm Projeler')} (${categoryCounts.all})`,
      icon: <Layers className="w-3.5 h-3.5" />
    },
    {
      id: 'data-visualization',
      name: pickLang(lang, 'Data Visualization', 'Visualisasi Data', 'Veri Görselleştirme'),
      label: `${pickLang(lang, 'Data Visualization', 'Visualisasi Data', 'Veri Görselleştirme')} (${categoryCounts['data-visualization']})`,
      icon: <BarChart3 className="w-3.5 h-3.5" />
    },
    {
      id: 'machine-learning',
      name: pickLang(lang, 'Machine Learning', 'Machine Learning', 'Makine Öğrenmesi'),
      label: `${pickLang(lang, 'Machine Learning', 'Machine Learning', 'Makine Öğrenmesi')} (${categoryCounts['machine-learning']})`,
      icon: <BrainCircuit className="w-3.5 h-3.5" />
    },
    {
      id: 'power-bi',
      name: 'Power BI',
      label: `Power BI (${categoryCounts['power-bi']})`,
      icon: <PieChart className="w-3.5 h-3.5" />
    },
    {
      id: 'spatial-iot',
      name: pickLang(lang, 'Spatial & IoT', 'Spasial & IoT', 'Mekânsal ve IoT'),
      label: `${pickLang(lang, 'Spatial & IoT', 'Spasial & IoT', 'Mekânsal ve IoT')} (${categoryCounts['spatial-iot']})`,
      icon: <Radar className="w-3.5 h-3.5" />
    }
  ];

  const activeCategoryName = filterTabs.find((t) => t.id === filter)?.name || '';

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
          {/* Interactive Analytics Category Filter Tabs */}
          <AnimatedTabBar
            layoutId="projectsTabPill"
            tabs={filterTabs.map(({ id, label, icon }) => ({ id, label, icon }))}
            activeId={filter}
            onChange={(id) => handleFilterChange(id as ProjectFilterId)}
            defaultActivePillClassName="bg-indigo-600"
          />
        </SectionHeader>

        {/* Quick Technical Output Snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.45, ease: PREMIUM_EASE }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 flex items-center gap-4 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
              <FolderKanban className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {pickLang(lang, 'Total Projects', 'Total Proyek', 'Toplam Proje')}
              </div>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {PROJECTS.length}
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
            <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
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
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Target className="w-5 h-5" />
            </div>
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

        {/* Active Category Result Strip */}
        {filter !== 'all' && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-500/25 text-xs">
            <div className="text-slate-700 dark:text-slate-300">
              {pickLang(
                lang,
                `Showing ${filteredProjects.length} matching ${filteredProjects.length === 1 ? 'project' : 'projects'} in `,
                `Menampilkan ${filteredProjects.length} proyek dalam kategori `,
                `${filteredProjects.length} eşleşen proje gösteriliyor: `
              )}
              <span className="font-bold text-indigo-700 dark:text-indigo-300">{activeCategoryName}</span>
            </div>
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className="no-print inline-flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-white font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{pickLang(lang, 'Reset Filter', 'Tampilkan Semua', 'Filtreyi Sıfırla')}</span>
            </button>
          </div>
        )}

        {/* Projects Grid with Staggered Scroll Reveal */}
        <motion.div
          key={`${filter}-${currentPage}`}
          variants={createStaggerContainer(0.09, 0.14)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {paginatedProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors overflow-hidden flex flex-col cursor-pointer shadow-md hover:shadow-2xl hover:shadow-teal-500/5"
            >
              {/* Media Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
                    <span className="truncate">{project.tags.slice(0, 2).join(' · ')}</span>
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

                  <span className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 font-semibold group-hover:translate-x-1 transition-transform">
                    <span>{pickLang(lang, 'View Details', 'Studi Kasus', 'Detayları Gör')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Multi-page Pagination Controls */}
        <div className="no-print">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              const elem = document.getElementById('projects');
              if (elem) elem.scrollIntoView({ behavior: 'smooth' });
            }}
            totalItems={filteredProjects.length}
            itemsPerPage={ITEMS_PER_PAGE}
            itemName={{ en: 'projects', id: 'proyek', tr: 'proje' }}
            lang={lang}
          />
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
