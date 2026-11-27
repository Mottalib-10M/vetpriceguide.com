/**
 * One page = ONE data file in `src/content/actes/`: text, FAQ, the acts it covers, calculator defaults and links.
 * Routes, menus, footer, sitemap, schemas and sources are read from it.
 */
import type { Params } from './engine/params';
import type { ActeId, Pays, TypeId, Espece } from './engine/prix';

export type Lang = 'en';
export type Group = 'neuter' | 'dental' | 'routine' | 'surgery' | 'tests' | 'end';
export interface FAQ { q: string; a: string }

/** Writing tools passed to every page body: internal links, tables, the engine. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  num: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: string, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

/** Calculator settings for a page. */
export interface Outil { actes: ActeId[]; pays?: Pays; types?: TypeId[]; espece?: Espece; taille?: string }

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 to 60 characters, key term first, year included (RECETTE §11). */
  title: string;
  /** 150 to 160 characters. */
  description: string;
  h1: string;
  intro: (h: Helpers) => string;
  /** Quotable block: ONE paragraph of at least 120 words (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  outil: Outil;
  related: string[];
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
