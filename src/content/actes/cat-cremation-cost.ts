import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, listePays, introPays } from '../../lib/blocs';

const chat = { espece: 'cat' as const, kg: 4 };
export default defineGuide({
  id: 'cat-cremation-cost',
  group: 'end',
  order: 5,
  outil: { actes: ['cremation_individual', 'cremation_communal'], pays: 'US', espece: 'cat' },
  related: ['pet-cremation-cost', 'cat-euthanasia-cost', 'dog-cremation-cost', 'cat-blood-test-cost'],
  en: {
    slug: 'cat-cremation-cost',
    nav: 'Cat cremation',
    card: 'Cat cremation: individual and communal prices crematoria publish.',
    title: 'Cat Cremation Cost 2026: Individual and Communal Prices',
    description: 'Cat cremation cost in 2026: individual and communal cremation prices for a cat, published by pet crematoria and vets in the UK, US, Ireland, Canada, AU and NZ.',
    h1: 'Cat cremation cost: what crematoria publish in 2026',
    intro: (h) => `Individual cat cremation with ashes returned, usual published price: ${introPays(h, ['cremation_individual'], chat, 3)}. Communal cremation costs less.`,
    resume: (h) => `A cat falls in the lowest weight band of every cremation list, so it is the least expensive pet to cremate. The usual published price for an individual cremation with the ashes returned is ${court(h, ['cremation_individual'], 'UK', chat)} in the United Kingdom, ${court(h, ['cremation_individual'], 'US', chat)} in the United States and ${court(h, ['cremation_individual'], 'IE', chat)} in Ireland. A communal cremation, with no ashes returned, is ${court(h, ['cremation_communal'], 'UK', chat)} in the UK. Many lists give a separate cat price; others use the first weight band, which covers cats and small dogs, and we count those too. Arranging it through your practice adds a handling and collection charge; contacting the crematorium yourself can cost less. Small extras (a wooden casket, a paw print, a name plaque) are common for cats and can add as much as the cremation itself.`,
    faqs: (h) => [
      { q: 'Is a cat cremation cheaper than a dog’s?', a: `Yes, because cats are in the lowest weight band. In the UK the usual individual price is ${court(h, ['cremation_individual'], 'UK', chat)} for a cat against ${court(h, ['cremation_individual'], 'UK', { espece: 'dog', kg: 33 })} for a large dog. Lines that cover cats and small dogs together are counted for a cat, so the cat price may be a little higher than a crematorium’s cat-only price.` },
      { q: 'Can several cats be cremated together with ashes returned?', a: 'Some crematoria offer a joint cremation for pets from the same home, with shared ashes. Ask, because it is not on every list. If your cats died at different times, a crematorium can also return each cat’s ashes separately and later place them together in one casket, which some owners prefer. Ask about the price of each option.' },
      { q: 'What if my cat dies at home at night?', a: 'Wrap your cat in a blanket and keep the body somewhere cool. Many crematoria collect at any time; otherwise your practice will help in the morning. There is no need to decide on the cremation that night. Write down your vet’s and the crematorium’s numbers in advance, and ask both their price for a cat when you call in the morning.' },
    ],
    body: (h) => `<h2>Cat Cremation Cost: individual cremation for a cat</h2>
${tablePays(h, ['cremation_individual'], chat, 'Published individual cremation prices that apply to a cat (cat lines and lines for the lightest weight).')}
<h2>Communal cremation for a cat</h2>
${tablePays(h, ['cremation_communal'], chat, 'Published communal cremation prices that apply to a cat.')}
<h2>What you can choose</h2>
<ul>
<li>A basic container or a casket, urn or scatter tube.</li>
<li>A paw print, a clay impression, a lock of fur.</li>
<li>Collection from home or from the practice.</li>
<li>An attended cremation, where offered.</li>
</ul>
<h2>Through the vet or directly</h2>
<p>Your vet can arrange everything, which spares you a phone call on a difficult day; it costs a little more. Asking the crematorium’s own price takes a minute and shows the difference. For euthanasia prices see ${h.a('cat-euthanasia-cost', 'cat euthanasia cost')}; for all pets and both options, ${h.a('pet-cremation-cost', 'pet cremation cost')}.</p>`,
  },
});
