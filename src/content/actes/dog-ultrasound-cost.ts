import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, dit, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'dog-ultrasound-cost',
  group: 'tests',
  order: 2,
  outil: { actes: ['ultrasound_dog'], pays: 'UK' },
  related: ['dog-mri-cost', 'dog-bloodwork-cost', 'pyometra-surgery-cost', 'emergency-vet-cost'],
  en: {
    slug: 'dog-ultrasound-cost',
    nav: 'Dog ultrasound',
    card: 'Abdominal and heart scans: published prices at practices and hospitals.',
    title: 'Dog Ultrasound Cost 2026: Abdominal and Heart Scan Prices',
    description: 'Dog ultrasound cost in 2026: abdominal and heart scan prices published by vet practices and hospitals in the UK, Ireland, Canada, Australia and the US, dated.',
    h1: 'Dog ultrasound: what a scan costs in 2026',
    intro: (h) => `Dog ultrasound scan, usual published price: ${introPays(h, ['ultrasound_dog'], {}, 3)}. Abdominal scans and heart scans are priced differently.`,
    resume: (h) => `An ultrasound scan looks inside the abdomen or the heart without surgery, using sound waves. It is used to find a swallowed object, a mass on the spleen, bladder stones, a swollen womb, or to measure the heart. Most dogs need only clipping of the fur and sometimes light sedation. Price lists separate the abdominal scan from the heart scan (echocardiogram), and a scan by a visiting specialist or at a referral hospital from one done by your own vet. The usual published price is ${dit(h, ['ultrasound_dog'], 'UK')} in the United Kingdom; in Canada we found ${court(h, ['ultrasound_dog'], 'CA')} and in Ireland ${court(h, ['ultrasound_dog'], 'IE')}. A scan often comes with blood tests the same day, and sometimes with a needle sample taken under ultrasound guidance, which is a further line on the bill.`,
    faqs: (h) => [
      { q: 'Is an abdominal ultrasound cheaper than a heart scan?', a: 'Often slightly, but it depends on who does it. A heart scan by a cardiologist, with a full report, is usually at the top of the range. The detail table under the checker names the type of scan for each line.' },
      { q: 'Does my dog need sedation for an ultrasound?', a: 'Many calm dogs do not. Anxious or painful dogs may need light sedation, which is a separate line on most estimates. Sedation is cheap compared with the scan itself, but it means a longer stay and a dog that is sleepy for the rest of the day. Ask whether you should fast your dog before the appointment.' },
      { q: 'Ultrasound or X-ray first?', a: 'They show different things. X-rays are good for bones, the chest and some foreign objects; ultrasound for soft organs and fluid. Your vet may need both. X-rays are often cheaper and available at most practices, while an ultrasound may need a visiting specialist or a referral, so your vet may start with X-rays and add the scan if needed.' },
    ],
    body: (h) => `<h2>Dog Ultrasound Cost: ultrasound prices by country</h2>
${tablePays(h, ['ultrasound_dog'], {}, 'Published dog ultrasound prices, abdominal and heart.')}
<p>${paysSans(h, ['ultrasound_dog']) ? `We found no published ultrasound price in ${paysSans(h, ['ultrasound_dog'])}.` : ''} When a country rests on one or two lines, it is one provider’s list.</p>
<h2>What changes the price</h2>
<ul>
<li>Abdominal or heart scan, or both.</li>
<li>Your own vet, a visiting specialist, or a referral hospital.</li>
<li>Sedation, and the clipping of the fur.</li>
<li>Samples taken during the scan and the laboratory fee for them.</li>
<li>A written report by a specialist.</li>
</ul>
<h2>Where it fits</h2>
<p>An ultrasound often follows blood tests (${h.a('dog-bloodwork-cost', 'dog bloodwork cost')}) and comes before surgery, for example to confirm an infected womb (${h.a('pyometra-surgery-cost', 'pyometra surgery cost')}). For the brain or spinal cord, ultrasound cannot see through bone, and an MRI is used instead: ${h.a('dog-mri-cost', 'dog MRI cost')}.</p>
<h2>In an emergency</h2>
<p>Emergency hospitals use a short “fast scan” to look for bleeding or fluid; it is often cheaper than a full scan and may be included in the emergency fee. See ${h.a('emergency-vet-cost', 'emergency vet cost')}.</p>`,
  },
});
