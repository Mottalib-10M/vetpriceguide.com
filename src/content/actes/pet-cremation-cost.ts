import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'pet-cremation-cost',
  group: 'end',
  order: 3,
  outil: { actes: ['cremation_individual', 'cremation_communal'], pays: 'US' },
  related: ['dog-cremation-cost', 'cat-cremation-cost', 'dog-euthanasia-cost', 'cat-euthanasia-cost'],
  en: {
    slug: 'pet-cremation-cost',
    nav: 'Pet cremation',
    card: 'Communal or individual: crematorium and practice prices in six countries.',
    title: 'Pet Cremation Cost 2026: Communal and Individual Prices',
    description: 'Pet cremation cost in 2026: communal and individual cremation prices published by pet crematoria, vets and charities in the UK, US, Ireland, Canada, AU and NZ.',
    h1: 'Pet cremation cost: communal or individual, in 2026',
    intro: (h) => `Individual pet cremation with ashes returned, usual published price, all sizes: ${introPays(h, ['cremation_individual'], {}, 3)}. Communal cremation costs less.`,
    resume: (h) => `There are two kinds of pet cremation. In a communal cremation several animals are cremated together and no ashes are returned; the crematorium scatters them in its grounds. In an individual cremation your pet is cremated alone and the ashes come back to you, usually in a simple container or a casket you choose. The usual published price of an individual cremation is ${dit(h, ['cremation_individual'], 'UK')} in the United Kingdom and ${dit(h, ['cremation_individual'], 'US')} in the United States; a communal cremation is ${court(h, ['cremation_communal'], 'UK')} in the UK. Both rise with weight, so a cat costs the least and a giant dog the most. You can deal with a crematorium directly, or let your practice arrange it, in which case the practice adds a collection and handling charge. In the UK, the Competition and Markets Authority found that practices often add a margin on cremation; asking the crematorium for its own price is the simplest check.`,
    faqs: (h) => [
      { q: 'What is the difference between communal and individual cremation?', a: 'Communal: several animals together, no ashes returned. Individual: your pet alone, ashes returned. Some crematoria also offer a “partitioned” option where ashes are returned but several animals share the chamber; ask exactly what is done. The price difference between communal and individual is often the largest choice in the aftercare budget.' },
      { q: 'Is it cheaper to go to the crematorium myself?', a: `Often yes, because you avoid the practice’s collection and handling fee. In the UK, the usual individual price for a medium dog is ${court(h, ['cremation_individual'], 'UK', { kg: 18 })} across all providers; ask both the crematorium and your vet. Some owners prefer the practice to handle it all, and the extra charge buys that convenience.` },
      { q: 'Can I be present at the cremation?', a: 'Some crematoria offer an attended cremation, at a higher price and by appointment. Not every one can do it. An attended cremation usually takes place at the crematorium at a set time, so the animal is not stored, and some crematoria have a quiet room where the family can say goodbye first. Ask about the timing and the price when you call.' },
    ],
    body: (h) => `<h2>Pet Cremation Cost: individual cremation, ashes returned</h2>
${tablePays(h, ['cremation_individual'], {}, 'Published individual cremation prices, all weights.')}
<h2>Communal cremation</h2>
${tablePays(h, ['cremation_communal'], {}, 'Published communal cremation prices, all weights.')}
<p>The full spread is wide because it runs from a cat to a giant breed. Choose a weight in the checker, or see ${h.a('dog-cremation-cost', 'dog cremation cost')} and ${h.a('cat-cremation-cost', 'cat cremation cost')} for each species.</p>
<h2>What can be added</h2>
<ul>
<li>Collection from home or from the practice, sometimes out of hours.</li>
<li>A casket, urn or scatter tube instead of the basic container.</li>
<li>A paw print, a lock of fur, a memorial certificate.</li>
<li>An attended or same-day cremation.</li>
</ul>
<h2>Aquamation</h2>
<p>A few providers offer water cremation (alkaline hydrolysis), presented as gentler on the environment. Its price is close to individual cremation; where we found such lines, the detail table says so.</p>
<h2>Euthanasia first</h2>
<p>Most cremations follow euthanasia, priced separately: see ${h.a('dog-euthanasia-cost', 'dog euthanasia cost')} and ${h.a('cat-euthanasia-cost', 'cat euthanasia cost')}.</p>`,
  },
});
