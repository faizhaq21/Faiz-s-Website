import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { X, Award, Link2, Check, SlidersHorizontal, TrendingUp, Layers, Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ProjectItem, Language } from '../types/portfolio';
import { pickLang } from '../lib/i18n';
import { getProjectPath } from '../lib/navigation';
import { PREMIUM_EASE } from '../lib/motion';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

type RegionKey = 'all' | 'apac' | 'emea' | 'sea';
type PeriodKey = 'fy24' | 'q4';

interface BiSampleSlice {
  revenue: string;
  margin: string;
  yoy: string;
  latency: string;
  segments: { label: Record<Language, string>; share: number; colorClass: string }[];
}

const BI_SANDBOX_DATA: Record<PeriodKey, Record<RegionKey, BiSampleSlice>> = {
  fy24: {
    all: {
      revenue: '$14.8M',
      margin: '38.4%',
      yoy: '+24.6%',
      latency: '185 ms',
      segments: [
        { label: { en: 'Enterprise BI Suites', id: 'Paket BI Enterprise', tr: 'Kurumsal BI Paketleri' }, share: 48, colorClass: 'bg-teal-500' },
        { label: { en: 'SQL & Cloud ETL Pipelines', id: 'Pipeline SQL & Cloud ETL', tr: 'SQL ve Bulut ETL Hatları' }, share: 32, colorClass: 'bg-blue-500' },
        { label: { en: 'Executive Advisory', id: 'Konsultasi Eksekutif', tr: 'Yönetici Danışmanlığı' }, share: 20, colorClass: 'bg-amber-500' }
      ]
    },
    apac: {
      revenue: '$6.4M',
      margin: '41.2%',
      yoy: '+29.1%',
      latency: '162 ms',
      segments: [
        { label: { en: 'Enterprise BI Suites', id: 'Paket BI Enterprise', tr: 'Kurumsal BI Paketleri' }, share: 54, colorClass: 'bg-teal-500' },
        { label: { en: 'SQL & Cloud ETL Pipelines', id: 'Pipeline SQL & Cloud ETL', tr: 'SQL ve Bulut ETL Hatları' }, share: 28, colorClass: 'bg-blue-500' },
        { label: { en: 'Executive Advisory', id: 'Konsultasi Eksekutif', tr: 'Yönetici Danışmanlığı' }, share: 18, colorClass: 'bg-amber-500' }
      ]
    },
    emea: {
      revenue: '$5.1M',
      margin: '36.8%',
      yoy: '+19.4%',
      latency: '194 ms',
      segments: [
        { label: { en: 'Enterprise BI Suites', id: 'Paket BI Enterprise', tr: 'Kurumsal BI Paketleri' }, share: 44, colorClass: 'bg-teal-500' },
        { label: { en: 'SQL & Cloud ETL Pipelines', id: 'Pipeline SQL & Cloud ETL', tr: 'SQL ve Bulut ETL Hatları' }, share: 36, colorClass: 'bg-blue-500' },
        { label: { en: 'Executive Advisory', id: 'Konsultasi Eksekutif', tr: 'Yönetici Danışmanlığı' }, share: 20, colorClass: 'bg-amber-500' }
      ]
    },
    sea: {
      revenue: '$3.3M',
      margin: '35.9%',
      yoy: '+31.8%',
      latency: '170 ms',
      segments: [
        { label: { en: 'Enterprise BI Suites', id: 'Paket BI Enterprise', tr: 'Kurumsal BI Paketleri' }, share: 42, colorClass: 'bg-teal-500' },
        { label: { en: 'SQL & Cloud ETL Pipelines', id: 'Pipeline SQL & Cloud ETL', tr: 'SQL ve Bulut ETL Hatları' }, share: 35, colorClass: 'bg-blue-500' },
        { label: { en: 'Executive Advisory', id: 'Konsultasi Eksekutif', tr: 'Yönetici Danışmanlığı' }, share: 23, colorClass: 'bg-amber-500' }
      ]
    }
  },
  q4: {
    all: {
      revenue: '$4.6M',
      margin: '40.1%',
      yoy: '+28.3%',
      latency: '168 ms',
      segments: [
        { label: { en: 'Enterprise BI Suites', id: 'Paket BI Enterprise', tr: 'Kurumsal BI Paketleri' }, share: 52, colorClass: 'bg-teal-500' },
        { label: { en: 'SQL & Cloud ETL Pipelines', id: 'Pipeline SQL & Cloud ETL', tr: 'SQL ve Bulut ETL Hatları' }, share: 30, colorClass: 'bg-blue-500' },
        { label: { en: 'Executive Advisory', id: 'Konsultasi Eksekutif', tr: 'Yönetici Danışmanlığı' }, share: 18, colorClass: 'bg-amber-500' }
      ]
    },
    apac: {
      revenue: '$2.1M',
      margin: '42.9%',
      yoy: '+33.5%',
      latency: '150 ms',
      segments: [
        { label: { en: 'Enterprise BI Suites', id: 'Paket BI Enterprise', tr: 'Kurumsal BI Paketleri' }, share: 57, colorClass: 'bg-teal-500' },
        { label: { en: 'SQL & Cloud ETL Pipelines', id: 'Pipeline SQL & Cloud ETL', tr: 'SQL ve Bulut ETL Hatları' }, share: 27, colorClass: 'bg-blue-500' },
        { label: { en: 'Executive Advisory', id: 'Konsultasi Eksekutif', tr: 'Yönetici Danışmanlığı' }, share: 16, colorClass: 'bg-amber-500' }
      ]
    },
    emea: {
      revenue: '$1.5M',
      margin: '38.2%',
      yoy: '+22.0%',
      latency: '180 ms',
      segments: [
        { label: { en: 'Enterprise BI Suites', id: 'Paket BI Enterprise', tr: 'Kurumsal BI Paketleri' }, share: 46, colorClass: 'bg-teal-500' },
        { label: { en: 'SQL & Cloud ETL Pipelines', id: 'Pipeline SQL & Cloud ETL', tr: 'SQL ve Bulut ETL Hatları' }, share: 34, colorClass: 'bg-blue-500' },
        { label: { en: 'Executive Advisory', id: 'Konsultasi Eksekutif', tr: 'Yönetici Danışmanlığı' }, share: 20, colorClass: 'bg-amber-500' }
      ]
    },
    sea: {
      revenue: '$1.0M',
      margin: '37.4%',
      yoy: '+35.2%',
      latency: '158 ms',
      segments: [
        { label: { en: 'Enterprise BI Suites', id: 'Paket BI Enterprise', tr: 'Kurumsal BI Paketleri' }, share: 45, colorClass: 'bg-teal-500' },
        { label: { en: 'SQL & Cloud ETL Pipelines', id: 'Pipeline SQL & Cloud ETL', tr: 'SQL ve Bulut ETL Hatları' }, share: 33, colorClass: 'bg-blue-500' },
        { label: { en: 'Executive Advisory', id: 'Konsultasi Eksekutif', tr: 'Yönetici Danışmanlığı' }, share: 22, colorClass: 'bg-amber-500' }
      ]
    }
  }
};

