import { Language } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/homeData';
import { PageId, getPageMeta } from './navigation';
import { getProjectSeoMeta } from '../data/projectSeoData';
import { pickLang } from './i18n';

interface SyncDocumentSeoParams {
  currentPage: PageId;
  selectedProjectId?: string | null;
  lang: Language;
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string): void {
  if (typeof document === 'undefined') return;
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  if (typeof document === 'undefined') return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertStructuredData(payload: Record<string, unknown>): void {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('portfolio-structured-data');
  if (!script) {
    script = document.createElement('script');
    script.id = 'portfolio-structured-data';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function resolveAbsoluteUrl(pathOrUrl: string, queryKey?: string, queryValue?: string): string {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://faiznimatulhaq.portfolio';

  try {
    const resolved = new URL(pathOrUrl, origin);
    if (queryKey && queryValue) {
      resolved.searchParams.set(queryKey, queryValue);
    }
    return resolved.toString();
  } catch {
    const base = pathOrUrl.startsWith('/') ? `${origin}${pathOrUrl}` : `${origin}/${pathOrUrl}`;
    if (queryKey && queryValue) {
      const separator = base.includes('?') ? '&' : '?';
      return `${base}${separator}${encodeURIComponent(queryKey)}=${encodeURIComponent(queryValue)}`;
    }
    return base;
  }
}

export function syncDocumentSeo({ currentPage, selectedProjectId, lang }: SyncDocumentSeoParams): void {
  if (typeof document === 'undefined') return;

  const pageMeta = getPageMeta(currentPage);
  const projectSeo = currentPage === 'projects' ? getProjectSeoMeta(selectedProjectId) : null;

  let formattedTitle: string;
  let description: string;
  let ogTitle: string;
  let ogType: 'website' | 'article';
  let canonicalUrl: string;
  let ogImageUrl: string;
  let ogImageAlt: string;

  if (projectSeo) {
    const projectTitle = projectSeo.title[lang];
    const projectsSectionLabel = pageMeta.label[lang];
    formattedTitle = `${projectTitle} — ${projectsSectionLabel} | ${PERSONAL_INFO.name}`;
    ogTitle = formattedTitle;
    description = projectSeo.description[lang];
    ogType = 'article';
    canonicalUrl = resolveAbsoluteUrl(projectSeo.path);
    // Attach unique project query identifier so every project case study resolves a distinct OpenGraph image URL
    ogImageUrl = resolveAbsoluteUrl(projectSeo.image, 'project', projectSeo.id);
    ogImageAlt = `${projectTitle} — ${projectSeo.categoryLabel[lang]}`;

    upsertStructuredData({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: projectTitle,
      description,
      image: ogImageUrl,
      url: canonicalUrl,
      keywords: projectSeo.keywords.join(', '),
      inLanguage: lang,
      author: {
        '@type': 'Person',
        name: PERSONAL_INFO.name,
        email: PERSONAL_INFO.email,
        sameAs: [PERSONAL_INFO.linkedin, PERSONAL_INFO.credly]
      }
    });
  } else {
    const sectionLabel =
      currentPage === 'home'
        ? pickLang(
            lang,
            'Data Analyst Portfolio',
            'Portofolio Data Analyst',
            'Veri Analisti Portfolyosu'
          )
        : pageMeta.label[lang];

    formattedTitle = `${sectionLabel} | ${PERSONAL_INFO.name}`;
    ogTitle = formattedTitle;
    description =
      currentPage === 'home'
        ? pickLang(
            lang,
            "Portfolio of Faiz Ni'matul Haq, Certified Power BI Data Analyst & Best Talent Indonesia Next, showcasing analytics innovations, awards, and credentials.",
            "Portofolio Faiz Ni'matul Haq, Certified Power BI Data Analyst & Best Talent Indonesia Next, menampilkan inovasi analitik, penghargaan, dan sertifikasi resmi.",
            "Sertifikalı Power BI Veri Analisti Faiz Ni'matul Haq'ın veri analitiği projeleri, ödülleri ve doğrulanmış sertifikalarını içeren portfolyosu."
          )
        : `${sectionLabel} — ${pageMeta.shortDesc[lang]}`;

    ogType = 'website';
    canonicalUrl = resolveAbsoluteUrl(pageMeta.path);
    ogImageUrl = resolveAbsoluteUrl(PERSONAL_INFO.heroPortrait, 'section', currentPage);
    ogImageAlt = `${sectionLabel} — ${PERSONAL_INFO.name}`;

    upsertStructuredData({
      '@context': 'https://schema.org',
      '@type': currentPage === 'home' ? 'ProfilePage' : 'CollectionPage',
      name: formattedTitle,
      description,
      url: canonicalUrl,
      image: ogImageUrl,
      inLanguage: lang,
      mainEntity: {
        '@type': 'Person',
        name: PERSONAL_INFO.name,
        jobTitle: 'Certified Power BI Data Analyst',
        email: PERSONAL_INFO.email,
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: PERSONAL_INFO.university
        },
        sameAs: [PERSONAL_INFO.linkedin, PERSONAL_INFO.credly]
      }
    });
  }

  document.title = formattedTitle;

  upsertCanonicalLink(canonicalUrl);
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('property', 'og:type', ogType);
  upsertMetaTag('property', 'og:site_name', PERSONAL_INFO.name);
  upsertMetaTag('property', 'og:title', ogTitle);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:image', ogImageUrl);
  upsertMetaTag('property', 'og:image:alt', ogImageAlt);
  upsertMetaTag('property', 'og:url', canonicalUrl);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', ogTitle);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', ogImageUrl);
}
