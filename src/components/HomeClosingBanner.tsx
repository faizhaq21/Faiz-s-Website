import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Download, Mail, Sparkles, Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/homeData';
import { PageId } from '../lib/navigation';
import { pickLang } from '../lib/i18n';
import { PREMIUM_EASE, SECTION_VIEWPORT } from '../lib/motion';

interface HomeClosingBannerProps {
  lang: Language;
  onOpenContact: () => void;
  onOpenRecruiter: () => void;
  onPrefetchPage?: (page: PageId) => void;
}

export const HomeClosingBanner: React.FC<HomeClosingBannerProps> = React.memo(
  ({ lang, onOpenContact, onOpenRecruiter, onPrefetchPage }) => {
    const prefersReducedMotion = useReducedMotion();
    const [copiedEmail, setCopiedEmail] = useState(false);

    const handleCopyEmail = () => {
      navigator.clipboard?.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    };

    return (
      <section
        id="home-cta"
        className="py-14 lg:py-20 relative bg-slate-100/75 dark:bg-slate-900/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.48, ease: PREMIUM_EASE }}
            className="relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800/90 p-7 sm:p-10 lg:p-12 shadow-xl shadow-slate-900/5 dark:shadow-black/40"
          >
            {/* Subtle top accent line & quiet grid texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-teal-500/80 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-[0.35] dark:opacity-[0.2]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-teal-600 dark:text-teal-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {pickLang(
                      lang,
                      '03 · Ready to Collaborate',
                      '03 · Siap Berkolaborasi',
                      '03 · İş Birliğine Hazır'
                    )}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  {pickLang(
                    lang,
                    'Need a Microsoft PL-300 Analyst to Turn Raw Data into Strategy?',
                    'Butuh Analis Data Tersertifikasi PL-300 untuk Tim Anda?',
                    'Ham Veriyi Stratejiye Dönüştürecek PL-300 Sertifikalı Analist mi Arıyorsunuz?'
                  )}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  {pickLang(
                    lang,
                    'Available for full-time Data Analyst & BI Developer roles, enterprise Power BI modeling, and analytical research partnerships—backed by a 3.94 GPA and production SQL/Python delivery.',
                    'Terbuka untuk posisi Data Analyst & BI Developer, perancangan model Power BI perusahaan, dan riset analitik—didukung IPK 3.94 serta pengalaman SQL & Python.',
                    'Tam zamanlı Veri Analisti ve BI Geliştirici rolleri, kurumsal Power BI modelleme ve analitik araştırma iş birlikleri için uygun—3.94 GNO ve aktif SQL/Python deneyimiyle.'
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <span className="tabular-nums">
                      {pickLang(
                        lang,
                        'Response under 24 hours',
                        'Respon < 24 jam',
                        '24 saat içinde yanıt'
                      )}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                  <span>
                    {pickLang(
                      lang,
                      'Remote Worldwide · Mersin, TR (UTC+3)',
                      'Remote Global · Mersin, TR (UTC+3)',
                      'Küresel Uzaktan · Mersin, TR (UTC+3)'
                    )}
                  </span>
                </div>
              </div>

              {/* Right Action Cluster */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onMouseEnter={() => onPrefetchPage?.('contact')}
                    onFocus={() => onPrefetchPage?.('contact')}
                    onClick={onOpenContact}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{pickLang(lang, 'Get in Touch', 'Hubungi Saya', 'İletişime Geç')}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenRecruiter}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-sm border border-slate-800 dark:border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>{pickLang(lang, '60s Recruiter Brief', 'Ringkasan 60 Detik', '60sn İK Özeti')}</span>
                  </button>
                </div>

                {/* Secondary Direct Email Copy + CV Download Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span className="font-bold text-teal-600 dark:text-teal-400">
                          {pickLang(lang, 'Email Copied!', 'Email Tersalin!', 'E-posta Kopyalandı!')}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{PERSONAL_INFO.email}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PERSONAL_INFO.cvPath}
                    download="CV_Faiz_Ni_matul_Haq.pdf"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span>{pickLang(lang, 'Download CV (PDF)', 'Unduh CV (PDF)', 'CV İndir (PDF)')}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }
);

HomeClosingBanner.displayName = 'HomeClosingBanner';
