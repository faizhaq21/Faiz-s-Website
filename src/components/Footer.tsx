import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PageId } from '../lib/navigation';
import { pickLang } from '../lib/i18n';

interface FooterProps {
  lang: Language;
  currentPage?: PageId;
  onNavigate?: (page: PageId) => void;
}

const FOOTER_PAGES: Array<{ id: PageId; label: Record<Language, string> }> = [
  { id: 'home', label: { en: 'Home', id: 'Beranda', tr: 'Ana Sayfa' } },
  { id: 'projects', label: { en: 'Projects', id: 'Proyek', tr: 'Projeler' } },
  { id: 'credentials', label: { en: 'Credentials', id: 'Sertifikasi', tr: 'Sertifikalar' } },
  { id: 'experience', label: { en: 'Experience', id: 'Pengalaman', tr: 'Deneyim' } },
  { id: 'contact', label: { en: 'Contact', id: 'Kontak', tr: 'İletişim' } }
];

export const Footer: React.FC<FooterProps> = ({ lang, currentPage, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-100 dark:bg-slate-950 py-10 relative text-xs text-slate-600 dark:text-slate-400 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left: Brand & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <button
            type="button"
            onClick={() => onNavigate?.('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-lg bg-white p-0.5 border border-slate-200 dark:border-slate-700/80 shadow-sm overflow-hidden shrink-0">
              <img
                src="/assets/aistudio/download_0f65db0a.jpg"
                alt={`${PERSONAL_INFO.name} Logo`}
                className="w-full h-full object-contain rounded-md"
              />
            </div>
            <div className="font-bold text-slate-900 dark:text-white tracking-tight text-sm group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
              {PERSONAL_INFO.name}
            </div>
          </button>
          <span className="hidden sm:inline text-slate-400 dark:text-slate-700">·</span>
          <div>
            © {new Date().getFullYear()} Faiz Ni'matul Haq.{' '}
            {pickLang(lang, 'All rights reserved.', 'Hak cipta dilindungi.', 'Tüm hakları saklıdır.')}
          </div>
        </div>

        {/* Center: Page Links & External Profiles */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {onNavigate &&
            FOOTER_PAGES.map((page) => {
              const isActive = currentPage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => onNavigate(page.id)}
                  className={`cursor-pointer transition-colors ${
                    isActive
                      ? 'font-bold text-teal-600 dark:text-teal-400'
                      : 'hover:text-teal-600 dark:hover:text-teal-400'
                  }`}
                >
                  {page.label[lang]}
                </button>
              );
            })}
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.credly}
            target="_blank"
            rel="noreferrer"
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            Credly
          </a>
          <a
            href={PERSONAL_INFO.cvPath}
            download="CV_Faiz_Ni_matul_Haq.pdf"
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            {pickLang(lang, 'Download CV', 'Unduh CV', 'CV İndir')}
          </a>
        </div>

        {/* Right: Back to Top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-700 transition-all cursor-pointer shadow-sm shrink-0"
          title={pickLang(lang, 'Scroll to Top', 'Kembali ke Atas', 'Yukarı Çık')}
        >
          <span>{pickLang(lang, 'Back to top', 'Kembali ke atas', 'Yukarı çık')}</span>
          <ArrowUp className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
        </button>
      </div>
    </footer>
  );
};
