import { Language } from '../types/portfolio';

export function pickLang<T>(lang: Language, en: T, id: T, tr: T): T {
  if (lang === 'id') return id;
  if (lang === 'tr') return tr;
  return en;
}
