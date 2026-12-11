import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Download,
  Mail,
  Copy,
  Check,
  ShieldCheck,
  Award,
  GraduationCap,
  Eye,
  ArrowRight,
  Clock,
  Languages,
  Terminal,
  BarChart3,
  UserPlus,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO, PORTFOLIO_SECTION_COUNTS } from '../data/homeData';
import { PageId } from '../lib/navigation';
import { pickLang } from '../lib/i18n';
import { downloadVCard } from '../lib/vcard';

interface RecruiterQuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onOpenPdf?: (url: string, title: string, subtitle?: string) => void;
  onNavigate?: (page: PageId) => void;
}

export const RecruiterQuickViewModal: React.FC<RecruiterQuickViewModalProps> = ({
  isOpen,
  onClose,
  lang,
  onOpenPdf,
  onNavigate
}) => {
  const [copiedIntro, setCopiedIntro] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [savedVCard, setSavedVCard] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'contact'>('overview');

  if (!isOpen) return null;

  const livePortfolioUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const recruiterSummaryText = `Candidate: Faiz Ni'matul Haq
Role Fit: Data Analyst / Business Intelligence Developer / Data Specialist
Key Credentials:
- Awardee of YTB Scholarship · M.Sc. Fisheries Science, Mersin Üniversitesi (2024–2027)
- Microsoft Certified: Power BI Data Analyst Associate (PL-300) & MOS Master
- AWS Certified Cloud Practitioner, Cisco Data Science & PMI Project Management Ready
- Summa Cum Laude Graduate, Universitas Brawijaya (GPA: 3.94 / 4.00)
- Analyst (Remote) at NoLimit Indonesia (Jan 2024 – Present)
- 1st Place Gold Medalist KKCTBN (Puspresnas) & Best Talent Indonesia Next (S6 & S7)
Core Stack: Power BI, DAX, SQL, Python (Pandas/Scikit-learn), Tableau, Azure, QGIS
Email: ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedin}${livePortfolioUrl ? `\nPortfolio: ${livePortfolioUrl}` : ''}`;

  const handleCopyIntro = () => {
    navigator.clipboard.writeText(recruiterSummaryText);
    setCopiedIntro(true);
    setTimeout(() => setCopiedIntro(false), 2500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSaveVCard = () => {
    downloadVCard();
    setSavedVCard(true);
    setTimeout(() => setSavedVCard(false), 2500);
  };

  const handleJumpTo = (target: PageId | 'certifications') => {
    onClose();
    const mappedPage: PageId = target === 'certifications' ? 'credentials' : target;
    if (onNavigate) {
      onNavigate(mappedPage);
      return;
    }
    const sectionId = mappedPage === 'credentials' ? 'credentials-section' : mappedPage;
    setTimeout(() => {
      const elem = document.getElementById(sectionId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-3xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[90dvh]"
        >
          {/* Header Banner */}
          <div className="relative px-6 py-5 bg-gradient-to-r from-teal-500/15 via-blue-600/10 to-teal-500/5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center text-slate-950 shadow-md shadow-teal-500/25">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400 font-mono">
                    {pickLang(lang, 'Recruiter Fast-Track', 'Ringkasan Perekrut', 'İşe Alım Hızlı Bakış')}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-teal-500/20 text-teal-700 dark:text-teal-300 border border-teal-500/30">
                    {pickLang(lang, '60s Snapshot', 'Ringkasan 60d', '60sn Özet')}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {pickLang(lang, 'Executive Candidate Summary', 'Ringkasan Eksekutif Kandidat', 'Aday Yönetici Özeti')}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close Recruiter Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="px-6 pt-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs font-semibold overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {pickLang(lang, '1. Candidate Overview', '1. Ikhtisar Kandidat', '1. Aday Özeti')}
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'skills'
                  ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {pickLang(lang, '2. Core Stack & Fit', '2. Keahlian & Kecocokan', '2. Teknik Yığın & Uyum')}
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'contact'
                  ? 'border-teal-500 text-teal-600 dark:text-teal-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {pickLang(lang, '3. Outreach & Next Steps', '3. Kontak & Tindak Lanjut', '3. İletişim & Sonraki Adımlar')}
            </button>
          </div>

          {/* Scrollable Modal Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-slate-700 dark:text-slate-300">
            {activeTab === 'overview' && (
              <>
                {/* Candidate Badge Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={PERSONAL_INFO.heroPortrait}
                      alt={PERSONAL_INFO.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-teal-500/40 shadow-md shrink-0"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                          {PERSONAL_INFO.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                          <span>{pickLang(lang, 'Open to Work', 'Tersedia untuk Rekrutmen', 'Çalışmaya Açık')}</span>
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
                        {pickLang(
                          lang,
                          'Certified Power BI Analyst (PL-300) · Marine Science B.Sc. (GPA 3.94)',
                          'Certified Power BI Analyst (PL-300) · S.Kel Ilmu Kelautan (IPK 3.94)',
                          'Sertifikalı Power BI Analisti (PL-300) · Deniz Bilimleri Lisans (GNO 3.94)'
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                        <a
                          href={`mailto:${PERSONAL_INFO.email}`}
                          className="flex items-center gap-1 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                        >
                          <Mail className="w-3 h-3 text-slate-400" />
                          <span>{PERSONAL_INFO.email}</span>
                        </a>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {pickLang(lang, 'Immediate / 1 Month Notice', 'Segera / 1 Bulan Notice', 'Hemen / 1 Ay İhbar Süresi')}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Languages className="w-3 h-3 text-slate-400" />
                          {pickLang(lang, 'EN (Proficient) / ID (Native)', 'EN (Mahir) / ID (Asli)', 'EN (İleri Düzey) / ID (Anadil)')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center gap-2 w-full sm:w-auto shrink-0">
                    {onOpenPdf ? (
                      <button
                        onClick={() => {
                          onClose();
                          onOpenPdf(
                            PERSONAL_INFO.cvPath,
                            `Curriculum Vitae - ${PERSONAL_INFO.name}`,
                            pickLang(
                              lang,
                              'Verified Professional Resume (PDF)',
                              'Resume Profesional Terverifikasi (PDF)',
                              'Doğrulanmış Profesyonel Özgeçmiş (PDF)'
                            )
                          );
                        }}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-sm cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{pickLang(lang, 'View CV', 'Lihat CV', 'CV\'yi Görüntüle')}</span>
                      </button>
                    ) : (
                      <a
                        href={PERSONAL_INFO.cvPath}
                        download="CV_Faiz_Ni_matul_Haq.pdf"
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-sm whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{pickLang(lang, 'Download CV', 'Unduh CV', 'CV İndir')}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* 4 Key Proof Points */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {pickLang(lang, 'Top Standout Proof Points', 'Keunggulan Utama Kandidat', 'Öne Çıkan Kanıt Noktaları')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Item 1 */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {pickLang(lang, 'Microsoft PL-300 Certified', 'Sertifikasi Microsoft PL-300', 'Microsoft PL-300 Sertifikalı')}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {pickLang(
                            lang,
                            'Expertise in star-schema data modeling, DAX formula design, and enterprise report governance.',
                            'Keahlian dalam pemodelan star-schema, desain rumus DAX, dan tata kelola laporan perusahaan.',
                            'Yıldız şeması veri modelleme, DAX formül tasarımı ve kurumsal rapor yönetişiminde uzmanlık.'
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {pickLang(lang, 'Summa Cum Laude (GPA 3.94)', 'Summa Cum Laude (IPK 3.94)', 'Yüksek Onur Derecesi (GNO 3.94)')}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {pickLang(
                            lang,
                            'Universitas Brawijaya Marine Science with heavy coursework in Spatial Statistics & Python.',
                            'Ilmu Kelautan Universitas Brawijaya dengan fokus Statistik Spasial & Python.',
                            'Universitas Brawijaya Deniz Bilimleri; Mekansal İstatistik ve Python ağırlıklı eğitim.'
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Item 3 */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {pickLang(lang, 'National Gold Medalist', 'Peraih Medali Emas Nasional', 'Ulusal Altın Madalya Sahibi')}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {pickLang(
                            lang,
                            'Puspresnas Kemendikbudristek 1st Place for autonomous marine craft with AR radar.',
                            'Juara 1 Nasional Puspresnas Kemendikbudristek untuk kapal otonom ber-radar AR.',
                            'AR radarlı otonom deniz aracı ile Puspresnas ulusal yarışmasında 1.\'lik ödülü.'
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Item 4 */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {pickLang(lang, 'Telkomsel Best Talent (S6 & S7)', 'Talenta Terbaik Telkomsel (S6 & S7)', 'Telkomsel En İyi Yetenek (S6 & S7)')}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {pickLang(
                            lang,
                            'Consecutively recognized top talent across 10,000+ national candidates in analytics & pitch.',
                            'Diakui berturut-turut di antara 10.000+ kandidat nasional dalam analitik & presentasi.',
                            'Analitik ve sunum alanlarında 10.000+ ulusal aday arasından üst üste seçilen en iyi yetenek.'
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Target Role Alignment */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {pickLang(lang, 'Target Roles & Immediate Fit', 'Target Peran & Keselarasan', 'Hedef Roller & Doğrudan Uyum')}
                  </h4>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {[
                      'Data Analyst / Senior Data Analyst',
                      'Business Intelligence (BI) Developer',
                      'Power BI Specialist / Consultant',
                      'Data & Insights Specialist',
                      'Geospatial / GIS Data Analyst',
                      'Research & Operations Analyst'
                    ].map((role) => (
                      <span
                        key={role}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-medium"
                      >
                        ✓ {role}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider mb-2">
                    {pickLang(lang, 'Verified Technical Stack', 'Kompetensi Teknis Terverifikasi', 'Doğrulanmış Teknik Yığın')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5 text-teal-500" />
                        <span>{pickLang(lang, 'Business Intelligence & Analytics', 'Business Intelligence & Analitik', 'İş Zekası & Analitik')}</span>
                      </div>
                      <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                        <li>• <strong>Microsoft Power BI:</strong> {pickLang(lang, 'Advanced DAX, star schema, RLS, incremental refresh', 'DAX lanjutan, star schema, RLS, incremental refresh', 'İleri düzey DAX, yıldız şeması, RLS, artımlı yenileme')}</li>
                        <li>• <strong>Excel Expert:</strong> {pickLang(lang, 'Dynamic arrays, Power Query, VBA automation', 'Dynamic arrays, Power Query, otomasi VBA', 'Dinamik diziler, Power Query, VBA otomasyonu')}</li>
                        <li>• <strong>Data Storytelling:</strong> {pickLang(lang, 'Executive dashboarding, KPI alignment', 'Dashboard eksekutif, penyelarasan KPI', 'Yönetici panoları, KPI hizalaması')}</li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-blue-500" />
                        <span>{pickLang(lang, 'Data Engineering & Programming', 'Rekayasa Data & Pemrograman', 'Veri Mühendisliği & Programlama')}</span>
                      </div>
                      <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                        <li>• <strong>SQL:</strong> {pickLang(lang, 'Complex joins, window functions, CTEs, PostgreSQL', 'Join kompleks, window function, CTE, PostgreSQL', 'Karmaşık joinler, pencere fonksiyonları, CTE\'ler, PostgreSQL')}</li>
                        <li>• <strong>Python:</strong> {pickLang(lang, 'Pandas, NumPy, Scikit-learn, Seaborn, time-series', 'Pandas, NumPy, Scikit-learn, Seaborn, deret waktu', 'Pandas, NumPy, Scikit-learn, Seaborn, zaman serileri')}</li>
                        <li>• <strong>Spatial GIS:</strong> {pickLang(lang, 'QGIS, ArcGIS, satellite telemetry, raster analysis', 'QGIS, ArcGIS, telemetri satelit, analisis raster', 'QGIS, ArcGIS, uydu telemetrisi, raster analizi')}</li>
                        <li>• <strong>Cloud & Infra:</strong> {pickLang(lang, 'AWS CCP certified, Azure AZ-900/DP-900', 'Tersertifikasi AWS CCP, Azure AZ-900/DP-900', 'AWS CCP sertifikalı, Azure AZ-900/DP-900')}</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Evidence Links */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {pickLang(lang, 'Direct Evidence & Portfolio Proof', 'Bukti Portofolio Langsung', 'Doğrudan Kanıtlar & Portfolyo')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      onClick={() => handleJumpTo('projects')}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 text-left bg-white dark:bg-slate-950 transition-all cursor-pointer group"
                    >
                      <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-teal-500 flex items-center justify-between">
                        <span>{pickLang(lang, 'Projects', 'Proyek', 'Projeler')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-[11px] text-slate-500 tabular-nums">
                        {pickLang(
                          lang,
                          `${PORTFOLIO_SECTION_COUNTS.projects} Enterprise Case Studies`,
                          `${PORTFOLIO_SECTION_COUNTS.projects} Studi Kasus Perusahaan`,
                          `${PORTFOLIO_SECTION_COUNTS.projects} Kurumsal Vaka Çalışması`
                        )}
                      </div>
                    </button>

                    <button
                      onClick={() => handleJumpTo('certifications')}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 text-left bg-white dark:bg-slate-950 transition-all cursor-pointer group"
                    >
                      <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-teal-500 flex items-center justify-between">
                        <span>{pickLang(lang, 'Credly Badges', 'Lencana Credly', 'Credly Rozetleri')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-[11px] text-slate-500 tabular-nums">
                        {pickLang(
                          lang,
                          `${PORTFOLIO_SECTION_COUNTS.badges} Verified Badges`,
                          `${PORTFOLIO_SECTION_COUNTS.badges} Lencana Terverifikasi`,
                          `${PORTFOLIO_SECTION_COUNTS.badges} Doğrulanmış Rozet`
                        )}
                      </div>
                    </button>

                    <button
                      onClick={() => handleJumpTo('awards')}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 text-left bg-white dark:bg-slate-950 transition-all cursor-pointer group"
                    >
                      <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-teal-500 flex items-center justify-between">
                        <span>{pickLang(lang, 'Awards', 'Penghargaan', 'Ödüller')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-[11px] text-slate-500 tabular-nums">
                        {pickLang(
                          lang,
                          `${PORTFOLIO_SECTION_COUNTS.awards}+ National Distinctions`,
                          `${PORTFOLIO_SECTION_COUNTS.awards}+ Penghargaan Nasional`,
                          `${PORTFOLIO_SECTION_COUNTS.awards}+ Ulusal Derece`
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-xs text-teal-800 dark:text-teal-200">
                  <div className="font-bold mb-1">
                    {pickLang(lang, 'Direct Recruiter Outreach', 'Hubungi Langsung untuk Wawancara', 'Doğrudan İşe Alım İletişimi')}
                  </div>
                  <p className="leading-relaxed">
                    {pickLang(
                      lang,
                      'Faiz responds within 24 hours to interview invitations, recruitment briefs, and project discussions.',
                      'Faiz merespons dalam waktu 24 jam untuk undangan wawancara kerja, diskusi proyek, atau rekrutmen.',
                      'Faiz; mülakat davetlerine, işe alım görüşmelerine ve proje tekliflerine 24 saat içinde yanıt verir.'
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}?subject=Opportunity%20for%20Faiz%20Ni'matul%20Haq%20-%20Interview%20Invitation&body=Hi%20Faiz,%0A%0AWe%20reviewed%20your%20portfolio%20and%20would%20love%20to%20connect%20regarding%20a%20Data%20Analytics%20role.%0A%0ACompany:%20%0ARole:%20%0AProposed%20Time:%20`}
                    className="w-full flex items-center gap-2 p-3.5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-md justify-center whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{pickLang(lang, 'Email Interview Invitation', 'Kirim Undangan Wawancara', 'Mülakat Daveti Gönder')}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleSaveVCard}
                    className="w-full flex items-center gap-2 p-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 hover:border-teal-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 font-bold text-xs transition-all justify-center cursor-pointer whitespace-nowrap"
                  >
                    {savedVCard ? (
                      <>
                        <Check className="w-4 h-4 text-teal-500 shrink-0" />
                        <span>{pickLang(lang, 'Saved Contact (.vcf)', 'Kontak Tersimpan (.vcf)', 'Kaydedildi (.vcf)')}</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span>{pickLang(lang, 'Save Contact (.vcf)', 'Simpan Kontak (.vcf)', 'Kişi Kartı İndir (.vcf)')}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                  <div className="truncate">
                    <span className="text-slate-400">{pickLang(lang, 'Direct Email: ', 'Email Langsung: ', 'Doğrudan E-posta: ')}</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{PERSONAL_INFO.email}</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-500 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-500" />
                        <span>{pickLang(lang, 'Copied', 'Tersalin', 'Kopyalandı')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{pickLang(lang, 'Copy Email', 'Salin Email', 'E-postayı Kopyala')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={handleCopyIntro}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-teal-500 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-white transition-all cursor-pointer shadow-sm"
              title={pickLang(
                lang,
                'Copy formatted 60s summary text for internal sharing',
                'Salin ringkasan profil 60 detik untuk dibagikan',
                'Ekip içi paylaşım için 60 saniyelik aday özetini kopyala'
              )}
            >
              {copiedIntro ? (
                <>
                  <Check className="w-3.5 h-3.5 text-teal-500" />
                  <span className="text-teal-600 dark:text-teal-400">
                    {pickLang(lang, 'Copied 60s Brief!', 'Ringkasan Tersalin!', '60sn Özet Kopyalandı!')}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>{pickLang(lang, 'Copy Candidate Brief', 'Salin Ringkasan', 'Aday Özetini Kopyala')}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.cvPath}
                download="CV_Faiz_Ni_matul_Haq.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{pickLang(lang, 'Download CV (PDF)', 'Unduh CV (PDF)', 'CV İndir (PDF)')}</span>
              </a>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {pickLang(lang, 'Close', 'Tutup', 'Kapat')}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default RecruiterQuickViewModal;
