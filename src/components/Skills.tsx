import React, { useCallback, useMemo, useState } from 'react';
import { Cpu, CheckCircle2, BarChart3, Cloud, Terminal, Sparkles, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, SkillCategory } from '../types/portfolio';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from './ui/SectionHeader';
import { AnimatedTabBar } from './ui/AnimatedTabBar';
import { InfoTooltip } from './ui/Tooltip';
import { Pagination, DEFAULT_ITEMS_PER_PAGE } from './ui/Pagination';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { getSkillAcronymExplanation } from '../lib/glossaryTooltips';
import { PageId } from '../lib/navigation';

interface SkillsProps {
  lang: Language;
  onNavigate?: (page: PageId) => void;
}

type SkillEntry = SkillCategory['skills'][number];

const SKILL_PAGINATION_ITEM_NAME = { en: 'skills', id: 'keahlian', tr: 'yetkinlik' } as const;
const CATEGORY_ICONS = [
  <BarChart3 key="bi" className="w-4 h-4" />,
  <Terminal key="prog" className="w-4 h-4" />,
  <Cloud key="cloud" className="w-4 h-4" />
];
const SKILLS_GRID_VARIANTS = createStaggerContainer(0.055, 0.14);
const SKILL_CARD_HOVER = { y: -3, transition: { duration: 0.2 } };
const SKILL_BAR_INITIAL = { scaleX: 0 };
const SKILL_BAR_WHILE_IN_VIEW = { scaleX: 1 };
const SUMMARY_TRANSITION = { duration: 0.5, delay: 0.22, ease: PREMIUM_EASE };

interface SkillCardProps {
  skill: SkillEntry;
  lang: Language;
  index: number;
}

const SkillCard: React.FC<SkillCardProps> = React.memo(({ skill, lang, index }) => {
  const acronymExplanation = useMemo(
    () => getSkillAcronymExplanation(skill.name, lang),
    [skill.name, lang]
  );

  const barWidthClass = useMemo(() => {
    if (skill.level.includes('Expert') || skill.level.includes('Master')) {
      return 'w-full bg-gradient-to-r from-teal-500 to-blue-600';
    }
    if (skill.level.includes('Advanced') || skill.level.includes('Certified')) {
      return 'w-[88%] bg-teal-500';
    }
    return 'w-[75%] bg-slate-400';
  }, [skill.level]);

  const barTransition = useMemo(
    () => ({
      duration: 0.7,
      delay: 0.14 + index * 0.045,
      ease: PREMIUM_EASE
    }),
    [index]
  );

  return (
    <motion.div
      variants={staggerItemVariants}
      whileHover={SKILL_CARD_HOVER}
      className="print-skill-row p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-teal-500/50 transition-colors flex flex-col justify-between space-y-4 shadow-sm group"
    >
      <div className="print-skill-name flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <InfoTooltip content={acronymExplanation}>
            <span
              tabIndex={0}
              className="print-skill-icon w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0 cursor-help focus-visible:outline-2 focus-visible:outline-teal-500"
            >
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </InfoTooltip>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
              {skill.name}
            </h3>
          </div>
        </div>
        <InfoTooltip content={acronymExplanation}>
          <button
            type="button"
            aria-label={acronymExplanation}
            className="no-print p-1.5 rounded-lg text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-help shrink-0"
          >
            <Info className="w-3.5 h-3.5" />
          </button>
        </InfoTooltip>
      </div>

      {/* Level indicator & status */}
      <div className="print-skill-meta space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="print-skill-label text-slate-500 dark:text-slate-400">
            {pickLang(lang, 'Proficiency', 'Tingkat Kemahiran', 'Yetkinlik Düzeyi')}
          </span>
          <span className="print-skill-level text-teal-600 dark:text-teal-400 font-semibold">{skill.level}</span>
        </div>
        <div className="print-skill-bar w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-950 overflow-hidden">
          <motion.div
            initial={SKILL_BAR_INITIAL}
            whileInView={SKILL_BAR_WHILE_IN_VIEW}
            viewport={SECTION_VIEWPORT}
            transition={barTransition}
            className={`h-full origin-left rounded-full ${barWidthClass}`}
          />
        </div>
      </div>
    </motion.div>
  );
});

SkillCard.displayName = 'SkillCard';

