import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, listePays, paysSans, introPays } from '../../lib/blocs';

const ch = { types: ['charity' as const] };
export default defineGuide({
  id: 'low-cost-puppy-shots',
  group: 'routine',
  order: 2,
  outil: { actes: ['vaccine_booster_dog', 'puppy_vaccine_course'], pays: 'US', types: ['charity'] },
  related: ['puppy-vaccinations-cost', 'low-cost-spay-neuter', 'vet-check-up-cost', 'cost-to-spay-a-dog'],
  en: {
    slug: 'low-cost-puppy-shots',
    nav: 'Low-cost puppy shots',
    card: 'Shelter and charity vaccine clinics: what they charge per visit, and who can go.',
    title: 'Low Cost Puppy Shots 2026: Shelter and Charity Prices',
    description: 'Low cost puppy shots in 2026: vaccine prices published by humane societies, SPCAs and charity clinics in the US, UK, Ireland, Canada, Australia and New Zealand.',
    h1: 'Low-cost puppy shots: what charity and shelter clinics charge',
    intro: (h) => `Low-cost puppy shots at charity and shelter clinics, usual price for one dog vaccine visit: ${introPays(h, ['vaccine_booster_dog'], ch, 3)}. Only low-cost providers are counted below.`,
    resume: (h) => `Humane societies, SPCAs and shelter clinics run vaccine clinics where a puppy can get its shots for less than at a private practice. Some are walk-in sessions on set days, some are booked appointments, some come to a car park in a van. The usual published price for one dog vaccine visit at these providers is ${court(h, ['vaccine_booster_dog'], 'US', ch)} in the United States${court(h, ['vaccine_booster_dog'], 'NZ', ch).startsWith('no') ? '' : ` and ${court(h, ['vaccine_booster_dog'], 'NZ', ch)} in New Zealand`}. Where a charity publishes a whole puppy course, it is ${court(h, ['puppy_vaccine_course'], 'UK', ch)} in the United Kingdom. The savings come with conditions: a residence or income rule, a short exam rather than a full consultation, and no follow-up if the puppy is unwell. A sick puppy needs a regular vet, not a vaccine clinic. Bring the vaccine card from the breeder or rescue to every visit, so that no dose is repeated or missed.`,
    faqs: (h) => [
      { q: 'Are vaccines at a shelter clinic the same as at my vet?', a: 'The vaccines are the same licensed products. What differs is the visit around them: shelter clinics usually give a brief check rather than a full examination, and do not treat other problems on the day. For a healthy puppy, that is often enough.' },
      { q: 'Who can use a low-cost vaccine clinic?', a: 'Some are open to anyone, others to residents of the area or owners on benefits. The rules are on each provider’s page, linked under its price in the checker. Some clinics also ask you to bring proof of address, an earlier vaccine record, or to keep your puppy in the car until it is called.' },
      { q: 'How many visits will I pay for?', a: `Count two or three visits for the primary course, a few weeks apart, then one a year later. At US charity clinics one visit runs ${court(h, ['vaccine_booster_dog'], 'US', ch)}, so multiply by the visits your vet or clinic plans. Clinics that sell the whole course as a package can be cheaper than paying visit by visit.` },
    ],
    body: (h) => `<h2>Low Cost Puppy Shots: one vaccine visit at charity and shelter clinics</h2>
${tablePays(h, ['vaccine_booster_dog'], ch, 'Dog vaccine visit or booster: low-cost providers only.')}
<h2>Whole puppy courses at charities</h2>
${tablePays(h, ['puppy_vaccine_course'], ch, 'Puppy vaccination course: low-cost providers only.')}
<p>${paysSans(h, ['vaccine_booster_dog'], ch) ? `For ${paysSans(h, ['vaccine_booster_dog'], ch)}, we found no low-cost vaccine price published on a page we could read and date.` : ''} Local schemes are often announced only on social media or in shelter newsletters.</p>
<h2>How to make it cheaper still</h2>
<ul>
<li>Ask the breeder or rescue whether the first vaccine is already done, and bring the card.</li>
<li>Book the remaining visits at the same clinic so the schedule is not restarted.</li>
<li>Combine the last visit with a microchip if the clinic offers it.</li>
<li>Look at a practice health plan if you intend to stay with one vet.</li>
</ul>
<h2>When a clinic is not enough</h2>
<p>A puppy with diarrhoea, vomiting or no appetite needs a proper examination; parvovirus is a real risk before the course is complete, and treatment costs far more than the vaccines. See ${h.a('emergency-vet-cost', 'emergency vet cost')}. For private practice prices see ${h.a('puppy-vaccinations-cost', 'puppy vaccinations cost')}, and for subsidised neutering ${h.a('low-cost-spay-neuter', 'low-cost spay and neuter')}.</p>`,
  },
});
