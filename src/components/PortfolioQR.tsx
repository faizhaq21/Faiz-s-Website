import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { QrCode, Smartphone, Copy, Check, Download, ExternalLink, ScanLine } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Language } from '../types/portfolio';
import { pickLang } from '../lib/i18n';
import { InfoTooltip } from './ui/Tooltip';
import { PREMIUM_EASE } from '../lib/motion';

interface PortfolioQRProps {
  lang: Language;
  className?: string;
  url?: string;
}

export const PortfolioQR: React.FC<PortfolioQRProps> = ({
  lang,
  className = '',
  url
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [qrActive, setQrActive] = useState<boolean>(false);
  const [scanGuidePinned, setScanGuidePinned] = useState<boolean>(false);
  const [liveUrl, setLiveUrl] = useState<string>(
    url || (typeof window !== 'undefined' ? window.location.origin : '')
  );

  useEffect(() => {
    const resolvedUrl = url || (typeof window !== 'undefined' ? window.location.origin : '');
    if (!resolvedUrl) return;
    setLiveUrl(resolvedUrl);

    QRCode.toDataURL(resolvedUrl, {
      width: 400,
      margin: 1.5,
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      },
      errorCorrectionLevel: 'M'
    })
      .then((dataUrl) => {
        setQrDataUrl(dataUrl);
      })
      .catch((err) => {
        console.error('Failed to generate QR code', err);
      });
  }, [url]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(liveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'Faiz_Ni_matul_Haq_Portfolio_QR.png';
    link.click();
  };

  const isRevealed = qrActive || scanGuidePinned;

  const tooltipText = pickLang(
    lang,
    'Tap or hover to preview quick-scan details · Opens live portfolio on mobile',
    'Ketuk atau arahkan kursor untuk detail pindai cepat · Membuka portofolio di ponsel',
    'Hızlı tarama ayrıntılarını görmek için dokunun veya üzerine gelin'
  );

  return (
    <div
      className={`p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 shadow-xl space-y-5 transition-colors ${className}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-base font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
              {pickLang(lang, 'Mobile Portfolio QR', 'Kode QR Portofolio Ponsel', 'Mobil Portfolyo QR Kodu')}
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
              {pickLang(
                lang,
                'Scan to view on your phone or tablet',
                'Pindai untuk membuka di ponsel atau tablet',
                'Telefon veya tablette açmak için tarayın'
              )}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30 whitespace-nowrap shrink-0">
          <Smartphone className="w-3 h-3" />
          <span>{pickLang(lang, 'Quick Scan', 'Pindai Cepat', 'Hızlı Tarama')}</span>
        </span>
      </div>

      {/* Interactive QR Code Frame */}
      <div className="flex flex-col items-center text-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 overflow-hidden">
        <InfoTooltip content={tooltipText} side="top">
          <motion.button
            type="button"
            onClick={() => setScanGuidePinned((prev) => !prev)}
            onMouseEnter={() => setQrActive(true)}
            onMouseLeave={() => setQrActive(false)}
            onFocus={() => setQrActive(true)}
            onBlur={() => setQrActive(false)}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.22, ease: PREMIUM_EASE }}
            aria-expanded={scanGuidePinned}
            aria-label={pickLang(
              lang,
              'Interactive portfolio QR code. Tap or hover for scan guidance.',
              'Kode QR portofolio interaktif. Ketuk untuk panduan pindai.',
              'Etkileşimli portfolyo QR kodu. Tarama rehberi için dokunun.'
            )}
            className={`group/qr relative shrink-0 w-36 h-36 rounded-2xl bg-white p-2.5 shadow-md border transition-[border-color,box-shadow] duration-200 flex items-center justify-center overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isRevealed
                ? 'border-teal-500 shadow-[0_14px_30px_-8px_rgba(20,184,166,0.35)]'
                : 'border-slate-200'
            }`}
          >
            {/* Subtle corner viewfinders revealed on hover/tap */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 rounded-tl-sm border-teal-500 transition-opacity duration-200 ${
                isRevealed ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 rounded-tr-sm border-teal-500 transition-opacity duration-200 ${
                isRevealed ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 rounded-bl-sm border-teal-500 transition-opacity duration-200 ${
                isRevealed ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 rounded-br-sm border-teal-500 transition-opacity duration-200 ${
                isRevealed ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {qrDataUrl ? (
              <motion.img
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                src={qrDataUrl}
                alt="Scan QR code to open portfolio"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                Generating...
              </div>
            )}

            {/* Animated Laser Scan Sweep while hovered or tapped */}
            <AnimatePresence>
              {isRevealed && !prefersReducedMotion && qrDataUrl && (
                <motion.div
                  key="qr-scan-beam"
                  initial={{ opacity: 0, y: -56 }}
                  animate={{ opacity: [0, 0.9, 0.9, 0], y: [-56, 56, -56] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 h-0.5 bg-gradient-to-r from-transparent via-teal-500 to-transparent shadow-[0_0_8px_rgba(20,184,166,0.9)]"
                />
              )}
            </AnimatePresence>

            {/* Center Logo Emblem */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                animate={prefersReducedMotion ? undefined : { scale: isRevealed ? 1.08 : 1 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                className="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center shadow-md border border-slate-200 overflow-hidden"
              >
                <img
                  src="/assets/aistudio/download_0f65db0a.jpg"
                  alt="Portfolio Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>
          </motion.button>
        </InfoTooltip>

        {/* Smooth Interactive Reveal Banner on Hover / Tap */}
        <AnimatePresence initial={false}>
          {isRevealed && (
            <motion.div
              key="qr-reveal-hint"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
              transition={{ duration: 0.2, ease: PREMIUM_EASE }}
              className="w-full px-3.5 py-2 rounded-xl bg-teal-500/10 border border-teal-500/30 text-[11px] text-teal-800 dark:text-teal-200 flex items-center justify-center gap-2"
            >
              <ScanLine className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
              <span className="font-medium">
                {pickLang(
                  lang,
                  'Camera-ready · Opens verified credentials & case studies',
                  'Siap dipindai · Membuka kredensial & studi kasus langsung',
                  'Taramaya hazır · Doğrulanmış sertifika ve projeleri açar'
                )}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instructions & Live URL cleanly contained inside the box */}
        <div className="w-full min-w-0 space-y-2">
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-200">
            {pickLang(
              lang,
              'Instant Access for Hiring Managers',
              'Akses Instan untuk Tim Rekrutmen',
              'İşe Alım Yöneticileri İçin Anında Erişim'
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
            {pickLang(
              lang,
              'Point your smartphone camera at the QR code to bookmark, review credentials on the go, or share with interviewers.',
              'Arahkan kamera ponsel Anda ke kode QR untuk menyimpan, meninjau kredensial secara fleksibel, atau membagikan ke pewawancara.',
              'Kaydetmek, sertifikaları hareket halinde incelemek veya mülakat ekibiyle paylaşmak için akıllı telefonunuzun kamerasını QR koda doğrultun.'
            )}
          </p>

          <div
            title={liveUrl}
            className="mx-auto max-w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-teal-700 dark:text-teal-400 truncate"
          >
            {liveUrl}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-1 no-print">
        <button
          type="button"
          onClick={handleCopyLink}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span className="text-teal-600 dark:text-teal-400 font-bold">
                {pickLang(lang, 'Link Copied!', 'Tautan Tersalin!', 'Bağlantı Kopyalandı!')}
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span>{pickLang(lang, 'Copy Live Link', 'Salin Tautan', 'Bağlantıyı Kopyala')}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleDownloadQR}
          disabled={!qrDataUrl}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          title={pickLang(lang, 'Download QR Code image (PNG)', 'Unduh gambar Kode QR (PNG)', 'QR Kod görselini indir (PNG)')}
        >
          <Download className="w-3.5 h-3.5 text-slate-400" />
          <span>{pickLang(lang, 'Save QR', 'Simpan QR', 'QR Kaydet')}</span>
        </button>

        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-white transition-colors shrink-0"
          title={pickLang(lang, 'Open in new tab', 'Buka di tab baru', 'Yeni sekmede aç')}
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};

export default PortfolioQR;
