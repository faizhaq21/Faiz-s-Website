/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { motion, MotionConfig, AnimatePresence, LayoutGroup } from 'motion/react';
import { Language } from './types/portfolio';
import { ThemeProvider } from './context/ThemeContext';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { SpotlightSearch } from './components/SpotlightSearch';
import { QuickNavigation } from './components/QuickNavigation';
import { PdfViewerModal } from './components/ui/PdfViewerModal';
import { RecruiterQuickViewModal } from './components/RecruiterQuickViewModal';
import { PageBreadcrumbBar, PageFooterNavigator } from './components/PageNavigator';
import { PageSkeleton } from './components/ui/PageSkeleton';
import { PORTFOLIO_PAGES, PageId, getPageMeta, resolvePageFromLocation } from './lib/navigation';
import { PAGE_FADE_SLIDE_VARIANTS, PREMIUM_EASE } from './lib/motion';

const PAGE_LOADERS = {
  education: () => import('./components/Education'),
  skills: () => import('./components/Skills'),
  projects: () => import('./components/Projects'),
  credentials: () => import('./components/CredentialsAndResearch'),
  awards: () => import('./components/Awards'),
  experience: () => import('./components/Experience'),
  activities: () => import('./components/Activities'),
  recommendations: () => import('./components/Recommendations'),
  references: () => import('./components/References'),
  contact: () => import('./components/Contact')
};

const Education = lazy(() => PAGE_LOADERS.education().then((m) => ({ default: m.Education })));
const Skills = lazy(() => PAGE_LOADERS.skills().then((m) => ({ default: m.Skills })));
const Projects = lazy(() => PAGE_LOADERS.projects().then((m) => ({ default: m.Projects })));
const CredentialsAndResearch = lazy(() =>
  PAGE_LOADERS.credentials().then((m) => ({ default: m.CredentialsAndResearch }))
);
const Awards = lazy(() => PAGE_LOADERS.awards().then((m) => ({ default: m.Awards })));
const Experience = lazy(() => PAGE_LOADERS.experience().then((m) => ({ default: m.Experience })));
const Activities = lazy(() => PAGE_LOADERS.activities().then((m) => ({ default: m.Activities })));
const Recommendations = lazy(() =>
  PAGE_LOADERS.recommendations().then((m) => ({ default: m.Recommendations }))
);
const References = lazy(() => PAGE_LOADERS.references().then((m) => ({ default: m.References })));
const Contact = lazy(() => PAGE_LOADERS.contact().then((m) => ({ default: m.Contact })));

interface DedicatedPageShellProps {
  pageId: Exclude<PageId, 'home'>;
  lang: Language;
  children: React.ReactNode;
}

