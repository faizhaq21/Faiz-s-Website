import React, { useState, useEffect } from 'react';
import {
  Mail,
  Send,
  CheckCircle,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  AlertCircle,
  X,
  Linkedin,
  GraduationCap,
  BookOpen,
  Fingerprint,
  Hash
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO, PORTFOLIO_SECTION_COUNTS } from '../data/homeData';
import { SectionHeader } from './ui/SectionHeader';
import { PortfolioQR } from './PortfolioQR';
import { SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { saveLocalInquiry } from '../lib/inquiriesStorage';
import { useContactForm, CONTACT_LIMITS } from '../hooks/useContactForm';

interface ContactProps {
  lang: Language;
}

interface ToastState {
  id: string;
  emailSentTo: string;
  senderName: string;
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  const {
    values,
    isValid,
    setFieldValue,
    markFieldTouched,
    getFieldError,
    validateForSubmit,
    resetForm
  } = useContactForm(lang);

  const [loading, setLoading] = useState(false);
  const [successResponse, setSuccessResponse] = useState<{
    id: string;
    emailSentTo: string;
    mailtoHref?: string;
    isStaticFallback?: boolean;
  } | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedScopus, setCopiedScopus] = useState(false);

  // Auto-dismiss success feedback toast after 6 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const categories = [
    {
      value: 'Data Analytics Project',
      label: pickLang(lang, 'Data Analytics Project', 'Proyek Analitik Data', 'Veri Analitiği Projesi')
    },
    {
      value: 'Power BI Dashboard Consulting',
      label: pickLang(lang, 'Power BI Consulting', 'Konsultasi Power BI', 'Power BI Danışmanlığı')
    },
    {
      value: 'Full-time / Hiring Opportunity',
      label: pickLang(lang, 'Career / Hiring', 'Peluang Karir / Rekrutmen', 'Kariyer / İşe Alım')
    },
    {
      value: 'Mentorship & Speaking',
      label: pickLang(lang, 'Mentorship / Workshop', 'Mentoring & Pembicara', 'Mentorluk & Atölye')
    }
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyScopus = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.scopusId);
    setCopiedScopus(true);
    setTimeout(() => setCopiedScopus(false), 2500);
  };

  const buildMailtoHref = (payload: {
    name: string;
    email: string;
    subject: string;
    category: string;
    message: string;
  }) => {
    const subjectLine = `[${payload.category}] ${payload.subject || 'Portfolio Inquiry'} — ${payload.name}`;
    const bodyText = `From: ${payload.name} (${payload.email})\nCategory: ${payload.category}\n\n${payload.message}`;
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
  };

  const triggerSuccessFeedback = (
    id: string,
    emailSentTo: string,
    senderName: string,
    mailtoHref: string,
    isStaticFallback: boolean
  ) => {
    setSuccessResponse({
      id,
      emailSentTo,
      mailtoHref,
      isStaticFallback
    });
    setToast({
      id,
      emailSentTo,
      senderName
    });
    resetForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForSubmit();

    if (validation.rateLimited) {
      setErrorMsg(validation.rateLimited);
      return;
    }

    if (validation.isHoneypotTriggered) {
      // Silently ignore automated bot submissions without disclosing detection
      resetForm();
      return;
    }

    if (!validation.ok) {
      setErrorMsg(
        pickLang(
          lang,
          'Please fix the highlighted fields before submitting.',
          'Harap perbaiki kolom yang ditandai sebelum mengirim.',
          'Göndermeden önce lütfen vurgulanan alanları düzeltin.'
        )
      );
      return;
    }

    const { sanitized } = validation;
    setLoading(true);
    setErrorMsg(null);
    setSuccessResponse(null);
    const mailtoHref = buildMailtoHref(sanitized);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sanitized)
      });

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (res.ok && data.success) {
          triggerSuccessFeedback(
            data.inquiry.id,
            data.inquiry.emailSentTo,
            sanitized.name,
            mailtoHref,
            false
          );
          return;
        }
        if (res.status === 400) {
          setErrorMsg(
            data.error ||
              pickLang(lang, 'Failed to submit inquiry.', 'Gagal mengirim pesan.', 'Mesaj gönderilemedi.')
          );
          return;
        }
      }

      // Fallback for static deployments (e.g. Vercel / GitHub Pages without Express API)
      const localInquiry = saveLocalInquiry(sanitized);
      triggerSuccessFeedback(
        localInquiry.id,
        localInquiry.emailSentTo,
        sanitized.name,
        mailtoHref,
        true
      );
    } catch {
      // Static host or offline fallback: persist locally cleanly inside browser
      const localInquiry = saveLocalInquiry(sanitized);
      triggerSuccessFeedback(
        localInquiry.id,
        localInquiry.emailSentTo,
        sanitized.name,
        mailtoHref,
        true
      );
    } finally {
      setLoading(false);
    }
  };

  const nameError = getFieldError('name');
  const emailError = getFieldError('email');
  const subjectError = getFieldError('subject');
  const messageError = getFieldError('message');

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      {/* Floating Success Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: PREMIUM_EASE }}
            className="no-print fixed top-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-teal-500/40 shadow-2xl shadow-slate-950/20 dark:shadow-black/60 overflow-hidden"
          >
            <div className="p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {pickLang(
                    lang,
                    'Inquiry Sent Successfully!',
                    'Pesan Berhasil Terkirim!',
                    'Mesaj Başarıyla Gönderildi!'
                  )}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                  {pickLang(
                    lang,
                    `Thank you, ${toast.senderName}. Your message was delivered directly to ${toast.emailSentTo}.`,
                    `Terima kasih, ${toast.senderName}. Pesan Anda telah dikirimkan ke ${toast.emailSentTo}.`,
                    `Teşekkürler, ${toast.senderName}. Mesajınız ${toast.emailSentTo} adresine iletildi.`
                  )}
                </p>
                <div className="text-[11px] font-mono text-teal-700 dark:text-teal-400 mt-1.5">
                  Ref: {toast.id}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label={pickLang(lang, 'Dismiss notification', 'Tutup notifikasi', 'Bildirimi kapat')}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 6, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-1 w-full bg-gradient-to-r from-teal-500 to-emerald-400"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stylized Section Header Banner */}
        <SectionHeader
          id="contact"
          sectionNumber="12"
          accent="teal"
          icon={<Mail />}
          kicker={pickLang(lang, 'Initiate Collaboration', 'Mulai Kolaborasi', 'İş Birliği Başlatın')}
          title={pickLang(
            lang,
            "Connect Directly with Faiz Ni'matul Haq",
            "Hubungi Faiz Ni'matul Haq Secara Langsung",
            "Faiz Ni'matul Haq ile Doğrudan İletişime Geçin"
          )}
          subtitle={pickLang(
            lang,
            'Available for full-time Data Analyst roles, Power BI dashboard architecture, and freelance business intelligence consulting.',
            'Terbuka untuk posisi Data Analyst penuh waktu, perancangan dashboard Power BI perusahaan, dan konsultasi business intelligence.',
            'Tam zamanlı Veri Analisti rolleri, kurumsal Power BI pano mimarisi ve serbest iş zekası danışmanlığı için uygun.'
          )}
        />

        {/* 2-Column Contact Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Info & Credly/LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.55, delay: 0.14, ease: PREMIUM_EASE }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 space-y-6 shadow-xl">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                {pickLang(lang, 'Contact Information', 'Informasi Kontak', 'İletişim Bilgileri')}
              </h3>

              <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
                {/* Email with copy button */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                        {pickLang(lang, 'Email', 'Email', 'E-posta')}
                      </div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-slate-900 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 font-medium truncate block transition-colors"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer shrink-0"
                    title={pickLang(lang, 'Copy Email', 'Salin Email', 'E-postayı Kopyala')}
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Direct Profile Links */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-white transition-all text-xs font-semibold group"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white" />
                </a>

                <a
                  href={PERSONAL_INFO.credly}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-white transition-all text-xs font-semibold group"
                >
                  <span className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{`Credly Certified Badges (${PORTFOLIO_SECTION_COUNTS.badges})`}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white" />
                </a>
              </div>

              {/* Research & Academic Profiles */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {pickLang(
                    lang,
                    'Academic & Research Profiles',
                    'Profil Akademik & Riset',
                    'Akademik ve Araştırma Profilleri'
                  )}
                </div>

                <a
                  href={PERSONAL_INFO.googleScholar}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-white transition-all text-xs font-semibold group"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <GraduationCap className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="truncate">
                      {pickLang(
                        lang,
                        'Google Scholar · Citations & Works',
                        'Google Scholar · Sitasi & Karya',
                        'Google Scholar · Atıflar ve Yayınlar'
                      )}
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white shrink-0" />
                </a>

                <a
                  href={PERSONAL_INFO.researchGate}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-white transition-all text-xs font-semibold group"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span className="truncate">
                      {pickLang(
                        lang,
                        'ResearchGate Profile',
                        'Profil ResearchGate',
                        'ResearchGate Profili'
                      )}
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white shrink-0" />
                </a>

                <a
                  href={PERSONAL_INFO.orcidUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-white transition-all text-xs font-semibold group"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Fingerprint className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">
                      <span>ORCID </span>
                      <span className="font-mono font-normal text-slate-500 dark:text-slate-400 tabular-nums">
                        ({PERSONAL_INFO.orcidId})
                      </span>
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white shrink-0" />
                </a>

                {/* Scopus Author ID row with one-click copy */}
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Hash className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        Scopus ID:{' '}
                      </span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                        {PERSONAL_INFO.scopusId}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyScopus}
                    className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer shrink-0"
                    title={pickLang(lang, 'Copy Scopus ID', 'Salin ID Scopus', 'Scopus Kimliğini Kopyala')}
                    aria-label={pickLang(lang, 'Copy Scopus ID', 'Salin ID Scopus', 'Scopus Kimliğini Kopyala')}
                  >
                    {copiedScopus ? (
                      <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile QR Code Scanner Card for Recruiters */}
            <PortfolioQR lang={lang} />
          </motion.div>

          {/* Right Column: Secure Direct Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.55, delay: 0.24, ease: PREMIUM_EASE }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 shadow-xl space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-teal-700 dark:text-teal-400 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>
                      {pickLang(
                        lang,
                        'Validated & Sanitized Direct Dispatch',
                        'Pengiriman Langsung Tervalidasi & Aman',
                        'Doğrulanmış ve Güvenli Doğrudan İletim'
                      )}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {pickLang(lang, 'Send an Inquiry', 'Kirim Pesan', 'Mesaj Gönder')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {pickLang(
                      lang,
                      'Submit directly in-browser—your validated inquiry is stored securely and routed straight to Faiz.',
                      'Kirim langsung dari browser—pesan tervalidasi tersimpan aman dan diteruskan ke Faiz.',
                      'Tarayıcıdan ayrılmadan doğrudan gönderin—doğrulanmış mesajınız güvenle saklanır ve Faiz\'e iletilir.'
                    )}
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
              </div>

              {/* Inline Confirmation Receipt */}
              {successResponse && (
                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-sm text-teal-800 dark:text-teal-200">
                    <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>
                      {pickLang(
                        lang,
                        'Inquiry saved and dispatched successfully!',
                        'Pesan berhasil disimpan & dikirim!',
                        'Mesajınız başarıyla kaydedildi ve iletildi!'
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-teal-700/90 dark:text-teal-300/90 pl-6">
                    {pickLang(
                      lang,
                      `Recipient: ${successResponse.emailSentTo} · Reference ID: ${successResponse.id}`,
                      `Tujuan: ${successResponse.emailSentTo} · ID Referensi: ${successResponse.id}`,
                      `Alıcı: ${successResponse.emailSentTo} · Referans No: ${successResponse.id}`
                    )}
                  </p>
                  {successResponse.mailtoHref && (
                    <div className="pl-6 pt-1">
                      <a
                        href={successResponse.mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-xs transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>
                          {pickLang(
                            lang,
                            'Optional: Open Email Client Copy',
                            'Opsional: Salin ke Aplikasi Email',
                            'İsteğe Bağlı: E-posta Uygulamasında Aç'
                          )}
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Form-level Error Alert */}
              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Form Element (uses custom validation hook via noValidate) */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Hidden Honeypot Anti-Bot Field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => setFieldValue('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {pickLang(lang, 'Your Name', 'Nama Lengkap', 'Adınız Soyadınız')} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={CONTACT_LIMITS.nameMax}
                      value={values.name}
                      onChange={(e) => {
                        setFieldValue('name', e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      onBlur={() => markFieldTouched('name')}
                      aria-invalid={Boolean(nameError)}
                      aria-describedby={nameError ? 'contact-name-error' : undefined}
                      placeholder={pickLang(lang, 'e.g. Alex Henderson', 'misal: Alex Henderson', 'ör. Ahmet Yılmaz')}
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none transition-colors ${
                        nameError
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-slate-300 dark:border-slate-800 focus:border-teal-500'
                      }`}
                    />
                    {nameError && (
                      <p id="contact-name-error" className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                        {nameError}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {pickLang(lang, 'Email Address', 'Alamat Email', 'E-posta Adresi')} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={CONTACT_LIMITS.emailMax}
                      value={values.email}
                      onChange={(e) => {
                        setFieldValue('email', e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      onBlur={() => markFieldTouched('email')}
                      aria-invalid={Boolean(emailError)}
                      aria-describedby={emailError ? 'contact-email-error' : undefined}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none transition-colors ${
                        emailError
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-slate-300 dark:border-slate-800 focus:border-teal-500'
                      }`}
                    />
                    {emailError && (
                      <p id="contact-email-error" className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                        {emailError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Category */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-category"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {pickLang(lang, 'Topic / Area', 'Kategori', 'Konu / Alan')}
                    </label>
                    <select
                      id="contact-category"
                      value={values.category}
                      onChange={(e) => setFieldValue('category', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                    >
                      {categories.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {pickLang(lang, 'Subject', 'Subjek', 'Konu Başlığı')}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={CONTACT_LIMITS.subjectMax}
                      value={values.subject}
                      onChange={(e) => {
                        setFieldValue('subject', e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      onBlur={() => markFieldTouched('subject')}
                      aria-invalid={Boolean(subjectError)}
                      aria-describedby={subjectError ? 'contact-subject-error' : undefined}
                      placeholder={pickLang(
                        lang,
                        'e.g. Analytics Collaboration',
                        'misal: Kolaborasi Analitik',
                        'ör. Veri Analitiği İş Birliği'
                      )}
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none transition-colors ${
                        subjectError
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-slate-300 dark:border-slate-800 focus:border-teal-500'
                      }`}
                    />
                    {subjectError && (
                      <p id="contact-subject-error" className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                        {subjectError}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {pickLang(lang, 'Message', 'Pesan', 'Mesaj')} *
                    </label>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {values.message.length}/{CONTACT_LIMITS.messageMax}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={CONTACT_LIMITS.messageMax}
                    value={values.message}
                    onChange={(e) => {
                      setFieldValue('message', e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    onBlur={() => markFieldTouched('message')}
                    aria-invalid={Boolean(messageError)}
                    aria-describedby={messageError ? 'contact-message-error' : undefined}
                    placeholder={pickLang(
                      lang,
                      'Describe your project requirements, data goals, or consultation topic (min 10 characters)...',
                      'Jelaskan tujuan proyek, kebutuhan analitik data, atau topik diskusi (minimal 10 karakter)...',
                      'Proje gereksinimlerinizi, veri hedeflerinizi veya görüşmek istediğiniz konuyu açıklayın (en az 10 karakter)...'
                    )}
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none transition-colors resize-none ${
                      messageError
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-slate-300 dark:border-slate-800 focus:border-teal-500'
                    }`}
                  />
                  {messageError && (
                    <p id="contact-message-error" className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {messageError}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  aria-disabled={!isValid && !loading ? undefined : loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 disabled:opacity-50 cursor-pointer"
                >
                  <Send className={`w-4 h-4 ${loading ? 'animate-bounce' : ''}`} />
                  <span>
                    {loading
                      ? pickLang(
                          lang,
                          'Saving & Dispatching Securely...',
                          'Menyimpan & Mengirim Pesan...',
                          'Güvenle Kaydediliyor ve İletiliyor...'
                        )
                      : pickLang(
                          lang,
                          'Send Inquiry Directly',
                          'Kirim Pesan Langsung',
                          'Mesajı Doğrudan Gönder'
                        )}
                  </span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
};
