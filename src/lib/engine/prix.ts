/**
 * Published vet prices, act × country × kind of provider (params-2026.json, RECETTE §4).
 * There is no official vet fee scale in any of the six countries: prices are free. We only show what providers
 * PUBLISH, each line with its provider, place, what it includes, and its dates. Every figure shown anywhere on the
 * site comes from `resume()` below, which also says which set it covers (MASTERFACTORY §17.9 point 4).
 *  - full spread: lowest published low end → highest published high end;
 *  - typical range: median of the published low ends → median of the published high ends;
 *  - verdict on a quote: below / typical / upper part of what is published / above everything published.
 */
import { P } from './params';

export type Pays = keyof typeof P.pays;
export type ActeId = keyof typeof P.actes;
export type TypeId = keyof typeof P.types;
export type Espece = 'dog' | 'cat';
export interface Ligne {
  acte: ActeId; pays: Pays; type: TypeId; src: string; fournisseur: string; lieu: string; quoi: string;
  espece?: Espece | null; kg?: [number, number] | null; min: number; max: number;
}
export const PAYS = Object.keys(P.pays) as Pays[];
export const ACTES = Object.keys(P.actes) as ActeId[];
export const TYPES = Object.keys(P.types) as TypeId[];
export const LIGNES = P.prix as unknown as Ligne[];
/** Dog sizes offered by the calculator: [label, representative kg]. */
export const TAILLES = P.tailles as Array<{ id: string; label: string; kg: number }>;

/** `bande`: only lines published with a weight band (for the size table). */
export interface Filtre { types?: TypeId[]; kg?: number | null; espece?: Espece | null; bande?: boolean }

/** A range priced "by weight" whose bands we could not read: its low end is a small dog's price, so it is left out once a size is chosen. */
export const parPoids = (l: Ligne) => l.min < l.max && /weight|kg\b|\blbs?\b|size/i.test(l.quoi);

/** A « from » price (« bitch spay (from) »): the provider's lowest possible price, not what a given pet costs (tour 12).
 *  « (from a clinical-study consent form) » is a source, not a « from » price. */
export const aPartirDe = (l: Ligne) => /\(from\)|,\s*from\b|\b(?:est\.|starting) from\b|"from"/i.test(l.quoi);
/** A line's lowest price, with « from » when it is a starting price or the low end of a range. */
export const prixMin = (l: Ligne, pays: Pays) => `${aPartirDe(l) || l.min < l.max ? 'from ' : ''}${prix(l.min, pays)}`;

/** Published lines for one or several acts in one country, cheapest first. */
export function lignes(actes: ActeId[], pays: Pays, f: Filtre = {}): Ligne[] {
  return LIGNES.filter((l) => actes.includes(l.acte) && l.pays === pays
    // A survey's average is not a provider's price, and a home visit is not a clinic price: both only when asked for by name.
    && (f.types?.length ? f.types.includes(l.type) : l.type !== 'survey' && l.type !== 'home')
    && (!f.bande || !!l.kg)
    && (!f.espece || !l.espece || l.espece === f.espece)
    && (f.kg == null || (l.kg ? f.kg >= l.kg[0] && f.kg <= l.kg[1] : !parPoids(l))))
    .sort((a, b) => a.min - b.min || a.max - b.max);
}

/** Price lists "by weight" left out once a size is chosen (one range for every size): shown beside the result, never counted. */
export function horsTaille(actes: ActeId[], pays: Pays, f: Filtre): Ligne[] {
  return f.kg == null ? [] : lignes(actes, pays, { ...f, kg: null }).filter((l) => !l.kg && parPoids(l));
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export interface Resume {
  pays: Pays;
  /** Number of published price lines, and of distinct providers, in the set. */
  n: number; fournisseurs: number;
  bas: number; haut: number;
  typBas: number; typHaut: number;
  moinsCher: Ligne;
  types: TypeId[];
}

/** The one function behind every range on the site. null = nothing published was found for that set. */
export function resume(actes: ActeId[], pays: Pays, f: Filtre = {}): Resume | null {
  const ls = lignes(actes, pays, f);
  if (!ls.length) return null;
  const bas = Math.round(Math.min(...ls.map((l) => l.min))), haut = Math.round(Math.max(...ls.map((l) => l.max)));
  // Two prices make no middle: below three lines the usual range is the whole spread.
  const peu = ls.length < 3;
  return {
    pays, n: ls.length, fournisseurs: new Set(ls.map((l) => l.fournisseur)).size, bas, haut,
    typBas: peu ? bas : Math.round(median(ls.map((l) => l.min))), typHaut: peu ? haut : Math.round(median(ls.map((l) => l.max))),
    moinsCher: ls[0], types: TYPES.filter((t) => ls.some((l) => l.type === t)),
  };
}

export type Verdict = 'bas' | 'typique' | 'haut' | 'audela';
/** Where a quote sits against what is published for the same set. */
export function juger(devis: number, r: Resume): Verdict {
  if (devis > r.haut) return 'audela';
  if (devis > r.typHaut) return 'haut';
  if (devis < r.typBas) return 'bas';
  return 'typique';
}

/** Price in the country's own currency, whole units (RECETTE §4.1). One locale for all: CA$, A$, NZ$, £, €, $ stay distinct. */
const fmt = new Map<string, Intl.NumberFormat>();
export function prix(n: number, pays: Pays): string {
  const c = P.pays[pays].devise;
  if (!fmt.has(c)) fmt.set(c, new Intl.NumberFormat('en-US', { style: 'currency', currency: c, maximumFractionDigits: 0, minimumFractionDigits: 0 }));
  return fmt.get(c)!.format(n);
}
export const fourchette = (a: number, b: number, pays: Pays) => (a === b ? prix(a, pays) : `${prix(a, pays)} to ${prix(b, pays)}`);
/** The set a range covers, said in words next to it (§17.9). */
export const ensemble = (r: Resume) => `${r.n} published price${r.n > 1 ? 's' : ''} from ${r.fournisseurs} provider${r.fournisseurs > 1 ? 's' : ''} in ${P.pays[r.pays].dans}`;
/** Sources used by a set of acts, all countries. */
export const sourcesDe = (actes: ActeId[]) => [...new Set(LIGNES.filter((l) => actes.includes(l.acte)).map((l) => l.src))];
/** Publication date as the source shows it: full date, month, year, or "no date shown" (§17.9 point 7). */
export function datePublication(s: string | null | undefined): string {
  if (!s) return 'no date shown';
  const [y, m, d] = s.split('-').map(Number);
  const mois = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return d ? `${d} ${mois[m - 1]} ${y}` : m ? `${mois[m - 1]} ${y}` : String(y);
}

/** How many published prices in the set are entirely below the quote (said next to the verdict). */
export const plusBas = (devis: number, ls: Ligne[]) => ls.filter((l) => l.max < devis).length;
