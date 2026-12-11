import React, { useState } from 'react';
import { Briefcase, Building2, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { EXPERIENCES } from '../data/portfolioData';
import { Pagination, DEFAULT_ITEMS_PER_PAGE } from './ui/Pagination';
import { SectionHeader } from './ui/SectionHeader';
import { AnimatedTabBar } from './ui/AnimatedTabBar';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT } from '../lib/motion';
import { pickLang } from '../lib/i18n';

interface ExperienceProps {
  lang: Language;
}

export const Experience: React.FC<ExperienceProps> = ({ lang }) => {
  const [activeType, setActiveType] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const itemsPerPage = DEFAULT_ITEMS_PER_PAGE;

  const typeTabs = [
    {
      id: 'all',
      label: pickLang(lang, 'All Roles', 'Semua Posisi', 'Tüm Roller'),
      tooltip: pickLang(
        lang,
        'Show all industry analyst, national research, and mentorship experiences.',
        'Tampilkan seluruh pengalaman industri, riset nasional & pengajaran.',
        'Tüm sektör analisti, ulusal araştırma ve mentorluk deneyimlerini göster.'
      )
    },
    {
      id: 'industry',
      label: pickLang(lang, 'Data & Industry', 'Data & Industri', 'Veri ve Sektör'),
      tooltip: pickLang(
        lang,
        'Filter corporate data analysis & enterprise BI roles (e.g. NoLimit Indonesia).',
        'Filter peran analis data & BI di industri (seperti NoLimit Indonesia).',
        'Kurumsal veri analizi ve İş Zekâsı (NoLimit Indonesia vb.) rollerini filtrele.'
      )
    },
    {
      id: 'research',
      label: pickLang(lang, 'National Research', 'Riset Nasional', 'Ulusal Araştırma'),
      tooltip: pickLang(
        lang,
        'Filter quantitative ocean & telemetry research with BRIN RI (National Research Agency).',
        'Filter riset kuantitatif & telemetri kelautan bersama BRIN RI.',
        'BRIN RI (Ulusal Araştırma Ajansı) ile yürütülen nicel araştırmaları filtrele.'
      )
    },
    {
      id: 'education',
      label: pickLang(lang, 'Mentorship & Leadership', 'Mentoring & Komunitas', 'Mentorluk ve Liderlik'),
      tooltip: pickLang(
        lang,
        'Filter Data Science mentoring (MyEduSolve) & academic laboratory leadership.',
        'Filter pengajaran Data Science (MyEduSolve) & kepemimpinan riset kampus.',
        'Veri Bilimi mentorluğu (MyEduSolve) ve akademik liderlik rollerini filtrele.'
      )
    }
  ];

  const handleTypeChange = (typeId: string) => {
    setActiveType(typeId);
    setCurrentPage(1);
  };

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (activeType === 'all') return true;
    if (activeType === 'industry') {
      return (
        exp.type.toLowerCase().includes('industry') ||
        exp.type.toLowerCase().includes('tech')
      );
    }
    if (activeType === 'research') {
      return exp.type.toLowerCase().includes('research');
    }
    if (activeType === 'education') {
      return (
        exp.type.toLowerCase().includes('education') ||
        exp.type.toLowerCase().includes('leadership') ||
        exp.type.toLowerCase().includes('stewardship') ||
        exp.type.toLowerCase().includes('community')
      );
    }
    return true;
  });

  const totalPages = Math.ceil(filteredExperiences.length / itemsPerPage);
  const paginatedExperiences = filteredExperiences.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section id="experience" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="experience"
          sectionNumber="09"
          accent="indigo"
          icon={<Briefcase />}
          kicker={pickLang(lang, 'Professional Trajectory', 'Rekam Jejak Profesional', 'Profesyonel Kariyer Yolculuğu')}
          title={pickLang(
            lang,
            'Hands-on Analytical & Leadership Experience',
            'Pengalaman Analitik & Kepemimpinan Nyata',
            'Uygulamalı Analitik ve Liderlik Deneyimi'
          )}
          subtitle={pickLang(
            lang,
            'Proven track record conducting social media crisis analytics at NoLimit Indonesia, executing national research with BRIN RI, and mentoring in Data Science at MyEduSolve.',
            'Rekam jejak teruji dalam analisis krisis media sosial di NoLimit Indonesia, penelitian nasional bersama BRIN RI, dan pengajaran Data Science di MyEduSolve.',
            "NoLimit Indonesia'da sosyal medya kriz analitiği, BRIN RI ile ulusal saha araştırmaları ve MyEduSolve bünyesinde Veri Bilimi mentorluğu konusunda kanıtlanmış deneyim."
          )}
        >
          {/* Experience Type Filter Tabs */}
          <AnimatedTabBar
            layoutId="experienceTabPill"
            tabs={typeTabs}
            activeId={activeType}
            onChange={(id) => handleTypeChange(id)}
            defaultActivePillClassName="bg-indigo-600"
          />
        </SectionHeader>

        {/* Experience Timeline Grid with Staggered Scroll Reveal */}
        <motion.div
          key={`${activeType}-${currentPage}`}
          variants={createStaggerContainer(0.1, 0.14)}
          initial="hidden"
          animate={currentPage > 1 ? 'visible' : undefined}
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {paginatedExperiences.map((exp, idx) => (
            <motion.div
              key={`${exp.organization}-${idx}`}
              variants={staggerItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between space-y-5 shadow-md hover:shadow-xl hover:shadow-teal-500/5"
            >
              <div>
                {/* Header: Role & Organization */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-teal-600 dark:text-teal-400">
                      {exp.type}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                      {exp.role[lang]}
                    </h3>
                    <div className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mt-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 dark:text-slate-400" />
                      <span>{exp.organization}</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-teal-600 dark:text-teal-400 shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                </div>

                {/* Period & Location Metadata */}
                <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    <span>{exp.period}</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    <span>{exp.location}</span>
                  </span>
                </div>

                {/* Achievement Bullets */}
                <ul className="mt-5 space-y-2.5">
                  {exp.achievements[lang].map((ach, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 dark:text-teal-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Multi-page Pagination Controls */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => {
            setCurrentPage(page);
            const elem = document.getElementById('experience');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
          totalItems={filteredExperiences.length}
          itemsPerPage={itemsPerPage}
          itemName={{ en: 'experiences', id: 'pengalaman', tr: 'deneyim' }}
          lang={lang}
        />
      </div>
    </section>
  );
};
