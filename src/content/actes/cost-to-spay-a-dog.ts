import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTailles, tableTypes, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'cost-to-spay-a-dog',
  group: 'neuter',
  order: 1,
  outil: { actes: ['spay_dog'], pays: 'US' },
  related: ['dog-neutering-cost', 'low-cost-spay-neuter', 'pyometra-surgery-cost', 'dog-bloodwork-cost'],
  en: {
    slug: 'cost-to-spay-a-dog',
    nav: 'Spay a dog',
    card: 'Female dog spay: what clinics, shelters and charities publish, by weight.',
    title: 'Cost to Spay a Dog 2026: Published Prices by Weight',
    description: 'Cost to spay a dog in 2026: what vet practices, humane societies and city clinics publish in the US, UK, Ireland, Canada, Australia and NZ, by dog weight.',
    h1: 'Cost to spay a dog in 2026: published prices, by weight and country',
    intro: (h) => `The cost to spay a dog, usual published price for all sizes: ${introPays(h, ['spay_dog'], {}, 3)}. Choose your country and your dog’s weight below.`,
    resume: (h) => `A spay removes a female dog’s ovaries, and usually the uterus, under general anaesthesia. It is the most priced procedure in vet price lists, and the one where the gap between providers is widest. In the United States, the usual published price is ${dit(h, ['spay_dog'], 'US')}; the cheapest line comes from humane societies and city or county clinics, which spay in volume and often limit the service to residents or to owners on low incomes. In the United Kingdom it is ${dit(h, ['spay_dog'], 'UK')}, in Canada ${dit(h, ['spay_dog'], 'CA')} and in Australia ${dit(h, ['spay_dog'], 'AU')}. Almost every private list climbs with weight, because anaesthetic drugs, surgical time and the size of the incision all grow with the dog. A female dog in heat, pregnant or overweight is often charged a supplement. Ask whether pain relief to take home, the cone and the stitch check are included before comparing two quotes.`,
    faqs: (h) => [
      { q: 'Is it cheaper to spay a dog before her first heat?', a: `Often yes, on price lists: a young, light dog falls in the lowest weight band, and many clinics add a supplement when a female dog is in heat or pregnant because the blood vessels are larger and surgery takes longer. For a small dog in the United States the usual published price is ${court(h, ['spay_dog'], 'US', { kg: 8 })}. When to spay is a medical choice to make with your vet.` },
      { q: 'Why does my vet charge more than the humane society?', a: `High-volume clinics run one procedure all day with a fixed protocol, are often subsidised, and usually include less: no pre-anaesthetic bloodwork, a shorter stay, follow-up at extra cost. In the UK the low-cost lines we found sit at ${court(h, ['spay_dog'], 'UK', { types: ['charity'] })} against ${court(h, ['spay_dog'], 'UK', { types: ['private'] })} in private practices.` },
      { q: 'What is a laparoscopic or keyhole spay, and does it cost more?', a: 'It removes the ovaries through two or three small cuts with a camera. Practices that offer it list it above the open spay, often by a few hundred in local currency, and fewer of them publish a price. Ask whether the uterus is left in place and what the recovery check costs.' },
    ],
    body: (h) => `<h2>Cost to Spay a Dog: dog spay prices by country</h2>
${tablePays(h, ['spay_dog'], {}, 'All published dog spay prices, all weights and all providers.')}
<p>The full spread is wide in every country because it mixes a subsidised clinic for a ten-kilo dog with a private hospital quoting for a giant breed. The usual price is the middle of the lists; choose your dog’s weight in the checker to narrow it.</p>
<h2>Does a bigger dog cost more to spay?</h2>
${tableTailles(h, 'spay_dog', {}, '')}
<p>Each row compares the same clinics: for every price list that goes by weight, what it asks for its smallest dogs and for its largest. Weight bands are not standard (one clinic stops its first band at ten kilos, another at 50 lb), so the checker above counts a list for your dog’s size only where the list publishes that band. Charity clinics often publish one price for any weight.</p>
<h2>Who publishes the low prices</h2>
${tableTypes(h, ['spay_dog'], {}, 'Usual published spay price by kind of provider.')}
<p>Humane societies, SPCAs and municipal clinics publish the lowest dog spay prices, but read the conditions next to them: residence in the county, proof of benefits, a maximum weight, or a booking list weeks long. Private practices rarely discount the procedure itself; their list price usually covers more of the care around it.</p>
<h2>What the quote should list</h2>
<ul>
<li>The anaesthetic and its monitoring, and whether an intravenous drip is included.</li>
<li>Pre-anaesthetic blood tests: included, optional or required.</li>
<li>Pain relief to take home, and the cone or recovery suit.</li>
<li>The post-operative check and stitch removal.</li>
<li>Supplements: in heat, pregnant, overweight, retained puppy teeth removed at the same time.</li>
</ul>
<p>Two quotes that differ by a third often differ only in these lines. The checker’s detail table shows what each provider says its price covers.</p>
<h2>When a spay is no longer routine</h2>
<p>An infected womb turns a planned spay into an emergency operation on a sick dog, with fluids, antibiotics and often a night in hospital. That is priced separately, and much higher: see ${h.a('pyometra-surgery-cost', 'pyometra surgery cost')}. For male dogs, see ${h.a('dog-neutering-cost', 'dog neutering cost')}; for subsidised clinics in every country, ${h.a('low-cost-spay-neuter', 'low-cost spay and neuter')}.</p>`,
  },
});