export const ProjectModal: React.FC<ProjectModalProps> = React.memo(({ project, lang, onClose }) => {
  const prefersReducedMotion = useReducedMotion();
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey>('fy24');

  useEffect(() => {
    setCopiedLink(false);
    setSelectedRegion('all');
    setSelectedPeriod('fy24');
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const projectPath = useMemo(
    () => (project ? getProjectPath(project.id) : ''),
    [project]
  );

  const handleCopyProjectLink = useCallback(() => {
    if (typeof window === 'undefined' || !projectPath) return;
    const shareUrl = `${window.location.origin}${projectPath}`;
    navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }).catch(() => {
      setCopiedLink(false);
    });
  }, [projectPath]);

  if (!project) return null;

  const isPowerBiShowcase = project.id === 'power-bi-enterprise-intelligence';
  const activeSlice = BI_SANDBOX_DATA[selectedPeriod][selectedRegion];

  const regionTabs: { id: RegionKey; label: Record<Language, string> }[] = [
    { id: 'all', label: { en: 'All Regions', id: 'Semua Wilayah', tr: 'Tüm Bölgeler' } },
    { id: 'apac', label: { en: 'APAC', id: 'APAC', tr: 'APAC' } },
    { id: 'emea', label: { en: 'EMEA', id: 'EMEA', tr: 'EMEA' } },
    { id: 'sea', label: { en: 'SEA', id: 'Asia Tenggara', tr: 'G.Doğu Asya' } }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl shadow-black/30 dark:shadow-black/60 overflow-hidden z-10 max-h-[90dvh] flex flex-col my-auto">
        {/* Top Header Bar */}
        <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm sticky top-0 z-20">
          <div>
            <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
              <span>{project.categoryLabel[lang]}</span>
              <span aria-hidden="true" className="mx-1.5 text-slate-300 dark:text-slate-600">·</span>
              <span className="text-slate-500 dark:text-slate-400 font-medium">{project.industryLabel[lang]}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {project.title[lang]}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
          {/* Main Showcase Image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-inner">
            <img
              src={project.image}
              alt={project.title[lang]}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            {project.awardBadge && (
              <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-amber-500/40 text-xs font-semibold text-amber-300 shadow-lg">
                <Award className="w-4 h-4 text-amber-400" />
                <span>{project.awardBadge[lang]}</span>
              </div>
            )}
          </div>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <div className="text-lg sm:text-xl font-bold font-mono text-teal-600 dark:text-teal-400 tabular-nums">
                  {m.value}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                  {m.label[lang]}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive PL-300 KPI Explorer (Sample Dataset) */}
          {isPowerBiShowcase && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/90 dark:bg-slate-950/80 border border-teal-500/30 space-y-5 shadow-inner">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>
                      {pickLang(
                        lang,
                        'Interactive DAX Sample Explorer (Capstone Model)',
                        'Eksplorasi KPI DAX Interaktif (Sampel Capstone)',
                        'Etkileşimli DAX KPI Önizleyici (Örnek Model)'
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {pickLang(
                      lang,
                      'Slice regional star-schema revenue & DAX query latency across simulated fiscal filters.',
                      'Uji pemfilteran star-schema regional & latensi DAX pada dataset simulasi.',
                      'Simüle edilmiş mali dönem ve bölge dilimleyicileriyle DAX metriklerini test edin.'
                    )}
                  </p>
                </div>

                {/* Period Segmented Switch */}
                <div
                  role="group"
                  aria-label="Fiscal period filter"
                  className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start shrink-0"
                >
                  {(['fy24', 'q4'] as PeriodKey[]).map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => setSelectedPeriod(period)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        selectedPeriod === period
                          ? 'bg-teal-500 text-slate-950'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {period === 'fy24' ? 'FY 2024' : 'Q4 Peak'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Region Filter Slicers */}
              <div className="flex flex-wrap items-center gap-2">
                {regionTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedRegion(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedRegion === tab.id
                        ? 'bg-slate-900 dark:bg-teal-500/20 text-white dark:text-teal-300 border-slate-900 dark:border-teal-500/50'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {tab.label[lang]}
                  </button>
                ))}
              </div>

              {/* Live Calculated DAX KPIs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{pickLang(lang, 'Net Revenue', 'Pendapatan Bersih', 'Net Gelir')}</span>
                    <TrendingUp className="w-3.5 h-3.5 text-teal-500" />
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                    {activeSlice.revenue}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{pickLang(lang, 'Gross Margin', 'Margin Kotor', 'Brüt Marj')}</span>
                    <Layers className="w-3.5 h-3.5 text-blue-500" />
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                    {activeSlice.margin}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {pickLang(lang, 'YoY Growth', 'Pertumbuhan YoY', 'Yıllık Büyüme')}
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-bold font-mono text-teal-600 dark:text-teal-400 tabular-nums">
                    {activeSlice.yoy}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{pickLang(lang, 'DAX Query', 'Kueri DAX', 'DAX Süresi')}</span>
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                    {activeSlice.latency}
                  </div>
                </div>
              </div>

              {/* Segment Contribution Horizontal Bar Chart */}
              <div className="space-y-2.5 pt-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {pickLang(lang, 'Revenue Mix by Capability Stream', 'Kontribusi Pendapatan per Lini', 'Gelir Dağılımı')}
                </div>
                {activeSlice.segments.map((seg) => (
                  <div key={seg.label.en} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700 dark:text-slate-300">{seg.label[lang]}</span>
                      <span className="font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                        {seg.share}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-md bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={false}
                        animate={{ scaleX: seg.share / 100 }}
                        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.35, ease: PREMIUM_EASE }}
                        style={{ transformOrigin: 'left' }}
                        className={`h-full w-full ${seg.colorClass}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Problem & Solution Case Study */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                {pickLang(lang, 'The Challenge & Problem', 'Tantangan & Masalah', 'Zorluk ve Problem Tanımı')}
              </h4>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.problem[lang]}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                {pickLang(lang, 'The Engineering & Data Solution', 'Solusi Rekayasa & Analitik', 'Mühendislik ve Veri Çözümü')}
              </h4>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.solution[lang]}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                {pickLang(lang, 'Quantifiable Impact & Validation', 'Dampak Terukur & Validasi', 'Ölçülebilir Etki ve Doğrulama')}
              </h4>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.impact[lang]}
              </p>
            </div>
          </div>

          {/* Tech Stack Unboxed Tags */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80">
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              {pickLang(lang, 'Technologies & Frameworks', 'Teknologi & Alat', 'Teknolojiler ve Araçlar')}
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              {project.tags.map((tag, idx) => (
                <React.Fragment key={tag}>
                  <span className="font-mono text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700/60">
                    {tag}
                  </span>
                  {idx < project.tags.length - 1 && <span className="text-slate-400 dark:text-slate-600">·</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="p-5 sm:p-6 border-t border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {pickLang(
              lang,
              "Project validation by Faiz Ni'matul Haq",
              "Validasi proyek oleh Faiz Ni'matul Haq",
              "Faiz Ni'matul Haq tarafından doğrulanan proje"
            )}
          </div>
          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={handleCopyProjectLink}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-500/60 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span className="text-teal-600 dark:text-teal-400">
                    {pickLang(lang, 'Link Copied', 'Tautan Disalin', 'Bağlantı Kopyalandı')}
                  </span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{pickLang(lang, 'Share Link', 'Salin Tautan', 'Bağlantıyı Paylaş')}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {pickLang(lang, 'Close View', 'Tutup', 'Kapat')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

ProjectModal.displayName = 'ProjectModal';

export default ProjectModal;