const DedicatedPageShell: React.FC<DedicatedPageShellProps> = ({ pageId, lang, children }) => {
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    setIsInitializing(true);
    // Warm up the lazy module chunk immediately while skeleton is shown
    PAGE_LOADERS[pageId]?.();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(() => {
      setIsInitializing(false);
    }, prefersReducedMotion ? 100 : 250);

    return () => window.clearTimeout(timer);
  }, [pageId]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {isInitializing ? (
        <motion.div
          key={`skeleton-${pageId}`}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14, ease: 'easeOut' }}
        >
          <PageSkeleton pageId={pageId} lang={lang} />
        </motion.div>
      ) : (
        <motion.div
          key={`content-${pageId}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: PREMIUM_EASE }}
        >
          <Suspense fallback={<PageSkeleton pageId={pageId} lang={lang} />}>{children}</Suspense>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  // Read persistent language preference from localStorage on initialization
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('faiz_portfolio_lang') as Language;
      if (saved === 'en' || saved === 'id' || saved === 'tr') return saved;
    }
    return 'en';
  });

  const [{ page: currentPage, direction: pageDirection }, setPageState] = useState<{
    page: PageId;
    direction: number;
  }>(() => ({
    page:
      typeof window !== 'undefined'
        ? resolvePageFromLocation(window.location.pathname, window.location.hash)
        : 'home',
    direction: 1
  }));

  const [searchOpen, setSearchOpen] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [pdfModal, setPdfModal] = useState<{
    isOpen: boolean;
    url: string;
    title: string;
    subtitle?: string;
  }>({
    isOpen: false,
    url: '',
    title: '',
    subtitle: ''
  });

  // Sync language state to localStorage and documentElement on change
  useEffect(() => {
    localStorage.setItem('faiz_portfolio_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // Keep browser document title aligned with active portfolio page
  useEffect(() => {
    const meta = getPageMeta(currentPage);
    document.title =
      currentPage === 'home'
        ? lang === 'tr'
          ? "Faiz Ni'matul Haq — Veri Analisti Portfolyosu"
          : lang === 'id'
            ? "Faiz Ni'matul Haq — Portofolio Data Analyst"
            : "Faiz Ni'matul Haq — Data Analyst Portfolio"
        : `${meta.label[lang]} — Faiz Ni'matul Haq`;
  }, [currentPage, lang]);

  // Support browser back/forward and legacy hash navigation
  useEffect(() => {
    const syncFromLocation = () => {
      const resolved = resolvePageFromLocation(window.location.pathname, window.location.hash);
      setPageState((prev) => {
        if (prev.page === resolved) return prev;
        const prevIdx = PORTFOLIO_PAGES.findIndex((p) => p.id === prev.page);
        const nextIdx = PORTFOLIO_PAGES.findIndex((p) => p.id === resolved);
        return {
          page: resolved,
          direction: nextIdx >= prevIdx ? 1 : -1
        };
      });
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigateToPage = useCallback((pageId: PageId) => {
    if (pageId !== 'home') {
      PAGE_LOADERS[pageId]?.();
    }
    const meta = getPageMeta(pageId);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== meta.path || window.location.hash) {
        window.history.pushState({ pageId }, '', meta.path);
      }
    }
    setPageState((prev) => {
      if (prev.page === pageId) {
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return prev;
      }
      const prevIdx = PORTFOLIO_PAGES.findIndex((p) => p.id === prev.page);
      const nextIdx = PORTFOLIO_PAGES.findIndex((p) => p.id === pageId);
      return {
        page: pageId,
        direction: nextIdx >= prevIdx ? 1 : -1
      };
    });
  }, []);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'id' : prev === 'id' ? 'tr' : 'en'));
  };

  const handleOpenContact = useCallback(() => {
    navigateToPage('contact');
  }, [navigateToPage]);

  const handleOpenPdf = (url: string, title: string, subtitle?: string) => {
    setPdfModal({
      isOpen: true,
      url,
      title,
      subtitle
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (!isInput && (e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setRecruiterOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderDedicatedSection = () => {
    switch (currentPage) {
      case 'education':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <Education lang={lang} onOpenPdf={handleOpenPdf} />
          </div>
        );
      case 'skills':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <Skills lang={lang} onNavigate={navigateToPage} />
          </div>
        );
      case 'projects':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <Projects lang={lang} />
          </div>
        );
      case 'credentials':
        return (
          <div className="bg-white dark:bg-slate-950 [&>div>section]:pt-10 [&>div>section]:lg:pt-12 [&>div>section]:pb-10 [&>div>section]:lg:pb-14">
            <CredentialsAndResearch lang={lang} onOpenPdf={handleOpenPdf} />
          </div>
        );
      case 'awards':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <Awards lang={lang} onOpenPdf={handleOpenPdf} onNavigate={navigateToPage} />
          </div>
        );
      case 'experience':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <Experience lang={lang} />
          </div>
        );
      case 'activities':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <Activities lang={lang} />
          </div>
        );
      case 'recommendations':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <Recommendations lang={lang} />
          </div>
        );
      case 'references':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <References lang={lang} onOpenContact={handleOpenContact} />
          </div>
        );
      case 'contact':
        return (
          <div className="bg-white dark:bg-slate-950 [&>section]:pt-8 [&>section]:lg:pt-10 [&>section]:pb-10 [&>section]:lg:pb-14">
            <Contact lang={lang} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="min-h-screen overflow-x-clip bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-teal-500 selection:text-slate-950 font-sans relative transition-colors duration-300">
          {/* 1. Thin Animated Scroll Progress Bar at very top of viewport */}
          <ScrollProgressBar />

          {/* 2. Top Navigation Bar */}
          <Navbar
            lang={lang}
            currentPage={currentPage}
            onNavigate={navigateToPage}
            onToggleLang={toggleLang}
            onSelectLang={setLang}
            onOpenContact={handleOpenContact}
            onOpenPdf={handleOpenPdf}
          />

          {/* 3. Multi-Page Portfolio Content */}
          <main className="flex-1">
            <LayoutGroup>
              <AnimatePresence
                mode="wait"
                initial={false}
                custom={pageDirection}
                onExitComplete={() => {
                  if (typeof window !== 'undefined') {
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }
                }}
              >
                {currentPage === 'home' ? (
                  <motion.div
                    key="home"
                    custom={pageDirection}
                    variants={PAGE_FADE_SLIDE_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="will-change-transform"
                  >
                    {/* Hero Section (Light: Crisp White Canvas) */}
                    <div className="bg-white dark:bg-slate-950">
                      <Hero
                        lang={lang}
                        onOpenContact={handleOpenContact}
                        onOpenRecruiter={() => setRecruiterOpen(true)}
                        onNavigate={navigateToPage}
                      />
                    </div>

                    {/* Simplified About Me + Interactive Section Directory */}
                    <div className="bg-slate-100/75 dark:bg-slate-900/25 border-y border-slate-200/80 dark:border-slate-800/40">
                      <About lang={lang} onNavigate={navigateToPage} />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="subpage-layout"
                    custom={pageDirection}
                    variants={PAGE_FADE_SLIDE_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="will-change-transform"
                  >
                    {/* Top Profile Header, Breadcrumb & Horizontal Quick-Jump Bar */}
                    <div className="bg-slate-100/70 dark:bg-slate-900/30 border-b border-slate-200/80 dark:border-slate-800/60">
                      <PageBreadcrumbBar
                        currentPage={currentPage}
                        lang={lang}
                        onNavigate={navigateToPage}
                      />
                    </div>

                    {/* Dedicated Sub-page Fade-Slide Transition + Skeleton Loading */}
                    <AnimatePresence
                      mode="wait"
                      initial={false}
                      custom={pageDirection}
                      onExitComplete={() => {
                        if (typeof window !== 'undefined') {
                          window.scrollTo({ top: 0, behavior: 'auto' });
                        }
                      }}
                    >
                      <motion.div
                        key={currentPage}
                        custom={pageDirection}
                        variants={PAGE_FADE_SLIDE_VARIANTS}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="will-change-transform"
                      >
                        {/* Active Dedicated Section Page */}
                        <DedicatedPageShell pageId={currentPage} lang={lang}>
                          {renderDedicatedSection()}
                        </DedicatedPageShell>

                        {/* Bottom Prev/Next Stepper & Page Directory */}
                        <div className="bg-slate-50 dark:bg-slate-950">
                          <PageFooterNavigator
                            currentPage={currentPage}
                            lang={lang}
                            onNavigate={navigateToPage}
                          />
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </LayoutGroup>
          </main>

          {/* 4. Footer */}
          <Footer lang={lang} currentPage={currentPage} onNavigate={navigateToPage} />

          {/* 5. Spotlight Search & Recruiter Shortcuts Modal (Cmd+K) */}
          <SpotlightSearch
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            lang={lang}
            onOpenRecruiter={() => setRecruiterOpen(true)}
            onNavigate={navigateToPage}
          />

          {/* 6. Floating Quick Navigation Widget */}
          <QuickNavigation
            lang={lang}
            currentPage={currentPage}
            onNavigate={navigateToPage}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenContact={handleOpenContact}
            onOpenRecruiter={() => setRecruiterOpen(true)}
          />

          {/* 7. Reusable PDF Document Modal Viewer */}
          <PdfViewerModal
            isOpen={pdfModal.isOpen}
            onClose={() => setPdfModal((prev) => ({ ...prev, isOpen: false }))}
            pdfUrl={pdfModal.url}
            title={pdfModal.title}
            subtitle={pdfModal.subtitle}
            lang={lang}
          />

          {/* 8. Recruiter Fast-Track 60-Second Executive Summary Modal (Press R) */}
          <RecruiterQuickViewModal
            isOpen={recruiterOpen}
            onClose={() => setRecruiterOpen(false)}
            lang={lang}
            onOpenPdf={handleOpenPdf}
            onNavigate={navigateToPage}
          />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
