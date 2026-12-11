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
  Gauge,
  Zap,
  Globe
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/homeData';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { PageId } from '../lib/navigation';
import {
  PREMIUM_EASE,
  SHARED_LAYOUT_TRANSITION
} from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { InfoTooltip } from './ui/Tooltip';
import { getSkillAcronymExplanation } from '../lib/glossaryTooltips';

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
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Subtle Architectural Coordinate Hairline Grid Backdrop */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 -z-10"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 65% at 50% 35%, rgba(0,0,0,0.95), transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 65% at 50% 35%, rgba(0,0,0,0.95), transparent 85%)'
        }}
      />
      {/* Measured ambient depth (subtle deep blue & teal illumination) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[460px] bg-teal-500/8 dark:bg-teal-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-16 right-8 w-[360px] h-[360px] bg-blue-600/8 dark:bg-blue-600/10 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: PREMIUM_EASE }}
            className="lg:col-span-7 space-y-5"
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
              <span>
                {pickLang(
                  lang,
                  'M.Sc. Mersin Üniversitesi (YTB Scholar)',
                  'M.Sc. Mersin Üniversitesi (Beasiswa YTB)',
                  'Yüksek Lisans · Mersin Üniversitesi (YTB)'
                )}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span className="text-slate-800 dark:text-slate-300 font-semibold">
                {pickLang(lang, 'B.Sc. GPA 3.94 / 4.00', 'S.Kel. IPK 3.94 / 4.00', 'Lisans GNO 3.94 / 4.00')}
              </span>
            </div>

            {/* Name Headline */}
            <div>
              <motion.h1
                layoutId="shared-profile-name"
                layout="position"
                transition={SHARED_LAYOUT_TRANSITION}
                className="inline-block text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold tracking-tight text-slate-950 dark:text-white text-balance leading-[1.08]"
              >
                {PERSONAL_INFO.name}
              </motion.h1>

              {/* Highlighted Role Typewriter Animation */}
              <div
                className="mt-2.5 relative min-h-[36px] sm:min-h-[42px] flex items-center"
                aria-label={heroRoles[currentTitleIndex % heroRoles.length]}
              >
                <p className="text-xl sm:text-2xl lg:text-[1.65rem] font-bold leading-snug">
                  <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-blue-600 dark:from-teal-400 dark:via-teal-200 dark:to-blue-400 bg-clip-text text-transparent">
                    {displayedText}
                  </span>
                  {!prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-[2.5px] h-[1em] ml-1 align-[-0.1em] bg-teal-500 dark:bg-teal-400 rounded-[1px] animate-pulse"
                    />
                  )}
                </p>
              </div>
            </div>

            {/* Lead Narrative */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {pickLang(
                lang,
                'Dedicated data analytics practitioner and YTB Scholarship M.Sc. candidate at Mersin Üniversitesi, bridging marine science with enterprise business intelligence. Proficient in Python, SQL, Tableau, Power BI (PL-300), and Azure—turning complex datasets into actionable strategic clarity.',
                'Praktisi analitik data dan penerima beasiswa YTB program Magister di Mersin Üniversitesi yang memadukan sains kelautan dengan business intelligence modern. Mahir dalam Python, SQL, Tableau, Power BI (PL-300), dan Azure untuk mengubah data mentah menjadi keputusan eksekutif bernilai tinggi.',
                'Mersin Üniversitesi\'nde YTB Bursiyeri Yüksek Lisans araştırmacısı ve kurumsal veri analitiği uzmanı. Deniz bilimlerinden gelen nicel disiplini Python, SQL, Tableau, Power BI (PL-300) ve Azure yetkinlikleriyle birleştirerek karmaşık verileri uygulanabilir yönetici kararlarına dönüştürür.'
              )}
            </p>

            {/* Credential highlights with staggered entrance & subtle floating pulse */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.18 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-1 text-xs text-slate-600 dark:text-slate-400"
            >
              {[
                {
                  key: 'pl300',
                  tooltip: getSkillAcronymExplanation('Microsoft PL-300 Power BI', lang),
                  label: pickLang(lang, 'Microsoft PL-300 Certified', 'Tersertifikasi Microsoft PL-300', 'Microsoft PL-300 Sertifikalı'),
                  icon: ShieldCheck,
                  iconColor: 'text-teal-600 dark:text-teal-400',
                  iconBg: 'bg-teal-500/12 border-teal-500/25',
                  pulseBg: 'bg-teal-400/35 dark:bg-teal-400/25'
                },
                {
                  key: 'puspresnas',
                  tooltip: pickLang(
                    lang,
                    'Puspresnas (Pusat Prestasi Nasional): Official national academic & innovation medal body under Indonesia Ministry of Education.',
                    'Puspresnas (Pusat Prestasi Nasional): Lembaga resmi penyelenggara ajang prestasi nasional Kemdikbudristek RI.',
                    'Puspresnas: Endonezya Eğitim Bakanlığı bünyesindeki resmi ulusal akademik ve inovasyon madalya kurumu.'
                  ),
                  label: pickLang(lang, 'National Gold Medalist (Puspresnas)', 'Peraih Medali Emas Nasional (Puspresnas)', 'Ulusal Altın Madalya Sahibi (Puspresnas)'),
                  icon: Award,
                  iconColor: 'text-amber-600 dark:text-amber-400',
                  iconBg: 'bg-amber-500/12 border-amber-500/25',
                  pulseBg: 'bg-amber-400/35 dark:bg-amber-400/25'
                },
                {
                  key: 'aws',
                  tooltip: getSkillAcronymExplanation('AWS CCP', lang),
                  label: pickLang(lang, 'AWS Certified Cloud Practitioner', 'AWS Certified Cloud Practitioner', 'AWS Sertifikalı Bulut Uygulayıcısı'),
                  icon: Sparkles,
                  iconColor: 'text-blue-600 dark:text-blue-400',
                  iconBg: 'bg-blue-500/12 border-blue-500/25',
                  pulseBg: 'bg-blue-400/35 dark:bg-blue-400/25'
                }
              ].map((cred, idx) => {
                const CredIcon = cred.icon;
                const entryDelay = 0.22 + idx * 0.1;

                return (
                  <React.Fragment key={cred.key}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                    )}
                    <InfoTooltip content={cred.tooltip} side="bottom">
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 280,
                          damping: 22,
                          delay: entryDelay
                        }}
                        className="inline-flex"
                      >
                        <motion.span
                          tabIndex={0}
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  y: [0, -2.5, 0]
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  duration: 3.4,
                                  delay: 0.7 + idx * 0.45,
                                  repeat: Infinity,
                                  ease: 'easeInOut'
                                }
                          }
                          whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
                          className="group/cred inline-flex items-center gap-2 text-slate-800 dark:text-slate-200 font-medium cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg transition-colors will-change-transform"
                        >
                          <span
                            className={`relative w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${cred.iconBg}`}
                          >
                            {!prefersReducedMotion && (
                              <motion.span
                                aria-hidden="true"
                                animate={{
                                  scale: [1, 1.45, 1],
                                  opacity: [0.45, 0, 0.45]
                                }}
                                transition={{
                                  duration: 2.8,
                                  delay: 0.9 + idx * 0.5,
                                  repeat: Infinity,
                                  ease: 'easeInOut'
                                }}
                                className={`pointer-events-none absolute inset-0 rounded-lg ${cred.pulseBg}`}
                              />
                            )}
                            <CredIcon className={`relative z-10 w-3.5 h-3.5 ${cred.iconColor} group-hover/cred:scale-110 transition-transform`} />
                          </span>
                          <span className="group-hover/cred:text-slate-950 dark:group-hover/cred:text-white transition-colors">
                            {cred.label}
                          </span>
                        </motion.span>
                      </motion.div>
                    </InfoTooltip>
                  </React.Fragment>
                );
              })}
            </motion.div>

            {/* Action Buttons: 1 Dominant Primary CTA + Clean Secondary Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {onNavigate ? (
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-teal-500/20 hover:shadow-teal-500/35 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{pickLang(lang, 'Explore Featured Projects', 'Lihat Proyek Pilihan', 'Öne Çıkan Projeleri İncele')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="/projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-teal-500/20 hover:shadow-teal-500/35 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700/80 hover:border-teal-500/60 bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white font-semibold text-sm transition-all shadow-xs hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>{pickLang(lang, 'Download CV', 'Unduh CV', 'CV İndir')}</span>
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-900/70 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{pickLang(lang, 'Contact Directly', 'Hubungi Langsung', 'Doğrudan İletişim')}</span>
              </button>
            </div>

            {/* Compact Recruiter Fast-Track Trigger */}
            {onOpenRecruiter && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenRecruiter}
                  className="w-full sm:w-auto px-4 py-3 rounded-2xl bg-slate-50/90 dark:bg-slate-900/70 hover:bg-teal-50/60 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 flex items-center justify-between gap-4 text-left transition-all cursor-pointer group shadow-2xs hover:shadow-md"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-teal-500/12 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0 border border-teal-500/25">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                        <span>
                          {pickLang(
                            lang,
                            'Recruiter or Hiring Team?',
                            'Sedang Merekrut Talenta Data?',
                            'İşe Alım Uzmanı mısınız?'
                          )}
                        </span>
                        <span className="text-[11px] font-mono font-semibold text-teal-700 dark:text-teal-300">
                          · {pickLang(lang, '60s Executive Snapshot', 'Ringkasan 60 Detik', '60 Sn Hızlı Özet')}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-md">
                        {pickLang(
                          lang,
                          'Open 1-page summary: PL-300, 3.94 GPA, Puspresnas gold medal & instant outreach.',
                          'Buka ikhtisar 1 halaman: sertifikasi PL-300, IPK 3.94, medali emas & kontak langsung.',
                          'Tek sayfalık özeti açın: PL-300, 3.94 GNO, Puspresnas altın madalyası ve hızlı iletişim.'
                        )}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400 group-hover:translate-x-1 transition-transform shrink-0 whitespace-nowrap">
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

                  {/* Overlaid Certification Badge: PL-300 (Staggered Entrance + Floating Pulse) */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 240,
                      damping: 22,
                      delay: 0.45
                    }}
                    className="absolute bottom-4 left-4 right-4 z-10"
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: [0, -4, 0]
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              duration: 4.2,
                              delay: 0.95,
                              repeat: Infinity,
                              ease: 'easeInOut'
                            }
                      }
                      whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.01 }}
                      className="p-3.5 rounded-2xl bg-white/95 dark:bg-slate-950/88 backdrop-blur-md border border-slate-200 dark:border-slate-800 hover:border-teal-500/45 shadow-lg hover:shadow-xl hover:shadow-teal-500/10 flex items-center justify-between gap-3 transition-[border-color,box-shadow] duration-300 will-change-transform"
                    >
                      <div className="flex items-center gap-3">
                        <InfoTooltip content={getSkillAcronymExplanation('PL-300', lang)} side="top">
                          <div
                            tabIndex={0}
                            aria-label="PL-300 Power BI Data Analyst Associate"
                            className="relative w-10 h-10 rounded-xl bg-teal-500/12 border border-teal-500/35 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0 cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                          >
                            {!prefersReducedMotion && (
                              <motion.span
                                aria-hidden="true"
                                animate={{
                                  scale: [1, 1.35, 1],
                                  opacity: [0.45, 0, 0.45]
                                }}
                                transition={{
                                  duration: 2.8,
                                  delay: 1.1,
                                  repeat: Infinity,
                                  ease: 'easeInOut'
                                }}
                                className="pointer-events-none absolute inset-0 rounded-xl bg-teal-400/35 dark:bg-teal-400/25"
                              />
                            )}
                            <ShieldCheck className="relative z-10 w-5 h-5" />
                          </div>
                        </InfoTooltip>
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white tracking-tight">
                            {pickLang(lang, 'Certified Power BI Analyst', 'Analis Power BI Tersertifikasi', 'Sertifikalı Power BI Analisti')}
                          </div>
                          <div className="text-[11px] text-teal-600 dark:text-teal-400 font-mono">
                            {pickLang(lang, 'Microsoft PL-300 Validated', 'Tervalidasi Microsoft PL-300', 'Microsoft PL-300 Doğrulanmış')}
                          </div>
                        </div>
                      </div>
                      <InfoTooltip
                        content={pickLang(
                          lang,
                          'Verify official cryptographic digital badges on Credly',
                          'Verifikasi lencana digital resmi terautentikasi di Credly',
                          'Resmi doğrulanmış dijital rozetleri Credly üzerinde görüntüleyin'
                        )}
                        side="left"
                      >
                        <a
                          href={PERSONAL_INFO.credly}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={pickLang(lang, 'Verify on Credly', 'Verifikasi di Credly', 'Credly üzerinden doğrula')}
                          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </InfoTooltip>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Sub-Card Details */}
                <div className="px-4 py-3.5 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-3 text-xs text-slate-700 dark:text-slate-300">
                  <span className="flex items-center gap-2 min-w-0">
                    <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span className="truncate font-medium">
                      {pickLang(
                        lang,
                        'Available for Analytical Roles & Consulting',
                        'Tersedia untuk Peran Analitik & Konsultasi',
                        'Analitik Roller ve Danışmanlık İçin Uygun'
                      )}
                    </span>
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                    {pickLang(lang, 'Remote / Hybrid', 'Remote / Hybrid', 'Uzaktan / Hibrit')}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width Quantitative KPI Strip Below Split with Engaging Entrance, Counter & Telemetry Sweep */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35 }}
          className="mt-16 lg:mt-20 pt-8 border-t border-slate-200 dark:border-slate-800/80"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                key: 'gpa',
                value: 3.94,
                decimals: 2,
                suffix: '',
                trailingUnit: '/4.00',
                meterRatio: 0.985,
                label: pickLang(lang, 'Summa Cum Laude GPA', 'IPK Kelulusan Terbaik', 'Yüksek Onur (Summa Cum Laude) GNO'),
                sublabel: 'Universitas Brawijaya · M.Sc. Mersin Üni',
                tooltip: pickLang(
                  lang,
                  'GPA 3.94/4.00 (B.Sc. Marine Science, Summa Cum Laude) + currently pursuing M.Sc. Fisheries Science at Mersin Üniversitesi (YTB Scholar).',
                  'IPK 3.94/4.00 (S.Kel. Ilmu Kelautan, Summa Cum Laude) + tengah menempuh M.Sc. di Mersin Üniversitesi (Beasiswa YTB).',
                  '3.94/4.00 GNO (Deniz Bilimleri Lisans, Summa Cum Laude) + Mersin Üniversitesi\'nde YTB Bursiyeri Yüksek Lisans.'
                ),
                ariaLabel: 'Summa Cum Laude GPA details',
                icon: GraduationCap,
                valueColor: 'text-slate-900 dark:text-white',
                borderHover: 'hover:border-blue-500/45 hover:shadow-blue-500/10',
                iconWrap: 'bg-blue-500/10 border-blue-500/25 text-blue-600 dark:text-blue-400',
                glowOrb: 'from-blue-500/15 via-cyan-500/5 to-transparent',
                barGradient: 'from-blue-500 via-cyan-400 to-teal-400'
              },
              {
                key: 'certs',
                value: 12,
                decimals: 0,
                suffix: '+',
                trailingUnit: '',
                meterRatio: 0.92,
                label: pickLang(lang, 'Verified Certifications', 'Sertifikasi Terverifikasi', 'Doğrulanmış Sertifikalar'),
                sublabel: pickLang(
                  lang,
                  'Microsoft, AWS, Cisco, PMI & Adobe (60+ Licenses)',
                  'Microsoft, AWS, Cisco, PMI & Adobe (60+ Lisensi)',
                  'Microsoft, AWS, Cisco, PMI ve Adobe (60+ Lisans)'
                ),
                tooltip: pickLang(
                  lang,
                  '12 featured global credentials (PL-300, AZ-900, DP-900, MOS Master, AWS CCP, Cisco Data Science, PMI, Adobe) across 60+ LinkedIn licenses.',
                  '12 kredensial unggulan (PL-300, AZ-900, DP-900, MOS Master, AWS CCP, Cisco, PMI, Adobe) dari 60+ lisensi di LinkedIn.',
                  'LinkedIn üzerindeki 60+ lisans arasından 12 öne çıkan küresel sertifika (PL-300, AZ-900, DP-900, MOS Master, AWS, Cisco, PMI, Adobe).'
                ),
                ariaLabel: 'Verified certifications breakdown',
                icon: BadgeCheck,
                valueColor: 'text-teal-600 dark:text-teal-400',
                borderHover: 'hover:border-teal-500/45 hover:shadow-teal-500/10',
                iconWrap: 'bg-teal-500/10 border-teal-500/25 text-teal-600 dark:text-teal-400',
                glowOrb: 'from-teal-500/15 via-emerald-500/5 to-transparent',
                barGradient: 'from-teal-500 via-emerald-400 to-cyan-400'
              },
              {
                key: 'awards',
                value: 13,
                decimals: 0,
                suffix: '+',
                trailingUnit: '',
                meterRatio: 0.94,
                label: pickLang(lang, 'Honors & National Awards', 'Penghargaan & Juara Nasional', 'Ödüller ve Ulusal Dereceler'),
                sublabel: 'Puspresnas, YTB, Telkomsel Next',
                tooltip: pickLang(
                  lang,
                  '13+ documented honors on LinkedIn: Puspresnas KKCTBN Gold Medal, YTB Scholarship, Telkomsel Best Talent S6 & S7, and Adaro Scholarship.',
                  '13+ prestasi resmi di LinkedIn: Medali Emas KKCTBN Puspresnas, Beasiswa YTB, Best Talent Telkomsel S6 & S7, dan Beasiswa Adaro.',
                  'LinkedIn\'de belgelenmiş 13+ ödül: Puspresnas KKCTBN Altın Madalya, YTB Bursu, Telkomsel Best Talent S6 & S7 ve Adaro Bursu.'
                ),
                ariaLabel: 'Honors and awards breakdown',
                icon: Trophy,
                valueColor: 'text-amber-500 dark:text-amber-400',
                borderHover: 'hover:border-amber-500/45 hover:shadow-amber-500/10',
                iconWrap: 'bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-amber-400',
                glowOrb: 'from-amber-500/15 via-orange-500/5 to-transparent',
                barGradient: 'from-amber-500 via-orange-400 to-yellow-400'
              },
              {
                key: 'rigor',
                value: 100,
                decimals: 0,
                suffix: '%',
                trailingUnit: '',
                meterRatio: 1,
                label: pickLang(lang, 'Analytical Rigor', 'Presisi Data & Kualitas', 'Analitik Titizlik ve Kalite'),
                sublabel: pickLang(
                  lang,
                  'Python · SQL · Tableau · Power BI',
                  'Python · SQL · Tableau · Power BI',
                  'Python · SQL · Tableau · Power BI'
                ),
                tooltip: pickLang(
                  lang,
                  'End-to-End Analytics Lifecycle: ETL ingestion, SQL modeling, DAX KPIs, Tableau dashboards & executive storytelling.',
                  'Siklus Analitik End-to-End: Ingesti ETL, kueri SQL, KPI DAX, dashboard Tableau & narasi eksekutif.',
                  'Uçtan Uca Analitik Yaşam Döngüsü: ETL veri alımı, SQL modelleme, DAX KPI, Tableau panoları ve yönetici sunumu.'
                ),
                ariaLabel: 'Analytical rigor details',
                icon: Gauge,
                valueColor: 'text-indigo-600 dark:text-indigo-400',
                borderHover: 'hover:border-indigo-500/45 hover:shadow-indigo-500/10',
                iconWrap: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-600 dark:text-indigo-400',
                glowOrb: 'from-indigo-500/15 via-blue-500/5 to-transparent',
                barGradient: 'from-indigo-500 via-blue-500 to-teal-400'
              }
            ].map((stat, idx) => {
              const IconComponent = stat.icon;
              const entryDelay = 0.14 + idx * 0.09;
              const counterDuration = 1.3 + idx * 0.08;

              return (
                <motion.div
                  key={stat.key}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    type: 'spring',
                    stiffness: 250,
                    damping: 22,
                    delay: entryDelay
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -5,
                          scale: 1.012,
                          transition: { type: 'spring', stiffness: 360, damping: 24 }
                        }
                  }
                  className={`group/kpi relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/55 border border-slate-200 dark:border-slate-800/80 ${stat.borderHover} transition-all duration-300 shadow-sm hover:shadow-xl`}
                >
                  {/* Subtle hover radial corner illumination */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${stat.glowOrb} opacity-0 group-hover/kpi:opacity-100 blur-2xl transition-opacity duration-300`}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold ${stat.valueColor} font-mono tabular-nums`}>
                      <AnimatedCounter
                        value={stat.value}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                        duration={counterDuration}
                        delay={entryDelay + 0.08}
                      />
                      {stat.trailingUnit && (
                        <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                          {stat.trailingUnit}
                        </span>
                      )}
                    </div>

                    <InfoTooltip content={stat.tooltip}>
                      <motion.div
                        tabIndex={0}
                        aria-label={stat.ariaLabel}
                        initial={prefersReducedMotion ? false : { scale: 0.55, rotate: -14, opacity: 0 }}
                        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 18,
                          delay: entryDelay + 0.1
                        }}
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 group-hover/kpi:scale-110 group-hover/kpi:-rotate-3 transition-transform duration-200 ${stat.iconWrap}`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </motion.div>
                    </InfoTooltip>
                  </div>

                  <div className="relative z-10 mt-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {stat.label}
                  </div>
                  <div className="relative z-10 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {stat.sublabel}
                  </div>

                  {/* Animated Telemetry Accent Meter synced with Counter */}
                  <div className="relative z-10 mt-3.5 h-1 w-full rounded-full bg-slate-100 dark:bg-slate-800/90 overflow-hidden">
                    <motion.div
                      initial={prefersReducedMotion ? { scaleX: stat.meterRatio } : { scaleX: 0, opacity: 0.45 }}
                      whileInView={{ scaleX: stat.meterRatio, opacity: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: counterDuration,
                        delay: entryDelay + 0.08,
                        ease: PREMIUM_EASE
                      }}
                      className={`h-full w-full origin-left rounded-full bg-gradient-to-r ${stat.barGradient}`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
