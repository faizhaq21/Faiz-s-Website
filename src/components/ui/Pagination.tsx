import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../../types/portfolio';
import { pickLang } from '../../lib/i18n';
import { InfoTooltip } from './Tooltip';

export const DEFAULT_ITEMS_PER_PAGE = 10;

const DEFAULT_ITEM_NAME = { en: 'items', id: 'item', tr: 'öğe' };

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  itemsPerPage?: number;
  itemName?: {
    en: string;
    id: string;
    tr: string;
  };
  lang?: Language;
}

export const Pagination: React.FC<PaginationProps> = React.memo(({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage = DEFAULT_ITEMS_PER_PAGE,
  itemName = DEFAULT_ITEM_NAME,
  lang = 'en'
}) => {
  const pages = useMemo(() => {
    const result: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
      result.push(i);
    }
    return result;
  }, [totalPages]);

  if (totalItems === 0 || totalPages <= 1) return null;

  const startIdx = (currentPage - 1) * itemsPerPage + 1;
  const endIdx = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="no-print mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Item range & page status */}
      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono flex flex-wrap items-center gap-2">
        <span>
          {pickLang(
            lang,
            `Showing ${startIdx}–${endIdx} of ${totalItems} ${itemName.en}`,
            `Menampilkan ${startIdx}–${endIdx} dari ${totalItems} ${itemName.id}`,
            `${totalItems} ${itemName.tr} içinden ${startIdx}–${endIdx} gösteriliyor`
          )}
        </span>
        <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
        <span className="text-slate-600 dark:text-slate-300 font-semibold">
          {pickLang(
            lang,
            `Page ${currentPage} of ${totalPages}`,
            `Halaman ${currentPage} dari ${totalPages}`,
            `Sayfa ${currentPage} / ${totalPages}`
          )}
        </span>
      </div>

      {/* Page navigation controls */}
      <div
        role="navigation"
        aria-label={pickLang(lang, 'Pagination', 'Navigasi halaman', 'Sayfa gezinme')}
        className="flex items-center gap-1.5 p-1.5 sm:p-1 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl shadow-xs"
      >
        {/* Previous Button */}
        <InfoTooltip content={pickLang(lang, 'Previous page', 'Halaman sebelumnya', 'Önceki sayfa')}>
          <span className="inline-flex">
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="p-3 sm:p-2 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center justify-center"
              aria-label={pickLang(lang, 'Previous page', 'Halaman sebelumnya', 'Önceki sayfa')}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </span>
        </InfoTooltip>

        {/* Numbered Page Buttons */}
        {pages.map((pageNum) => {
          const isActive = pageNum === currentPage;
          return (
            <button
              key={pageNum}
              type="button"
              onClick={() => onPageChange(pageNum)}
              className={`min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:w-8 sm:h-8 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer flex items-center justify-center ${
                isActive
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-sm shadow-teal-500/20'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
              }`}
              aria-label={pickLang(lang, `Go to page ${pageNum}`, `Ke halaman ${pageNum}`, `${pageNum}. sayfaya git`)}
              aria-current={isActive ? 'page' : undefined}
            >
              {pageNum}
            </button>
          );
        })}

        {/* Next Button */}
        <InfoTooltip content={pickLang(lang, 'Next page', 'Halaman berikutnya', 'Sonraki sayfa')}>
          <span className="inline-flex">
            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="p-3 sm:p-2 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center justify-center"
              aria-label={pickLang(lang, 'Next page', 'Halaman berikutnya', 'Sonraki sayfa')}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </span>
        </InfoTooltip>
      </div>
    </div>
  );
});

Pagination.displayName = 'Pagination';
