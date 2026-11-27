/**
 * Vet price checker: act × country × kind of provider × dog size, and a verdict on a quote.
 * Engine: lib/engine/prix.ts (every range comes from `resume`, with the set it covers said in words).
 * First render = build defaults; the shared link is applied after mount (RECETTE §17.5).
 * 2026-11-27 (factory D): the verdict on a quote is the big answer of the card, the range its secondary line; one next
 * step per verdict, drawn from the published lists (no invented procedure); money rows first (3 at most), the rest in
 * « Details ».
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { REPLI, Chevron } from '../calc/MiniSim';
import { resume, lignes, juger, prix, fourchette, ensemble, datePublication, plusBas, horsTaille, aPartirDe, prixMin, ACTES, PAYS, TAILLES, type ActeId, type Pays, type TypeId, type Espece } from '../../lib/engine/prix';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';
import type { Ton } from '../../lib/mini-types';

interface Props { lang: 'en'; id: string; actes?: string[]; pays?: string; types?: string[]; espece?: string; taille?: string; methodHref?: string }
const A = P.actes as Record<string, { label: string; court: string; espece: string | null; poids: boolean }>;
const T = P.types as Record<string, { label: string; court: string }>;
const S = P.sources as Record<string, { url: string; label: { en: string }; published: string | null; retrieved?: string }>;

// Charity clinics named the way each country knows them.
const AIDE_TYPE: Record<string, string> = {
  US: 'Your usual local vet is a private practice; humane societies, SPCAs (Societies for the Prevention of Cruelty to Animals) and shelters are charity clinics.',
  UK: 'Your usual local vet is a private practice; PDSA (People’s Dispensary for Sick Animals), Blue Cross, RSPCA and Dogs Trust clinics are charity clinics.',
  IE: 'Your usual local vet is a private practice; DSPCA, ISPCA and Dogs Trust clinics are charity clinics.',
  CA: 'Your usual local vet is a private practice; humane societies and SPCAs (Societies for the Prevention of Cruelty to Animals) are charity clinics.',
  AU: 'Your usual local vet is a private practice; RSPCA and Animal Welfare League clinics are charity clinics.',
  NZ: 'Your usual local vet is a private practice; SPCA (Society for the Prevention of Cruelty to Animals) clinics are charity clinics.',
};

// « CIC » unexplained for readers (tour 11): said in words.
const nom = (f: string) => f.replace(/\bCIC\b/, 'community interest company');
const MOT = { bas: 'low', typique: 'normal', haut: 'high', audela: 'very high' } as const;

// `t`: the answer in big; `c`: the next step (what the price lists and the method page say to check, nothing more).
const VERDICT = {
  bas: { t: 'is low', c: 'Before you book, ask what the price includes (pain relief, stitches out, check-up) and who can book: low-cost clinics often limit it by income or area.' },
  typique: { t: 'is normal', c: 'Ask for the written estimate and keep it: it lists what the price covers.' },
  haut: { t: 'is high', c: 'Ask your vet what makes it higher (weight, age, in-heat surcharge, overnight stay, tests), then compare with another clinic’s list:' },
  audela: { t: 'is very high', c: 'It can be justified (complications, referral hospital): ask for an itemised estimate, then compare with another clinic’s list:' },
} as const;

export default function VetTool({ id, actes: actesPage, pays: paysPage = 'US', types: typesPage, espece, taille: taillePage = 'all', methodHref }: Props) {
  const liste = (actesPage?.length ? actesPage : ACTES) as ActeId[];
  const [acte, setActe] = useState<ActeId>(liste[0]);
  const [pays, setPays] = useState<Pays>(paysPage as Pays);
  const [type, setType] = useState<string>(typesPage?.length === 1 ? typesPage[0] : 'all');
  const [taille, setTaille] = useState(taillePage);
  const [devis, setDevis] = useState(0);
  // What is typed; the verdict follows the button (or Enter), not every keystroke.
  const [saisie, setSaisie] = useState(0);
  // The list of prices is built only once opened: closed, it would weigh on the page text read by search engines.
  const [ouvert, setOuvert] = useState(false);
  // Fields the reader chose (the link, the remembered country and the browser's country are not a choice).
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const toucher = (k: string) => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  useEffect(() => {
    const u = readParams(window.location.search);
    const a = u.get('acte'); if (a && liste.includes(a as ActeId)) setActe(a as ActeId);
    const p = u.get('pays'); if (p && (PAYS as string[]).includes(p)) setPays(p as Pays);
    const t = u.get('type'); if (t && (t === 'all' || t in T)) setType(t);
    const z = u.get('taille'); if (z && TAILLES.some((x) => x.id === z)) setTaille(z);
    // No country in the link: the one chosen on a previous page, else the browser's (en-GB → UK…).
    if (!p) {
      let mem: string | null = null;
      try { mem = localStorage.getItem('vpg-pays'); } catch { /* storage blocked */ }
      const nav = ({ GB: 'UK', IE: 'IE', CA: 'CA', AU: 'AU', NZ: 'NZ', US: 'US' } as Record<string, string>)[(navigator.language.split('-')[1] ?? '').toUpperCase()];
      const c = mem ?? nav;
      if (c && (PAYS as string[]).includes(c)) setPays(c as Pays);
    }
    const q = Number(u.get('devis')); if (q > 0) { setDevis(q); setSaisie(q); }
  }, []);
  const choisirPays = (x: string) => { toucher('pays'); setPays(x as Pays); try { localStorage.setItem('vpg-pays', x); } catch { /* storage blocked */ } };
  useEffect(() => { updateURL({ acte: liste.length > 1 ? acte : undefined, pays, type: type === 'all' ? undefined : type, taille: A[acte].poids && (espece ?? A[acte].espece) !== 'cat' ? taille : undefined, devis: devis || undefined }); }, [acte, pays, type, taille, devis]);

  const esp = (espece ?? A[acte].espece ?? null) as Espece | null;
  // A cat is priced in the lightest weight band (cremation by weight); no weight question for cats.
  const poids = A[acte].poids && esp !== 'cat';
  const kg = poids ? (taille === 'all' ? null : TAILLES.find((x) => x.id === taille)?.kg ?? null) : A[acte].poids && esp === 'cat' ? 4 : null;
  const types: TypeId[] | undefined = type === 'all' ? (typesPage as TypeId[] | undefined) : [type as TypeId];
  const f = { types, kg, espece: esp };
  const r = resume([acte], pays, f);
  const ls = lignes([acte], pays, f);
  const hp = horsTaille([acte], pays, f);
  const hpMax = hp.length ? Math.max(...hp.map((l) => l.max)) : 0;
  const tailleMot = TAILLES.find((x) => x.id === taille)?.label.split(',')[0].toLowerCase() ?? '';
  // Types actually published for this act in this country (the list offers nothing that would come back empty).
  const typesDispo = (Object.keys(T) as TypeId[]).filter((t) => lignes([acte], pays, { types: [t], espece: esp }).length && (!typesPage?.length || typesPage.includes(t)));
  // A quote above every size-matched price but inside a by-weight list's range is high, not "above everything".
  // With by-weight lists, the size's typical rests on one-price clinics and reads low: show the size's full range instead.
  // Low end from the size's own prices (a by-weight list's lowest price is for the smallest dogs: tour 11).
  const plage = r && hp.length ? [ls.length ? Math.min(...ls.map((l) => l.min)) : Math.min(...hp.map((l) => l.min)), Math.max(...ls.map((l) => l.max), hpMax)] as const : null;
  // The size's lowest price can be a « from » price (« bitch spay (from) »): said « from » (tour 12).
  const plageTexte = plage ? `${ls.length && aPartirDe(ls[0]) && ls[0].min === plage[0] ? 'from ' : ''}${fourchette(plage[0], plage[1], pays)}` : '';
  const v0 = r && devis > 0 ? juger(devis, r) : null;
  const v = v0 === 'audela' && devis <= hpMax ? 'haut' : v0;
  // Clinics charging less than the quote: size-matched prices, plus by-weight lists even at their largest-dog price.
  const dessous = plusBas(devis, ls) + hp.filter((l) => l.max < devis).length;
  // End of life: the owner's real question is the visit plus the ashes back, so the checker adds them up.
  const adieu = acte.startsWith('euthanasia_') ? resume(['cremation_individual'], pays, { espece: esp, kg: esp === 'cat' ? 4 : kg }) : null;
  const domicile = typesDispo.includes('home');
  const chezVous = domicile && type !== 'home' ? resume([acte], pays, { ...f, types: ['home'] }) : null;
  const commune = acte.startsWith('euthanasia_') ? resume(['cremation_communal'], pays, { espece: esp, kg: esp === 'cat' ? 4 : kg }) : null;
  // With every kind of clinic mixed, say what each kind usually charges: a private-vet quote reads differently.
  const parType = type === 'all' && !typesPage?.length ? (['private', 'charity'] as TypeId[]).map((t) => [t, resume([acte], pays, { ...f, types: [t] })] as const).filter(([, x]) => x) : [];
  const devise = P.pays[pays].devise;
  // A private-vet quote read against private vets alone: the all-clinics middle mixes in low-cost clinics.
  const lieuxL = [...new Set(ls.map((l) => `${l.fournisseur} (${l.lieu})`))];
  const lieux = lieuxL.length && lieuxL.length <= 4 ? `: ${lieuxL.join('; ')}` : '';
  const prive = parType.find(([t]) => t === 'private')?.[1] ?? null;
  const vp = prive && devis > 0 ? juger(devis, prive) : null;
  useEffect(() => {
    const un = document.querySelector<HTMLElement>(`[data-intro-pays="${pays}"]`);
    if (!un) return;
    document.querySelectorAll<HTMLElement>('[data-intro-pays]').forEach((e) => { e.hidden = e !== un; });
    document.querySelectorAll<HTMLElement>('[data-intro-tous]').forEach((e) => { e.hidden = true; });
    // The intro says the same price as the checker: with a kind of clinic or a size chosen, it follows them.
    un.dataset.base ??= un.textContent ?? '';
    const choix = (type !== (typesPage?.length === 1 ? typesPage[0] : 'all') && T[type] ? [T[type].court] : []).concat(poids && taille !== 'all' ? [TAILLES.find((x) => x.id === taille)!.label.split(',')[0].toLowerCase() + ' dog'] : []);
    un.textContent = liste.length === 1 && choix.length && r ? `${plage ? plageTexte : fourchette(r.typBas, r.typHaut, pays)} in ${P.pays[pays].dans} (${choix.join(', ')}${plage ? ', lowest to highest' : ''})` : un.dataset.base;
  }, [pays, type, taille, acte, r?.typBas, r?.typHaut, plage?.[0], plage?.[1]]);

  const exemple = r ? Math.max(10, Math.round((r.typBas + r.typHaut) / 2 / 10) * 10) : 0;
  const taillesOpt = [{ value: 'all', label: 'Any size / not sure' }, ...TAILLES.map((x) => ({ value: x.id, label: x.label }))];
  const form = (
    <>
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <SelectField id={`${id}-pays`} label="Your country (prices change with it)" value={pays} onChange={choisirPays} options={PAYS.map((p) => ({ value: p, label: P.pays[p].nom }))} />
        {liste.length > 1 && <SelectField id={`${id}-acte`} label="What does your pet need?" value={acte} onChange={(x) => { toucher('acte'); setActe(x as ActeId); }} options={liste.map((a) => ({ value: a, label: A[a].label }))} />}
        {poids && <SelectField id={`${id}-taille`} label={esp === 'dog' ? "Your dog's weight" : "Your pet's weight (cats: pick the smallest size)"} value={taille} onChange={(x) => { toucher('taille'); setTaille(x); }} options={taillesOpt} help={esp === 'dog' ? 'Bigger dogs often cost more: pick the size for a closer price.' : 'Bigger pets often cost more: pick the size for a closer price.'} />}
        <SelectField id={`${id}-type`} label={domicile ? 'At the clinic or at home?' : acte.startsWith('cremation') ? 'Who does it?' : 'Type of clinic'} help={domicile ? (type === 'home' ? undefined : 'Pick “The vet comes to your home” for a home visit.') : acte.startsWith('cremation') ? 'Your vet usually sends your pet to a crematorium; you can also contact one directly.' : AIDE_TYPE[pays]} value={typesDispo.includes(type as TypeId) ? type : 'all'} onChange={(x) => { toucher('type'); setType(x); }}
          options={[{ value: 'all', label: typesPage?.length ? typesPage.map((t) => T[t].label).join(' and ') : domicile ? 'At a vet clinic (any)' : acte.startsWith('cremation') ? 'Any provider (vet, charity or crematorium)' : 'Any type of clinic' }, ...(typesDispo.length > 1 || typesPage?.length !== 1 ? typesDispo.map((t) => ({ value: t, label: T[t].label })) : [])]} />
        <div className="sm:col-span-2">
          <NumberField id={`${id}-devis`} label="Got a quote? Type it (optional)" value={saisie} onChange={setSaisie} unit={devise} max={100000} placeholder={exemple ? `e.g. ${exemple}` : undefined} help="We say if it is low, normal or high." />
          <button type="submit" onClick={() => { if (saisie > 0) toucher('devis'); setDevis(saisie); }} className="mt-3 w-full rounded-lg border-2 border-accent-700 bg-accent-700 px-4 py-3 text-base font-semibold text-white hover:bg-accent-800 sm:w-auto">Check my quote</button>
        </div>
      </div>
    </>
  );

  // The label says what the range covers: size and kind of clinic (tour 12: read against the all-sizes tables).
  const taillePortee = poids ? (taille === 'all' ? 'any size' : `${tailleMot} dog`) : '';
  const cliniquePortee = type !== 'all' && T[type] ? T[type].court : typesPage?.length ? typesPage.map((t) => T[t].court).join(' or ') : acte.startsWith('cremation') ? 'any provider' : 'any clinic';
  const etiquette = `${plage ? 'Price range' : r && r.n < 3 ? `Published price${r.n > 1 ? 's' : ''}` : 'Typical price'} · ${A[acte].court} · ${[taillePortee, cliniquePortee].filter(Boolean).join(', ')} · ${P.pays[pays].nom}`;
  // The verdict on a typed quote: the answer in big, the range as its secondary line, one next step per verdict.
  const parPoidsHaut = v0 === 'audela' && v === 'haut';
  const vPrive = vp && vp !== v ? vp : null;
  const vu = vPrive ?? v;
  const prives = ls.filter((l) => l.type === 'private');
  // A « from » price is not a list to compare with (tour 12, York £296): a real price first, then a by-weight list.
  const autre = prives.find((l) => !aPartirDe(l)) ?? hp.find((l) => l.type === 'private' && !aPartirDe(l)) ?? prives[0] ?? r?.moinsCher;
  const lienAutre = autre ? [`${nom(autre.fournisseur)} (${hp.includes(autre) ? `${prix(autre.max, pays)} for its largest dogs` : `${aPartirDe(autre) ? 'from ' : ''}${fourchette(autre.min, autre.max, pays)}`})`, S[autre.src].url] as [string, string] : undefined;
  const reponse = !v ? undefined : parPoidsHaut ? `${dessous / (ls.length + hp.length) >= 0.75 ? 'High' : 'On the high side'} for a ${tailleMot} dog` : vPrive ? `${prix(devis, pays)} is ${MOT[vPrive]} for a private vet` : `${prix(devis, pays)} ${VERDICT[v].t}`;
  // Tone only on the verdict (a judgement): normal = fine; low or high = check; above everything published = no.
  const ton: Ton | undefined = !v ? undefined : parPoidsHaut ? 'attention' : ({ typique: 'favorable', bas: 'attention', haut: 'attention', audela: 'defavorable' } as const)[vu!];
  const subVerdict = !v ? '' : (parPoidsHaut
    ? `${prix(devis, pays)} is more than ${dessous} of the ${ls.length + hp.length} clinics we found charge: ${ls.length} with a price for a ${tailleMot} dog, ${hp.length} that price by weight, taken at their price for the largest dogs (up to ${prix(hpMax, pays)}).`
    : vPrive ? `Private vets usually charge ${fourchette(prive!.typBas, prive!.typHaut, pays)}${poids && taille !== 'all' ? ` for a ${tailleMot} dog` : ''} (${prive!.n} price${prive!.n > 1 ? 's' : ''})${(parType.find(([t]) => t === 'charity')?.[1]?.typHaut ?? Infinity) < prive!.typBas ? '; charity and low-cost clinics charge less' : ''}.`
    : `${plusBas(devis, ls)} of the ${ls.length} published price${ls.length > 1 ? 's are' : ' is'} lower than your quote.`) + (poids && taille === 'all' ? ' Pick your dog’s weight for a fairer comparison.' : '');
  const ensuite = !vu ? { texte: 'Ask your vet for a written estimate, then check it in “Got a quote?”.' }
    : parPoidsHaut ? { texte: 'Ask which weight band your quote uses and what it includes, then compare with another clinic’s list:', lien: lienAutre }
    : vu === 'haut' || vu === 'audela' ? { texte: VERDICT[vu].c, lien: lienAutre } : { texte: VERDICT[vu].c };
  const details: Array<[string, string]> = r ? [
    ...(chezVous ? [['If the vet comes to your home', `usually ${fourchette(chezVous.typBas, chezVous.typHaut, pays)}: pick “The vet comes to your home”`] as [string, string]] : []),
    // Not with a size: by-kind ranges then rest on « from » prices and read lower than all sizes (tour 11).
    ...(parType.length > 1 && !(poids && taille !== 'all') ? [['By kind of clinic', parType.map(([t, x]) => `${T[t].label}: usually ${fourchette(x!.typBas, x!.typHaut, pays)} (${x!.n} price${x!.n > 1 ? 's' : ''})`).join(' · ') + (parType[1][1]!.typBas >= parType[0][1]!.typBas ? '. Here charity prices are not lower: compare what each includes.' : '')] as [string, string]] : []),
    ...(r.n >= 3 && !plage ? [['Lowest to highest price we found', `${aPartirDe(r.moinsCher) ? 'from ' : ''}${fourchette(r.bas, r.haut, pays)}`] as [string, string]] : []),
    ['Based on', plage ? `${ls.length + hp.length} published prices: ${ls.length} for a ${tailleMot} dog, ${hp.length} by weight` : `${r.n} price${r.n > 1 ? 's' : ''} from ${r.fournisseurs} provider${r.fournisseurs > 1 ? 's' : ''}${lieux}`],
  ] : [];

  const result = r ? (
    <>
      <div data-verdict={v ?? undefined}>
        <Head label={etiquette} reponse={reponse} ton={ton} value={plage ? plageTexte : fourchette(r.typBas, r.typHaut, pays)} sub={v ? subVerdict : plage ? `From the cheapest of the ${ls.length} prices for a ${tailleMot} dog to the most asked for the largest dogs by the ${hp.length} clinics that price by weight.` : r.n < 3 ? `${ensemble(r)}: the only one${r.n > 1 ? 's' : ''} we found. Ask your local vet for theirs.` : `${r.typBas === r.typHaut ? 'Half are lower, half higher, among' : 'Most of'} ${ensemble(r)}${r.n >= 3 && r.typBas !== r.typHaut ? ' fall in this range' : ''}${poids && taille !== 'all' ? ` (size: ${TAILLES.find((x) => x.id === taille)?.label})` : poids ? ', all sizes' : ''}${parType.length > 1 ? ', private vets and charities mixed' : ''}.${parType.length === 1 && parType[0][0] === 'charity' ? ' All are charity or city clinics: private vets usually charge more.' : ''}`} />
      </div>
      {/* Money first (factory 2026-11-27): what the reader pays, 3 rows at most; how the range is built goes in Details. */}
      <Rows rows={[
        ...(adieu ? [[`Total with an individual cremation, ashes back${poids && taille === 'all' ? ', any size' : ''}`, fourchette(r.typBas + adieu.typBas, r.typHaut + adieu.typHaut, pays), true] as [string, string, boolean]] : []),
        ...(commune ? [[`Total with a shared (communal) cremation, no ashes back${poids && taille === 'all' ? ', any size' : ''}`, fourchette(r.typBas + commune.typBas, r.typHaut + commune.typHaut, pays)] as [string, string]] : []),
        [`Lowest price we found${poids && taille !== 'all' ? ` for a ${tailleMot} dog` : ''}`, `${prixMin(r.moinsCher, pays)}, ${nom(r.moinsCher.fournisseur)}${r.moinsCher.lieu ? ` (${r.moinsCher.lieu})` : ''} · ${T[r.moinsCher.type].court}${r.moinsCher.type === 'charity' ? ' (conditions often apply: income, area)' : ''}`],
      ]} />
      <EtapeSuivante {...ensuite} />
      <details data-details className="group mt-3 border-t border-navy-200 pt-3 text-sm">
        <summary className={REPLI}>Details<Chevron /></summary>
        <Rows rows={details} />
        <Note>{`Prices as published, in ${devise}, not converted${adieu ? '; totals add up the typical prices' : ''}. No sign-up. `}How we build the range: {methodHref ? <a href={methodHref} className="underline">method</a> : 'see the method page'}.</Note>
      </details>
    </>
  ) : (
    <>
      <Head label={`${A[acte].court} · ${P.pays[pays].nom}`} value="No published price found" sub="We found no price list for this choice that we could read and date. Try “Any type of clinic”, “Any size” or another country; nothing is estimated in its place." />
    </>
  );

  const tout = ls.concat(hp);
  const after = tout.length > 0 && (
    <details className="mt-5 border-t border-navy-200 pt-3" data-lignes onToggle={(e) => setOuvert((e.target as HTMLDetailsElement).open)}>
      <summary className="cursor-pointer text-base font-semibold text-accent-700 underline">{`See each of the ${tout.length} price${tout.length > 1 ? 's' : ''}: clinic, place, what it includes, source ▾`}</summary>
      {ouvert && <ul className="mt-3 space-y-3">{tout.map((l, i) => (
        <li key={i} className="rounded-lg border border-navy-200 bg-white p-3 text-sm">
          <p className="flex items-baseline justify-between gap-3"><span className="font-semibold text-navy-900">{nom(l.fournisseur)}</span><span className="tabular-nums shrink-0 whitespace-nowrap font-semibold text-navy-900">{fourchette(l.min, l.max, pays)}</span></p>
          <p className="text-xs text-navy-700">{l.lieu} · {T[l.type].court}</p>
          <p data-long className="mt-1 text-navy-800">{l.quoi.replace(/\bGA\b/g, 'general anaesthetic')}</p>
          <p className="mt-1 text-xs text-navy-800"><a href={S[l.src].url} target="_blank" rel="nofollow noopener noreferrer" className="underline">{S[l.src].label.en}</a> · {S[l.src].published ? `published: ${datePublication(S[l.src].published)}` : `no date on the list; we read it on ${datePublication(S[l.src].retrieved)}`}</p>
        </li>))}
      </ul>}
    </details>
  );
  // Example until the reader picks something: the shown country is the default (or the remembered / browser one).
  const suppose = `Example: ${P.pays[pays].nom}${type === 'all' ? ', any type of clinic' : ''}${poids && taille === 'all' ? ', any size' : ''}`;
  const champs = [{ options: PAYS }, ...(liste.length > 1 ? [{ options: liste }] : []), ...(poids ? [{ options: taillesOpt }] : []), { options: typesDispo }];
  return <Shell id={id} lang="en" enDirect={false} form={form} result={result} after={after} exemple={{ touched, suppose, champs }} />;
}
