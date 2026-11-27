import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTailles, court, listePays, introPays } from '../../lib/blocs';

const chien = { espece: 'dog' as const };
export default defineGuide({
  id: 'dog-cremation-cost',
  group: 'end',
  order: 4,
  outil: { actes: ['cremation_individual', 'cremation_communal'], pays: 'US', espece: 'dog' },
  related: ['pet-cremation-cost', 'dog-euthanasia-cost', 'cat-cremation-cost', 'emergency-vet-cost'],
  en: {
    slug: 'dog-cremation-cost',
    nav: 'Dog cremation',
    card: 'Dog cremation by weight: what crematoria publish from toy to giant breeds.',
    title: 'Dog Cremation Cost 2026: Prices by Weight and Country',
    description: 'Dog cremation cost in 2026: individual and communal prices by weight published by pet crematoria and practices in the US, UK, Ireland, Canada, Australia and NZ.',
    h1: 'Dog cremation cost: by weight, from toy to giant breeds',
    intro: (h) => `Individual dog cremation with ashes returned, usual published price, all sizes: ${introPays(h, ['cremation_individual'], chien, 3)}. Choose your dog’s weight below.`,
    resume: (h) => `For dogs, weight decides the cremation price more than anything else: crematoria publish bands, and the price of the top band can be several times the first. A large dog of thirty kilos or so has a usual published individual cremation price of ${court(h, ['cremation_individual'], 'US', { ...chien, kg: 33 })} in the United States and ${court(h, ['cremation_individual'], 'UK', { ...chien, kg: 33 })} in the United Kingdom; a small dog is ${court(h, ['cremation_individual'], 'US', { ...chien, kg: 8 })} in the US. Communal cremation, where no ashes are returned, is the lower-cost option. Giant breeds sometimes need a crematorium with a larger chamber, and a few lists add a supplement above fifty or sixty kilos. Collection from home or from the practice is often extra, and the practice may add its own handling fee when it arranges the cremation for you.`,
    faqs: (h) => [
      { q: 'How much more is it for a large dog?', a: `Often double or more compared with a small dog, depending on the crematorium’s bands. In the US the usual published price is ${court(h, ['cremation_individual'], 'US', { ...chien, kg: 8 })} for a small dog and ${court(h, ['cremation_individual'], 'US', { ...chien, kg: 50 })} for a giant one. Very large and giant breeds can also need a special collection, and some crematoria publish a supplement above a given weight.` },
      { q: 'Can the crematorium collect my dog from home?', a: 'Many can, sometimes at any hour, for a collection fee. For a large dog, ask whether two people will come. Collection through your vet is also possible: the practice keeps your dog until the crematorium’s regular round, which is usually included in the practice’s price, but can mean a wait of a few days.' },
      { q: 'How long until I get the ashes back?', a: 'Usually a few days to two weeks for an individual cremation arranged through a practice; faster if you deal with the crematorium directly. Some offer same-day service at a higher price. Ask for the expected date when you book, and whether the ashes are delivered to your home or collected at the practice.' },
    ],
    body: (h) => `<h2>Dog Cremation Cost: individual dog cremation by weight</h2>
${tableTailles(h, 'cremation_individual', chien, '')}
<h2>Individual cremation by country</h2>
${tablePays(h, ['cremation_individual'], chien, 'Published individual cremation prices for dogs, all weights.')}
<h2>Communal cremation</h2>
${tablePays(h, ['cremation_communal'], chien, 'Published communal cremation prices for dogs, all weights.')}
<p>Lines that do not say whether they are for a dog or a cat count for both; the detail under the checker shows the provider’s own wording.</p>
<h2>Choosing a crematorium</h2>
<p>Ask whether the cremation is truly individual, whether you can visit, how your dog is collected and stored, and what container the ashes come back in. Professional associations of pet crematoria exist in several countries, with codes of practice. For the overall picture see ${h.a('pet-cremation-cost', 'pet cremation cost')}, and for euthanasia ${h.a('dog-euthanasia-cost', 'dog euthanasia cost')}.</p>`,
  },
});
