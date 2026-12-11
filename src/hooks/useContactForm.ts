import { useState, useCallback, useMemo, useRef } from 'react';
import { Language } from '../types/portfolio';
import { pickLang } from '../lib/i18n';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
  /** Anti-bot honeypot field; must remain empty for legitimate submissions */
  website: string;
}

export type ValidatableField = 'name' | 'email' | 'subject' | 'message';

export type ContactFormErrors = Partial<Record<ValidatableField, string>>;
export type ContactFormTouched = Partial<Record<ValidatableField, boolean>>;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 160,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2000,
  cooldownMs: 4000
} as const;

const EMAIL_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const UNSAFE_HTML_PATTERN = /<\s*\/?\s*(script|iframe|object|embed|style|link|meta)\b/i;

export function sanitizeFieldValue(value: string, preserveNewlines = false): string {
  const withoutNullOrCtrl = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  if (preserveNewlines) {
    return withoutNullOrCtrl.replace(/\r\n/g, '\n').trim();
  }
  return withoutNullOrCtrl.replace(/[\r\n]+/g, ' ').trim();
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  category: 'Data Analytics Project',
  message: '',
  website: ''
};

export function useContactForm(lang: Language) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<ContactFormTouched>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const lastSubmittedAtRef = useRef<number>(0);

  const validateValues = useCallback(
    (candidate: ContactFormValues): ContactFormErrors => {
      const nextErrors: ContactFormErrors = {};

      const cleanName = sanitizeFieldValue(candidate.name);
      if (!cleanName) {
        nextErrors.name = pickLang(
          lang,
          'Please enter your full name.',
          'Harap masukkan nama lengkap Anda.',
          'Lütfen adınızı ve soyadınızı girin.'
        );
      } else if (cleanName.length < CONTACT_LIMITS.nameMin) {
        nextErrors.name = pickLang(
          lang,
          `Name must be at least ${CONTACT_LIMITS.nameMin} characters.`,
          `Nama minimal terdiri dari ${CONTACT_LIMITS.nameMin} karakter.`,
          `Ad en az ${CONTACT_LIMITS.nameMin} karakter olmalıdır.`
        );
      } else if (cleanName.length > CONTACT_LIMITS.nameMax) {
        nextErrors.name = pickLang(
          lang,
          `Name cannot exceed ${CONTACT_LIMITS.nameMax} characters.`,
          `Nama maksimal ${CONTACT_LIMITS.nameMax} karakter.`,
          `Ad en fazla ${CONTACT_LIMITS.nameMax} karakter olabilir.`
        );
      } else if (UNSAFE_HTML_PATTERN.test(cleanName) || /[<>]/.test(cleanName)) {
        nextErrors.name = pickLang(
          lang,
          'Name contains unsupported markup characters.',
          'Nama mengandung karakter markup yang tidak diizinkan.',
          'Ad desteklenmeyen karakterler içeriyor.'
        );
      }

      const cleanEmail = sanitizeFieldValue(candidate.email);
      if (!cleanEmail) {
        nextErrors.email = pickLang(
          lang,
          'Please provide a valid email address.',
          'Harap masukkan alamat email yang aktif.',
          'Lütfen geçerli bir e-posta adresi girin.'
        );
      } else if (
        cleanEmail.length > CONTACT_LIMITS.emailMax ||
        !EMAIL_PATTERN.test(cleanEmail)
      ) {
        nextErrors.email = pickLang(
          lang,
          'Enter a valid email format (e.g. name@company.com).',
          'Masukkan format email yang valid (misal: nama@perusahaan.com).',
          'Geçerli bir e-posta formatı girin (ör. ad@sirket.com).'
        );
      }

      const cleanSubject = sanitizeFieldValue(candidate.subject);
      if (cleanSubject.length > CONTACT_LIMITS.subjectMax) {
        nextErrors.subject = pickLang(
          lang,
          `Subject cannot exceed ${CONTACT_LIMITS.subjectMax} characters.`,
          `Subjek maksimal ${CONTACT_LIMITS.subjectMax} karakter.`,
          `Konu en fazla ${CONTACT_LIMITS.subjectMax} karakter olabilir.`
        );
      } else if (UNSAFE_HTML_PATTERN.test(cleanSubject)) {
        nextErrors.subject = pickLang(
          lang,
          'Subject contains unsupported markup.',
          'Subjek mengandung tag yang tidak diizinkan.',
          'Konu desteklenmeyen kod içeriyor.'
        );
      }

      const cleanMessage = sanitizeFieldValue(candidate.message, true);
      if (!cleanMessage) {
        nextErrors.message = pickLang(
          lang,
          'Please write your inquiry message.',
          'Harap tulis pesan atau detail kebutuhan Anda.',
          'Lütfen mesajınızı yazın.'
        );
      } else if (cleanMessage.length < CONTACT_LIMITS.messageMin) {
        nextErrors.message = pickLang(
          lang,
          `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`,
          `Pesan minimal terdiri dari ${CONTACT_LIMITS.messageMin} karakter.`,
          `Mesaj en az ${CONTACT_LIMITS.messageMin} karakter olmalıdır.`
        );
      } else if (cleanMessage.length > CONTACT_LIMITS.messageMax) {
        nextErrors.message = pickLang(
          lang,
          `Message cannot exceed ${CONTACT_LIMITS.messageMax} characters.`,
          `Pesan maksimal ${CONTACT_LIMITS.messageMax} karakter.`,
          `Mesaj en fazla ${CONTACT_LIMITS.messageMax} karakter olabilir.`
        );
      } else if (UNSAFE_HTML_PATTERN.test(cleanMessage)) {
        nextErrors.message = pickLang(
          lang,
          'HTML script tags are not permitted in messages.',
          'Tag skrip HTML tidak diperbolehkan di dalam pesan.',
          'Mesajlarda HTML betik etiketlerine izin verilmez.'
        );
      }

      return nextErrors;
    },
    [lang]
  );

  const errors = useMemo(() => validateValues(values), [validateValues, values]);

  const isValid = Object.keys(errors).length === 0;

  const setFieldValue = useCallback(
    <K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const markFieldTouched = useCallback((field: ValidatableField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }, []);

  const getFieldError = useCallback(
    (field: ValidatableField): string | undefined => {
      if (!hasAttemptedSubmit && !touched[field]) return undefined;
      return errors[field];
    },
    [errors, hasAttemptedSubmit, touched]
  );

  const validateForSubmit = useCallback((): {
    ok: boolean;
    sanitized: ContactFormValues;
    errors: ContactFormErrors;
    rateLimited?: string;
    isHoneypotTriggered: boolean;
  } => {
    setHasAttemptedSubmit(true);
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true
    });

    const isHoneypotTriggered = values.website.trim().length > 0;
    const now = Date.now();
    if (now - lastSubmittedAtRef.current < CONTACT_LIMITS.cooldownMs) {
      return {
        ok: false,
        sanitized: values,
        errors,
        isHoneypotTriggered,
        rateLimited: pickLang(
          lang,
          'Please wait a few seconds before sending another inquiry.',
          'Harap tunggu beberapa detik sebelum mengirim pesan berikutnya.',
          'Yeni bir mesaj göndermeden önce lütfen birkaç saniye bekleyin.'
        )
      };
    }

    const currentErrors = validateValues(values);
    const sanitized: ContactFormValues = {
      name: sanitizeFieldValue(values.name),
      email: sanitizeFieldValue(values.email).toLowerCase(),
      subject: sanitizeFieldValue(values.subject),
      category: sanitizeFieldValue(values.category) || 'Data Analytics Project',
      message: sanitizeFieldValue(values.message, true),
      website: ''
    };

    const ok = Object.keys(currentErrors).length === 0;
    if (ok && !isHoneypotTriggered) {
      lastSubmittedAtRef.current = now;
    }

    return {
      ok,
      sanitized,
      errors: currentErrors,
      isHoneypotTriggered
    };
  }, [errors, lang, validateValues, values]);

  const resetForm = useCallback(() => {
    setValues(INITIAL_VALUES);
    setTouched({});
    setHasAttemptedSubmit(false);
  }, []);

  return {
    values,
    errors,
    touched,
    isValid,
    setFieldValue,
    markFieldTouched,
    getFieldError,
    validateForSubmit,
    resetForm
  };
}
