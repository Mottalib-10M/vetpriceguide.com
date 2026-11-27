import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, dit, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'dog-bloodwork-cost',
  group: 'tests',
  order: 3,
  outil: { actes: ['bloodwork_dog'], pays: 'US' },
  related: ['cat-blood-test-cost', 'dog-teeth-cleaning-cost', 'vet-check-up-cost', 'dog-ultrasound-cost'],
  en: {
    slug: 'dog-bloodwork-cost',
    nav: 'Dog bloodwork',
    card: 'Pre-anaesthetic and senior blood panels: published prices.',
    title: 'Dog Bloodwork Cost 2026: Blood Test Prices at the Vet',
    description: 'Dog bloodwork cost in 2026: blood panel prices published by vets and charities in the UK, Canada, the US, Ireland, Australia and New Zealand, all dated.',
    h1: 'Dog bloodwork: what a blood test costs at the vet in 2026',
    intro: (h) => `Dog blood test, usual published price: ${introPays(h, ['bloodwork_dog'], {}, 3)}. A short pre-anaesthetic check costs less than a full panel.`,
    resume: (h) => `A blood test at the vet can mean a short in-house check of a few values before an anaesthetic, a complete panel of blood counts and organ chemistry sent to a laboratory, or a specific test such as thyroid hormone. Practices publish the first two most often. The usual published price is ${dit(h, ['bloodwork_dog'], 'UK')} in the United Kingdom and ${dit(h, ['bloodwork_dog'], 'CA')} in Canada; in the United States we found ${court(h, ['bloodwork_dog'], 'US')}. The price usually covers drawing the blood and running the test; the consultation to discuss results may be extra. Pre-anaesthetic tests are commonly offered or required for older dogs before a dental or surgery, and a yearly senior panel is common from middle age. A dog that is unwell on the day may need several panels a few days apart to track a change, so ask whether a repeat test costs the same.`,
    faqs: (h) => [
      { q: 'Are pre-anaesthetic blood tests worth it?', a: 'They look for kidney or liver problems that change how anaesthesia is given. For a young healthy dog the chance of finding something is small; for an older dog it is larger. Some practices require them above a certain age.' },
      { q: 'Why is a laboratory panel more expensive than an in-house test?', a: 'It measures more values, including a full blood count, and a specialist laboratory reads it; results come the next day. In-house machines give fewer values in minutes, which matters in an emergency. For a planned anaesthetic in a young dog, the shorter in-house check is often enough; for a sick or older dog, the full panel tells the vet more.' },
      { q: 'Is a blood test for a cat the same price?', a: `Close to it. In Canada the usual published price is ${court(h, ['blood_test_cat'], 'CA')} for a cat against ${court(h, ['bloodwork_dog'], 'CA')} for a dog. The laboratory work is the same; what changes the bill is the panel chosen, and whether a urine test or blood pressure measurement is added on the same visit.` },
    ],
    body: (h) => `<h2>Dog Bloodwork Cost: blood test prices by country</h2>
${tablePays(h, ['bloodwork_dog'], {}, 'Published dog blood test prices, all panels.')}
<p>${paysSans(h, ['bloodwork_dog']) ? `We found no published dog blood test price in ${paysSans(h, ['bloodwork_dog'])}.` : ''} The detail under the checker says which panel each line covers.</p>
<h2>Three kinds of blood test</h2>
<ol>
<li><strong>Pre-anaesthetic check</strong>: a few kidney and liver values and the red cell count, done before surgery.</li>
<li><strong>Full panel</strong>: complete blood count and chemistry, for a sick dog or a senior check.</li>
<li><strong>Specific tests</strong>: thyroid, hormones, infections, priced one by one.</li>
</ol>
<h2>When it is offered</h2>
<p>Before a dental (${h.a('dog-teeth-cleaning-cost', 'dog teeth cleaning cost')}), before surgery, at a senior check-up (${h.a('vet-check-up-cost', 'vet check-up cost')}), or when a dog is unwell, often with a scan (${h.a('dog-ultrasound-cost', 'dog ultrasound cost')}).</p>
<h2>Saving on blood tests</h2>
<p>Ask whether a test done recently by another practice can be used, whether the senior panel is included in a health plan, and whether one blood draw can serve several tests. For cats see ${h.a('cat-blood-test-cost', 'cat blood test cost')}.</p>`,
  },
});
