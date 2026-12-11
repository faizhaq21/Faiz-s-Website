import React, { useState } from 'react';
import { ExternalLink, ShieldCheck, BadgeCheck, Check, Copy, Award, Cloud, Cpu, FileCheck, FileText, Download, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { CREDLY_BADGES, PERSONAL_INFO } from '../data/portfolioData';
import { Pagination, DEFAULT_ITEMS_PER_PAGE } from './ui/Pagination';
import { SectionHeader } from './ui/SectionHeader';
import { CertificateCardPreview } from './ui/CertificateCardPreview';
import { AnimatedTabBar } from './ui/AnimatedTabBar';
import { InfoTooltip } from './ui/Tooltip';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT } from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { getIssuerTooltip } from '../lib/glossaryTooltips';

interface CertificationsProps {
  lang: Language;
  onOpenPdf?: (url: string, title: string, subtitle?: string) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({ lang, onOpenPdf }) => {
  const [activeIssuer, setActiveIssuer] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const itemsPerPage = DEFAULT_ITEMS_PER_PAGE;

  const handleIssuerChange = (issuer: string) => {
    setActiveIssuer(issuer);
    setCurrentPage(1);
  };

  const issuers = ['All', 'Microsoft', 'AWS', 'PMI', 'Adobe', 'Cisco'];

  const filteredBadges = activeIssuer === 'All'
    ? CREDLY_BADGES
    : CREDLY_BADGES.filter((b) => b.issuer === activeIssuer);

  const totalPages = Math.ceil(filteredBadges.length / itemsPerPage);
  const paginatedBadges = filteredBadges.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleCopyId = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getIssuerIcon = (issuer: string) => {
    switch (issuer) {
      case 'Microsoft':
        return <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'AWS':
        return <Cloud className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'PMI':
        return <FileCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Adobe':
        return <Award className="w-5 h-5 text-rose-600 dark:text-rose-400" />;
      case 'Cisco':
        return <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      default:
        return <Cpu className="w-5 h-5 text-teal-600 dark:text-teal-400" />;
    }
  };

  return (
    <section id="certifications" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="certifications"
          sectionNumber="05"
          accent="teal"
          icon={<BadgeCheck />}
          kicker={pickLang(lang, 'Verified Professional Credentials', 'Kredensial Profesional Tervalidasi', 'Doğrulanmış Profesyonel Sertifikalar')}
          title={pickLang(
            lang,
            'Official Credly Digital Badges & Certifications',
            'Lencana Digital Resmi Credly & Sertifikasi',
            'Resmi Credly Dijital Rozetleri ve Sertifikalar'
          )}
          subtitle={pickLang(
            lang,
            'Every credential is cryptographically verifiable on Credly, proving hands-on mastery in enterprise data analysis, cloud architectures, and project management. Inspect or download verified certificates below.',
            'Setiap sertifikat terdaftar dan dapat diverifikasi langsung di Credly, membuktikan kompetensi dalam analitik data, arsitektur cloud, dan manajemen proyek. Tinjau atau unduh sertifikat resmi di bawah ini.',
            'Her sertifika Credly üzerinde kriptografik olarak doğrulanabilir; kurumsal veri analizi, bulut mimarileri ve proje yönetimindeki uygulamalı uzmanlığı kanıtlar. Aşağıdan belgeleri inceleyebilir veya indirebilirsiniz.'
          )}
          actions={
            <a
              href={PERSONAL_INFO.credly}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700/80 hover:border-teal-500/60 bg-white dark:bg-slate-900 text-xs font-semibold text-teal-700 dark:text-teal-300 hover:text-teal-800 dark:hover:text-white transition-all whitespace-nowrap shadow-xs"
            >
              <span>
                {pickLang(
                  lang,
                  `Verify Full Credly Profile (${CREDLY_BADGES.length}+ Badges)`,
                  `Profil Credly Resmi (${CREDLY_BADGES.length}+ Lencana)`,
                  `Tam Credly Profilini Doğrula (${CREDLY_BADGES.length}+ Rozet)`
                )}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          }
        >
          {/* Issuer Filter Pills */}
          <AnimatedTabBar
            layoutId="certsTabPill"
            tabs={issuers.map((issuer) => ({
              id: issuer,
              label: issuer === 'All' ? pickLang(lang, 'All', 'Semua', 'Tümü') : issuer,
              tooltip:
                issuer === 'All'
                  ? pickLang(
                      lang,
                      'Show all verified digital badges from Microsoft, AWS, PMI & Adobe.',
                      'Tampilkan semua sertifikasi terverifikasi dari Microsoft, AWS, PMI & Adobe.',
                      'Microsoft, AWS, PMI ve Adobe tarafından doğrulanan tüm rozetleri göster.'
                    )
                  : getIssuerTooltip(issuer, lang)
            }))}
            activeId={activeIssuer}
            onChange={(id) => handleIssuerChange(id)}
            defaultActivePillClassName="bg-teal-600"
          />
        </SectionHeader>

        {/* Badges Grid: Rich Media Presentation with Staggered Scroll Reveal */}
        <motion.div
          key={`${activeIssuer}-${currentPage}`}
          variants={createStaggerContainer(0.065, 0.14)}
          initial="hidden"
          animate={currentPage > 1 ? 'visible' : undefined}
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="print-certs-list mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {paginatedBadges.map((badge) => (
            <motion.div
              key={badge.id}
              variants={staggerItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="print-cert-item rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors overflow-hidden flex flex-col justify-between shadow-md hover:shadow-2xl hover:shadow-teal-500/5 group"
            >
              <div>
                {/* 1. Visual Certificate Preview Banner (hidden in print resume mode) */}
                <div className="print-cert-banner">
                  <CertificateCardPreview
                    type="certification"
                    title={badge.title}
                    issuerOrOrg={badge.issuer}
                    dateOrYear={badge.issueDate}
                    medalOrLevel={badge.level}
                    idNumber={badge.credlyId}
                    thumbnailUrl={badge.thumbnailUrl}
                    onPreview={
                      onOpenPdf
                        ? () =>
                            onOpenPdf(
                              badge.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf',
                              badge.title,
                              `${badge.issuer} · Credly ID: ${badge.credlyId}`
                            )
                        : undefined
                    }
                    downloadUrl={badge.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf'}
                    downloadFilename={`Certificate_${badge.id}_Faiz_Ni_matul_Haq.pdf`}
                    lang={lang}
                  />
                </div>

                {/* 2. Card Content Body */}
                <div className="print-cert-body p-6 space-y-4">
                  {/* Issuer & Level Info Header with Badge Thumbnail alongside Entry */}
                  <div className="print-cert-header flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {/* Interactive Badge Thumbnail with Overlay 'View' icon */}
                      {badge.thumbnailUrl ? (
                        <div className="print-cert-thumb relative group/thumb w-14 h-14 shrink-0 rounded-2xl p-1.5 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700/80 shadow-sm overflow-hidden flex items-center justify-center">
                          <img
                            src={badge.thumbnailUrl}
                            alt={badge.title}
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
                                  badge.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf',
                                  badge.title,
                                  `${badge.issuer} · Credly ID: ${badge.credlyId}`
                                );
                              }
                            }}
                            className="absolute inset-0 bg-slate-950/75 opacity-0 group-hover/thumb:opacity-100 flex flex-col items-center justify-center text-teal-400 transition-opacity cursor-pointer z-10"
                            title={pickLang(lang, 'View Certificate', 'Lihat Sertifikat', 'Sertifikayı Görüntüle')}
                          >
                            <Eye className="w-5 h-5 drop-shadow" />
                            <span className="text-[9px] font-bold text-white tracking-wider">VIEW</span>
                          </button>
                        </div>
                      ) : (
                        <div className="print-cert-thumb p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                          <InfoTooltip content={getIssuerTooltip(badge.issuer, lang)}>
                            <span tabIndex={0} className="inline-flex cursor-help">
                              {getIssuerIcon(badge.issuer)}
                            </span>
                          </InfoTooltip>
                        </div>
                      )}

