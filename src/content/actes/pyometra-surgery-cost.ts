import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'pyometra-surgery-cost',
  group: 'surgery',
  order: 3,
  outil: { actes: ['pyometra_surgery'], pays: 'US' },
  related: ['cost-to-spay-a-dog', 'emergency-vet-cost', 'dog-bloodwork-cost', 'dog-ultrasound-cost'],
  en: {
    slug: 'pyometra-surgery-cost',
    nav: 'Pyometra surgery',
    card: 'Emergency removal of an infected womb: the rare published prices, and why they vary.',
    title: 'Pyometra Surgery Cost 2026: What Vets Publish for Dogs',
    description: 'Pyometra surgery cost in 2026: the few prices vets and charity clinics publish for removing an infected womb in dogs and cats, with provider and date shown.',
    h1: 'Pyometra surgery: what an infected womb costs to treat',
    intro: (h) => `The pyometra surgery cost that clinics publish is ${introPays(h, ['pyometra_surgery'], {}, 4)}. Few clinics publish it, and the final bill depends on how ill the animal is.`,
    resume: (h) => `Pyometra is an infection of the womb in an unspayed female, most often a dog a few weeks after a season, sometimes a cat. The womb fills with pus; if the cervix is closed it can burst, and the animal can become very ill quickly. The usual treatment is emergency surgery to remove the womb and ovaries, with fluids and antibiotics, which makes it a spay done in the worst conditions. Almost no clinic publishes a fixed price, because the bill depends on the size of the dog, the blood tests and scan before, and the nights in hospital after. In Canada we found ${court(h, ['pyometra_surgery'], 'CA')}, and in the United Kingdom ${court(h, ['pyometra_surgery'], 'UK')}, each from very few lines. Signs to act on: drinking a lot, vomiting, a swollen belly, discharge from the vulva, lethargy after a season.`,
    faqs: (h) => [
      { q: 'How much more is pyometra surgery than a routine spay?', a: `Several times more in most estimates, once the tests, fluids and hospital stay are added. For comparison, a routine dog spay is published at ${court(h, ['spay_dog'], 'CA')} in Canada. The final bill depends on how ill the animal is when it arrives, so ask for a low and a high figure.` },
      { q: 'Can pyometra be treated without surgery?', a: 'In some cases, with hormone injections and antibiotics, usually for breeding animals with an open cervix. It needs close monitoring and pyometra often comes back. Your vet will say whether it is an option. Because medical treatment needs repeated visits and scans, it is not always cheaper in the end.' },
      { q: 'Do charity clinics treat pyometra?', a: 'Some do, at a set price for eligible owners; many refer emergencies elsewhere. The lines from charities on this page say what they include. If yours does not, ask it which emergency hospital it works with, and whether a charity fund can help with part of the bill there; some do for owners on benefits.' },
    ],
    body: (h) => `<h2>Pyometra Surgery Cost: pyometra prices we found</h2>
${tablePays(h, ['pyometra_surgery'], {}, 'Every published price for pyometra surgery we could read.')}
<p>${paysSans(h, ['pyometra_surgery']) ? `We found no published pyometra price in ${paysSans(h, ['pyometra_surgery'])}.` : ''} We left out a US line that listed pyometra as an extra on top of a spay fee, because it is not the price of the whole operation.</p>
<h2>What a pyometra bill is made of</h2>
<ol>
<li>Emergency or same-day exam: see ${h.a('emergency-vet-cost', 'emergency vet cost')}.</li>
<li>Blood tests to check the kidneys and infection: ${h.a('dog-bloodwork-cost', 'dog bloodwork cost')}.</li>
<li>Ultrasound or X-ray to confirm the swollen womb: ${h.a('dog-ultrasound-cost', 'dog ultrasound cost')}.</li>
<li>Surgery, anaesthesia and intravenous fluids.</li>
<li>One or more nights in hospital, antibiotics and pain relief.</li>
</ol>
<h2>Prevention has a price too</h2>
<p>A spayed female cannot develop pyometra. If you do not plan to breed, a routine spay costs much less and is done on a healthy animal: see ${h.a('cost-to-spay-a-dog', 'cost to spay a dog')}. If you do breed, know the signs and the name of your out-of-hours service.</p>
<h2>When money is tight</h2>
<p>Ask the hospital for an estimate with a low and a high figure, and whether a payment plan is possible. A few charities help with emergency surgery for eligible owners. Delay is dangerous with a closed pyometra, so make the call the same day.</p>`,
  },
});
