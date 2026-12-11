export type Language = 'en' | 'id' | 'tr';

export interface LocalizedText {
  en: string;
  id: string;
  tr: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
  tr: string[];
}

export type ProjectAnalyticsCategory =
  | 'power-bi'
  | 'sql'
  | 'data-visualization'
  | 'machine-learning'
  | 'spatial-iot';

export type ProjectIndustryCategory =
  | 'enterprise-bi'
  | 'healthcare'
  | 'maritime-defense'
  | 'sme-commerce'
  | 'smart-safety';

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: 'data-bi' | 'iot-ai' | 'marine-ar';
  analyticsCategories: ProjectAnalyticsCategory[];
  industry: ProjectIndustryCategory;
  industryLabel: LocalizedText;
  categoryLabel: LocalizedText;
  awardBadge?: {
    en: string;
    id: string;
    tr: string;
    type: 'gold' | 'silver' | 'honor';
  };
  image: string;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  impact: LocalizedText;
  tags: string[];
  metrics: {
    label: LocalizedText;
    value: string;
  }[];
  externalLink?: string;
}

export interface CredlyBadge {
  id: string;
  title: string;
  issuer: 'Microsoft' | 'AWS' | 'Adobe' | 'PMI' | 'Cisco' | 'Coursera & Others';
  credlyId: string;
  issueDate: string;
  badgeUrl: string;
  level: string;
  description: LocalizedText;
  skills: string[];
  featured?: boolean;
  certificateUrl?: string;
  thumbnailUrl?: string;
  imageUrl?: string;
}

export interface AwardItem {
  id: string;
  year: string;
  medal: 'gold' | 'silver' | 'finalist' | 'honor';
  title: LocalizedText;
  organization: string;
  location: string;
  description: LocalizedText;
  highlightProject?: string;
  certificateUrl?: string;
  thumbnailUrl?: string;
  imageUrl?: string;
}

export interface ExperienceItem {
  role: LocalizedText;
  organization: string;
  period: string;
  location: string;
  type: string;
  achievements: LocalizedList;
}

export interface SkillCategory {
  title: LocalizedText;
  skills: {
    name: string;
    level: string;
    iconName?: string;
  }[];
}

export interface PublicationItem {
  id: string;
  title: LocalizedText;
  journalOrVenue: string;
  year: string;
  category: 'marine-spatial' | 'health-tech' | 'social-analytics' | 'policy-sdg';
  authors: string[];
  abstract: LocalizedText;
  keyFindings: LocalizedList;
  methodology: LocalizedText;
  citation: string;
  tags: string[];
  awardNote?: LocalizedText;
}

export interface ReferenceItem {
  id: string;
  name: string;
  role: LocalizedText;
  organization: string;
  relationship: LocalizedText;
  quote: LocalizedText;
  contactEmail?: string;
  linkedinUrl?: string;
  verified: boolean;
  avatarInitial: string;
  date?: string;
  categoryLabel?: LocalizedText;
}

export interface RecommendationItem {
  id: string;
  name: string;
  role: LocalizedText;
  organization: string;
  relationship: LocalizedText;
  quote: LocalizedText;
  date: string;
  categoryLabel: LocalizedText;
  linkedinUrl: string;
  verified: boolean;
  avatarInitial: string;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  field: LocalizedText;
  institution: string;
  period: string;
  location: string;
  gpa?: string;
  honors?: LocalizedText;
  description: LocalizedText;
  thesis?: {
    title: LocalizedText;
    description: LocalizedText;
  };
  keyHighlights: LocalizedList;
  coursework?: string[];
  documentUrl?: string;
}

export interface ActivityItem {
  id: string;
  title: LocalizedText;
  role: LocalizedText;
  organization: string;
  period: string;
  category: 'leadership' | 'mentorship' | 'competition' | 'delegation';
  categoryLabel: LocalizedText;
  summary: LocalizedText;
  impactBullets: LocalizedList;
  tags: string[];
}
