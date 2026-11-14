import { Language } from '../types/portfolio';
import {
  CREDLY_BADGES,
  PUBLICATIONS,
  PROJECTS,
  AWARDS,
  EXPERIENCES,
  EDUCATION_DATA,
  ACTIVITIES_DATA,
  LINKEDIN_RECOMMENDATIONS,
  REFERENCES
} from '../data/portfolioData';

export type PageId =
  | 'home'
  | 'education'
  | 'skills'
  | 'projects'
  | 'credentials'
  | 'awards'
  | 'experience'
  | 'activities'
  | 'recommendations'
  | 'references'
  | 'contact';

export interface PageRouteMeta {
  id: PageId;
  path: string;
  sectionNumber: string;
  group: 'profile' | 'portfolio' | 'career' | 'connect';
  label: Record<Language, string>;
  shortDesc: Record<Language, string>;
  highlightStat: Record<Language, string>;
  accent: 'teal' | 'blue' | 'amber' | 'emerald' | 'indigo';
}

export const PORTFOLIO_PAGES: PageRouteMeta[] = [
  {
    id: 'home',
    path: '/',
    sectionNumber: '01',
    group: 'profile',
    label: {
      en: 'Home & About Me',
      id: 'Beranda & Tentang',
      tr: 'Ana Sayfa ve Hakkımda'
    },
    shortDesc: {
      en: 'Executive overview, key highlights, and analytics philosophy',
      id: 'Ringkasan profil, pencapaian utama, dan filosofi analitik',
      tr: 'Yönetici özeti, temel başarılar ve analitik yaklaşımım'
    },
    highlightStat: {
      en: 'Overview',
      id: 'Ringkasan',
      tr: 'Genel Bakış'
    },
    accent: 'teal'
  },
  {
    id: 'education',
    path: '/education',
    sectionNumber: '02',
    group: 'profile',
    label: {
      en: 'Education',
      id: 'Pendidikan',
      tr: 'Eğitim'
    },
    shortDesc: {
      en: 'Summa Cum Laude B.Sc., Kampus Merdeka & executive tracks',
      id: 'S.Kel. Summa Cum Laude, Kampus Merdeka & program eksekutif',
      tr: 'Yüksek Onur Lisans (3.94/4.00) ve yönetici eğitim programları'
    },
    highlightStat: {
      en: `${EDUCATION_DATA.length} Tracks · GPA 3.94`,
      id: `${EDUCATION_DATA.length} Program · IPK 3.94`,
      tr: `${EDUCATION_DATA.length} Program · GNO 3.94`
    },
    accent: 'blue'
  },
  {
    id: 'skills',
    path: '/skills',
    sectionNumber: '03',
    group: 'profile',
    label: {
      en: 'Skills Matrix',
      id: 'Keahlian',
      tr: 'Yetkinlikler'
    },
    shortDesc: {
      en: 'Power BI, DAX, SQL, Python, GIS, and Cloud competencies',
      id: 'Kompetensi Power BI, DAX, SQL, Python, GIS & Cloud',
      tr: 'Power BI, DAX, SQL, Python, CBS ve Bulut yetkinlikleri'
    },
    highlightStat: {
      en: '4 Core Domains',
      id: '4 Bidang Utama',
      tr: '4 Ana Alan'
    },
    accent: 'amber'
  },
  {
    id: 'projects',
    path: '/projects',
    sectionNumber: '04',
    group: 'portfolio',
    label: {
      en: 'Projects & Works',
      id: 'Proyek & Karya',
      tr: 'Projeler ve Çalışmalar'
    },
    shortDesc: {
      en: 'Interactive BI dashboards, predictive apps & ocean-tech R&D',
      id: 'Dashboard BI, aplikasi prediktif & inovasi teknologi kelautan',
      tr: 'Etkileşimli BI panoları, tahminleme modelleri ve Ar-Ge projeleri'
    },
    highlightStat: {
      en: `${PROJECTS.length} Case Studies`,
      id: `${PROJECTS.length} Studi Kasus`,
      tr: `${PROJECTS.length} Vaka Çalışması`
    },
    accent: 'teal'
  },
  {
    id: 'credentials',
    path: '/credentials',
    sectionNumber: '05–06',
    group: 'portfolio',
    label: {
      en: 'Credentials & Research',
      id: 'Sertifikasi & Riset',
      tr: 'Sertifikalar ve Araştırmalar'
    },
    shortDesc: {
      en: 'Microsoft PL-300, AWS Cloud, PMI badges & journal papers',
      id: 'Sertifikasi Microsoft PL-300, AWS, PMI & publikasi jurnal',
      tr: 'Microsoft PL-300, AWS, PMI rozetleri ve bilimsel yayınlar'
    },
    highlightStat: {
      en: `${CREDLY_BADGES.length} Badges · ${PUBLICATIONS.length} Papers`,
      id: `${CREDLY_BADGES.length} Lencana · ${PUBLICATIONS.length} Riset`,
      tr: `${CREDLY_BADGES.length} Rozet · ${PUBLICATIONS.length} Yayın`
    },
    accent: 'blue'
  },
  {
    id: 'awards',
    path: '/awards',
    sectionNumber: '07',
    group: 'portfolio',
    label: {
      en: 'Awards & Honors',
      id: 'Penghargaan',
      tr: 'Ödüller ve Başarılar'
    },
    shortDesc: {
      en: 'National Puspresnas gold medals, Best Talent & scholarships',
      id: 'Medali emas Puspresnas, Best Talent & beasiswa prestisius',
      tr: 'Ulusal altın madalyalar, En İyi Yetenek ve başarı bursları'
    },
    highlightStat: {
      en: `${AWARDS.length} Honors`,
      id: `${AWARDS.length} Penghargaan`,
      tr: `${AWARDS.length} Ödül`
    },
    accent: 'amber'
  },
  {
    id: 'experience',
    path: '/experience',
    sectionNumber: '08',
    group: 'career',
    label: {
      en: 'Experience',
      id: 'Pengalaman',
      tr: 'Deneyim'
    },
    shortDesc: {
      en: 'Data analyst internships, BRIN research & leadership roles',
      id: 'Magang analis data, riset BRIN & peran kepemimpinan',
      tr: 'Veri analisti deneyimleri, BRIN araştırmaları ve liderlik rolleri'
    },
    highlightStat: {
      en: `${EXPERIENCES.length} Roles`,
      id: `${EXPERIENCES.length} Posisi`,
      tr: `${EXPERIENCES.length} Pozisyon`
    },
    accent: 'teal'
  },
  {
    id: 'activities',
    path: '/activities',
    sectionNumber: '09',
    group: 'career',
    label: {
      en: 'Activities',
      id: 'Aktivitas',
      tr: 'Etkinlikler'
    },
    shortDesc: {
      en: 'Mentorship, workshops, laboratory practicums & organizations',
      id: 'Mentoring, lokakarya, asisten praktikum & organisasi',
      tr: 'Mentorluk, atölyeler, laboratuvar asistanlığı ve topluluklar'
    },
    highlightStat: {
      en: `${ACTIVITIES_DATA.length} Programs`,
      id: `${ACTIVITIES_DATA.length} Kegiatan`,
      tr: `${ACTIVITIES_DATA.length} Program`
    },
    accent: 'emerald'
  },
  {
    id: 'recommendations',
    path: '/recommendations',
    sectionNumber: '10',
    group: 'career',
    label: {
      en: 'Recommendations',
      id: 'Rekomendasi',
      tr: 'Tavsiyeler'
    },
    shortDesc: {
      en: 'Verified LinkedIn testimonials from managers and mentors',
      id: 'Testimoni LinkedIn terverifikasi dari manajer dan mentor',
      tr: 'Yöneticilerden ve mentorlardan doğrulanmış LinkedIn referansları'
    },
    highlightStat: {
      en: `${LINKEDIN_RECOMMENDATIONS.length} Testimonials`,
      id: `${LINKEDIN_RECOMMENDATIONS.length} Testimoni`,
      tr: `${LINKEDIN_RECOMMENDATIONS.length} Referans`
    },
    accent: 'indigo'
  },
  {
    id: 'references',
    path: '/references',
    sectionNumber: '11',
    group: 'career',
    label: {
      en: 'References',
      id: 'Referensi',
      tr: 'Referanslar'
    },
    shortDesc: {
      en: 'Academic advisors and corporate supervisors ready to endorse',
      id: 'Dosen pembimbing dan supervisor perusahaan terverifikasi',
      tr: 'Görüşmeye hazır akademik danışmanlar ve kurumsal yöneticiler'
    },
    highlightStat: {
      en: `${REFERENCES.length} Referees`,
      id: `${REFERENCES.length} Referensi`,
      tr: `${REFERENCES.length} Kişi`
    },
    accent: 'amber'
  },
  {
    id: 'contact',
    path: '/contact',
    sectionNumber: '12',
    group: 'connect',
    label: {
      en: 'Contact',
      id: 'Kontak',
      tr: 'İletişim'
    },
    shortDesc: {
      en: 'Direct email outreach, portfolio QR code & inquiry form',
      id: 'Kirim email langsung, kode QR portofolio & formulir pesan',
      tr: 'Doğrudan e-posta, portföy QR kodu ve iletişim formu'
    },
    highlightStat: {
      en: 'Direct Email',
      id: 'Email Langsung',
      tr: 'Doğrudan E-posta'
    },
    accent: 'teal'
  }
];

