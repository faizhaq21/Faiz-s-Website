import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Award,
  ShieldCheck,
  Download,
  ExternalLink,
  Sparkles,
  Mail,
  GraduationCap,
  BadgeCheck,
  Trophy,
  Gauge
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/portfolioData';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { PageId } from '../lib/navigation';
import {
  createStaggerContainer,
  staggerItemVariants,
  SECTION_VIEWPORT,
  PREMIUM_EASE,
  SHARED_LAYOUT_TRANSITION
} from '../lib/motion';
import { pickLang } from '../lib/i18n';

interface HeroProps {
  lang: Language;
  onOpenContact: () => void;
  onOpenRecruiter?: () => void;
  onNavigate?: (page: PageId) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenContact, onOpenRecruiter, onNavigate }) => {
  const heroRoles = PERSONAL_INFO.titles[lang];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState<string>(heroRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setCurrentTitleIndex(0);
    setIsDeleting(false);
    setDisplayedText(heroRoles[0]);
  }, [lang, heroRoles]);

  // Gentle GPU pointer-tilt physics for portrait card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 180, damping: 22 });

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(heroRoles[0]);
      return;
    }

    const fullText = heroRoles[currentTitleIndex % heroRoles.length];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText === fullText) {
      // Pause at end of completed phrase before deleting
      timeoutId = setTimeout(() => setIsDeleting(true), 1850);
    } else if (isDeleting && displayedText === '') {
      // Short pause before typing next phrase
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % heroRoles.length);
      }, 260);
    } else {
      const nextLength = displayedText.length + (isDeleting ? -1 : 1);
      const stepDelay = isDeleting ? 28 : 48;
      timeoutId = setTimeout(() => {
        setDisplayedText(fullText.slice(0, nextLength));
      }, stepDelay);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, currentTitleIndex, prefersReducedMotion, heroRoles]);

  return (
    <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Background radial gradient glow (subtle deep blue & teal ambience) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-teal-500/10 dark:bg-teal-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-[400px] h-[400px] bg-blue-600/10 dark:bg-blue-600/10 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Unboxed Metadata Kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400 font-semibold hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span>{pickLang(lang, 'Universitas Brawijaya Alumni', 'Alumni Universitas Brawijaya', 'Universitas Brawijaya Mezunu')}</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span className="text-slate-800 dark:text-slate-300 font-semibold">
                {pickLang(lang, 'GPA 3.94 / 4.00', 'IPK 3.94 / 4.00', 'GNO 3.94 / 4.00')}
              </span>
            </div>

            {/* Name Headline */}
            <div>
              <motion.h1
                layoutId="shared-profile-name"
                layout="position"
                transition={SHARED_LAYOUT_TRANSITION}
                className="inline-block text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance leading-[1.1]"
              >
                {PERSONAL_INFO.name}
              </motion.h1>

              {/* Highlighted Role Typewriter Animation */}
              <div
                className="mt-3 relative min-h-[38px] sm:min-h-[44px] flex items-center"
                aria-label={heroRoles[currentTitleIndex % heroRoles.length]}
              >
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug">
                  <span className="bg-gradient-to-r from-teal-600 via-teal-500 to-blue-600 dark:from-teal-400 dark:via-teal-200 dark:to-blue-400 bg-clip-text text-transparent">
                    {displayedText}
                  </span>
                  {!prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-[2.5px] h-[1em] ml-1 align-[-0.1em] bg-teal-500 dark:bg-teal-400 rounded-full animate-pulse"
                    />
                  )}
                </p>
              </div>
            </div>

            {/* Lead Narrative */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {pickLang(
                lang,
                'Dedicated data analytics practitioner bridging the gap between rigorous marine sciences and modern enterprise business intelligence. Proficient in Power BI, SQL, Python, and Azure, turning complex raw metrics into actionable executive decisions.',
                'Praktisi analitik data yang menghubungkan ketelitian sains kelautan dengan kecerdasan bisnis perusahaan modern. Berpengalaman dalam Power BI, SQL, Python, dan Azure untuk mengubah data mentah menjadi keputusan eksekutif bernilai tinggi.',
                'Titiz deniz bilimleri araştırmalarını modern kurumsal iş zekâsıyla birleştiren veri analitiği uzmanı. Power BI, SQL, Python ve Azure teknolojilerinde yetkin; karmaşık ham metrikleri uygulanabilir yönetici kararlarına dönüştürür.'
              )}
            </p>

            {/* Credential highlights */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-300 font-medium">
                <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>{pickLang(lang, 'Microsoft PL-300 Certified', 'Tersertifikasi Microsoft PL-300', 'Microsoft PL-300 Sertifikalı')}</span>
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-300 font-medium">
                <Award className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                <span>{pickLang(lang, 'National Gold Medalist (Puspresnas)', 'Peraih Medali Emas Nasional (Puspresnas)', 'Ulusal Altın Madalya Sahibi (Puspresnas)')}</span>
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-300 font-medium">
                <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>{pickLang(lang, 'AWS Certified Cloud Practitioner', 'AWS Certified Cloud Practitioner', 'AWS Sertifikalı Bulut Uygulayıcısı')}</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              {onNavigate ? (
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm transition-all shadow-md shadow-teal-500/20 hover:shadow-teal-500/35 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>{pickLang(lang, 'Explore Featured Projects', 'Lihat Proyek Pilihan', 'Öne Çıkan Projeleri İncele')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="/projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm transition-all shadow-md shadow-teal-500/20 hover:shadow-teal-500/35 hover:-translate-y-0.5"
                >
                  <span>{pickLang(lang, 'Explore Featured Projects', 'Lihat Proyek Pilihan', 'Öne Çıkan Projeleri İncele')}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}

              <a
                href={PERSONAL_INFO.cvPath}
                target="_blank"
                rel="noreferrer"
                download="CV_Faiz_Ni_matul_Haq.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700/80 hover:border-slate-400 dark:hover:border-slate-500 bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white font-medium text-sm transition-all shadow-sm hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>{pickLang(lang, 'Download CV', 'Unduh CV', 'CV İndir')}</span>
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-800 hover:border-teal-500/60 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-medium text-sm transition-all cursor-pointer"
              >
                <span>{pickLang(lang, 'Contact Directly', 'Hubungi Langsung', 'Doğrudan İletişim')}</span>
              </button>
            </div>

            {/* Recruiter Fast-Track Executive Banner */}
            {onOpenRecruiter && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenRecruiter}
                  className="w-full sm:w-auto p-3.5 sm:px-5 sm:py-3.5 rounded-2xl bg-gradient-to-r from-teal-500/10 via-blue-500/10 to-teal-500/5 hover:from-teal-500/20 hover:via-blue-500/20 hover:to-teal-500/15 border border-teal-500/30 hover:border-teal-500/60 flex items-center justify-between gap-4 text-left transition-all cursor-pointer group shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-600 dark:text-teal-300 flex items-center justify-center font-bold text-sm shrink-0 border border-teal-500/30">
                      ⚡
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>
                          {pickLang(
                            lang,
                            'Recruiter or Hiring Team?',
                            'Sedang Merekrut Talenta Data?',
                            'İşe Alım Uzmanı mısınız?'
                          )}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-700 dark:text-teal-300 font-bold border border-teal-500/30">
                          {pickLang(lang, '60s Fast-Track', 'Ringkasan 60 Detik', '60 Sn Hızlı Özet')}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {pickLang(
                          lang,
                          'Open 1-page candidate executive summary: PL-300, 3.94 GPA, Puspresnas gold medal & instant outreach.',
                          'Buka ikhtisar eksekutif 1 halaman: sertifikasi PL-300, IPK 3.94, medali emas & kontak langsung.',
                          'Tek sayfalık yönetici aday özetini açın: PL-300, 3.94 GNO, Puspresnas altın madalyası ve hızlı iletişim.'
                        )}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:translate-x-1 transition-transform shrink-0">
                    <span>{pickLang(lang, 'Open Snapshot', 'Buka', 'Özeti Aç')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            )}
          </motion.div>

          {/* Right Column: High-Fidelity Photo Showcase with Subtle Pointer Tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: PREMIUM_EASE }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformPerspective: 950 }
              }
              className="relative w-full max-w-md group will-change-transform"
            >
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-teal-500/20 to-blue-600/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />

              {/* Main Card Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
                {/* Photo */}
                <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-950">
                  <motion.div
                    layoutId="shared-profile-avatar"
                    transition={SHARED_LAYOUT_TRANSITION}
                    className="w-full h-full overflow-hidden"
                  >
                    <img
                      src={PERSONAL_INFO.heroPortrait}
                      alt="Faiz Ni'matul Haq - Data Analyst & Innovator"
                      className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-75 pointer-events-none" />

                  {/* Overlaid Badge: PL-300 */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 dark:bg-slate-950/85 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-lg flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white tracking-tight">
                          {pickLang(lang, 'Certified Power BI Analyst', 'Analis Power BI Tersertifikasi', 'Sertifikalı Power BI Analisti')}
                        </div>
                        <div className="text-[11px] text-teal-600 dark:text-teal-400 font-mono">
                          {pickLang(lang, 'Microsoft PL-300 Validated', 'Tervalidasi Microsoft PL-300', 'Microsoft PL-300 Doğrulanmış')}
                        </div>
                      </div>
                    </div>
                    <a
                      href={PERSONAL_INFO.credly}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Verify on Credly"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Sub-Card Details */}
                <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-teal-500" />
                    <span>
                      {pickLang(
                        lang,
                        'Available for Analytical Roles & Consulting',
                        'Tersedia untuk Peran Analitik & Konsultasi',
                        'Analitik Roller ve Danışmanlık İçin Uygun'
                      )}
                    </span>
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    {pickLang(lang, 'Remote / Hybrid', 'Remote / Hybrid', 'Uzaktan / Hibrit')}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width Quantitative KPI Strip Below Split with Icons & Count-Up Motion */}
        <motion.div
          variants={createStaggerContainer(0.08, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="mt-16 lg:mt-20 pt-8 border-t border-slate-200 dark:border-slate-800/80"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            <motion.div
              variants={staggerItemVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 hover:border-blue-500/40 transition-colors shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
                  <AnimatedCounter value={3.94} decimals={2} />
                  <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/4.00</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {pickLang(lang, 'Summa Cum Laude GPA', 'IPK Kelulusan Terbaik', 'Yüksek Onur (Summa Cum Laude) GNO')}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Universitas Brawijaya
              </div>
            </motion.div>

            <motion.div
              variants={staggerItemVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 hover:border-teal-500/40 transition-colors shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-teal-600 dark:text-teal-400 font-mono tabular-nums">
                  <AnimatedCounter value={11} suffix="+" />
                </div>
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                  <BadgeCheck className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {pickLang(lang, 'Verified Certifications', 'Sertifikasi Global Credly', 'Doğrulanmış Sertifikalar')}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Microsoft, AWS, PMI & Adobe
              </div>
            </motion.div>

            <motion.div
              variants={staggerItemVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 hover:border-amber-500/40 transition-colors shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-amber-500 dark:text-amber-400 font-mono tabular-nums">
                  <AnimatedCounter value={8} suffix="+" />
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {pickLang(lang, 'National Awards & Medals', 'Medali & Juara Nasional', 'Ulusal Ödül ve Madalyalar')}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Puspresnas, Kemdikbud, Telkomsel
              </div>
            </motion.div>

            <motion.div
              variants={staggerItemVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 hover:border-indigo-500/40 transition-colors shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
                  <AnimatedCounter value={100} suffix="%" />
                </div>
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Gauge className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {pickLang(lang, 'Analytical Rigor', 'Presisi Data & Kualitas', 'Analitik Titizlik ve Kalite')}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {pickLang(lang, 'End-to-end Data Execution', 'Eksekusi Data End-to-End', 'Uçtan Uca Veri Uygulaması')}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
