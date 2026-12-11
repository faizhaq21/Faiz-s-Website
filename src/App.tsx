/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { motion, MotionConfig, AnimatePresence, LayoutGroup } from 'motion/react';
import { Language } from './types/portfolio';
import { ThemeProvider } from './context/ThemeContext';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { FeaturedProjectsSpotlight } from './components/FeaturedProjectsSpotlight';
import { HomeClosingBanner } from './components/HomeClosingBanner';
import { Footer } from './components/Footer';
import { QuickNavigation } from './components/QuickNavigation';
import { PageBreadcrumbBar, PageFooterNavigator } from './components/PageNavigator';
import { PageSkeleton } from './components/ui/PageSkeleton';
import { CapabilityRibbon } from './components/ui/CapabilityRibbon';
import { TooltipProvider } from './components/ui/Tooltip';
import {
  PORTFOLIO_PAGES,
  PageId,
  getPageMeta,
  getProjectPath,
  resolvePageFromLocation,
  resolveProjectIdFromLocation
} from './lib/navigation';
import { PERSONAL_INFO } from './data/homeData';
import { PROJECTS } from './data/portfolioData';
import { pickLang } from './lib/i18n';
import { syncDocumentSeo } from './lib/seo';
import { PAGE_FADE_SLIDE_VARIANTS, PREMIUM_EASE } from './lib/motion';
import { lazyNamed, createChunkPrefetcher } from './lib/lazyLoad';

type SubPageId = Exclude<PageId, 'home'>;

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
} as const;

const MODAL_LOADERS = {
  spotlightSearch: () => import('./components/SpotlightSearch'),
  pdfViewer: () => import('./components/ui/PdfViewerModal'),
  recruiterQuickView: () => import('./components/RecruiterQuickViewModal'),
  projectModal: () => import('./components/ProjectModal')
} as const;

const pagePrefetcher = createChunkPrefetcher(PAGE_LOADERS);
const modalPrefetcher = createChunkPrefetcher(MODAL_LOADERS);

// Named-export lazy-loaded dedicated page components
const Education = lazyNamed(PAGE_LOADERS.education, 'Education');
const Skills = lazyNamed(PAGE_LOADERS.skills, 'Skills');
const Projects = lazyNamed(PAGE_LOADERS.projects, 'Projects');
const CredentialsAndResearch = lazyNamed(PAGE_LOADERS.credentials, 'CredentialsAndResearch');
const Awards = lazyNamed(PAGE_LOADERS.awards, 'Awards');
const Experience = lazyNamed(PAGE_LOADERS.experience, 'Experience');
const Activities = lazyNamed(PAGE_LOADERS.activities, 'Activities');
const Recommendations = lazyNamed(PAGE_LOADERS.recommendations, 'Recommendations');
const References = lazyNamed(PAGE_LOADERS.references, 'References');
const Contact = lazyNamed(PAGE_LOADERS.contact, 'Contact');

// Named-export lazy-loaded overlays kept out of the initial home bundle
const SpotlightSearch = lazyNamed(MODAL_LOADERS.spotlightSearch, 'SpotlightSearch');
const PdfViewerModal = lazyNamed(MODAL_LOADERS.pdfViewer, 'PdfViewerModal');
const RecruiterQuickViewModal = lazyNamed(MODAL_LOADERS.recruiterQuickView, 'RecruiterQuickViewModal');
const ProjectModal = lazyNamed(MODAL_LOADERS.projectModal, 'ProjectModal');

interface DedicatedPageShellProps {
  pageId: SubPageId;
  lang: Language;
  children: React.ReactNode;
}