export function getPageMeta(pageId: PageId): PageRouteMeta {
  return PORTFOLIO_PAGES.find((p) => p.id === pageId) || PORTFOLIO_PAGES[0];
}

export function resolvePageFromLocation(pathname: string, hash: string): PageId {
  const cleanHash = hash.replace(/^#/, '').toLowerCase();
  const hashMap: Record<string, PageId> = {
    '': 'home',
    top: 'home',
    about: 'home',
    education: 'education',
    skills: 'skills',
    projects: 'projects',
    'credentials-section': 'credentials',
    credentials: 'credentials',
    certifications: 'credentials',
    publications: 'credentials',
    awards: 'awards',
    experience: 'experience',
    activities: 'activities',
    recommendations: 'recommendations',
    references: 'references',
    contact: 'contact'
  };

  if (cleanHash && hashMap[cleanHash]) {
    return hashMap[cleanHash];
  }

  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const matched = PORTFOLIO_PAGES.find((p) => p.path === normalizedPath);
  if (matched) return matched.id;

  return 'home';
}

export function getPrevNextPages(currentPage: PageId): {
  prev: PageRouteMeta | null;
  next: PageRouteMeta | null;
} {
  const idx = PORTFOLIO_PAGES.findIndex((p) => p.id === currentPage);
  if (idx === -1) return { prev: null, next: PORTFOLIO_PAGES[1] };

  return {
    prev: idx > 0 ? PORTFOLIO_PAGES[idx - 1] : null,
    next: idx < PORTFOLIO_PAGES.length - 1 ? PORTFOLIO_PAGES[idx + 1] : null
  };
}
