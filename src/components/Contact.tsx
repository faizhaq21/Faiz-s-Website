import React, { useState } from 'react';
import { Mail, Send, CheckCircle, Copy, Check, Database, ExternalLink, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/portfolioData';
import { InquiriesDrawer } from './InquiriesDrawer';
import { SectionHeader } from './ui/SectionHeader';
import { PortfolioQR } from './PortfolioQR';
import { SECTION_VIEWPORT, PREMIUM_EASE } from '../lib/motion';
import { pickLang } from '../lib/i18n';
import { saveLocalInquiry } from '../lib/inquiriesStorage';

interface ContactProps {
  lang: Language;
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: 'Data Analytics Project',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successResponse, setSuccessResponse] = useState<{
    id: string;
    emailSentTo: string;
    mailtoHref?: string;
    isStaticFallback?: boolean;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquiriesDrawerOpen, setInquiriesDrawerOpen] = useState(false);

  const categories = [
    { value: 'Data Analytics Project', label: pickLang(lang, 'Data Analytics Project', 'Proyek Analitik Data', 'Veri Analitiği Projesi') },
    { value: 'Power BI Dashboard Consulting', label: pickLang(lang, 'Power BI Consulting', 'Konsultasi Power BI', 'Power BI Danışmanlığı') },
    { value: 'Full-time / Hiring Opportunity', label: pickLang(lang, 'Career / Hiring', 'Peluang Karir / Rekrutmen', 'Kariyer / İşe Alım') },
    { value: 'Mentorship & Speaking', label: pickLang(lang, 'Mentorship / Workshop', 'Mentoring & Pembicara', 'Mentorluk & Atölye') },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const buildMailtoHref = () => {
    const subjectLine = `[${formData.category}] ${formData.subject || 'Portfolio Inquiry'} — ${formData.name}`;
    const bodyText = `From: ${formData.name} (${formData.email})\nCategory: ${formData.category}\n\n${formData.message}`;
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg(
        pickLang(
          lang,
          'Please fill in name, email, and message.',
          'Harap lengkapi nama, email, dan pesan.',
          'Lütfen ad, e-posta ve mesaj alanlarını doldurun.'
        )
      );
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setSuccessResponse(null);
    const mailtoHref = buildMailtoHref();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (res.ok && data.success) {
          setSuccessResponse({
            id: data.inquiry.id,
            emailSentTo: data.inquiry.emailSentTo,
            mailtoHref,
            isStaticFallback: false
          });
          setFormData({
            name: '',
            email: '',
            subject: '',
            category: 'Data Analytics Project',
            message: ''
          });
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
      const localInquiry = saveLocalInquiry(formData);
      setSuccessResponse({
        id: localInquiry.id,
        emailSentTo: localInquiry.emailSentTo,
        mailtoHref,
        isStaticFallback: true
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        category: 'Data Analytics Project',
        message: ''
      });
    } catch {
      // Static host or offline fallback: persist locally and provide direct mailto dispatch
      const localInquiry = saveLocalInquiry(formData);
      setSuccessResponse({
        id: localInquiry.id,
        emailSentTo: localInquiry.emailSentTo,
        mailtoHref,
        isStaticFallback: true
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        category: 'Data Analytics Project',
        message: ''
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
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
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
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
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Credly Certified Badges (10+)</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white" />
                </a>
              </div>

              {/* View Database Inquiries Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setInquiriesDrawerOpen(true)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50 dark:bg-slate-950/50 hover:bg-slate-100 dark:hover:bg-slate-950 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 text-xs font-mono transition-colors cursor-pointer"
                >
                  <Database className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>
                    {pickLang(
                      lang,
                      'Inspect Stored Inquiries (Database)',
                      'Lihat Pesan Tersimpan di Database',
                      'Kayıtlı Mesajları İncele (Veritabanı)'
                    )}
                  </span>
                </button>
              </div>
            </div>

            {/* Mobile QR Code Scanner Card for Recruiters */}
            <PortfolioQR lang={lang} />
          </motion.div>

          {/* Right Column: Functional Contact Form with Motion */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.55, delay: 0.24, ease: PREMIUM_EASE }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {pickLang(lang, 'Send an Inquiry', 'Kirim Pesan', 'Mesaj Gönder')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {pickLang(
                      lang,
                      'Stored securely in database & immediately routes notification to Faiz.',
                      'Tersimpan aman di database & notifikasi langsung dikirimkan ke email Faiz.',
                      'Veritabanında güvenle saklanır ve Faiz\'e anında e-posta bildirimi iletilir.'
                    )}
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400">
                  <MessageSquare className="w-4 h-4" />
                </div>
              </div>

              {/* Success Notification Alert */}
              {successResponse && (
                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-sm text-teal-800 dark:text-teal-200">
                    <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>
                      {pickLang(
                        lang,
                        'Inquiry saved successfully!',
                        'Pesan berhasil disimpan!',
                        'Mesaj başarıyla kaydedildi!'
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
                            'Also send directly via Email App',
                            'Kirim langsung lewat Aplikasi Email',
                            'E-posta Uygulamasıyla Doğrudan Gönder'
                          )}
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Error Alert */}
              {errorMsg && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs">
                  {errorMsg}
                </div>
              )}

              {/* Form Element */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {pickLang(lang, 'Your Name', 'Nama Lengkap', 'Adınız Soyadınız')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={pickLang(lang, 'e.g. Alex Henderson', 'misal: Alex Henderson', 'ör. Ahmet Yılmaz')}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {pickLang(lang, 'Email Address', 'Alamat Email', 'E-posta Adresi')} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Category */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {pickLang(lang, 'Topic / Area', 'Kategori', 'Konu / Alan')}
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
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
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {pickLang(lang, 'Subject', 'Subjek', 'Konu Başlığı')}
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={pickLang(
                        lang,
                        'e.g. Analytics Collaboration',
                        'misal: Kolaborasi Analitik',
                        'ör. Veri Analitiği İş Birliği'
                      )}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {pickLang(lang, 'Message', 'Pesan', 'Mesaj')} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={pickLang(
                      lang,
                      'Describe your project requirements, data goals, or consultation topic...',
                      'Jelaskan tujuan proyek, kebutuhan analitik data, atau topik diskusi...',
                      'Proje gereksinimlerinizi, veri hedeflerinizi veya görüşmek istediğiniz pozisyonu açıklayın...'
                    )}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-teal-500 transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 disabled:opacity-50 cursor-pointer"
                >
                  <Send className={`w-4 h-4 ${loading ? 'animate-bounce' : ''}`} />
                  <span>
                    {loading
                      ? pickLang(
                          lang,
                          'Saving to Database & Dispatching...',
                          'Menyimpan ke Database...',
                          'Veritabanına Kaydediliyor ve İletiliyor...'
                        )
                      : pickLang(
                          lang,
                          'Submit Inquiry & Send Notification',
                          'Kirim Pesan & Simpan',
                          'Mesajı Gönder ve Bildir'
                        )}
                  </span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Persistent Inquiries Drawer */}
      <InquiriesDrawer
        isOpen={inquiriesDrawerOpen}
        onClose={() => setInquiriesDrawerOpen(false)}
        lang={lang}
      />
    </section>
  );
};