const DedicatedPageShell: React.FC<DedicatedPageShellProps> = ({ pageId, lang, children }) => (
  <Suspense fallback={<PageSkeleton pageId={pageId} lang={lang} />}>
    <motion.div
      key={`content-${pageId}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: PREMIUM_EASE }}
    >
      {children}
    </motion.div>
  </Suspense>
);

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

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() =>
    typeof window !== 'undefined'
      ? resolveProjectIdFromLocation(window.location.pathname, window.location.hash, window.location.search)
      : null
  );

  const [homeSelectedProjectId, setHomeSelectedProjectId] = useState<string | null>(null);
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

  // Dynamically update document title, description, canonical URL, OpenGraph, Twitter Cards & Schema.org JSON-LD per section & project item page
  useEffect(() => {
    syncDocumentSeo({
      currentPage,
      selectedProjectId,
      lang
    });
  }, [currentPage, selectedProjectId, lang]);

  // Support browser back/forward and legacy hash navigation (including /projects/:projectId deep-links)
  useEffect(() => {
    const syncFromLocation = () => {
      const resolvedPage = resolvePageFromLocation(window.location.pathname, window.location.hash);
      const resolvedProject = resolveProjectIdFromLocation(
        window.location.pathname,
        window.location.hash,
        window.location.search
      );
      setSelectedProjectId(resolvedProject);
      setHomeSelectedProjectId(null);
      setPageState((prev) => {
        if (prev.page === resolvedPage) return prev;
        const prevIdx = PORTFOLIO_PAGES.findIndex((p) => p.id === prev.page);
        const nextIdx = PORTFOLIO_PAGES.findIndex((p) => p.id === resolvedPage);
        return {
          page: resolvedPage,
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

  const prefetchPage = useCallback((pageId: PageId) => {
    if (pageId !== 'home') {
      pagePrefetcher.prefetch(pageId);
    }
  }, []);

  const navigateToPage = useCallback(
    (pageId: PageId) => {
      prefetchPage(pageId);
      setSelectedProjectId(null);
      setHomeSelectedProjectId(null);
      const meta = getPageMeta(pageId);
      if (typeof window !== 'undefined') {
        if (window.location.pathname !== meta.path || window.location.hash || window.location.search) {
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
    },
    [prefetchPage]
  );

  const navigateToProject = useCallback(
    (projectId: string | null) => {
      prefetchPage('projects');
      setSelectedProjectId(projectId);
      const targetPath = projectId ? getProjectPath(projectId) : getPageMeta('projects').path;
      if (typeof window !== 'undefined') {
        if (window.location.pathname !== targetPath || window.location.hash || window.location.search) {
          window.history.pushState({ pageId: 'projects', projectId }, '', targetPath);
        }
      }
      if (projectId) {
        setPageState((prev) => {
          if (prev.page === 'projects') return prev;
          const prevIdx = PORTFOLIO_PAGES.findIndex((p) => p.id === prev.page);
          const nextIdx = PORTFOLIO_PAGES.findIndex((p) => p.id === 'projects');
          return {
            page: 'projects',
            direction: nextIdx >= prevIdx ? 1 : -1
          };
        });
      }
    },
    [prefetchPage]
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'id' : prev === 'id' ? 'tr' : 'en'));
  }, []);

  const handleOpenContact = useCallback(() => {
    navigateToPage('contact');
  }, [navigateToPage]);

  const handleOpenSearch = useCallback(() => {
    modalPrefetcher.prefetch('spotlightSearch');
    setSearchOpen(true);
  }, []);

  const handleOpenRecruiter = useCallback(() => {
    modalPrefetcher.prefetch('recruiterQuickView');
    setRecruiterOpen(true);
  }, []);

  const handleOpenHomeProject = useCallback((projectId: string) => {
    modalPrefetcher.prefetch('projectModal');
    setHomeSelectedProjectId(projectId);
  }, []);

  const handleOpenPdf = useCallback((url: string, title: string, subtitle?: string) => {
    modalPrefetcher.prefetch('pdfViewer');
    setPdfModal({
      isOpen: true,
      url,
      title,
      subtitle
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        modalPrefetcher.prefetch('spotlightSearch');
        setSearchOpen((prev) => !prev);
      } else if (!isInput && (e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        modalPrefetcher.prefetch('recruiterQuickView');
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
            <Projects
              lang={lang}
              selectedProjectId={selectedProjectId}
              onSelectProjectId={navigateToProject}
            />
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
        <TooltipProvider delayDuration={220} skipDelayDuration={120}>
          <div className="min-h-screen overflow-x-clip bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-teal-500 selection:text-slate-950 font-sans relative transition-colors duration-300">
          {/* 1. Thin Animated Scroll Progress Bar at very top of viewport */}
          <ScrollProgressBar />

          {/* 2. Top Navigation Bar */}
          <Navbar
            lang={lang}
            currentPage={currentPage}
            onNavigate={navigateToPage}
            onPrefetchPage={prefetchPage}
            onToggleLang={toggleLang}
            onSelectLang={setLang}
            onOpenContact={handleOpenContact}
            onOpenPdf={handleOpenPdf}
          />

          {/* 3. Multi-Page Portfolio Content */}
          <main className="flex-1">
            {/* Print-Only PDF Header & Table of Contents */}
            <div className="print-toc">
              <div className="print-toc-identity">
                <span className="print-toc-name">{PERSONAL_INFO.name}</span>
                <span className="print-toc-contact">
                  {PERSONAL_INFO.email} · {PERSONAL_INFO.university} (GPA {PERSONAL_INFO.gpa})
                </span>
              </div>
              <div className="print-toc-header">
                <h2 className="print-toc-title">
                  {pickLang(lang, 'Table of Contents', 'Daftar Isi', 'İçindekiler')}
                </h2>
                <span className="print-toc-active-note">
                  {pickLang(
                    lang,
                    `Current View: ${getPageMeta(currentPage).label.en}`,
                    `Halaman Aktif: ${getPageMeta(currentPage).label.id}`,
                    `Geçerli Bölüm: ${getPageMeta(currentPage).label.tr}`
                  )}
                </span>
              </div>
              <ol className="print-toc-grid">
                {PORTFOLIO_PAGES.map((page) => (
                  <li
                    key={page.id}
                    className="print-toc-item"
                    data-active={page.id === currentPage ? 'true' : 'false'}
                  >
                    <span className="print-toc-item-label">
                      <span className="print-toc-item-num">{page.sectionNumber}</span>
                      <span>{page.label[lang]}</span>
                    </span>
                    <span className="print-toc-item-stat">{page.highlightStat[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>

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
                        onOpenRecruiter={handleOpenRecruiter}
                        onNavigate={navigateToPage}
                      />
                    </div>

                    {/* Subtle Architectural Capability Marquee Divider */}
                    <CapabilityRibbon lang={lang} />

                    {/* Simplified About Me + Interactive Section Directory */}
                    <div className="bg-slate-100/75 dark:bg-slate-900/25 border-b border-slate-200/80 dark:border-slate-800/40">
                      <About
                        lang={lang}
                        onNavigate={navigateToPage}
                        onPrefetchPage={prefetchPage}
                      />
                    </div>

                    {/* Featured Projects Spotlight (Top 3 Flagship Case Studies) */}
                    <FeaturedProjectsSpotlight
                      lang={lang}
                      onOpenProject={handleOpenHomeProject}
                      onNavigate={navigateToPage}
                      onPrefetchPage={prefetchPage}
                    />

                    {/* Closing Conversion Banner */}
                    <HomeClosingBanner
                      lang={lang}
                      onOpenContact={handleOpenContact}
                      onOpenRecruiter={handleOpenRecruiter}
                      onPrefetchPage={prefetchPage}
                    />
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
                        onPrefetchPage={prefetchPage}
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
                            onPrefetchPage={prefetchPage}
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
          <Footer
            lang={lang}
            onNavigate={navigateToPage}
          />

          {/* 5. Spotlight Search & Recruiter Shortcuts Modal (Cmd+K) */}
          {searchOpen && (
            <Suspense fallback={null}>
              <SpotlightSearch
                isOpen={searchOpen}
                onClose={() => setSearchOpen(false)}
                lang={lang}
                onOpenRecruiter={handleOpenRecruiter}
                onNavigate={navigateToPage}
                onSelectProject={navigateToProject}
              />
            </Suspense>
          )}

          {/* 6. Floating Quick Navigation Widget */}
          <QuickNavigation
            lang={lang}
            currentPage={currentPage}
            onNavigate={navigateToPage}
            onOpenSearch={handleOpenSearch}
            onOpenContact={handleOpenContact}
            onOpenRecruiter={handleOpenRecruiter}
          />

          {/* 7. Reusable PDF Document Modal Viewer */}
          {pdfModal.isOpen && (
            <Suspense fallback={null}>
              <PdfViewerModal
                isOpen={pdfModal.isOpen}
                onClose={() => setPdfModal((prev) => ({ ...prev, isOpen: false }))}
                pdfUrl={pdfModal.url}
                title={pdfModal.title}
                subtitle={pdfModal.subtitle}
                lang={lang}
              />
            </Suspense>
          )}

          {/* 8. Recruiter Fast-Track 60-Second Executive Summary Modal (Press R) */}
          {recruiterOpen && (
            <Suspense fallback={null}>
              <RecruiterQuickViewModal
                isOpen={recruiterOpen}
                onClose={() => setRecruiterOpen(false)}
                lang={lang}
                onOpenPdf={handleOpenPdf}
                onNavigate={navigateToPage}
              />
            </Suspense>
          )}

          {/* 9. Home Spotlight Case Study Modal */}
          {homeSelectedProjectId && (
            <Suspense fallback={null}>
              <ProjectModal
                project={PROJECTS.find((p) => p.id === homeSelectedProjectId) ?? null}
                lang={lang}
                onClose={() => setHomeSelectedProjectId(null)}
              />
            </Suspense>
          )}
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
