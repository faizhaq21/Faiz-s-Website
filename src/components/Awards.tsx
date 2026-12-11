import React, { useState } from 'react';
import { Trophy, Medal, Star, Sparkles, MapPin, Calendar, FileText, Download, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { AWARDS } from '../data/portfolioData';
import { Pagination, DEFAULT_ITEMS_PER_PAGE } from './ui/Pagination';
import { SectionHeader } from './ui/SectionHeader';
import { CertificateCardPreview } from './ui/CertificateCardPreview';
import { AnimatedTabBar } from './ui/AnimatedTabBar';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT } from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { PageId } from '../lib/navigation';

interface AwardsProps {
  lang: Language;
  onOpenPdf?: (url: string, title: string, subtitle?: string) => void;
  onNavigate?: (page: PageId) => void;
}

export const Awards: React.FC<AwardsProps> = ({ lang, onOpenPdf, onNavigate }) => {
  const [filterMedal, setFilterMedal] = useState<'all' | 'gold' | 'silver' | 'honor'>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [celebratedId, setCelebratedId] = useState<string | null>(null);

  const itemsPerPage = DEFAULT_ITEMS_PER_PAGE;

  const handleFilterChange = (medal: 'all' | 'gold' | 'silver' | 'honor') => {
    setFilterMedal(medal);
    setCurrentPage(1);
  };

  const filteredAwards = filterMedal === 'all'
    ? AWARDS
    : filterMedal === 'honor'
      ? AWARDS.filter((a) => a.medal === 'honor' || a.medal === 'finalist')
      : AWARDS.filter((a) => a.medal === filterMedal);

  const totalPages = Math.ceil(filteredAwards.length / itemsPerPage);
  const paginatedAwards = filteredAwards.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const triggerConfetti = (awardId: string) => {
    setCelebratedId(awardId);
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#0d9488', '#f59e0b', '#38bdf8', '#ffffff']
      });
    } catch {
      // Fallback safe if confetti is blocked
    }
    setTimeout(() => setCelebratedId(null), 3000);
  };

  const getMedalBadge = (medal: string) => {
    switch (medal) {
      case 'gold':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/12 border border-amber-500/35 text-amber-800 dark:text-amber-300 text-xs font-bold">
            <Trophy className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>{pickLang(lang, 'Gold Medal', 'Medali Emas', 'Altın Madalya')}</span>
          </div>
        );
      case 'silver':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-200/75 dark:bg-slate-400/15 border border-slate-300 dark:border-slate-400/35 text-slate-800 dark:text-slate-200 text-xs font-bold">
            <Medal className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300 shrink-0" />
            <span>{pickLang(lang, 'Silver Medal', 'Medali Perak', 'Gümüş Madalya')}</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-500/12 border border-teal-500/35 text-teal-800 dark:text-teal-300 text-xs font-bold">
            <Star className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>{pickLang(lang, 'National Honor', 'Prestasi Nasional', 'Ulusal Onur Ödülü')}</span>
          </div>
        );
    }
  };

  return (
    <section id="awards" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="awards"
          sectionNumber="07"
          accent="amber"
          icon={<Trophy />}
          kicker={pickLang(lang, 'Competitive Distinctions', 'Prestasi & Penghargaan', 'Ulusal Başarılar ve Ödüller')}
          title={pickLang(
            lang,
            'National Medals & Academic Honors',
            'Medali Emas, Perak & Penghargaan Nasional',
            'Ulusal Madalyalar ve Akademik Onur Ödülleri'
          )}
          subtitle={pickLang(
            lang,
            'Recognized at national competitions organized by the Ministry of Education (Puspresnas), Telkomsel, PT Adaro Energy, and premier universities.',
            'Diakui dalam berbagai kompetisi nasional oleh Pusat Prestasi Nasional Kemendikbudristek, Telkomsel, PT Adaro Energy, dan universitas terkemuka.',
            'Eğitim Bakanlığı (Puspresnas), Telkomsel, PT Adaro Energy ve önde gelen üniversiteler tarafından düzenlenen ulusal yarışmalarda takdir edildi.'
          )}
        >
          {/* Medal Filter Tabs */}
          <AnimatedTabBar
            layoutId="awardsTabPill"
            tabs={[
              {
                id: 'all',
                label: pickLang(lang, 'All Honors', 'Semua', 'Tümü'),
                tooltip: pickLang(
                  lang,
                  'Display all national medals, scholarships, and competition awards.',
                  'Tampilkan seluruh medali nasional, beasiswa, dan penghargaan kompetisi.',
                  'Tüm ulusal madalyaları, bursları ve yarışma derecelerini göster.'
                ),
                activePillClassName: 'bg-amber-500',
                activeTextClassName: 'text-slate-950'
              },
              {
                id: 'gold',
                label: pickLang(lang, 'Gold Medals', 'Emas', 'Altın Madalya'),
                icon: <Trophy className="w-3.5 h-3.5" />,
                tooltip: pickLang(
                  lang,
                  'Filter 1st Place & Gold Medal honors including Puspresnas KKCTBN.',
                  'Filter Juara 1 & Medali Emas termasuk Puspresnas KKCTBN.',
                  'Puspresnas KKCTBN dâhil 1.’lik ve Altın Madalya ödüllerini filtrele.'
                ),
                activePillClassName: 'bg-amber-500',
                activeTextClassName: 'text-slate-950'
              },
              {
                id: 'silver',
                label: pickLang(lang, 'Silver Medals', 'Perak', 'Gümüş Madalya'),
                icon: <Medal className="w-3.5 h-3.5" />,
                tooltip: pickLang(
                  lang,
                  'Filter Silver Medal & 2nd Place national competition honors.',
                  'Filter Medali Perak & Juara 2 kompetisi tingkat nasional.',
                  'Ulusal yarışmalardaki Gümüş Madalya ve 2.’lik derecelerini filtrele.'
                ),
                activePillClassName: 'bg-slate-300 dark:bg-slate-200',
                activeTextClassName: 'text-slate-950'
              },
              {
                id: 'honor',
                label: pickLang(lang, 'Top Talents', 'Penghargaan Khusus', 'Özel Ödüller'),
                icon: <Star className="w-3.5 h-3.5" />,
                tooltip: pickLang(
                  lang,
                  'Filter special distinctions such as Telkomsel Best Talent & Runner-Up awards.',
                  'Filter penghargaan khusus seperti Telkomsel Best Talent & Juara Harapan.',
                  'Telkomsel En İyi Yetenek ve özel başarı derecelerini filtrele.'
                ),
                activePillClassName: 'bg-teal-600',
                activeTextClassName: 'text-white'
              }
            ]}
            activeId={filterMedal}
            onChange={(id) => handleFilterChange(id as 'all' | 'gold' | 'silver' | 'honor')}
          />
        </SectionHeader>

        {/* Award Cards Grid: Rich Media Presentation with Staggered Scroll Reveal */}
        <motion.div
          key={`${filterMedal}-${currentPage}`}
          variants={createStaggerContainer(0.1, 0.14)}
          initial="hidden"
          animate={currentPage > 1 ? 'visible' : undefined}
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {paginatedAwards.map((award) => (
            <motion.div
              key={award.id}
              variants={staggerItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors overflow-hidden flex flex-col justify-between shadow-md hover:shadow-2xl hover:shadow-teal-500/5 group ${
                celebratedId === award.id ? 'scale-[1.01]' : ''
              }`}
            >
              <div>
                {/* 1. Visual Certificate Preview Banner (Like Projects media container) */}
                <CertificateCardPreview
                  type="award"
                  title={award.title[lang]}
                  issuerOrOrg={award.organization}
                  dateOrYear={award.year}
                  medalOrLevel={award.medal}
                  thumbnailUrl={award.thumbnailUrl}
                  onPreview={
                    onOpenPdf
                      ? () =>
                          onOpenPdf(
                            award.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf',
                            award.title[lang],
                            `${award.organization} (${award.year})`
                          )
                      : undefined
                  }
                  downloadUrl={award.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf'}
                  downloadFilename={`Award_${award.id}_Faiz_Ni_matul_Haq.pdf`}
                  lang={lang}
                />

                {/* 2. Card Content Body */}
                <div className="p-6 sm:p-7 space-y-4">
                  {/* Top Metadata: Medal Badge, Year, Location */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {getMedalBadge(award.medal)}
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{award.year}</span>
                      </div>
                    </div>

                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                      <span>{award.location}</span>
                    </div>
                  </div>

                  {/* Award Header with Thumbnail alongside Entry */}
                  <div className="flex items-start gap-4">
                    {/* Interactive Award Thumbnail with Overlay 'View' icon */}
                    {award.thumbnailUrl && (
                      <div className="relative group/thumb w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl p-1.5 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700/80 shadow-sm overflow-hidden flex items-center justify-center">
                        <img
                          src={award.thumbnailUrl}
                          alt={award.title[lang]}
                          className="w-full h-full object-contain filter drop-shadow-sm group-hover/thumb:scale-110 transition-transform duration-300"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                        {/* Overlay 'View' icon */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onOpenPdf) {
                              onOpenPdf(
                                award.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf',
                                award.title[lang],
                                `${award.organization} (${award.year})`
                              );
                            }
                          }}
                          className="absolute inset-0 bg-slate-950/75 opacity-0 group-hover/thumb:opacity-100 flex flex-col items-center justify-center text-teal-400 transition-opacity cursor-pointer z-10"
                          title={pickLang(lang, 'View Award Document', 'Lihat Dokumen Penghargaan', 'Ödül Belgesini Görüntüle')}
                        >
                          <Eye className="w-5 h-5 drop-shadow" />
                          <span className="text-[9px] font-bold text-white tracking-wider">VIEW</span>
                        </button>
                      </div>
                    )}

                    <div className="flex-1 min-w-0 space-y-1">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors tracking-tight leading-snug">
                        {award.title[lang]}
                      </h3>
                      <div className="text-xs sm:text-sm font-semibold text-teal-600 dark:text-teal-400">
                        {award.organization}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {award.description[lang]}
                  </p>

                  {/* Connected Project Link Badge if available */}
                  {award.highlightProject && (
                    <div className="pt-1">
                      <a
                        href="/projects"
                        onClick={(e) => {
                          if (onNavigate) {
                            e.preventDefault();
                            onNavigate('projects');
                          }
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
                      >
                        <Trophy className="w-3.5 h-3.5" />
                        <span>
                          {pickLang(
                            lang,
                            'Awarded for Innovation Project (View in Projects)',
                            'Dianugerahkan untuk Proyek Inovasi (Lihat di Seksi Proyek)',
                            'İnovasyon Projesi Ödülü (Projelerde İncele)'
                          )}
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Card Action Toolbar: Show Certificate, Download, Celebrate */}
              <div className="p-6 sm:p-7 pt-0 border-t border-slate-100 dark:border-slate-800/80 mt-2">
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                  <div className="flex items-center gap-2">
                    {/* Show Certificate Button */}
                    {onOpenPdf ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenPdf(
                            award.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf',
                            award.title[lang],
                            `${award.organization} (${award.year})`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all shadow-sm cursor-pointer"
                        title={pickLang(lang, 'Show Certificate in PDF Viewer', 'Buka Sertifikat', 'Sertifikayı PDF Olarak Aç')}
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{pickLang(lang, 'Show Certificate', 'Lihat Sertifikat', 'Sertifikayı Göster')}</span>
                      </button>
                    ) : (
                      <a
                        href={award.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf'}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{pickLang(lang, 'Show Certificate', 'Lihat Sertifikat', 'Sertifikayı Göster')}</span>
                      </a>
                    )}

                    {/* Download Certificate Button */}
                    <a
                      href={award.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf'}
                      download={`Award_${award.id}_Faiz_Ni_matul_Haq.pdf`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
                      title={pickLang(lang, 'Download Certificate Document', 'Unduh Berkas Sertifikat', 'Sertifika Belgesini İndir')}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{pickLang(lang, 'Download', 'Unduh', 'İndir')}</span>
                    </a>
                  </div>

                  {/* Celebrate Confetti Trigger */}
                  <button
                    type="button"
                    onClick={() => triggerConfetti(award.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-xs font-bold transition-all cursor-pointer"
                    title={pickLang(lang, 'Trigger Celebration Confetti', 'Rayakan Prestasi', 'Kutlama Konfetisi')}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{pickLang(lang, 'Celebrate', 'Rayakan', 'Kutla')}</span>
                  </button>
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
            const elem = document.getElementById('awards');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
          totalItems={filteredAwards.length}
          itemsPerPage={itemsPerPage}
          itemName={{ en: 'honors', id: 'penghargaan', tr: 'ödül' }}
          lang={lang}
        />
      </div>
    </section>
  );
};
