/** Tables generated from the engine, reused by page bodies (data, not prose: §6.2). */
import type { Helpers } from './guide-types';
import type { ActeId, Filtre, Ligne, Pays, TypeId } from './engine/prix';

/** What a table covers, in words (tour 12: « $359 typical » read against a large-dog verdict): sizes, then kinds of clinic. */
export function portee(h: Helpers, actes: ActeId[], f: Filtre = {}): string {
  const A = h.P.actes as Record<string, { poids: boolean }>, T = h.P.types as Record<string, { court: string }>;
  const tailles = f.kg == null && f.espece !== 'cat' && actes.some((a) => A[a].poids) ? 'all sizes' : '';
  const qui = f.types?.length ? f.types.map((t) => T[t].court).join(' and ') : actes.some((a) => a.startsWith('cremation')) ? 'all providers' : 'all clinics';
  return [tailles, qui].filter(Boolean).join(', ');
}

/** One row per country: usual range, full spread, cheapest provider, number of lines. */
export function tablePays(h: Helpers, actes: ActeId[], f: Filtre = {}, caption?: string): string {
  const { M, P } = h;
  const T = P.types as Record<string, { court: string }>;
  const rows = M.PAYS.map((p: Pays) => {
    const r = M.resume(actes, p, f);
    // A « from » price is said « from », never shown bare as the lowest (tour 12).
    return r
      ? [P.pays[p].nom, M.fourchette(r.typBas, r.typHaut, p), `${M.aPartirDe(r.moinsCher) ? 'from ' : ''}${M.fourchette(r.bas, r.haut, p)}`, `${M.prixMin(r.moinsCher, p)}, ${r.moinsCher.fournisseur} · ${T[r.moinsCher.type].court}`, `${r.n} price${r.n > 1 ? 's' : ''}, ${r.fournisseurs} provider${r.fournisseurs > 1 ? 's' : ''}`]
      : [P.pays[p].nom, 'none found', '–', '–', 'no price list'];
  });
  return h.table(['Country', `Typical price, ${portee(h, actes, f)}`, 'Lowest to highest', 'Lowest price we found', 'Based on'], rows, caption, ['l', 'r', 'r', 'l', 'r']);
}

/** The usual range for one country, in words, or an honest "none found". */
export function dit(h: Helpers, actes: ActeId[], pays: Pays, f: Filtre = {}): string {
  const r = h.M.resume(actes, pays, f);
  return r ? `${h.M.fourchette(r.typBas, r.typHaut, pays)} (${r.n < 3 ? "lowest to highest of" : "half lower, half higher, among"} ${h.M.ensemble(r)})` : `no price list we could read and date in ${h.P.pays[pays].nom}`;
}
/** Short form: just the usual range. */
export function court(h: Helpers, actes: ActeId[], pays: Pays, f: Filtre = {}): string {
  const r = h.M.resume(actes, pays, f);
  return r ? h.M.fourchette(r.typBas, r.typHaut, pays) : 'no published price found';
}

/** Usual range by dog size, one column per country that publishes weight-based prices for the act. */
export function tableTailles(h: Helpers, acte: ActeId, f: Filtre = {}, caption?: string): string {
  const { M, P } = h;
  // Same clinics on both sides: each list that goes by weight gives its smallest-dog and largest-dog price
  // (bands of different clinics put side by side made a medium dog look cheaper than a small one).
  const parListe = (p: Pays): Array<[number, number]> => {
    const ls: Ligne[] = M.lignes([acte], p, f);
    const parts: Array<[number, number]> = ls.filter((l) => !l.kg && M.parPoids(l)).map((l) => [l.min, l.max]);
    const bandes = new Map<string, Ligne[]>();
    for (const l of ls.filter((x) => x.kg)) bandes.set(l.fournisseur, [...(bandes.get(l.fournisseur) ?? []), l]);
    for (const b of bandes.values()) if (b.length > 1) parts.push([Math.min(...b.map((l) => l.min)), Math.max(...b.map((l) => l.max))]);
    return parts;
  };
  const med = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const rows = M.PAYS.map((p: Pays) => [p, parListe(p)] as const).filter(([, x]) => x.length >= 2)
    .map(([p, x]) => [P.pays[p].nom, M.prix(med(x.map((y) => y[0])), p), M.prix(med(x.map((y) => y[1])), p), String(x.length)]);
  if (!rows.length) return '';
  return h.table(['Country', 'Smallest dog (lists by weight only)', 'Largest dog (lists by weight only)', 'Price lists by weight'], rows, `${caption ?? ''} Providers that price by weight, mostly private practices: the middle of what each asks for its smallest and for its largest dogs. One-price-for-all clinics are left out, so these figures can sit above the typical price.`.trim(), ['l', 'r', 'r', 'r']);
}

