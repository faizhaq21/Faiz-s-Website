import React, { useState } from 'react';
import { Users, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { ACTIVITIES_DATA } from '../data/portfolioData';
import { Pagination, DEFAULT_ITEMS_PER_PAGE } from './ui/Pagination';
import { SectionHeader } from './ui/SectionHeader';
import { AnimatedTabBar } from './ui/AnimatedTabBar';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT } from '../lib/motion';
import { pickLang } from '../lib/i18n';

interface ActivitiesProps {
  lang: Language;
}

export const Activities: React.FC<ActivitiesProps> = ({ lang }) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'delegation' | 'leadership' | 'mentorship' | 'competition'>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const itemsPerPage = DEFAULT_ITEMS_PER_PAGE;

  const handleCategoryChange = (category: 'all' | 'delegation' | 'leadership' | 'mentorship' | 'competition') => {
    setFilterCategory(category);
    setCurrentPage(1);
  };

  const filteredActivities = filterCategory === 'all'
    ? ACTIVITIES_DATA
    : ACTIVITIES_DATA.filter((a) => a.category === filterCategory);

  const totalPages = Math.ceil(filteredActivities.length / itemsPerPage);
  const paginatedActivities = filteredActivities.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section id="activities" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="activities"
          sectionNumber="08"
          accent="emerald"
          icon={<Users />}
          kicker={pickLang(lang, 'Leadership & Extracurriculars', 'Aktivitas & Kepemimpinan', 'Liderlik ve Ders Dışı Etkinlikler')}
          title={pickLang(
            lang,
            'Organizational Highlights & Community Initiatives',
            'Kepemimpinan Organisasi & Inisiatif Komunitas',
            'Organizasyonel Liderlik ve Topluluk Girişimleri'
          )}
          subtitle={pickLang(
            lang,
            'Beyond technical analysis, active as a national speaker, academic department head, and data mentor educating hundreds of aspiring analysts.',
            'Di luar meja analisis teknis, aktif sebagai pembicara nasional, ketua departemen riset, dan mentor data yang membimbing ratusan pembelajar.',
            'Teknik analizin ötesinde; ulusal konuşmacı, akademik departman başkanı ve yüzlerce genç analiste rehberlik eden veri mentoru olarak aktif görevler.'
          )}
        >
          {/* Category Filter Tabs */}
          <AnimatedTabBar
            layoutId="activitiesTabPill"
            tabs={[
              {
                id: 'all',
                label: pickLang(lang, 'All Activities', 'Semua', 'Tümü'),
                tooltip: pickLang(
                  lang,
                  'Show all leadership roles, delegations, mentoring & competitions.',
                  'Tampilkan seluruh aktivitas kepemimpinan, delegasi, mentoring & kompetisi.',
                  'Tüm liderlik rolleri, temsiliyetler, mentorluk ve yarışmaları göster.'
                )
              },
              {
                id: 'delegation',
                label: pickLang(lang, 'National Delegations', 'Delegasi Nasional', 'Ulusal Temsiliyet'),
                tooltip: pickLang(
                  lang,
                  'Filter national symposiums, ministry delegations & research forums.',
                  'Filter forum nasional, delegasi kementerian & simposium riset.',
                  'Ulusal sempozyumları ve bakanlık araştırma forumlarını filtrele.'
                )
              },
              {
                id: 'leadership',
                label: pickLang(lang, 'Leadership', 'Kepemimpinan', 'Liderlik'),
                tooltip: pickLang(
                  lang,
                  'Filter academic department head & student organization leadership positions.',
                  'Filter peran ketua departemen & kepemimpinan organisasi kampus.',
                  'Akademik departman başkanlığı ve öğrenci organizasyonu liderliklerini filtrele.'
                )
              },
              {
                id: 'mentorship',
                label: pickLang(lang, 'Mentorship', 'Mentoring', 'Mentorluk'),
                tooltip: pickLang(
                  lang,
                  'Filter Data Science teaching, workshops & laboratory practicum mentoring.',
                  'Filter kegiatan pengajaran Data Science, lokakarya & asisten praktikum.',
                  'Veri Bilimi eğitmenliği, atölyeler ve laboratuvar asistanlığını filtrele.'
                )
              },
              {
                id: 'competition',
                label: pickLang(lang, 'Competitions', 'Kompetisi', 'Yarışmalar'),
                tooltip: pickLang(
                  lang,
                  'Filter competitive innovation teams & hackathon representation.',
                  'Filter tim inovasi kompetisi ilmiah & hackathon nasional.',
                  'Teknoloji inovasyon yarışmaları ve hackathon temsillerini filtrele.'
                )
              }
            ]}
            activeId={filterCategory}
            onChange={(id) =>
              handleCategoryChange(id as 'all' | 'delegation' | 'leadership' | 'mentorship' | 'competition')
            }
            defaultActivePillClassName="bg-emerald-600"
          />
        </SectionHeader>

        {/* Activities Grid with Staggered Scroll Reveal */}
        <motion.div
          key={`${filterCategory}-${currentPage}`}
          variants={createStaggerContainer(0.1, 0.14)}
          initial="hidden"
          animate={currentPage > 1 ? 'visible' : undefined}
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {paginatedActivities.map((act) => (
            <motion.div
              key={act.id}
              variants={staggerItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between space-y-6 shadow-md hover:shadow-xl hover:shadow-teal-500/5 group"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="px-2.5 py-1 rounded-md bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-xs font-bold font-mono">
                    {act.categoryLabel[lang]}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{act.period}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {act.title[lang]}
                  </h3>
                  <div className="text-sm font-semibold text-teal-600 dark:text-teal-400 mt-1">
                    {act.role[lang]} · <span className="text-slate-600 dark:text-slate-400 font-normal">{act.organization}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {act.summary[lang]}
                </p>

                {/* Impact bullets */}
                <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  {act.impactBullets[lang].map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                {act.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 text-[11px] font-mono"
                  >
                    #{tag}
                  </span>
                ))}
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
            const elem = document.getElementById('activities');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
          totalItems={filteredActivities.length}
          itemsPerPage={itemsPerPage}
          itemName={{ en: 'activities', id: 'aktivitas', tr: 'etkinlik' }}
          lang={lang}
        />
      </div>
    </section>
  );
};
