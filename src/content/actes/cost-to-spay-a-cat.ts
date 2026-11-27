import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTypes, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'cost-to-spay-a-cat',
  group: 'neuter',
  order: 3,
  outil: { actes: ['spay_cat'], pays: 'US' },
  related: ['male-cat-neuter-cost', 'low-cost-spay-neuter', 'cat-blood-test-cost', 'cost-to-spay-a-dog'],
  en: {
    slug: 'cost-to-spay-a-cat',
    nav: 'Spay a cat',
    card: 'Female cat spay: charity, shelter and practice prices side by side.',
    title: 'Cost to Spay a Cat 2026: Charity and Vet Price Lists',
    description: 'Cost to spay a cat in 2026: female cat spay prices published by charities, shelters and vet practices in the US, UK, Ireland, Canada, Australia and New Zealand.',
    h1: 'Cost to spay a cat in 2026: what charities and practices publish',
    intro: (h) => `The cost to spay a cat, usual published price: ${introPays(h, ['spay_cat'], {}, 4)}. Choose your country and the kind of clinic below.`,
    resume: (h) => `Spaying a female cat removes the ovaries, and often the uterus, through a small cut in the flank or on the belly. Cats are light and the operation is quick, so weight bands hardly exist on cat price lists: what moves the price is who does it. Animal charities and shelter clinics spay cats in very large numbers, many of them strays or community cats, and publish the lowest prices of any act on this site. Across all providers the usual published price is ${dit(h, ['spay_cat'], 'US')} in the United States, ${dit(h, ['spay_cat'], 'UK')} in the United Kingdom and ${dit(h, ['spay_cat'], 'AU')} in Australia. A cat that is in season or already pregnant is often charged more, and a few private lists price the flank and the midline approach differently. Kittens can be spayed young, which avoids a first unplanned litter; the age is a question for your vet.`,
    faqs: (h) => [
      { q: 'Can I get my cat spayed for free?', a: `Sometimes, through charity or council schemes for owners on benefits or for community cats, but most low-cost clinics still ask for a contribution. The lowest charity line we found in the UK is ${court(h, ['spay_cat'], 'UK', { types: ['charity'] })} as the usual range for that kind of provider. Check the eligibility rules listed by each scheme before you book.` },
      { q: 'Does spaying a pregnant cat cost more?', a: 'Many clinics add a supplement because the uterus is larger and surgery takes longer. Some charities spay pregnant cats routinely as part of population control; others will not. Ask on the phone, before the appointment, whether a pregnancy changes the price.' },
      { q: 'Flank or belly incision: does it change the bill?', a: 'Rarely on published lists. Both are standard; the choice depends on the vet’s training and the cat. A few practices charge a little more for the midline approach because it is slightly longer to close. What matters more for the bill is what comes with the operation: pain relief, a cone or body suit, and the check of the wound.' },
    ],
    body: (h) => `<h2>Cost to Spay a Cat: cat spay prices, country by country</h2>
${tablePays(h, ['spay_cat'], {}, 'Every published cat spay price we read.')}
<p>Cat spays have the narrowest spread of the operations, because almost every cat falls in the same weight range. What remains is the gap between a charity theatre that runs dozens a day and a private practice that books one between consultations.</p>
<h2>Charity, shelter or private practice</h2>
${tableTypes(h, ['spay_cat'], {}, 'Usual published cat spay price by kind of provider.')}
<p>The charity prices come with rules: proof that you receive a benefit based on income, an address in the scheme area, or a limit on the number of cats per household. Some schemes are vouchers you take to a participating vet rather than a clinic of their own; the voucher pays part of the bill and the practice sets the rest.</p>
<h2>In season, pregnant, or just had kittens</h2>
<p>A queen in heat has swollen, fragile blood vessels; one that is pregnant has a heavy uterus; one that is still feeding kittens has active mammary tissue in the way of a midline cut. Each of these makes the surgery longer, and lists that publish supplements name them. The cheapest moment, on price alone, is before the first season. Talk about timing with your vet.</p>
<h2>Community and feral cats</h2>
<p>Trap-neuter-return programmes run by shelters and cat groups often have their own price, below the price for an owned cat, sometimes with an ear tip to show the cat has been done. If you feed a stray, ask a local cat charity before paying a private list price. For the male operation, see ${h.a('male-cat-neuter-cost', 'male cat neuter cost')}; for blood tests before anaesthesia in an older cat, ${h.a('cat-blood-test-cost', 'cat blood test cost')}.</p>`,
  },
});
