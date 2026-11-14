import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { QrCode, Smartphone, Copy, Check, Download, ExternalLink, Sparkles } from 'lucide-react';
import { Language } from '../types/portfolio';
import { pickLang } from '../lib/i18n';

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
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [liveUrl, setLiveUrl] = useState<string>(
    url || (typeof window !== 'undefined' ? window.location.origin : '')
  );

  useEffect(() => {
    // Dynamically resolve the live portfolio URL from the current host (Vercel, custom domain, or localhost)
    const resolvedUrl = url || (typeof window !== 'undefined' ? window.location.origin : '');
    if (!resolvedUrl) return;
    setLiveUrl(resolvedUrl);

    // Generate high-resolution QR Code Data URL with teal accent color styling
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

  return (
    <div
      className={`p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 shadow-xl space-y-5 transition-all ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              {pickLang(lang, 'Mobile Portfolio QR', 'Kode QR Portofolio Ponsel', 'Mobil Portfolyo QR Kodu')}
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {pickLang(
                lang,
                'Scan to view on your phone or tablet',
                'Pindai untuk membuka di ponsel atau tablet',
                'Telefon veya tablette açmak için tarayın'
              )}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30 whitespace-nowrap">
          <Smartphone className="w-3 h-3" />
          <span>{pickLang(lang, 'Quick Scan', 'Pindai Cepat', 'Hızlı Tarama')}</span>
        </span>
      </div>

      {/* QR Code Graphic Frame */}
      <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
        <div className="relative group/qr shrink-0 w-36 h-36 rounded-2xl bg-white p-2.5 shadow-md border border-slate-200 flex items-center justify-center overflow-hidden">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="Scan QR code to open portfolio"
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs animate-pulse">
              Generating...
            </div>
          )}

          {/* Center Logo Emblem */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center shadow-md border border-slate-200 overflow-hidden">
              <img
                src="/assets/aistudio/download_0f65db0a.jpg"
                alt="Portfolio Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Instructions & Quick Links */}
        <div className="flex-1 min-w-0 space-y-2.5 text-center sm:text-left">
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-200">
            {pickLang(
              lang,
              'Instant Access for Hiring Managers',
              'Akses Instan untuk Tim Rekrutmen',
              'İşe Alım Yöneticileri İçin Anında Erişim'
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {pickLang(
              lang,
              'Point your smartphone camera at the QR code to bookmark, review credentials on the go, or share with interviewers.',
              'Arahkan kamera ponsel Anda ke kode QR untuk menyimpan, meninjau kredensial secara fleksibel, atau membagikan ke pewawancara.',
              'Kaydetmek, sertifikaları hareket halinde incelemek veya mülakat ekibiyle paylaşmak için akıllı telefonunuzun kamerasını QR koda doğrultun.'
            )}
          </p>

          <div className="text-[11px] font-mono text-teal-600 dark:text-teal-400 truncate">
            {liveUrl}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-1 no-print">
        <button
          type="button"
          onClick={handleCopyLink}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white text-xs font-semibold transition-colors cursor-pointer"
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
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
          title={pickLang(lang, 'Download QR Code image (PNG)', 'Unduh gambar Kode QR (PNG)', 'QR Kod görselini indir (PNG)')}
        >
          <Download className="w-3.5 h-3.5 text-slate-400" />
          <span>{pickLang(lang, 'Save QR', 'Simpan QR', 'QR Kaydet')}</span>
        </button>

        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-white transition-colors"
          title={pickLang(lang, 'Open in new tab', 'Buka di tab baru', 'Yeni sekmede aç')}
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};

export default PortfolioQR;