const SkillsComponent: React.FC<SkillsProps> = ({ lang, onNavigate }) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = DEFAULT_ITEMS_PER_PAGE;

  const activeSkills = useMemo(
    () => SKILL_CATEGORIES[activeCategoryIndex].skills,
    [activeCategoryIndex]
  );

  const totalPages = useMemo(
    () => Math.ceil(activeSkills.length / itemsPerPage),
    [activeSkills.length, itemsPerPage]
  );

  const paginatedSkills = useMemo(
    () =>
      activeSkills.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      ),
    [activeSkills, currentPage, itemsPerPage]
  );

  const handleCategoryChange = useCallback((idx: number) => {
    setActiveCategoryIndex(idx);
    setCurrentPage(1);
  }, []);

  const handleTabChange = useCallback(
    (id: string) => {
      handleCategoryChange(Number(id));
    },
    [handleCategoryChange]
  );

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    const elem = document.getElementById('skills');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleProjectsLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (onNavigate) {
        e.preventDefault();
        onNavigate('projects');
      }
    },
    [onNavigate]
  );

  const categoryTabs = useMemo(() => {
    const categoryTooltips = [
      pickLang(
        lang,
        'Filter BI & Data Engineering tools (Power BI, DAX, SQL, ETL Pipelines & Star Schema).',
        'Filter alat BI & Rekayasa Data (Power BI, DAX, SQL, Pipeline ETL & Star Schema).',
        'BI ve Veri Mühendisliği araçlarını filtrele (Power BI, DAX, SQL, ETL ve Yıldız Şema).'
      ),
      pickLang(
        lang,
        'Filter quantitative programming & statistical modeling (Python, R, GIS & Scikit-learn).',
        'Filter pemrograman & pemodelan statistik (Python, R, GIS & Scikit-learn).',
        'Programlama ve istatistiksel modellemeyi filtrele (Python, R, CBS ve Scikit-learn).'
      ),
      pickLang(
        lang,
        'Filter cloud platforms & productivity suite (Microsoft Azure, AWS CCP, PMI & MOS Excel).',
        'Filter platform cloud & produktivitas (Microsoft Azure, AWS CCP, PMI & MOS Excel).',
        'Bulut platformları ve verimlilik araçlarını filtrele (Azure, AWS CCP, PMI ve MOS Excel).'
      )
    ];

    return SKILL_CATEGORIES.map((cat, idx) => ({
      id: String(idx),
      label: cat.title[lang],
      icon: CATEGORY_ICONS[idx],
      tooltip: categoryTooltips[idx]
    }));
  }, [lang]);

  return (
    <section id="skills" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="skills"
          sectionNumber="03"
          accent="emerald"
          icon={<Cpu />}
          kicker={pickLang(lang, 'Technical Competency Matrix', 'Matriks Kompetensi Teknis', 'Teknik Yetkinlik Matrisi')}
          title={pickLang(
            lang,
            'Comprehensive Analytical & Engineering Skill Set',
            'Keahlian Analitik, Rekayasa Data & Alat',
            'Kapsamlı Analitik ve Veri Mühendisliği Yetkinlikleri'
          )}
          subtitle={pickLang(
            lang,
            'Proven proficiency validated by international vendor certifications (Microsoft, AWS, PMI, Adobe) and hands-on enterprise application.',
            'Kemampuan teruji yang divalidasi oleh sertifikasi vendor internasional (Microsoft, AWS, PMI, Adobe) dan implementasi proyek riil.',
            'Uluslararası sertifikalar (Microsoft, AWS, PMI, Adobe) ve kurumsal saha uygulamalarıyla doğrulanmış teknik uzmanlık.'
          )}
        >
          {/* Sliding Category Selector Tabs */}
          <AnimatedTabBar
            layoutId="skillsTabPill"
            tabs={categoryTabs}
            activeId={String(activeCategoryIndex)}
            onChange={handleTabChange}
            defaultActivePillClassName="bg-emerald-600"
            containerClassName="rounded-2xl"
          />
        </SectionHeader>

        {/* Selected Category Skills Grid with Staggered Scroll Reveal */}
        <motion.div
          key={`${activeCategoryIndex}-${currentPage}`}
          variants={SKILLS_GRID_VARIANTS}
          initial="hidden"
          animate={currentPage > 1 ? 'visible' : undefined}
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="print-skills-list mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {paginatedSkills.map((skill, sIdx) => (
            <SkillCard
              key={`${activeCategoryIndex}-${currentPage}-${skill.name}`}
              skill={skill}
              lang={lang}
              index={sIdx}
            />
          ))}
        </motion.div>

        {/* Multi-page Pagination Controls */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={activeSkills.length}
          itemsPerPage={itemsPerPage}
          itemName={SKILL_PAGINATION_ITEM_NAME}
          lang={lang}
        />

        {/* Quick summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={SUMMARY_TRANSITION}
          className="print-skill-summary mt-8 p-4 rounded-2xl bg-slate-100/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>
              {pickLang(
                lang,
                'All skills are integrated into end-to-end data analytics and predictive workflows.',
                'Semua keahlian diintegrasikan dalam alur kerja data analitik dan prediksi end-to-end.',
                'Tüm yetkinlikler uçtan uca veri analitiği ve tahmine dayalı iş akışlarına entegre edilmektedir.'
              )}
            </span>
          </div>
          <a
            href="/projects"
            onClick={handleProjectsLinkClick}
            className="no-print text-teal-600 dark:text-teal-400 font-semibold hover:underline"
          >
            {pickLang(lang, 'See Skills Applied in Projects →', 'Lihat Penerapan dalam Proyek →', 'Projelerdeki Uygulamaları Gör →')}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export const Skills = React.memo(SkillsComponent);
Skills.displayName = 'Skills';
