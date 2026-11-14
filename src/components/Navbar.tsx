import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Mail,
  Printer,
  Sun,
  Moon,
  ChevronDown,
  User,
  GraduationCap,
  Cpu,
  Layers,
  ShieldCheck,
  Trophy,
  Briefcase,
  Users,
  Linkedin,
  Quote
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { LanguageTracker } from './ui/LanguageTracker';
import { PageId } from '../lib/navigation';
import { pickLang } from '../lib/i18n';

interface NavbarProps {
  lang: Language;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  onSelectLang?: (lang: Language) => void;
  onOpenContact?: () => void;
  onOpenPdf?: (url: string, title: string, subtitle?: string) => void;
}

interface SubMenuItem {
  pageId: PageId;
  href: string;
  label: string;
  desc: string;
  icon: React.ReactNode;
}

interface NavGroup {
  id: string;
  label: string;
  items: SubMenuItem[];
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currentPage,
  onNavigate,
  onToggleLang,
  onSelectLang
}) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobileGroups, setExpandedMobileGroups] = useState<Record<string, boolean>>({
    profile: true,
    portfolio: false,
    career: false
  });

  const navRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const navGroups: NavGroup[] = [
    {
      id: 'profile',
      label: pickLang(lang, 'Profile', 'Profil', 'Profil'),
      items: [
        {
          pageId: 'home',
          href: '/',
          label: pickLang(lang, 'About Me', 'Tentang Saya', 'Hakkımda'),
          desc: pickLang(
            lang,
            'Landing overview & analytics philosophy',
            'Ringkasan beranda & filosofi analitik',
            'Ana sayfa özeti ve analitik felsefem'
          ),
          icon: <User className="w-4 h-4 text-teal-500" />
        },
        {
          pageId: 'education',
          href: '/education',
          label: pickLang(lang, 'Education', 'Pendidikan', 'Eğitim'),
          desc: pickLang(
            lang,
            'B.Sc. GPA 3.94 & executive tracks',
            'S.Kel. IPK 3.94 & program eksekutif',
            'Lisans 3.94 GNO ve yönetici programları'
          ),
          icon: <GraduationCap className="w-4 h-4 text-blue-500" />
        },
        {
          pageId: 'skills',
          href: '/skills',
          label: pickLang(lang, 'Skills', 'Keahlian', 'Yetenekler'),
          desc: 'Power BI, Python, SQL & Cloud',
          icon: <Cpu className="w-4 h-4 text-amber-500" />
        }
      ]
    },
    {
      id: 'portfolio',
      label: pickLang(lang, 'Portfolio', 'Portofolio', 'Portfolyo'),
      items: [
        {
          pageId: 'projects',
          href: '/projects',
          label: pickLang(lang, 'Projects', 'Proyek', 'Projeler'),
          desc: pickLang(
            lang,
            'BI dashboards & tech innovations',
            'Dashboard BI & inovasi teknologi',
            'BI panelleri ve teknoloji inovasyonları'
          ),
          icon: <Layers className="w-4 h-4 text-teal-500" />
        },
        {
          pageId: 'credentials',
          href: '/credentials',
          label: pickLang(lang, 'Credentials & Research', 'Sertifikasi & Riset', 'Sertifikalar ve Araştırmalar'),
          desc: pickLang(
            lang,
            'Credly badges & publications',
            'Lencana Credly & publikasi ilmiah',
            'Credly rozetleri ve bilimsel yayınlar'
          ),
          icon: <ShieldCheck className="w-4 h-4 text-blue-500" />
        },
        {
          pageId: 'awards',
          href: '/awards',
          label: pickLang(lang, 'Awards', 'Penghargaan', 'Ödüller'),
          desc: pickLang(
            lang,
            'National medals & distinctions',
            'Medali nasional & penghargaan',
            'Ulusal madalyalar ve dereceler'
          ),
          icon: <Trophy className="w-4 h-4 text-amber-500" />
        }
      ]
    },
    {
      id: 'career',
      label: pickLang(lang, 'Career', 'Karir', 'Kariyer'),
      items: [
        {
          pageId: 'experience',
          href: '/experience',
          label: pickLang(lang, 'Experience', 'Pengalaman', 'Deneyim'),
          desc: pickLang(
            lang,
            'Analyst roles, BRIN & MyEduSolve',
            'Analis data, BRIN & MyEduSolve',
            'Analist rolleri, BRIN ve MyEduSolve'
          ),
          icon: <Briefcase className="w-4 h-4 text-teal-500" />
        },
        {
          pageId: 'activities',
          href: '/activities',
          label: pickLang(lang, 'Activities', 'Aktivitas', 'Etkinlikler'),
          desc: pickLang(
            lang,
            'Leadership & mentorship highlights',
            'Kepemimpinan & pengajaran',
            'Liderlik ve mentorluk çalışmaları'
          ),
          icon: <Users className="w-4 h-4 text-emerald-500" />
        },
        {
          pageId: 'recommendations',
          href: '/recommendations',
          label: pickLang(lang, 'Recommendations', 'Rekomendasi', 'Tavsiyeler'),
          desc: pickLang(
            lang,
            'LinkedIn testimonials carousel',
            'Karosel testimoni LinkedIn',
            'LinkedIn referans görüşleri'
          ),
          icon: <Linkedin className="w-4 h-4 text-blue-500" />
        },
        {
          pageId: 'references',
          href: '/references',
          label: pickLang(lang, 'References', 'Referensi', 'Referanslar'),
          desc: pickLang(
            lang,
            'Verified industry & academic referees',
            'Referensi industri & akademisi',
            'Doğrulanmış sektör ve akademi referansları'
          ),
          icon: <Quote className="w-4 h-4 text-slate-500" />
        }
      ]
    }
  ];

  const handleMouseEnterGroup = (id: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setOpenDropdown(id);
  };

  const handleMouseLeaveGroup = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const handlePageSelect = (pageId: PageId, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(pageId);
  };

  const toggleMobileGroup = (groupId: string) => {
    setExpandedMobileGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId]
    }));
  };

  const handlePrintPortfolio = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    window.print();
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 shadow-md shadow-black/5 dark:shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="/"
          onClick={(e) => handlePageSelect('home', e)}
          className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 group min-w-0"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white p-0.5 flex items-center justify-center border border-slate-200 dark:border-slate-700/80 shadow-md shadow-teal-500/10 group-hover:scale-105 transition-transform overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/download_0f65db0a.jpg"
              alt={`${PERSONAL_INFO.name} Logo`}
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <span className="font-semibold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors hidden md:inline truncate max-w-[165px] xl:max-w-none">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Zone 2: Grouped Desktop Sub-Menus with Light Mode Segmented Surface Track (Visible lg+) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 p-1 rounded-2xl bg-slate-100/95 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800/80 shadow-xs text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <button
            type="button"
            onClick={(e) => handlePageSelect('home', e)}
            className={`px-3 py-1.5 rounded-xl text-sm transition-all cursor-pointer whitespace-nowrap border ${
              currentPage === 'home'
                ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 border-slate-200/90 dark:border-slate-700/80 shadow-xs font-semibold'
                : 'border-transparent hover:text-slate-950 dark:hover:text-teal-400 hover:bg-white/70 dark:hover:bg-slate-800/50'
            }`}
          >
            {pickLang(lang, 'Home', 'Beranda', 'Ana Sayfa')}
          </button>

          {navGroups.map((group) => {
            const isOpen = openDropdown === group.id;
            const isGroupActive = group.items.some((item) => item.pageId === currentPage);
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => handleMouseEnterGroup(group.id)}
                onMouseLeave={handleMouseLeaveGroup}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm transition-all cursor-pointer whitespace-nowrap border ${
                    isOpen || isGroupActive
                      ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 border-slate-200/90 dark:border-slate-700/80 shadow-xs font-semibold'
                      : 'border-transparent hover:text-slate-950 dark:hover:text-teal-400 hover:bg-white/70 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 text-teal-600 dark:text-teal-400'
                        : isGroupActive
                          ? 'text-teal-600 dark:text-teal-400'
                          : 'text-slate-400'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="absolute left-0 top-full mt-2 w-76 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/95 dark:border-slate-800 shadow-2xl shadow-slate-900/12 dark:shadow-black/50 overflow-hidden z-50"
                    >
                      {/* Group Sub-Header for Clear Section Identity */}
                      <div className="px-3.5 py-2 bg-slate-50/95 dark:bg-slate-950/75 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          {group.label} {pickLang(lang, 'Pages', 'Halaman', 'Sayfaları')}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                          {group.items.length}
                        </span>
                      </div>

                      <div className="p-1.5 divide-y divide-slate-100 dark:divide-slate-800/60">
                        {group.items.map((item) => {
                          const isItemActive = item.pageId === currentPage;
                          return (
                            <a
                              key={item.pageId}
                              href={item.href}
                              onClick={(e) => handlePageSelect(item.pageId, e)}
                              className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors group/item ${
                                isItemActive
                                  ? 'bg-teal-50/90 dark:bg-teal-950/35 text-teal-800 dark:text-teal-300'
                                  : 'hover:bg-slate-100/80 dark:hover:bg-slate-800/80'
                              }`}
                            >
                              <div
                                className={`p-2 rounded-lg border shrink-0 transition-colors ${
                                  isItemActive
                                    ? 'bg-white dark:bg-slate-900 border-teal-300 dark:border-teal-500/40 shadow-2xs'
                                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200/90 dark:border-slate-800 group-hover/item:bg-white dark:group-hover/item:bg-slate-900 group-hover/item:border-teal-400/50'
                                }`}
                              >
                                {item.icon}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`text-xs font-bold transition-colors ${
                                      isItemActive
                                        ? 'text-teal-700 dark:text-teal-300'
                                        : 'text-slate-900 dark:text-white group-hover/item:text-teal-700 dark:group-hover/item:text-teal-400'
                                    }`}
                                  >
                                    {item.label}
                                  </span>
                                  {isItemActive && (
                                    <span className="text-[10px] font-mono font-semibold text-teal-600 dark:text-teal-400">
                                      {pickLang(lang, 'Current', 'Aktif', 'Mevcut')}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

        </nav>

        {/* Zone 3: Responsive Utility & Recruiter Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Persistent Light/Dark Theme Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            onClick={toggleTheme}
            className="relative inline-flex items-center gap-1.5 p-1 rounded-xl border border-slate-300 dark:border-slate-800 hover:border-teal-500/60 bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 transition-all cursor-pointer shrink-0 shadow-sm"
            title={
              theme === 'dark'
                ? pickLang(
                    lang,
                    'Dark mode active (saved) — Click to switch to Light',
                    'Mode Gelap aktif (tersimpan) — Klik untuk beralih ke Terang',
                    'Karanlık mod aktif (kaydedildi) — Aydınlık moda geçmek için tıklayın'
                  )
                : pickLang(
                    lang,
                    'Light mode active (saved) — Click to switch to Dark',
                    'Mode Terang aktif (tersimpan) — Klik untuk beralih ke Gelap',
                    'Aydınlık mod aktif (kaydedildi) — Karanlık moda geçmek için tıklayın'
                  )
            }
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span
              className={`relative z-10 w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                theme === 'light'
                  ? 'text-amber-500'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {theme === 'light' && (
                <motion.span
                  layoutId="themeTogglePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-white shadow-sm -z-10"
                />
              )}
              <Sun className="w-3.5 h-3.5" />
            </span>
            <span
              className={`relative z-10 w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                theme === 'dark'
                  ? 'text-teal-400'
                  : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              {theme === 'dark' && (
                <motion.span
                  layoutId="themeTogglePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-slate-800 shadow-sm -z-10"
                />
              )}
              <Moon className="w-3.5 h-3.5" />
            </span>
            <span className="hidden xl:inline pr-1.5 text-[11px] font-semibold tracking-tight text-slate-700 dark:text-slate-200">
              {theme === 'dark'
                ? pickLang(lang, 'Dark', 'Gelap', 'Koyu')
                : pickLang(lang, 'Light', 'Terang', 'Açık')}
            </span>
          </button>

          {/* Language Switcher Dropdown */}
          <LanguageTracker currentLang={lang} onToggle={onToggleLang} onSelectLang={onSelectLang} />

          {/* Download Full Portfolio (Browser Print to PDF) Button */}
          <button
            type="button"
            onClick={handlePrintPortfolio}
            className="hidden md:flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700/80 hover:border-teal-500/60 bg-white dark:bg-slate-900/90 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-white transition-all shadow-sm whitespace-nowrap cursor-pointer group shrink-0"
            title={pickLang(
              lang,
              'Download Full Portfolio (Print / Save as PDF)',
              'Unduh Portofolio Lengkap (Cetak / Simpan sebagai PDF)',
              'Tam Portfolyoyu İndir (Yazdır / PDF Olarak Kaydet)'
            )}
          >
            <Printer className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform shrink-0" />
            <span className="xl:hidden">PDF</span>
            <span className="hidden xl:inline">
              {pickLang(lang, 'Download Full Portfolio', 'Unduh Portofolio PDF', 'Tam Portfolyoyu İndir')}
            </span>
          </button>

          {/* Direct Contact Button (Visible lg+ in header, in drawer below lg) */}
          <button
            type="button"
            onClick={(e) => handlePageSelect('contact', e)}
            className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm whitespace-nowrap cursor-pointer shrink-0 ${
              currentPage === 'contact'
                ? 'bg-teal-400 text-slate-950 ring-2 ring-teal-500/40'
                : 'bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-teal-500/20'
            }`}
            title={pickLang(lang, 'Go to Contact Page', 'Buka Halaman Kontak', 'İletişim Sayfasına Git')}
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span>{pickLang(lang, 'Contact', 'Kontak', 'İletişim')}</span>
          </button>

          {/* Mobile & Tablet Hamburger Button (< 1024px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer shrink-0 transition-colors"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-tablet-submenu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer with Collapsible Vertical Sub-Menus (< 1024px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-tablet-submenu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="lg:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-xl"
          >
            <div className="max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 space-y-3">
              {/* Collapsible Vertical Sub-Menu Accordions */}
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
                {navGroups.map((group) => {
                  const isExpanded = Boolean(expandedMobileGroups[group.id]);
                  return (
                    <div
                      key={group.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/50 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleMobileGroup(group.id)}
                        aria-expanded={isExpanded}
                        className="w-full px-4 py-3 flex items-center justify-between text-sm font-bold text-slate-900 dark:text-white cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <span>{group.label}</span>
                          <span className="text-[11px] font-mono font-normal text-slate-400">
                            ({group.items.length})
                          </span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-teal-500' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="px-2 pb-2 space-y-1 border-t border-slate-200/70 dark:border-slate-800/70 pt-1.5">
                          {group.items.map((item) => {
                            const isItemActive = item.pageId === currentPage;
                            return (
                              <a
                                key={item.pageId}
                                href={item.href}
                                onClick={(e) => handlePageSelect(item.pageId, e)}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                                  isItemActive
                                    ? 'bg-teal-50/90 dark:bg-teal-950/35 text-teal-800 dark:text-teal-300'
                                    : 'hover:bg-white dark:hover:bg-slate-800/80'
                                }`}
                              >
                                <div
                                  className={`p-1.5 rounded-lg border shrink-0 ${
                                    isItemActive
                                      ? 'bg-white dark:bg-slate-900 border-teal-300 dark:border-teal-500/40'
                                      : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                                  }`}
                                >
                                  {item.icon}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className={`text-xs font-semibold ${
                                        isItemActive
                                          ? 'text-teal-700 dark:text-teal-300'
                                          : 'text-slate-900 dark:text-slate-100'
                                      }`}
                                    >
                                      {item.label}
                                    </span>
                                    {isItemActive && (
                                      <span className="text-[10px] font-mono font-semibold text-teal-600 dark:text-teal-400">
                                        {pickLang(lang, 'Current', 'Aktif', 'Mevcut')}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                    {item.desc}
                                  </div>
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* Quick Document Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handlePrintPortfolio}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-teal-500/40 bg-teal-50/70 dark:bg-teal-950/30 text-teal-800 dark:text-teal-200 font-semibold text-xs shadow-sm cursor-pointer hover:border-teal-500 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>
                    {pickLang(lang, 'Download Full Portfolio (PDF)', 'Unduh Portofolio PDF', 'Tam Portfolyoyu İndir (PDF)')}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handlePageSelect('contact', e)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-sm cursor-pointer transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>{pickLang(lang, 'Contact', 'Kontak', 'İletişim')}</span>
                </button>
              </div>

              {/* Drawer Footer: Full LanguageTracker & Persistent Theme Switcher */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <LanguageTracker currentLang={lang} onToggle={onToggleLang} onSelectLang={onSelectLang} dropUp />

                <button
                  type="button"
                  role="switch"
                  aria-checked={theme === 'dark'}
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-2 p-1 pr-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer shadow-sm hover:border-teal-500/60 transition-colors"
                >
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                      theme === 'light' ? 'bg-white text-amber-500 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                  </span>
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                      theme === 'dark' ? 'bg-slate-800 text-teal-400 shadow-sm' : 'text-slate-400'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    {theme === 'dark'
                      ? pickLang(lang, 'Dark Mode', 'Mode Gelap', 'Karanlık Mod')
                      : pickLang(lang, 'Light Mode', 'Mode Terang', 'Aydınlık Mod')}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
