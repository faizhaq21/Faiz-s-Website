import React, { useState } from 'react';
import { Quote, CheckCircle2, Building, UserCheck, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { REFERENCES } from '../data/portfolioData';
import { SectionHeader } from './ui/SectionHeader';
import { Pagination, DEFAULT_ITEMS_PER_PAGE } from './ui/Pagination';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT } from '../lib/motion';
import { pickLang } from '../lib/i18n';

interface ReferencesProps {
  lang: Language;
  onOpenContact: () => void;
}

export const References: React.FC<ReferencesProps> = ({ lang, onOpenContact }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = DEFAULT_ITEMS_PER_PAGE;

  const totalPages = Math.ceil(REFERENCES.length / itemsPerPage);
  const paginatedRefs = REFERENCES.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section id="references" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="references"
          sectionNumber="11"
          accent="amber"
          icon={<UserCheck />}
          kicker={pickLang(lang, 'Verifiable Endorsements', 'Referensi & Rekomendasi Terverifikasi', 'Doğrulanabilir Referanslar')}
          title={pickLang(
            lang,
            'Professional References & Industry Testimonials',
            'Referensi Profesional & Rekomendasi Kerja',
            'Profesyonel Referanslar & Sektör Görüşleri'
          )}
          subtitle={pickLang(
            lang,
            "Direct testimonials and professional references from managers, academic advisors, and program directors who have supervised Faiz's analytical rigor.",
            'Testimoni langsung dari manajer perusahaan, dosen pembimbing skripsi, dan direktur program yang telah memverifikasi kinerja analitik Faiz.',
            "Faiz'in analitik titizliğini doğrudan denetlemiş yöneticilerden, akademik danışmanlardan ve program direktörlerinden gelen referanslar ve görüşler."
          )}
          actions={
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700/80 hover:border-amber-500/60 bg-white dark:bg-slate-900/90 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:text-amber-800 dark:hover:text-white transition-all cursor-pointer shadow-xs"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{pickLang(lang, 'Request Contact Details', 'Hubungi Referensi', 'İletişim Bilgisi Talep Et')}</span>
            </button>
          }
        />

        {/* References 2x2 Grid with Staggered Scroll Reveal */}
        <motion.div
          key={`${currentPage}`}
          variants={createStaggerContainer(0.1, 0.14)}
          initial="hidden"
          animate={currentPage > 1 ? 'visible' : undefined}
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {paginatedRefs.map((ref) => (
            <motion.div
              key={ref.id}
              variants={staggerItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between space-y-6 shadow-md hover:shadow-xl hover:shadow-teal-500/5 group"
            >
              <div className="space-y-4">
                {/* Header Quote Icon & Verified Indicator */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400">
                    <Quote className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-xs font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <span>{pickLang(lang, 'Verified Referee', 'Referensi Terverifikasi', 'Doğrulanmış Referans')}</span>
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed italic">
                  "{ref.quote[lang]}"
                </p>
              </div>

              {/* Referee Bio Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-4">
                {/* Initial Avatar */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500/20 to-blue-600/30 border border-teal-500/30 flex items-center justify-center text-teal-700 dark:text-teal-300 font-bold text-base shrink-0 shadow-sm">
                  {ref.avatarInitial}
                </div>

                <div className="overflow-hidden">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight truncate">
                    {ref.name}
                  </h4>
                  <div className="text-xs font-medium text-teal-600 dark:text-teal-400 truncate mt-0.5">
                    {ref.role[lang]}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5 truncate">
                    <Building className="w-3 h-3 text-slate-400 dark:text-slate-500 shrink-0" />
                    <span className="truncate">{ref.organization}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-1 truncate">
                    {ref.relationship[lang]}
                  </div>
                </div>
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
            const elem = document.getElementById('references');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
          totalItems={REFERENCES.length}
          itemsPerPage={itemsPerPage}
          itemName={{ en: 'references', id: 'referensi', tr: 'referans' }}
          lang={lang}
        />
      </div>
    </section>
  );
};
