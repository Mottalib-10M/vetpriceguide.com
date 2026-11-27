import { describe, expect, it } from 'vitest';
import { resume, lignes, horsTaille, juger, prix, fourchette, LIGNES, PAYS, ACTES, TAILLES, sourcesDe, type Ligne } from './prix';
import { P } from './params';

const fake = (min: number, max: number, extra: Partial<Ligne> = {}): Ligne => ({ acte: 'spay_dog', pays: 'US', type: 'private', src: 'x', fournisseur: `f${min}`, lieu: '', quoi: '', min, max, ...extra });

describe('data integrity', () => {
  it('every line is a positive published price with min ≤ max, a known act, country, type and source', () => {
    for (const l of LIGNES) {
      expect(l.min).toBeGreaterThan(0);
      expect(l.max).toBeGreaterThanOrEqual(l.min);
      expect(ACTES).toContain(l.acte);
      expect(PAYS).toContain(l.pays);
      expect(P.types).toHaveProperty(l.type);
      expect(P.sources).toHaveProperty(l.src);
    }
  });
  it('every source has an https URL and a read date', () => {
    for (const s of Object.values(P.sources) as Array<{ url: string; retrieved: string }>) {
      expect(s.url).toMatch(/^https?:\/\//);
      expect(s.retrieved).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
  it('the high-volume acts have prices in all six countries', () => {
    for (const a of ['spay_dog', 'neuter_dog', 'spay_cat', 'neuter_cat', 'consult'] as const) for (const p of PAYS) expect(resume([a], p)).not.toBeNull();
  });
});

describe('resume: two medians and the full spread', () => {
  it('is null when nothing is published (never a zero)', () => {
    expect(resume(['mri_dog'], 'NZ')).toBeNull();
  });
  it('usual range lies inside the full spread', () => {
    for (const a of ACTES) for (const p of PAYS) {
      const r = resume([a], p);
      if (!r) continue;
      expect(r.bas).toBeLessThanOrEqual(r.typBas);
      expect(r.typBas).toBeLessThanOrEqual(r.typHaut);
      expect(r.typHaut).toBeLessThanOrEqual(r.haut);
      expect(r.n).toBe(lignes([a], p).length);
      expect(Math.round(r.moinsCher.min)).toBe(r.bas);
    }
  });
  it('below three prices, the usual range is the whole spread (no median of two)', () => {
    for (const a of ACTES) for (const p of PAYS) {
      const r = resume([a], p);
      if (r && r.n < 3) expect([r.typBas, r.typHaut]).toEqual([r.bas, r.haut]);
    }
  });
  it('the cheapest provider is the low end, and the type filter keeps only that type', () => {
    const r = resume(['spay_cat'], 'UK', { types: ['charity'] });
    if (r) expect(r.types).toEqual(['charity']);
  });
});

describe('filters', () => {
  it('survey averages are left out unless asked for, and the size table keeps only banded lines', () => {
    for (const p of PAYS) for (const l of lignes(['spay_dog'], p)) expect(l.type).not.toBe('survey');
    for (const l of lignes(['spay_dog'], 'UK', { bande: true })) expect(l.kg).toBeTruthy();
  });
  it('once a size is chosen, a by-weight range with unread bands is left out', () => {
    const t = TAILLES.find((x) => x.id === 'large')!;
    for (const p of PAYS) for (const l of lignes(['spay_dog'], p, { kg: t.kg })) if (!l.kg && l.min < l.max) expect(l.quoi).not.toMatch(/weight|\bkg\b|size/i);
  });
  it('home visits are not mixed into clinic prices, but come back when asked for', () => {
    for (const p of PAYS) for (const l of lignes(['euthanasia_dog'], p)) expect(l.type).not.toBe('home');
    expect(lignes(['euthanasia_dog'], 'AU', { types: ['home'] }).length).toBeGreaterThan(0);
  });
  it('a weight keeps lines whose band contains it, plus lines with no band', () => {
    const t = TAILLES.find((x) => x.id === 'small')!;
    for (const l of lignes(['spay_dog'], 'IE', { kg: t.kg })) if (l.kg) expect(t.kg >= l.kg[0] && t.kg <= l.kg[1]).toBe(true);
  });
  it('a species drops lines marked for the other species', () => {
    for (const l of lignes(['cremation_individual'], 'UK', { espece: 'cat' })) expect(l.espece === 'dog').toBe(false);
  });
});

describe('verdict on a quote', () => {
  const r = { pays: 'US' as const, n: 3, fournisseurs: 3, bas: 100, haut: 900, typBas: 200, typHaut: 500, moinsCher: fake(100, 150), types: ['private' as const] };
  it.each([[150, 'bas'], [200, 'typique'], [500, 'typique'], [501, 'haut'], [900, 'haut'], [901, 'audela']])('%i → %s', (q, v) => {
    expect(juger(q, r)).toBe(v);
  });
});

describe('formatting', () => {
  it('each country keeps its own currency, whole units, never converted', () => {
    expect(prix(1234.5, 'US')).toBe('$1,235');
    expect(prix(250, 'UK')).toBe('£250');
    expect(prix(250, 'IE')).toBe('€250');
    expect(prix(250, 'CA')).toBe('CA$250');
    expect(prix(250, 'AU')).toBe('A$250');
    expect(prix(250, 'NZ')).toBe('NZ$250');
    expect(fourchette(80, 80, 'UK')).toBe('£80');
  });
  it('sources of an act are the sources of its lines', () => {
    const s = sourcesDe(['pyometra_surgery']);
    expect(s.length).toBeGreaterThan(0);
    for (const k of s) expect(LIGNES.some((l) => l.src === k && l.acte === 'pyometra_surgery')).toBe(true);
  });
});

describe('price lists by weight with one range for every size', () => {
  it('a band like « <25 kg to 60+ kg » is no weight band: left out of a chosen size, listed apart', () => {
    const liv = LIGNES.find((l) => l.acte === 'spay_dog' && l.pays === 'UK' && l.fournisseur.startsWith('University of Liverpool'))!;
    expect(liv.kg).toBeNull();
    expect(lignes(['spay_dog'], 'UK', { kg: 33, espece: 'dog' })).not.toContain(liv);
    expect(horsTaille(['spay_dog'], 'UK', { kg: 33, espece: 'dog' })).toContain(liv);
    expect(horsTaille(['spay_dog'], 'UK', { kg: null })).toEqual([]);
  });
});

describe('size table', () => {
  it('compares the same clinics: the smallest dog never costs more than the largest', async () => {
    const M = await import('./prix');
    const { tableTailles } = await import('../blocs');
    const h = { M, P, table: (_hd: string[], rows: string[][]) => JSON.stringify(rows) } as never;
    const n = (x: string) => Number(x.replace(/[^\d.]/g, ''));
    for (const a of ['spay_dog', 'neuter_dog'] as const) for (const row of JSON.parse(tableTailles(h, a, {}))) expect(n(row[1])).toBeLessThanOrEqual(n(row[2]));
  });
});

// Tour 13 (tour 12: « £296 bitch spay (from) » shown bare as the cheapest; « $359 typical » read against a large-dog verdict).
describe('« from » prices and what each table covers', () => {
  it('a « from » price is recognised, a source wording is not', async () => {
    const { aPartirDe, prixMin } = await import('./prix');
    expect(aPartirDe(fake(296, 296, { quoi: 'bitch spay (from)' }))).toBe(true);
    expect(aPartirDe(fake(315, 315, { quoi: 'dog spay (procedure only fee, from)' }))).toBe(true);
    expect(aPartirDe(fake(3300, 4200, { quoi: 'TPLO (from a clinical-study consent form)' }))).toBe(false);
    expect(prixMin(fake(296, 296, { quoi: 'bitch spay (from)' }), 'US')).toBe('from $296');
    expect(prixMin(fake(296, 296, { quoi: 'bitch spay' }), 'US')).toBe('$296');
  });
  it('country tables say sizes, clinics and count; a « from » cheapest is said « from »', async () => {
    const { tablePays, tableTypes, tableTailles } = await import('../blocs');
    const M = await import('./index');
    const vu: { hd: string[]; rows: string[][]; cap?: string }[] = [];
    const h = { M, P, table: (hd: string[], rows: string[][], cap?: string) => { vu.push({ hd, rows, cap }); return ''; } } as never;
    tablePays(h, ['spay_dog'], {}); tableTypes(h, ['spay_dog'], {}, 'By kind.'); tableTailles(h, 'spay_dog', {}, '');
    expect(vu[0].hd[1]).toBe('Typical price, all sizes, all clinics');
    const uk = vu[0].rows.find((r) => r[0] === P.pays.UK.nom)!;
    const l0 = lignes(['spay_dog'], 'UK')[0];
    expect(uk[3].startsWith(M.aPartirDe(l0) || l0.min < l0.max ? 'from ' : '£')).toBe(true);
    for (const r of vu[1].rows) for (const c of r.slice(1)) expect(c === '–' || /\(\d+ prices?\)$/.test(c)).toBe(true);
    expect(vu[1].cap).toBe('By kind. All sizes.');
    expect(vu[2].hd[2]).toContain('lists by weight only');
  });
  it('UK large dog: the size’s cheapest is a « from » price (the case of tour 12)', async () => {
    const { aPartirDe } = await import('./prix');
    const ls = lignes(['spay_dog'], 'UK', { kg: 33 });
    expect(aPartirDe(ls[0])).toBe(true);
    expect(ls.some((l) => l.type === 'private' && !aPartirDe(l))).toBe(false);
    expect(horsTaille(['spay_dog'], 'UK', { kg: 33 }).some((l) => l.type === 'private' && !aPartirDe(l))).toBe(true);
  });
});
