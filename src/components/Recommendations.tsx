import React, { useState, useEffect, useCallback } from 'react';
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  Linkedin,
  ExternalLink,
  CheckCircle2,
  Building2,
  Calendar,
  Pause,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types/portfolio';
import { LINKEDIN_RECOMMENDATIONS, PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeader } from './ui/SectionHeader';
import { SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';
import { pickLang } from '../lib/i18n';

interface RecommendationsProps {
  lang: Language;
}

export const Recommendations: React.FC<RecommendationsProps> = ({ lang }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const totalSlides = LINKEDIN_RECOMMENDATIONS.length;
  const activeRec = LINKEDIN_RECOMMENDATIONS[activeIndex];

  const goToNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const timer = setInterval(() => {
      goToNext();
    }, 6500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, goToNext]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 48 : -48,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -48 : 48,
      opacity: 0
    })
  };

  return (
    <section id="recommendations" className="py-16 sm:py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="recommendations"
          sectionNumber="10"
          accent="blue"
          icon={<Linkedin />}
          kicker={pickLang(lang, 'LinkedIn Testimonials Carousel', 'Karosel Rekomendasi LinkedIn', 'LinkedIn Tavsiye Karuseli')}
          title={pickLang(lang, 'LinkedIn Recommendations', 'Rekomendasi Resmi LinkedIn', 'LinkedIn Tavsiyeleri')}
          subtitle={pickLang(
            lang,
            'Written recommendations from direct managers, academic advisors, and program leads highlighting analytical execution and leadership.',
            'Testimoni tertulis dari manajer langsung, pembimbing akademik, dan pimpinan program mengenai eksekusi analitik serta kepemimpinan.',
            'Doğrudan yöneticilerden, akademik danışmanlardan ve program liderlerinden gelen; analitik uygulama ve liderliği vurgulayan yazılı tavsiyeler.'
          )}
          actions={
            <>
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-blue-500/60 transition-all cursor-pointer shadow-xs"
                aria-label={isAutoPlaying ? 'Pause carousel auto-play' : 'Resume carousel auto-play'}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>{pickLang(lang, 'Auto', 'Otomatis', 'Otomatik')}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-slate-500" />
                    <span>{pickLang(lang, 'Paused', 'Dijeda', 'Duraklatıldı')}</span>
                  </>
                )}
              </button>

              <a
                href={`${PERSONAL_INFO.linkedin}details/recommendations/`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-md shadow-blue-600/20"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>{pickLang(lang, 'Verify on LinkedIn', 'Verifikasi di LinkedIn', 'LinkedIn\'de Doğrula')}</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </>
          }
        />

        {/* Carousel Showcase Container */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.55, delay: 0.14, ease: PREMIUM_EASE }}
          className="mt-10 sm:mt-12 relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative rounded-3xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800/80 shadow-xl shadow-black/5 dark:shadow-black/30 overflow-hidden p-5 sm:p-8 lg:p-10">
            {/* Subtle Ambient Corner Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 dark:bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-teal-500/10 dark:bg-teal-500/10 blur-3xl rounded-full pointer-events-none" />

            {/* Top Carousel Header Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <Quote className="w-4 h-4" />
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-xs font-semibold">
                  {activeRec.categoryLabel[lang]}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{activeRec.date}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 mr-1">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={goToPrev}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 bg-slate-50 dark:bg-slate-950/70 text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-all cursor-pointer"
                  aria-label="Previous recommendation"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 bg-slate-50 dark:bg-slate-950/70 text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-all cursor-pointer"
                  aria-label="Next recommendation"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Animated Slide Body */}
            <div className="relative z-10 min-h-[220px] sm:min-h-[190px] flex flex-col justify-between pt-6">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeRec.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  className="space-y-6"
                >
                  {/* Quote */}
                  <blockquote className="text-base sm:text-lg lg:text-xl text-slate-700 dark:text-slate-100 leading-relaxed font-medium italic">
                    “{activeRec.quote[lang]}”
                  </blockquote>

                  {/* Recommender Attribution & Clickable LinkedIn Verification */}
                  <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-blue-600/20 via-teal-500/20 to-blue-500/30 border border-blue-500/30 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold text-base sm:text-lg shrink-0 shadow-sm">
                        {activeRec.avatarInitial}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
                            {activeRec.name}
                          </h3>
                          {activeRec.verified && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>{pickLang(lang, 'LinkedIn Verified', 'Terverifikasi LinkedIn', 'LinkedIn Doğrulamalı')}</span>
                            </span>
                          )}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-teal-600 dark:text-teal-400 mt-0.5">
                          {activeRec.role[lang]}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                          <span className="inline-flex items-center gap-1">
                            <Building2 className="w-3 h-3 shrink-0" />
                            <span>{activeRec.organization}</span>
                          </span>
                          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">·</span>
                          <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                            {activeRec.relationship[lang]}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Clickable LinkedIn Icon/Link */}
                    <a
                      href={activeRec.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600/10 hover:bg-blue-600 text-blue-600 dark:text-blue-400 hover:text-white border border-blue-500/30 text-xs font-bold transition-all shrink-0 group/li"
                      title={pickLang(
                        lang,
                        `View ${activeRec.name}'s verified LinkedIn recommendation`,
                        `Lihat rekomendasi LinkedIn terverifikasi dari ${activeRec.name}`,
                        `${activeRec.name} tarafından verilen doğrulanmış LinkedIn tavsiyesini görüntüle`
                      )}
                    >
                      <Linkedin className="w-4 h-4 shrink-0" />
                      <span>{pickLang(lang, 'LinkedIn Profile', 'Profil LinkedIn', 'LinkedIn Profili')}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75 group-hover/li:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Slide Navigation Dots & Recommender Selector Pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.45, delay: 0.24, ease: PREMIUM_EASE }}
            className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            {/* Compact Recommender Quick-Jump Chips */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 max-w-full">
              {LINKEDIN_RECOMMENDATIONS.map((rec, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-teal-500 text-slate-950 border-teal-400 shadow-sm font-bold'
                        : 'bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold ${
                        isActive
                          ? 'bg-slate-950/15 text-slate-950'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {rec.avatarInitial}
                    </span>
                    <span className="truncate max-w-[140px] sm:max-w-[160px]">{rec.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Progress Indicator Dots */}
            <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Recommendation slides">
              {LINKEDIN_RECOMMENDATIONS.map((rec, idx) => (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to recommendation ${idx + 1}: ${rec.name}`}
                  aria-selected={idx === activeIndex}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-7 bg-teal-500'
                      : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Recommendations;