/** Usual range per kind of provider in each country (low-cost vs private vs specialist). */
export function tableTypes(h: Helpers, actes: ActeId[], f: Filtre = {}, caption?: string): string {
  const { M, P } = h;
  const T = P.types as Record<string, { court: string }>;
  const types = M.TYPES.filter((t) => t !== 'survey' && M.PAYS.some((p: Pays) => M.resume(actes, p, { ...f, types: [t] })));
  // Each cell says how many prices it rests on (tour 12: a 2-price cell read against a 25-price result).
  const cel = (p: Pays, t: TypeId) => { const r = M.resume(actes, p, { ...f, types: [t] }); return r ? `${M.fourchette(r.typBas, r.typHaut, p)} (${r.n} price${r.n > 1 ? 's' : ''})` : '–'; };
  const rows = M.PAYS.map((p: Pays) => [P.pays[p].nom, ...types.map((t) => cel(p, t))]);
  const tailles = portee(h, actes, f).startsWith('all sizes') ? ' All sizes.' : '';
  return h.table(['Country', ...types.map((t) => T[t].court[0].toUpperCase() + T[t].court.slice(1))], rows, caption ? `${caption}${tailles}` : caption, ['l', ...types.map(() => 'r' as const)]);
}

/** "A in the United States, B in the United Kingdom and C in Canada": only countries with a published price. */
export function listePays(h: Helpers, actes: ActeId[], f: Filtre = {}, max = 6): string {
  const parts = h.M.PAYS.map((p: Pays) => [p, h.M.resume(actes, p, f)] as const).filter(([, r]) => r).slice(0, max)
    .map(([p, r]) => `${h.M.fourchette(r!.typBas, r!.typHaut, p)} in ${h.P.pays[p].dans}`);
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0] ?? 'no published price in any of the six countries';
}
/** listePays for the page intro, plus one hidden line per country: the checker shows the visitor's country alone (VetTool). */
export function introPays(h: Helpers, actes: ActeId[], f: Filtre = {}, max = 6): string {
  const un = (p: Pays) => { const r = h.M.resume(actes, p, f); return r ? `${h.M.fourchette(r.typBas, r.typHaut, p)} in ${h.P.pays[p].dans}` : `no published price in ${h.P.pays[p].dans}`; };
  return `<span data-intro-tous>${listePays(h, actes, f, max)}</span>${h.M.PAYS.map((p: Pays) => `<span data-intro-pays="${p}" hidden>${un(p)}</span>`).join('')}`;
}
/** Countries where nothing is published for the set, in words (or ''). */
export function paysSans(h: Helpers, actes: ActeId[], f: Filtre = {}): string {
  const s = h.M.PAYS.filter((p: Pays) => !h.M.resume(actes, p, f)).map((p: Pays) => h.P.pays[p].dans);
  return s.length > 1 ? `${s.slice(0, -1).join(', ')} and ${s[s.length - 1]}` : s[0] ?? '';
}

/** End of life, one row per country: euthanasia at a clinic, at home, individual cremation, and the two added up. */
export function tableAdieu(h: Helpers, espece: 'dog' | 'cat', caption?: string): string {
  const { M, P } = h;
  const acte = espece === 'dog' ? 'euthanasia_dog' : 'euthanasia_cat';
  const crem = { espece, ...(espece === 'cat' ? { kg: 4 } : {}) };
  const clinique = { types: ['charity', 'private', 'specialist'] as TypeId[] };
  const rows = M.PAYS.map((p: Pays) => {
    const e = M.resume([acte], p, clinique), d = M.resume([acte], p, { types: ['home'] }), c = M.resume(['cremation_individual'], p, crem);
    const f = (r: ReturnType<typeof M.resume>) => (r ? M.fourchette(r.typBas, r.typHaut, p) : '–');
    const plus = (a: typeof e) => (a && c ? M.fourchette(a.typBas + c.typBas, a.typHaut + c.typHaut, p) : '–');
    return [P.pays[p].nom, f(e), f(d), f(c), plus(e), plus(d)];
  });
  return h.table(['Country', 'Euthanasia at the clinic', 'Euthanasia at home (vet comes to you)', `Individual cremation of a ${espece}, ashes returned`, 'Clinic + cremation, added up', 'At home + cremation, added up'], rows, caption, ['l', 'r', 'r', 'r', 'r', 'r']);
}
