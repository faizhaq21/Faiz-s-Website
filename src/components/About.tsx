import React from 'react';
import { User, Sparkles, Heart, Compass, ShieldCheck, Database, Target, ArrowRight, GraduationCap, BadgeCheck, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { TRANSITION_STORY } from '../data/homeData';
import { SectionHeader } from './ui/SectionHeader';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { SectionDirectory } from './PageNavigator';
import { PageId } from '../lib/navigation';
import { createStaggerContainer, staggerItemVariants, SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { InfoTooltip } from './ui/Tooltip';

interface AboutProps {
  lang: Language;
  onNavigate?: (page: PageId) => void;
  onPrefetchPage?: (page: PageId) => void;
}

export const About: React.FC<AboutProps> = ({ lang, onNavigate, onPrefetchPage }) => {
  const story = TRANSITION_STORY[lang];

  return (
    <section id="about" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="about"
          sectionNumber="01"
          accent="teal"
          icon={<User />}
          kicker={pickLang(lang, 'About Me', 'Tentang Saya', 'Hakkımda')}
          title={pickLang(
            lang,
            'Translating Complex Datasets into Clear Human Decisions',
            'Mengubah Kompleksitas Data Menjadi Keputusan Bisnis Nyata',
            'Karmaşık Veri Setlerini Net İş Kararlarına Dönüştürüyorum'
          )}
          subtitle={story.lead}
        />

        {/* 3 Transition Pillars with Icons, Animated Counters & Staggered Scroll Reveal */}
        <motion.div
          variants={createStaggerContainer(0.09, 0.14)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {story.keyPillars.map((pillar, idx) => {
            const pillarConfigs = [
              {
                icon: <GraduationCap className="w-5 h-5" />,
                iconClass: 'bg-blue-500/10 border-blue-500/25 text-blue-600 dark:text-blue-400',
                tooltip: pickLang(
                  lang,
                  'B.Sc. Marine Science (Summa Cum Laude 3.94/4.00) grounded in statistical modeling & GIS spatial analytics.',
                  'S.Kel. Ilmu Kelautan (Summa Cum Laude 3.94/4.00) berbasis pemodelan statistik & analisis spasial GIS.',
                  'Deniz Bilimleri Lisansı (Yüksek Onur 3.94/4.00) istatistiksel modelleme ve GIS mekânsal analitiğe dayanır.'
                ),
                counter: (
                  <AnimatedCounter
                    value={3.94}
                    decimals={2}
                    prefix={pickLang(lang, 'GPA ', 'IPK ', 'GNO ')}
                  />
                )
              },
              {
                icon: <BadgeCheck className="w-5 h-5" />,
                iconClass: 'bg-teal-500/10 border-teal-500/25 text-teal-600 dark:text-teal-400',
                tooltip: pickLang(
                  lang,
                  'Credly-verified cloud & BI credentials: Microsoft PL-300, AZ-900, DP-900, AWS CCP & PMI.',
                  'Sertifikasi cloud & BI terverifikasi Credly: Microsoft PL-300, AZ-900, DP-900, AWS CCP & PMI.',
                  'Credly onaylı bulut ve BI sertifikaları: Microsoft PL-300, AZ-900, DP-900, AWS CCP ve PMI.'
                ),
                counter: (
                  <AnimatedCounter
                    value={12}
                    suffix={pickLang(lang, '+ Verified Badges', '+ Lencana Terverifikasi', '+ Doğrulanmış Rozet')}
                  />
                )
              },
              {
                icon: <Trophy className="w-5 h-5" />,
                iconClass: 'bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-amber-400',
                tooltip: pickLang(
                  lang,
                  '13+ Honors & Awards: Puspresnas Gold/Silver Medals, YTB Scholarship, Telkomsel Best Talent & Adaro Awardee.',
                  '13+ Penghargaan & Prestasi: Medali Emas/Perak Puspresnas, Beasiswa YTB, Best Talent Telkomsel & Adaro.',
                  '13+ Ödül ve Başarı: Puspresnas Altın/Gümüş Madalyaları, YTB Bursu, Telkomsel Best Talent ve Adaro Bursu.'
                ),
                counter: (
                  <AnimatedCounter
                    value={13}
                    suffix={pickLang(lang, '+ Honors & Awards', '+ Penghargaan Resmi', '+ Ödül ve Derece')}
                  />
                )
              }
            ];
            const config = pillarConfigs[idx] || pillarConfigs[0];

            return (
              <motion.div
                key={idx}
                variants={staggerItemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-2xl font-bold font-mono text-teal-600 dark:text-teal-400 tabular-nums">
                    {config.counter}
                  </div>
                  <InfoTooltip content={config.tooltip}>
                    <div
                      tabIndex={0}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${config.iconClass}`}
                    >
                      {config.icon}
                    </div>
                  </InfoTooltip>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Detailed Narrative & Personal Philosophy Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Narrative Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.55, delay: 0.16, ease: PREMIUM_EASE }}
            className="lg:col-span-7 space-y-5 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base"
          >
            <p>{story.paragraphs[0]}</p>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80">
              <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                {pickLang(lang, 'What Drives My Work', 'Prinsip Kerja & Nilai Utama', 'Çalışma İlkelerim ve Değerlerim')}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/60">
                  <div className="font-semibold text-xs text-teal-600 dark:text-teal-400 flex items-center gap-1.5">
                    <InfoTooltip
                      content={pickLang(
                        lang,
                        'ETL (Extract, Transform, Load) validation: deduplication, schema enforcement, and null/outlier auditing.',
                        'Validasi ETL (Extract, Transform, Load): deduplikasi, konsistensi skema, dan audit anomali.',
                        'ETL (Çıkar, Dönüştür, Yükle) doğrulaması: tekilleştirme, şema tutarlılığı ve aykırı değer denetimi.'
                      )}
                    >
                      <span
                        tabIndex={0}
                        className="inline-flex items-center justify-center p-0.5 rounded cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </span>
                    </InfoTooltip>
                    <span>{pickLang(lang, 'Uncompromising Data Hygiene', 'Kerapian Data Mutlak', 'Tavizsiz Veri Hijyeni')}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {pickLang(
                      lang,
                      'Garbage in, garbage out. Accurate decision-making requires immaculate pipeline validation.',
                      'Data bersih adalah kunci. Setiap model analitis harus memiliki landasan pipeline yang tervalidasi.',
                      'Doğru karar alma süreçleri, baştan sona titizlikle doğrulanmış ve temizlenmiş veri hatları gerektirir.'
                    )}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/60">
                  <div className="font-semibold text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                    <InfoTooltip
                      content={pickLang(
                        lang,
                        'BI (Business Intelligence) KPIs aligned directly to executive revenue, cost, and risk metrics.',
                        'KPI BI (Business Intelligence) yang selaras langsung dengan metrik pendapatan, biaya & risiko.',
                        'BI (İş Zekâsı) KPI metrikleri doğrudan gelir, maliyet ve risk kararlarıyla hizalanır.'
                      )}
                    >
                      <span
                        tabIndex={0}
                        className="inline-flex items-center justify-center p-0.5 rounded cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <Target className="w-3.5 h-3.5" />
                      </span>
                    </InfoTooltip>
                    <span>{pickLang(lang, 'Business Actionability', 'Dampak Nyata Bisnis', 'Eyleme Dönüştürülebilir İş Etkisi')}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {pickLang(
                      lang,
                      'Dashboards must answer "So what?" and directly steer strategic executive action.',
                      'Visualisasi harus menjawab "Lalu apa langkahnya?", memberikan kejelasan arah strategis.',
                      'Gösterge panelleri "Sonuç ne?" sorusunu yanıtlamalı ve doğrudan stratejik yönetici aksiyonlarına yön vermelidir.'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Personal Snapshot Infographic Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.55, delay: 0.24, ease: PREMIUM_EASE }}
            className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                {pickLang(lang, 'Quick Persona Snapshot', 'Ringkasan Profil', 'Hızlı Profil Özeti')}
              </span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/60 flex items-start gap-3">
                <InfoTooltip
                  content={pickLang(
                    lang,
                    'Cross-disciplinary pivot combining scientific spatial/numerical rigor with enterprise BI delivery.',
                    'Transisi lintas disiplin yang memadukan ketelitian sains spasial dengan solusi BI enterprise.',
                    'Bilimsel mekânsal analitiği kurumsal İş Zekâsı uygulamalarıyla birleştiren disiplinlerarası geçiş.'
                  )}
                >
                  <span
                    tabIndex={0}
                    className="shrink-0 mt-0.5 p-0.5 rounded cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <Compass className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  </span>
                </InfoTooltip>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {pickLang(lang, 'Background Pivot', 'Arah Karir', 'Kariyer Yolculuğu')}
                  </span>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                    {pickLang(
                      lang,
                      'B.Sc. Marine Science (GPA 3.94) → M.Sc. Mersin Üniversitesi (YTB) & Enterprise Analytics.',
                      'S.Kel. Ilmu Kelautan (IPK 3.94) → M.Sc. Mersin Üniversitesi (YTB) & Analitik Data.',
                      'Deniz Bilimleri Lisansı (3.94) → Mersin Üniversitesi Yüksek Lisans (YTB) ve Veri Analitiği.'
                    )}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/60 flex items-start gap-3">
                <InfoTooltip
                  content={pickLang(
                    lang,
                    'PL-300 = Power BI Analyst; DAX = Data Analysis Expressions; SQL = relational queries; Star Schema = dimensional fact/dim warehousing.',
                    'PL-300 = Analis Power BI; DAX = formula KPI; SQL = kueri database; Star Schema = model gudang data.',
                    'PL-300 = Power BI Analisti; DAX = analitik formül dili; SQL = ilişkisel sorgu; Yıldız Şema = boyutsal veri modeli.'
                  )}
                >
                  <span
                    tabIndex={0}
                    className="shrink-0 mt-0.5 p-0.5 rounded cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Database className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </span>
                </InfoTooltip>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {pickLang(lang, 'Core Tech Stack', 'Keahlian Utama', 'Temel Teknoloji Yığını')}
                  </span>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                    Power BI (PL-300), SQL, Python, Tableau, Advanced DAX, Excel Master, Star-Schema Design.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/60 flex items-start gap-3">
                <InfoTooltip
                  content={pickLang(
                    lang,
                    'Community leadership: mentoring Microsoft PL-300 learners & judging national tech hackathons.',
                    'Kontribusi komunitas: membimbing pembelajar Microsoft PL-300 & kompetisi inovasi teknologi.',
                    'Topluluk liderliği: Microsoft PL-300 öğrencilerine mentorluk ve teknoloji hackathon çalışmaları.'
                  )}
                >
                  <span
                    tabIndex={0}
                    className="shrink-0 mt-0.5 p-0.5 rounded cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                  </span>
                </InfoTooltip>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {pickLang(lang, 'Passions & Community', 'Minat & Komunitas', 'İlgi Alanları ve Topluluk')}
                  </span>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                    {pickLang(
                      lang,
                      'Mentoring young analysts, sustainable ocean data, competitive innovation hackathons.',
                      'Mementori analis muda, kelestarian data kelautan, kompetisi inovasi teknologi.',
                      'Genç analistlere mentorluk, sürdürülebilir okyanus verileri, teknoloji inovasyon yarışmaları.'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onMouseEnter={() => onPrefetchPage?.('education')}
                onFocus={() => onPrefetchPage?.('education')}
                onClick={() => onNavigate?.('education')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-500 hover:text-slate-950 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
              >
                <span>{pickLang(lang, 'Explore Academic Background', 'Lihat Riwayat Pendidikan', 'Akademik Geçmişi İncele')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Dedicated Section Pages Directory */}
        {onNavigate && (
          <SectionDirectory
            lang={lang}
            onNavigate={onNavigate}
            onPrefetchPage={onPrefetchPage}
          />
        )}
      </div>
    </section>
  );
};
