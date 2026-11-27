import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTypes, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'vet-check-up-cost',
  group: 'routine',
  order: 3,
  outil: { actes: ['consult'], pays: 'US' },
  related: ['emergency-vet-cost', 'puppy-vaccinations-cost', 'dog-bloodwork-cost', 'cat-blood-test-cost'],
  en: {
    slug: 'vet-check-up-cost',
    nav: 'Vet check-up',
    card: 'The standard consultation fee: what practices and charities publish.',
    title: 'Vet Check-Up Cost 2026: Consultation Fees in 6 Countries',
    description: 'Vet check-up cost in 2026: standard consultation and exam fees published by practices and charities in the US, UK, Ireland, Canada, Australia and New Zealand.',
    h1: 'Vet check-up cost: the consultation fee in 2026',
    intro: (h) => `Vet check-up cost, as a standard consultation fee published: ${introPays(h, ['consult'], {}, 4)}. Choose your country below, and type the fee you were quoted.`,
    resume: (h) => `The consultation or exam fee is the price of the vet’s time and examination, before any test, injection or medicine. It is the most published price on any vet list, and the one most owners pay most often. The usual published fee is ${dit(h, ['consult'], 'US')} in the United States, ${dit(h, ['consult'], 'UK')} in the United Kingdom and ${dit(h, ['consult'], 'IE')} in Ireland; Canada sits at ${court(h, ['consult'], 'CA')}, Australia at ${court(h, ['consult'], 'AU')} and New Zealand at ${court(h, ['consult'], 'NZ')}. A repeat visit for the same problem within a few days is often cheaper, and a longer appointment, a second animal or a house call costs more. The fee rises sharply out of hours: a night or weekend visit is a different price, covered on the emergency page. In the UK, the Competition and Markets Authority’s 2026 decision requires practices to publish their prices for common services, which is why so many British lines are here.`,
    faqs: (h) => [
      { q: 'Is a vaccine visit charged as a consultation?', a: 'Usually the vaccine price includes the examination at that visit, so you do not pay a separate consultation. If the vet treats another problem at the same visit, a consultation may be added. Check the estimate when you book, so that you know if a second line will be added.' },
      { q: 'Why is the consultation free at some clinics?', a: 'Some practices waive it with a health plan, or for a puppy’s first visit, and some charities charge a token amount. The checker shows the lowest published fee in each country, with the provider and its conditions. A free first consultation often leads to paid tests or treatment, so compare the whole visit.' },
      { q: 'What does an out-of-hours consultation cost?', a: `Far more: emergency services price nights, weekends and holidays separately. In the UK, emergency exam fees run ${court(h, ['emergency_exam'], 'UK')} as the usual published range, against ${court(h, ['consult'], 'UK')} for a day consultation. Some practices also charge an evening rate before the night rate starts, so ask what time the higher fee applies.` },
    ],
    body: (h) => `<h2>Vet Check-Up Cost: consultation fees by country</h2>
${tablePays(h, ['consult'], {}, 'Standard daytime consultation or exam fees, as published.')}
<h2>Practice, charity or university</h2>
${tableTypes(h, ['consult'], {}, 'Usual consultation fee by kind of provider.')}
<p>Charity clinics are often reserved for owners on benefits, and university teaching hospitals run ordinary practices whose consultation price is close to a private practice’s.</p>
<h2>What can be added to a check-up</h2>
<ul>
<li>A nurse clinic for weight or nails, often cheaper than the vet.</li>
<li>Blood or urine tests, priced separately: see ${h.a('dog-bloodwork-cost', 'dog bloodwork cost')} and ${h.a('cat-blood-test-cost', 'cat blood test cost')}.</li>
<li>Medication dispensed, priced per item, plus in some countries a written prescription fee if you buy it elsewhere.</li>
<li>A longer or second-opinion appointment.</li>
</ul>
<h2>Annual check-up or sick visit</h2>
<p>The price is usually the same, but a healthy-pet visit rarely leads to tests, while a sick visit often does. Ask for an estimate before tests are run: in many countries the vet must give you one if you ask, and in the UK the 2026 market decision makes written estimates for larger treatments the norm. If your pet needs to be seen tonight, see ${h.a('emergency-vet-cost', 'emergency vet cost')}.</p>`,
  },
});
