import type { Locale } from './config';
import type { Dictionary } from './types';
import { en } from './dictionaries/en';
import { de } from './dictionaries/de';
import { fr } from './dictionaries/fr';
import { es } from './dictionaries/es';
import { ja } from './dictionaries/ja';
import type { LearningContentByCategory } from './types';
import type { LegalContent } from './legal/types';
import { enContent } from './content/en';
import { deContent } from './content/de';
import { frContent } from './content/fr';
import { esContent } from './content/es';
import { jaContent } from './content/ja';
import { enLegal } from './legal/en';
import { deLegal } from './legal/de';
import { frLegal } from './legal/fr';
import { esLegal } from './legal/es';
import { jaLegal } from './legal/ja';

const DICTIONARIES: Record<Locale, Dictionary> = { en, de, fr, es, ja };
const CONTENT: Record<Locale, LearningContentByCategory> = {
    en: enContent,
    de: deContent,
    fr: frContent,
    es: esContent,
    ja: jaContent,
};
const LEGAL: Record<Locale, LegalContent> = {
    en: enLegal,
    de: deLegal,
    fr: frLegal,
    es: esLegal,
    ja: jaLegal,
};

/** Typed UI dictionary for a locale (English is the fallback). */
export function getDictionary(locale: Locale): Dictionary {
    return DICTIONARIES[locale] ?? DICTIONARIES.en;
}

/** Translated guide content for every puzzle variant. */
export function getLearningContent(locale: Locale): LearningContentByCategory {
    return CONTENT[locale] ?? CONTENT.en;
}

/** Translated copy for the static pages (about, privacy, terms, cookies, contact). */
export function getLegalContent(locale: Locale): LegalContent {
    return LEGAL[locale] ?? LEGAL.en;
}

export { format } from './format';
