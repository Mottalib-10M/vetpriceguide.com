import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTypes, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'male-cat-neuter-cost',
  group: 'neuter',
  order: 4,
  outil: { actes: ['neuter_cat'], pays: 'US' },
  related: ['cost-to-spay-a-cat', 'low-cost-spay-neuter', 'vet-check-up-cost', 'dog-neutering-cost'],
  en: {
    slug: 'male-cat-neuter-cost',
    nav: 'Neuter a male cat',
    card: 'Tomcat castration: the cheapest surgery on any vet price list, and why.',
    title: 'Male Cat Neuter Cost 2026: Published Prices in 6 Countries',
    description: 'Male cat neuter cost in 2026: tomcat castration prices published by charities, shelters and vets in the US, UK, Ireland, Canada, Australia and NZ, all dated.',
    h1: 'Male cat neuter: what a castration costs in 2026',
    intro: (h) => `Male cat neuter, usual published price: ${introPays(h, ['neuter_cat'], {}, 4)}. Set your country and type of clinic below.`,
    resume: (h) => `Castrating a tomcat is the shortest operation on any vet price list: two small cuts in the scrotum, no stitches in most cases, home the same day. That is why it is also the cheapest surgery we found in all six countries. The usual published price is ${dit(h, ['neuter_cat'], 'US')} in the United States and ${dit(h, ['neuter_cat'], 'UK')} in the United Kingdom; Canada is at ${court(h, ['neuter_cat'], 'CA')} and New Zealand at ${court(h, ['neuter_cat'], 'NZ')}. Owners usually book it for behaviour as much as for birth control: an entire male roams, fights and marks the house with strong-smelling urine. Neutering early, before those habits set in, tends to work better than waiting. A cat with an undescended testicle needs a longer operation, and lists that mention it charge more.`,
    faqs: (h) => [
      { q: 'Will neutering stop my cat spraying indoors?', a: 'In most entire males, neutering reduces spraying a lot within a few weeks, but a habit that has lasted a long time can persist. If the cat keeps marking after castration, a vet visit is worth it to rule out a urinary problem or stress.' },
      { q: 'Why is a male cat so much cheaper than a female?', a: `The female operation opens the abdomen; the male one does not. Less anaesthetic time, no internal stitches, a faster recovery. In Australia the usual published price is ${court(h, ['neuter_cat'], 'AU')} for a tomcat against ${court(h, ['spay_cat'], 'AU')} for a queen. Charity clinics often price both operations low, but the gap between male and female remains on almost every list.` },
      { q: 'Is there an age limit for neutering a tomcat?', a: 'Not really: young kittens and old toms are both castrated routinely. An older cat may be offered a blood test before anaesthesia, which adds a line to the bill. Ask whether it is required or optional. Early neutering also avoids the habits of an entire tom, such as spraying and roaming, which are harder to stop later.' },
    ],
    body: (h) => `<h2>Male Cat Neuter Cost: tomcat castration prices by country</h2>
${tablePays(h, ['neuter_cat'], {}, 'Every published price for neutering a male cat.')}
<p>Many charity clinics price the male operation at a token amount, sometimes bundled with a microchip, to bring entire toms in. Private practices keep it modest too: it is a quick procedure, and they hope to see the cat again for vaccines.</p>
<h2>Who charges what</h2>
${tableTypes(h, ['neuter_cat'], {}, 'Usual published tomcat castration price by kind of provider.')}
<p>Where the charity column is empty for a country, it does not mean cheap schemes do not exist there: it means we found no page with a price we could read and date. Local cat groups often run voucher schemes that are only announced on social media.</p>
<h2>What comes with the price</h2>
<p>A castration price usually covers the anaesthetic, the surgery and a dose of pain relief. A buster collar is less often needed for a male cat. Extras that appear on some lists: a microchip at the same time, a flea and worm treatment, an identification ear tip for a community cat, and a blood test for an older animal. A retained testicle turns it into exploratory surgery, priced on estimate.</p>
<h2>Indoor cats too</h2>
<p>An indoor tomcat that is not neutered will still try to escape when a female nearby is in season, and will mark the home. The operation is cheap relative to cleaning carpets or treating fight abscesses, which bring an emergency consultation and antibiotics. For the female operation see ${h.a('cost-to-spay-a-cat', 'cost to spay a cat')}; for subsidised clinics, ${h.a('low-cost-spay-neuter', 'low-cost spay and neuter')}.</p>`,
  },
});
