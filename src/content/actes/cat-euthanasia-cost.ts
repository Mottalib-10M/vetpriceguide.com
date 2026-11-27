import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTypes, tableAdieu, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'cat-euthanasia-cost',
  group: 'end',
  order: 2,
  outil: { actes: ['euthanasia_cat'], pays: 'US' },
  related: ['cat-cremation-cost', 'pet-cremation-cost', 'dog-euthanasia-cost', 'cat-blood-test-cost'],
  en: {
    slug: 'cat-euthanasia-cost',
    nav: 'Cat euthanasia',
    card: 'Putting a cat to sleep: published prices at practices, charities and at home.',
    title: 'Cat Euthanasia Cost 2026: Vet and Home Visit Prices',
    description: 'Cat euthanasia cost in 2026: what practices, charities and home-visit vets publish in the UK, US, Canada, Australia and New Zealand, and what aftercare costs.',
    h1: 'Cat euthanasia: what it costs, at the vet or at home',
    intro: (h) => `Cat euthanasia, usual published price: ${introPays(h, ['euthanasia_cat'], {}, 6)}. Choose “The vet comes to your home” in the checker for a visit at home; cremation is priced separately.`,
    resume: (h) => `For a cat, the procedure is the same as for a dog: a sedative first, then an injection, with you present if you wish. Cats are light, so lists that price by weight put them in the lowest band. The usual published price is ${dit(h, ['euthanasia_cat'], 'UK')} in the United Kingdom, ${dit(h, ['euthanasia_cat'], 'US')} in the United States and ${dit(h, ['euthanasia_cat'], 'NZ')} in New Zealand. Many cats find the car and the clinic stressful, which is why home visits are common for cats; they cost more because of the vet’s travel and time. Planning ahead means you can choose without hurry: where, who is present, and what happens after. Aftercare is a separate choice and price: communal cremation, individual cremation with ashes returned, or burial at home where local rules allow it.`,
    faqs: (h) => [
      { q: 'Can my cat be put to sleep at home?', a: 'Yes, in all six countries there are vets who do home visits, some only for end-of-life care. The price is higher than at the clinic. The detail under the checker shows the home-visit lines. Home-visit vets usually include the sedation, take time with the family, and can take your cat with them for cremation, which avoids a second trip to the clinic.' },
      { q: 'Is a cat cheaper than a dog?', a: `A little, on lists that price by weight. In the UK the usual published price is ${court(h, ['euthanasia_cat'], 'UK')} for a cat against ${court(h, ['euthanasia_dog'], 'UK')} for a dog. Lists that charge one flat price for any pet show no difference at all, and a home visit costs about the same for a cat as for a dog.` },
      { q: 'Should I pay in advance?', a: 'Many practices let you settle the bill before the appointment, so that you can leave without stopping at the desk. Ask when you book. It also lets you choose the aftercare calmly, for example an individual cremation with the ashes returned, and know the full amount before the day rather than at the desk.' },
    ],
    body: (h) => `<h2>The whole cost for a cat: goodbye and ashes, by country</h2>
${tableAdieu(h, 'cat', 'Typical prices for a cat, with a cat-sized individual cremation in each total.')}
<p>A cat’s cremation is usually in the lightest weight band, so it is cheaper than a dog’s. Each total sums two separate typical prices; no provider sells it as one bundle. Returning no ashes (shared cremation) lowers the bill: ${h.a('cat-cremation-cost', 'cat cremation cost')}.</p>
<h2>Cat Euthanasia Cost: cat euthanasia prices by country</h2>
${tablePays(h, ['euthanasia_cat'], {}, 'Published prices for euthanising a cat.')}
<h2>Practice, charity or home visit</h2>
${tableTypes(h, ['euthanasia_cat'], {}, 'Typical published cat price per kind of provider.')}
<h2>Deciding when</h2>
<p>Vets talk about quality of life: eating, grooming, moving, interest in surroundings, pain that cannot be controlled. Older cats often have kidney or thyroid disease that is managed for years; blood tests follow its course (${h.a('cat-blood-test-cost', 'cat blood test cost')}). When treatment no longer brings comfort, your vet will tell you, and you can take time to decide.</p>
<h2>Aftercare</h2>
<p>For a cat, individual cremation is in the lowest weight band and many crematoria publish a cat price. See ${h.a('cat-cremation-cost', 'cat cremation cost')} and ${h.a('pet-cremation-cost', 'pet cremation cost')}. A casket, a paw print or a clay impression are extras that some practices offer.</p>
<h2>After hours</h2>
<p>If it has to happen at night or at the weekend, an emergency service will help, with its out-of-hours fee on top: see ${h.a('emergency-vet-cost', 'emergency vet cost')}.</p>`,
  },
});
