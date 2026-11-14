export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
  createdAt: string;
  status: 'received' | 'notified' | 'read';
  emailSentTo: string;
}

const LOCAL_STORAGE_KEY = 'faiz_portfolio_inquiries_v1';

const SEEDED_INQUIRY: StoredInquiry = {
  id: 'inq-initial-001',
  name: 'Sarah Pratama',
  email: 'sarah.pratama@techinnovasi.id',
  subject: 'Power BI Executive Dashboard Consultation',
  category: 'Data Analytics Project',
  message:
    'Hi Faiz, we were impressed by your PL-300 certification and awards. We would love to discuss a business intelligence consultation for our supply chain reporting.',
  createdAt: '2026-11-12T09:00:00.000Z',
  status: 'notified',
  emailSentTo: 'fnimatulhaq@gmail.com'
};

export function getLocalInquiries(): StoredInquiry[] {
  if (typeof window === 'undefined') return [SEEDED_INQUIRY];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([SEEDED_INQUIRY]));
      return [SEEDED_INQUIRY];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [SEEDED_INQUIRY];
  } catch {
    return [SEEDED_INQUIRY];
  }
}

export function saveLocalInquiry(payload: {
  name: string;
  email: string;
  subject?: string;
  category?: string;
  message: string;
}): StoredInquiry {
  const inquiries = getLocalInquiries();
  const newInquiry: StoredInquiry = {
    id: `inq-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject?.trim() || 'Portfolio Inquiry',
    category: payload.category?.trim() || 'General Inquiry',
    message: payload.message.trim(),
    createdAt: new Date().toISOString(),
    status: 'notified',
    emailSentTo: 'fnimatulhaq@gmail.com'
  };

  const updated = [newInquiry, ...inquiries];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return newInquiry;
}
