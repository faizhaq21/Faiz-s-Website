import React, { useState, useEffect } from 'react';
import { Search, Download, Mail, ArrowUp, Home, Zap } from 'lucide-react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/homeData';
import { PageId } from '../lib/navigation';
import { pickLang } from '../lib/i18n';
import { InfoTooltip } from './ui/Tooltip';

interface QuickNavigationProps {
  lang: Language;
  currentPage?: PageId;
  onNavigate?: (page: PageId) => void;
  onOpenSearch: () => void;
  onOpenContact: () => void;
  onOpenRecruiter?: () => void;
}

export const QuickNavigation: React.FC<QuickNavigationProps> = ({
  lang,
  currentPage = 'home',
  onNavigate,
  onOpenSearch,
  onOpenContact,
  onOpenRecruiter
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 240);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Quick Actions"
      className="no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 max-w-[calc(100vw-2rem)] flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-xl shadow-black/10 dark:shadow-black/40 text-xs text-slate-700 dark:text-slate-300 transition-colors"
    >
      {/* Home Jump Button (when on sub-pages) */}
      {onNavigate && currentPage !== 'home' && (
        <InfoTooltip content={pickLang(lang, 'Back to Home Overview', 'Kembali ke Beranda Utama', 'Ana Sayfa Özetine Dön')} side="top">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-teal-500 hover:text-slate-950 font-semibold transition-all cursor-pointer"
            aria-label={pickLang(lang, 'Back to Home', 'Kembali ke Beranda', 'Ana Sayfaya Dön')}
          >
            <Home className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span className="hidden sm:inline">{pickLang(lang, 'Home', 'Beranda', 'Ana Sayfa')}</span>
          </button>
        </InfoTooltip>
      )}

      {/* Recruiter Fast-Track Button */}
      {onOpenRecruiter && (
        <InfoTooltip
          content={pickLang(
            lang,
            'Open 60-Second Executive Snapshot (Shortcut: R)',
            'Buka Ringkasan Cepat Perekrut 60 Detik (Pintasan: R)',
            '60 Saniyelik Yönetici Özetini Aç (Kısayol: R)'
          )}
          side="top"
        >
          <button
            type="button"
            onClick={onOpenRecruiter}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-teal-500/20 to-blue-500/20 hover:from-teal-500 hover:to-teal-400 text-teal-700 dark:text-teal-300 hover:text-slate-950 font-bold transition-all cursor-pointer border border-teal-500/30"
            aria-label={pickLang(
              lang,
              'Open Recruiter 60-Second Snapshot',
              'Buka Ringkasan Cepat Perekrut',
              '60 Saniyelik İşe Alım Özeti'
            )}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{pickLang(lang, 'Recruiter', 'Perekrut', 'İşe Alım')}</span>
          </button>
        </InfoTooltip>
      )}

      {/* Quick Search */}
      <InfoTooltip
        content={pickLang(
          lang,
          'Open Spotlight Search across projects & skills (Ctrl+K)',
          'Buka Pencarian Cepat proyek & keahlian (Ctrl+K)',
          'Projeler ve yetenekler için Hızlı Arama (Ctrl+K)'
        )}
        side="top"
      >
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-teal-500 hover:text-slate-950 font-semibold transition-all cursor-pointer"
          aria-label={pickLang(
            lang,
            'Open Spotlight Search (Ctrl+K)',
            'Buka Pencarian Cepat (Ctrl+K)',
            'Hızlı Arama Aç (Ctrl+K)'
          )}
        >
          <Search className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          <span className="hidden sm:inline">{pickLang(lang, 'Quick Find', 'Cari', 'Hızlı Ara')}</span>
        </button>
      </InfoTooltip>

      {/* Direct CV Download */}
      <InfoTooltip
        content={pickLang(
          lang,
          'Download verified PDF Resume (CV)',
          'Unduh Resume PDF terverifikasi (CV)',
          'Doğrulanmış PDF Özgeçmişi İndir (CV)'
        )}
        side="top"
      >
        <a
          href={PERSONAL_INFO.cvPath}
          download="CV_Faiz_Ni_matul_Haq.pdf"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-all"
          aria-label={pickLang(lang, 'Download Resume (CV)', 'Unduh Resume (CV)', 'Özgeçmişi İndir (CV)')}
        >
          <Download className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          <span className="hidden md:inline">CV</span>
        </a>
      </InfoTooltip>

      {/* Contact Trigger */}
      <InfoTooltip
        content={pickLang(
          lang,
          'Send a direct inquiry or schedule a call',
          'Kirim pesan langsung atau jadwalkan diskusi',
          'Doğrudan mesaj gönderin veya görüşme planlayın'
        )}
        side="top"
      >
        <button
          type="button"
          onClick={onOpenContact}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-500/10 hover:bg-teal-500 text-teal-700 dark:text-teal-300 hover:text-slate-950 font-semibold transition-all cursor-pointer border border-teal-500/20"
          aria-label={pickLang(lang, 'Get in touch', 'Hubungi saya', 'İletişime geç')}
        >
          <Mail className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{pickLang(lang, 'Contact', 'Kontak', 'İletişim')}</span>
        </button>
      </InfoTooltip>

      {/* Back to top */}
      <InfoTooltip content={pickLang(lang, 'Scroll smoothly back to top', 'Gulir ke bagian paling atas', 'Sayfa başına dön')} side="top">
        <button
          type="button"
          onClick={scrollToTop}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-all cursor-pointer"
          aria-label={pickLang(lang, 'Scroll to Top', 'Kembali ke Atas', 'Yukarı Çık')}
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </InfoTooltip>
    </aside>
  );
};
