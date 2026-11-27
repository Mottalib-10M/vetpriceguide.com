import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'All vet prices', method: 'Method and sources', about: 'About', widget: 'Embed the price checker', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Menu labels: one or two words (§10.3). */
const GROUP_LABEL: Record<Group, string> = { neuter: 'Spay & neuter', dental: 'Dental', routine: 'Check-ups & emergency', surgery: 'Surgery', tests: 'Tests', end: 'End of life' };
const GROUP_LONG: Record<Group, string> = { neuter: 'Spay and neuter', dental: 'Dental care', routine: 'Check-ups, vaccines and emergencies', surgery: 'Surgery', tests: 'Scans and blood tests', end: 'Euthanasia and cremation' };
export const label = (id: string, _lang: Locale = 'en') => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale, court = true): NavCategory[] => GROUPS.map((g) => ({ label: (court ? GROUP_LABEL : GROUP_LONG)[g], links: inGroup(g, lang) })).filter((c) => c.links.length);
export const navDirect = (lang: Locale): NavLink[] => [link('about', lang)];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
