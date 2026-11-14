import React, { useState } from 'react';
import { Cpu, CheckCircle2, Layers, BarChart3, Database, Cloud, Terminal, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from './ui/SectionHeader';
import { AnimatedTabBar } from './ui/AnimatedTabBar';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { PageId } from '../lib/navigation';

interface SkillsProps {
  lang: Language;
  onNavigate?: (page: PageId) => void;
}

export const Skills: React.FC<SkillsProps> = ({ lang, onNavigate }) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);

  const categoryIcons = [
    <BarChart3 className="w-4 h-4" />,
    <Terminal className="w-4 h-4" />,
    <Cloud className="w-4 h-4" />
  ];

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
            tabs={SKILL_CATEGORIES.map((cat, idx) => ({
              id: String(idx),
              label: cat.title[lang],
              icon: categoryIcons[idx]
            }))}
            activeId={String(activeCategoryIndex)}
            onChange={(id) => setActiveCategoryIndex(Number(id))}
            defaultActivePillClassName="bg-emerald-600"
            containerClassName="rounded-2xl"
          />
        </SectionHeader>

        {/* Selected Category Skills Grid with Staggered Scroll Reveal */}
        <motion.div
          key={activeCategoryIndex}
          variants={createStaggerContainer(0.055, 0.14)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="print-skills-list mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SKILL_CATEGORIES[activeCategoryIndex].skills.map((skill, sIdx) => (
            <motion.div
              key={`${activeCategoryIndex}-${sIdx}`}
              variants={staggerItemVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="print-skill-row p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-teal-500/50 transition-colors flex flex-col justify-between space-y-4 shadow-sm group"
            >
              <div className="print-skill-name flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="print-skill-icon w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                      {skill.name}
                    </h3>
                  </div>
                </div>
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
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={SECTION_VIEWPORT}
                    transition={{
                      duration: 0.7,
                      delay: 0.14 + sIdx * 0.045,
                      ease: PREMIUM_EASE
                    }}
                    className={`h-full origin-left rounded-full ${
                      skill.level.includes('Expert') || skill.level.includes('Master')
                        ? 'w-full bg-gradient-to-r from-teal-500 to-blue-600'
                        : skill.level.includes('Advanced') || skill.level.includes('Certified')
                          ? 'w-[88%] bg-teal-500'
                          : 'w-[75%] bg-slate-400'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.5, delay: 0.22, ease: PREMIUM_EASE }}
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
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('projects');
              }
            }}
            className="no-print text-teal-600 dark:text-teal-400 font-semibold hover:underline"
          >
            {pickLang(lang, 'See Skills Applied in Projects →', 'Lihat Penerapan dalam Proyek →', 'Projelerdeki Uygulamaları Gör →')}
          </a>
        </motion.div>
      </div>
    </section>
  );
};
