import React, { useState } from 'react';
import { Hash, Check } from 'lucide-react';

export interface HashHeadingProps {
  id: string;
  title: string;
  className?: string;
  size?: 'h2' | 'h3';
}

export const HashHeading: React.FC<HashHeadingProps> = ({
  id,
  title,
  className = 'text-[clamp(1.65rem,2.7vw,2.35rem)] leading-[1.15] font-extrabold tracking-tight text-slate-950 dark:text-white text-balance',
  size = 'h2'
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard.writeText(url);

    // Update hash in address bar without full reload
    if (window.history.pushState) {
      window.history.pushState(null, '', `#${id}`);
    } else {
      window.location.hash = id;
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const HeadingTag = size;

  return (
    <div className="group relative flex flex-col items-start">
      <div className="inline-flex items-center flex-wrap gap-2.5">
        <HeadingTag className={className}>
          <a
            href={`#${id}`}
            className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors inline-flex items-center gap-2"
          >
            <span>{title}</span>
          </a>
        </HeadingTag>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center p-1.5 rounded-lg text-slate-500 dark:text-slate-500 hover:text-teal-700 dark:hover:text-teal-400 bg-slate-100/90 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-teal-500/40 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer shadow-xs"
          title={copied ? 'Deep-link copied to clipboard!' : `Copy link to #${id}`}
          aria-label={`Copy deep-link to #${id}`}
        >
          {copied ? (
            <Check className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          ) : (
            <Hash className="w-4 h-4" />
          )}
        </button>

        {copied && (
          <span className="text-[11px] font-mono font-medium text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-400/10 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-500/20">
            Copied #{id}
          </span>
        )}
      </div>

      {/* Editorial Section Anchor Rule for clear Light & Dark sub-section separation */}
      <div className="mt-3 flex items-center gap-2" aria-hidden="true">
        <span className="w-10 h-[2.5px] rounded-sm bg-gradient-to-r from-teal-600 to-blue-600 dark:from-teal-400 dark:to-blue-400" />
        <span className="w-16 h-px bg-slate-300/90 dark:bg-slate-800" />
      </div>
    </div>
  );
};
