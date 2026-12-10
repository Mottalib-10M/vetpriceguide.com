/**
 * Home page (pillar): title, intro, quotable block, FAQ and text. Every price comes from lib/engine/prix.ts and
 * params-2026.json through blocs.ts, never typed by hand.
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { ActeId, Pays } from '../lib/engine/prix';
import { court, tableTypes } from '../lib/blocs';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

/** The asset in one table: every act × every country, usual published range. */
const matrice = (h: Helpers) => {
  const A = h.P.actes as Record<string, { label: string }>;
  const rows = h.M.ACTES.map((a: ActeId) => [A[a].label, ...h.M.PAYS.map((p: Pays) => court(h, [a], p).replace('no published price found', '–'))]);
  return h.table(['Act', ...h.M.PAYS.map((p: Pays) => h.P.pays[p].nom)], rows, 'Typical price, all sizes and all kinds of clinic (middle of the price lists we read), in each country’s own currency. A dash: no price list we could read and date.', ['l', 'r', 'r', 'r', 'r', 'r', 'r']);
};
const nb = (h: Helpers) => ({ lignes: h.M.LIGNES.length, sources: Object.keys(h.P.sources).length, pays: h.M.PAYS.length });

export const HOME: Home = {
  title: 'Vet Prices 2026: What Clinics Publish in 6 Countries',
  description: 'Vet prices 2026 act by act: spay and neuter, dental, vaccines, emergency, surgery, scans, euthanasia and cremation in the US, UK, IE, CA, AU and NZ. Free.',
  h1: 'Vet prices 2026: what clinics and charities actually publish',
  intro: (h) => `Got a vet quote? Check it against ${nb(h).lignes} real prices that ${nb(h).sources} vets, charities and crematoria publish in the US, the UK, Ireland, Canada, Australia and New Zealand, read in November 2026: the usual price, the lowest to the highest, and the cheapest clinic.`,
  resume: (h) => `No country covered here has an official fee scale for vets: every practice sets its own prices, and two clinics in the same town can differ more than two countries do. What a pet owner can check is what providers publish. We read ${nb(h).lignes} published price lines from ${nb(h).sources} sources: practice price lists, animal charities and city shelters, university teaching hospitals, pet crematoria and, in the United Kingdom, the documents of the Competition and Markets Authority, which investigated the vet market and ordered practices to publish their prices. For a dog spay, the usual published price is ${court(h, ['spay_dog'], 'US')} in the United States and ${court(h, ['spay_dog'], 'UK')} in the United Kingdom; for a routine consultation, ${court(h, ['consult'], 'US')} and ${court(h, ['consult'], 'UK')}. Each range on this site says how many prices it rests on, from how many providers, and shows each line with its date, so you can see when a figure is thin or old.`,
  faqs: (h) => [
    { q: 'Why do two vets near me charge such different prices?', a: `Prices are free in all six countries, and practices price differently: a charity clinic that neuters cats all day, a private practice with a nurse on every case, a referral hospital with a specialist surgeon. For a cat spay in the UK the usual published price is ${court(h, ['spay_cat'], 'UK')}, and the table above the FAQ shows the gap by kind of provider.` },
    { q: 'Are these prices averages?', a: 'No. They are the prices providers publish, line by line. We show the middle of those lines (the median of the low ends to the median of the high ends) and the full spread from the lowest to the highest. The UK competition regulator’s survey averages are kept apart: they are not a clinic’s price.' },
    { q: 'Do the prices include sales tax or VAT?', a: 'Each line is shown exactly as the provider publishes it. UK, Irish, Australian and New Zealand practices usually quote prices to the public with VAT or GST included; many US and Canadian price lists quote before sales tax. The method page explains where we know and where the page does not say.' },
    { q: 'Can I use the range to negotiate with my vet?', a: 'Use it to ask good questions rather than to bargain: what is included, whether the price changes with weight, whether pain relief, the cone and the post-operative check are in the estimate. A price far above every published one deserves an itemised estimate and a second quote.' },
    { q: 'Why is a country missing for some treatments?', a: 'Because we found no price list we could read and date for that treatment in that country. Specialist procedures such as MRI or pyometra surgery are rarely published by practices. We prefer a dash to an estimate we cannot show the source of.' },
    { q: 'How often are the prices checked?', a: `The price lists were read on ${h.date(h.P.retrieved_at)} and are reread at least every six months, or sooner when a provider changes its list. The date each source was published, when it shows one, is next to every price.` },
  ],
  body: (h) => `<h2>Vet prices by treatment and country</h2>
<details><summary><strong>Open the table of all ${h.M.ACTES.length} treatments in all six countries ▾</strong></summary>
${matrice(h)}
</details>
<p>Compare countries with care: currencies differ and nothing is converted, so a figure in Canadian dollars and one in pounds are not the same money. The entries with a dash are the procedures practices rarely publish; the treatment page then says what we did find, or that we found nothing.</p>
<h2>Why published price lists, and not one more national average</h2>
<p>Most pages that answer “how much does a vet cost” give one national range with no source, and the ranges contradict each other: for a dog dental cleaning, guides quote ranges that are three or four times apart. Some of the best ranked are written by pet insurers or by a medical credit card company, which have a product to sell at the bottom of the article. None says which clinics the figure comes from, when it was read, or whether it is a charity price or a private one.</p>
<p>We work the other way round. Each price on this site is a line that a named provider published: a humane society’s spay clinic, a city shelter’s fee schedule, a university hospital’s estimate, a crematorium’s price list. We keep the provider, the place, what the price covers and the date. The range you see is built from those lines and says how many there are. If a country has only one line for an act, you will see “1 published price from 1 provider”, and you can judge how much weight to give it. That is also why the site covers six countries side by side: the same act has a very different price structure in a country with subsidised charity clinics and in one where most owners pay a private practice.</p>
<h2>Kinds of provider and their price levels</h2>
${tableTypes(h, ['spay_dog'], {}, 'Example, dog spay: usual published price by kind of provider.')}
<p><strong>Charities, shelters and city clinics</strong> run high-volume neutering and vaccine clinics. Their prices are the lowest published, often with conditions: proof of benefits, a maximum income, a postcode, cats only, or a waiting list. <strong>Private practices</strong> set the prices most owners actually pay; since the UK competition inquiry, many British practices publish full lists. <strong>Specialist and university hospitals</strong> publish estimates for referral work such as cruciate surgery or MRI, and their general practices publish routine fees too. <strong>Pet crematoria</strong> price shared (communal) and individual cremation, usually by weight.</p>
<h2>What makes one bill higher than another</h2>
<p>Weight comes first for anything involving anaesthesia: drugs, monitoring time and surgical time all grow with the dog. Then the animal’s state on the day: a female dog in heat or pregnant, a retained testicle, an overweight cat. Then what is bundled: some lists include pre-anaesthetic bloodwork, pain relief to take home, a cone and the stitch check, others charge each one. Time matters for emergencies: an out-of-hours exam fee is charged before any treatment. Place matters less than the kind of provider, but city practices tend to publish higher prices than rural ones.</p>
<h2>United Kingdom: price lists after the competition inquiry</h2>
<p>The Competition and Markets Authority investigated the veterinary market and published its final decision in 2026, with data on what practices charge and remedies that require practices to show prices for common services in a standard form. The Veterinary Services Market Investigation Order 2026 was published on 22 September 2026: its first phase of measures applies to larger veterinary businesses from 23 December 2026, further remedies follow in phases over the following months, and smaller practices have longer to comply (<a href="https://www.gov.uk/cma-cases/veterinary-services-market-for-pets-review" target="_blank" rel="nofollow noopener noreferrer">CMA case page, GOV.UK</a>). That is why British price lists are now the easiest to find and compare, and why the UK has the most lines in our table. Where we cite the regulator, the figure is an average from its own sample and is labelled as such.</p>
<h2>Before you book: five questions</h2>
<ol>
<li>Is this a fixed price or an estimate, and what would make it go up?</li>
<li>Does it include pain relief to take home, the cone and the post-operative check?</li>
<li>Is pre-anaesthetic bloodwork included, optional or required?</li>
<li>Does the price depend on weight, and which band is my pet in?</li>
<li>Do you take payment plans, or is there a charity or city clinic I qualify for?</li>
</ol>
<h2>Prices by treatment</h2>
<p>Each treatment has its own page, with the checker set for it, the table of all six countries, and what changes the price for that procedure: ${h.a('cost-to-spay-a-dog', 'cost to spay a dog')}, ${h.a('dog-neutering-cost', 'dog neutering')}, ${h.a('cost-to-spay-a-cat', 'cat spay')}, ${h.a('male-cat-neuter-cost', 'male cat neuter')}, ${h.a('low-cost-spay-neuter', 'low-cost spay and neuter')}, ${h.a('dog-teeth-cleaning-cost', 'dog teeth cleaning')}, ${h.a('cat-dental-cleaning-cost', 'cat dental cleaning')}, ${h.a('dog-tooth-extraction-cost', 'tooth extraction')}, ${h.a('puppy-vaccinations-cost', 'puppy vaccinations')}, ${h.a('low-cost-puppy-shots', 'low-cost puppy shots')}, ${h.a('vet-check-up-cost', 'vet check-up')}, ${h.a('emergency-vet-cost', 'emergency vet')}, ${h.a('dog-acl-surgery-cost', 'ACL surgery')}, ${h.a('cherry-eye-surgery-cost', 'cherry eye surgery')}, ${h.a('pyometra-surgery-cost', 'pyometra surgery')}, ${h.a('dog-mri-cost', 'dog MRI')}, ${h.a('dog-ultrasound-cost', 'dog ultrasound')}, ${h.a('dog-bloodwork-cost', 'dog bloodwork')}, ${h.a('cat-blood-test-cost', 'cat blood test')}, ${h.a('dog-euthanasia-cost', 'dog euthanasia')}, ${h.a('cat-euthanasia-cost', 'cat euthanasia')}, ${h.a('pet-cremation-cost', 'pet cremation')}, ${h.a('dog-cremation-cost', 'dog cremation')} and ${h.a('cat-cremation-cost', 'cat cremation')}.</p>`,
};