                      <div>
                        <InfoTooltip content={getIssuerTooltip(badge.issuer, lang)}>
                          <div tabIndex={0} className="inline-flex items-center gap-1.5 cursor-help">
                            {getIssuerIcon(badge.issuer)}
                            <span className="text-xs font-bold text-slate-900 dark:text-slate-200">
                              {badge.issuer}
                            </span>
                          </div>
                        </InfoTooltip>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {badge.level} · {badge.issueDate}
                        </div>
                      </div>
                    </div>

                    {/* Print-only Verification ID */}
                    <span className="print-only-id hidden font-mono text-[9pt] text-slate-600">
                      ID: {badge.credlyId}
                    </span>

                    {/* Copy Credly ID Button */}
                    <InfoTooltip
                      content={pickLang(
                        lang,
                        'Copy cryptographic Credly Verification ID to clipboard',
                        'Salin ID Verifikasi Kriptografis Credly ke papan klip',
                        'Kriptografik Credly Doğrulama Kimliğini panoya kopyala'
                      )}
                    >
                      <button
                        type="button"
                        onClick={(e) => handleCopyId(badge.credlyId, e)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50 dark:bg-slate-950/70 text-[11px] font-mono text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors cursor-pointer shrink-0"
                        aria-label="Copy Credly Verification ID"
                      >
                        {copiedId === badge.credlyId ? (
                          <>
                            <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                            <span className="text-teal-600 dark:text-teal-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>ID</span>
                          </>
                        )}
                      </button>
                    </InfoTooltip>
                  </div>

                  {/* Badge Title */}
                  <h3 className="print-cert-title text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors tracking-tight leading-snug">
                    {badge.title}
                  </h3>

                  {/* Description */}
                  <p className="print-cert-desc text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {badge.description[lang]}
                  </p>

                  {/* Verified Skills Tags */}
                  <div className="print-cert-skills flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                    {badge.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/70 text-slate-700 dark:text-slate-300 font-mono text-[11px]"
                      >
                        {skill}
                      </span>
                    ))}
                    {badge.skills.length > 3 && (
                      <span className="text-slate-400 dark:text-slate-500 font-mono text-[11px]">
                        +{badge.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. Card Action Toolbar: Show Certificate, Download, Verify */}
              <div className="print-cert-actions p-6 pt-0 border-t border-slate-100 dark:border-slate-800/80 mt-2">
                <div className="flex items-center justify-between gap-2 pt-4">
                  <div className="flex items-center gap-2">
                    {/* Show Certificate Button */}
                    {onOpenPdf ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenPdf(
                            badge.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf',
                            badge.title,
                            `${badge.issuer} · Credly ID: ${badge.credlyId}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all shadow-sm cursor-pointer"
                        title={pickLang(lang, 'Show Certificate in PDF Viewer', 'Buka Sertifikat', 'Sertifikayı PDF Olarak Aç')}
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{pickLang(lang, 'Show Certificate', 'Lihat Sertifikat', 'Sertifikayı Göster')}</span>
                      </button>
                    ) : (
                      <a
                        href={badge.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf'}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{pickLang(lang, 'Show Certificate', 'Lihat Sertifikat', 'Sertifikayı Göster')}</span>
                      </a>
                    )}

                    {/* Download File Button */}
                    <a
                      href={badge.certificateUrl || '/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf'}
                      download={`Certificate_${badge.id}_Faiz_Ni_matul_Haq.pdf`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
                      title={pickLang(lang, 'Download Certificate Document', 'Unduh Berkas Sertifikat', 'Sertifika Belgesini İndir')}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{pickLang(lang, 'Download', 'Unduh', 'İndir')}</span>
                    </a>
                  </div>

                  {/* Verify Link */}
                  <a
                    href={badge.badgeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 text-xs font-semibold group-hover:translate-x-0.5 transition-transform"
                    title="Verify on Credly Platform"
                  >
                    <span>Credly</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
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
              const elem = document.getElementById('certifications');
              if (elem) elem.scrollIntoView({ behavior: 'smooth' });
            }}
            totalItems={filteredBadges.length}
            itemsPerPage={itemsPerPage}
            itemName={{ en: 'badges', id: 'lencana', tr: 'rozet' }}
            lang={lang}
          />
        </div>
      </div>
    </section>
  );
};
