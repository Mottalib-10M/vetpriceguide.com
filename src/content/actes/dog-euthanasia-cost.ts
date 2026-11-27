import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTypes, tableAdieu, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'dog-euthanasia-cost',
  group: 'end',
  order: 1,
  outil: { actes: ['euthanasia_dog'], pays: 'US' },
  related: ['dog-cremation-cost', 'pet-cremation-cost', 'cat-euthanasia-cost', 'emergency-vet-cost'],
  en: {
    slug: 'dog-euthanasia-cost',
    nav: 'Dog euthanasia',
    card: 'At the clinic or at home: what practices and home-visit vets publish.',
    title: 'Dog Euthanasia Cost 2026: Clinic and Home Visit Prices',
    description: 'Dog euthanasia cost in 2026: prices published by practices, charities and home-visit vets in the US, UK, Canada, Australia and NZ, with what is included.',
    h1: 'Dog euthanasia cost: at the clinic or at home, in 2026',
    intro: (h) => `Dog euthanasia, usual published price: ${introPays(h, ['euthanasia_dog'], {}, 6)}. Choose “The vet comes to your home” in the checker for a visit at home; cremation is a separate price.`,
    resume: (h) => `Knowing the price in advance spares a conversation about money at the worst moment. Euthanasia at the clinic is a sedation followed by an injection, in a quiet room, with you present if you wish. A home visit by a vet who specialises in end-of-life care costs more, because of travel and time, but many owners choose it for an old or anxious dog. The usual published price is ${dit(h, ['euthanasia_dog'], 'US')} in the United States, ${dit(h, ['euthanasia_dog'], 'UK')} in the United Kingdom and ${dit(h, ['euthanasia_dog'], 'NZ')} in New Zealand. Some lists price by weight, since the drugs are dosed by the kilo. What happens afterwards is a separate choice and a separate line: taking your dog home for burial, a communal cremation, or an individual cremation with the ashes returned. Some providers publish packages that include both.`,
    faqs: (h) => [
      { q: 'Does the price include cremation?', a: 'Usually not; most lists price euthanasia and cremation separately, and a few offer a package. The detail under the checker says what each line includes. See the cremation pages for those prices. When a practice arranges the cremation, it may add a handling fee to the crematorium’s price, which is why calling the crematorium directly can cost less.' },
      { q: 'Why does a home visit cost more?', a: 'Travel, a longer appointment, and often two people. Home-visit vets usually include the sedation and can arrange the cremation and take your dog with them. Prices often rise outside office hours and with the distance from the vet’s base. Some home-visit services publish a price that already includes an individual cremation, which makes the comparison with a clinic easier.' },
      { q: 'Is euthanasia cheaper at a charity?', a: `Sometimes, for eligible owners. In the United States the usual published price at charities and shelters is ${court(h, ['euthanasia_dog'], 'US', { types: ['charity'] })} against ${court(h, ['euthanasia_dog'], 'US', { types: ['private'] })} at private practices, where we found any. Charities usually reserve this service for owners on low incomes or for animals already in their care.` },
    ],
    body: (h) => `<h2>Euthanasia and cremation together, by country</h2>
${tableAdieu(h, 'dog', 'Typical prices. The two “added up” lines add the euthanasia price and the individual cremation price.')}
<p>Most practices and home-visit vets price the cremation separately, so the “added up” lines are what the two usual prices come to, not a package. A shared (communal) cremation, with no ashes returned, costs less: see ${h.a('dog-cremation-cost', 'dog cremation cost')}.</p>
<h2>Dog Euthanasia Cost: euthanasia prices by country</h2>
${tablePays(h, ['euthanasia_dog'], {}, 'Published prices for euthanising a dog, at the clinic (home visits are in the table above).')}
<h2>Clinic, charity or home visit</h2>
${tableTypes(h, ['euthanasia_dog'], {}, 'Typical price by kind of provider.')}
<p>To see only home visits, choose “The vet comes to your home” in the checker.</p>
<h2>Questions to ask in advance</h2>
<ul>
<li>Is sedation included?</li>
<li>Can I be present, and can other family members or pets be there?</li>
<li>Can it be done at home, and at what price?</li>
<li>What are the aftercare options and their prices?</li>
<li>Can I pay in advance so that nothing needs to be settled on the day?</li>
</ul>
<h2>Aftercare</h2>
<p>A communal cremation is the least expensive option; an individual cremation with ashes returned costs more and rises with weight. See ${h.a('dog-cremation-cost', 'dog cremation cost')} and ${h.a('pet-cremation-cost', 'pet cremation cost')}. Home burial is allowed in many places but has rules; check with your local council.</p>`,
  },
});
