import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, listePays, paysSans, introPays } from '../../lib/blocs';

const ch = { types: ['charity' as const] };
export default defineGuide({
  id: 'low-cost-spay-neuter',
  group: 'neuter',
  order: 5,
  outil: { actes: ['spay_dog', 'neuter_dog', 'spay_cat', 'neuter_cat'], pays: 'US', types: ['charity'] },
  related: ['cost-to-spay-a-dog', 'cost-to-spay-a-cat', 'male-cat-neuter-cost', 'low-cost-puppy-shots'],
  en: {
    slug: 'low-cost-spay-neuter',
    nav: 'Low-cost spay & neuter',
    card: 'Humane societies, SPCAs, city clinics: their published prices and conditions.',
    title: 'Low Cost Spay and Neuter 2026: Charity and City Prices',
    description: 'Low cost spay and neuter in 2026: prices published by humane societies, SPCAs, city and council clinics in the US, UK, Ireland, Canada, Australia and NZ, dated.',
    h1: 'Low-cost spay and neuter: charity and city clinic prices in 2026',
    intro: (h) => `Low-cost spay and neuter, usual price at charity and city clinics for a female dog: ${introPays(h, ['spay_dog'], ch, 3)}. Choose the operation and your country below: only low-cost providers are counted here.`,
    resume: (h) => `Low-cost spay and neuter clinics are run by humane societies, SPCAs, animal welfare leagues, and in the United States by many city and county animal services. They exist to cut the number of unwanted litters, so they operate at volume, often with grants, and publish fixed prices well under private practice lists. For a female cat, the usual published charity price is ${court(h, ['spay_cat'], 'US', ch)} in the United States and ${court(h, ['spay_cat'], 'AU', ch)} in Australia; for a male dog, ${court(h, ['neuter_dog'], 'US', ch)} and ${court(h, ['neuter_dog'], 'CA', ch)} in Canada. The trade-off is access: many clinics are reserved for residents of an area, owners receiving benefits, or households under an income limit; some take cats only; some book weeks ahead. What is included also varies, and blood tests or pain relief to take home can be extra.`,
    faqs: (h) => [
      { q: 'Who qualifies for a low-cost spay or neuter clinic?', a: 'It depends on the clinic. Common conditions are living in the city, county or council area that funds it, receiving a means-tested benefit, an income under a published limit, or owning a cat rather than a dog. A few clinics are open to everyone at a single low price. The provider’s own page, linked under each price, lists its rules.' },
      { q: 'What is a spay and neuter voucher?', a: 'A voucher is paid by a charity or a council and covers part of the bill at a participating private vet. You book with the vet, hand in the voucher and pay the difference. The final price therefore depends on the vet’s own list, which is why vouchers are not counted as clinic prices here.' },
      { q: 'Is a cheap clinic as safe as my usual vet?', a: `High-volume clinics are run by vets who perform the same operation many times a day, with standard anaesthetic protocols. What they may leave out is the extra care around it. Compare what is included: in the United States the charity usual price for a dog spay is ${court(h, ['spay_dog'], 'US', ch)} against ${court(h, ['spay_dog'], 'US', { types: ['private'] })} for private lists, where we found any.` },
    ],
    body: (h) => `<h2>Low Cost Spay and Neuter: charity and city prices for each operation</h2>
${tablePays(h, ['spay_dog'], ch, 'Female dog: low-cost providers only.')}
${tablePays(h, ['spay_cat'], ch, 'Female cat: low-cost providers only.')}
${tablePays(h, ['neuter_cat'], ch, 'Male cat: low-cost providers only.')}
<p>${paysSans(h, ['spay_cat'], ch) ? `For ${paysSans(h, ['spay_cat'], ch)}, we found no low-cost cat spay price published on a page we could read and date.` : 'Every country has at least one published low-cost cat spay price.'} That is a statement about what is published, not about what exists: some schemes give their prices only on the phone.</p>
<h2>Five ways these clinics keep prices down</h2>
<ol>
<li>One procedure, many times a day, with a fixed protocol and a dedicated team.</li>
<li>Grants and donations that cover part of each operation.</li>
<li>Fewer extras included: blood tests, a night’s stay or a follow-up visit are often optional.</li>
<li>Booking on set days, with drop-off in the morning and collection the same afternoon.</li>
<li>Limits on who can use them, so the subsidy goes where it is meant to.</li>
</ol>
<h2>Before you book a low-cost slot</h2>
<p>Check the conditions on the provider’s page, the weight or age limits, whether your animal must be vaccinated beforehand, and what happens if something unexpected turns up during surgery, such as a pregnancy or a retained testicle. Ask how complications are handled after hours: some clinics refer you to a private emergency hospital, whose fees are listed on ${h.a('emergency-vet-cost', 'emergency vet cost')}.</p>
<h2>Not in a scheme area?</h2>
<p>If no clinic covers your address, a private practice remains the route, and its list price is on ${h.a('cost-to-spay-a-dog', 'cost to spay a dog')} and ${h.a('cost-to-spay-a-cat', 'cost to spay a cat')}. Some practices offer payment plans or include neutering in a monthly health plan; ask before you assume the full price is due on the day.</p>`,
  },
});
