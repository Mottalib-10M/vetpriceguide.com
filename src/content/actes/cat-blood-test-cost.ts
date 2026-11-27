import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'cat-blood-test-cost',
  group: 'tests',
  order: 4,
  outil: { actes: ['blood_test_cat'], pays: 'US' },
  related: ['dog-bloodwork-cost', 'cat-dental-cleaning-cost', 'vet-check-up-cost', 'cat-euthanasia-cost'],
  en: {
    slug: 'cat-blood-test-cost',
    nav: 'Cat blood test',
    card: 'Senior, thyroid and kidney panels for cats: the published prices.',
    title: 'Cat Blood Test Cost 2026: Published Vet Panel Prices',
    description: 'Cat blood test cost in 2026: senior, kidney and thyroid panel prices published by vets in Canada, the US, the UK and New Zealand, with what each covers, dated.',
    h1: 'Cat blood test: what vets publish in 2026',
    intro: (h) => `The cat blood test cost that clinics publish is ${introPays(h, ['blood_test_cat'], {}, 4)}. Few lists price cat panels separately: check how many prices each range rests on.`,
    resume: (h) => `Older cats commonly develop kidney disease and an overactive thyroid, and both are found by blood tests long before the cat looks ill. That is why many vets recommend a senior panel every year from about the age of ten, and a test before any anaesthetic in an older cat. Few practices publish a cat-specific price; many use the same price as for a dog. The lines we found are ${court(h, ['blood_test_cat'], 'CA')} in Canada and ${court(h, ['blood_test_cat'], 'US')} in the United States, each from a small number of providers. A thyroid test (T4) is often a separate line, and a urine test, which goes with a kidney panel, is another. Cats can be stressed by the visit and blood sampling; ask whether the practice offers cat-only appointments or a calm room, which often makes sampling easier.`,
    faqs: (h) => [
      { q: 'How often should an older cat have blood tests?', a: 'Many vets suggest once a year from about ten years old, and more often for a cat already treated for kidney or thyroid disease. Your vet will adapt it to your cat. A cat already on thyroid tablets is usually retested a few weeks after each change of dose, then every few months, so the yearly figure is a minimum for a treated cat.' },
      { q: 'Is the thyroid test included in a senior panel?', a: 'Sometimes. Check the panel name on the estimate. A panel without T4 can be cheaper but may miss an overactive thyroid, which is common in older cats. Ask for the list of values on the estimate, or the laboratory’s panel name, and compare like with like when you phone two practices about the price.' },
      { q: 'Is a cat blood test cheaper than a dog’s?', a: `Usually about the same: the laboratory work is identical. In Canada the dog panel is published at ${court(h, ['bloodwork_dog'], 'CA')}. What changes the bill more than the species is the panel: a short in-house check before anaesthesia costs less than a full laboratory panel with thyroid and urine tests.` },
    ],
    body: (h) => `<h2>Cat Blood Test Cost: cat blood test prices we found</h2>
${tablePays(h, ['blood_test_cat'], {}, 'Published cat blood test prices.')}
<p>${paysSans(h, ['blood_test_cat']) ? `We found no published cat-specific blood test price in ${paysSans(h, ['blood_test_cat'])}; practices there often charge the same panel price as for dogs.` : ''}</p>
<h2>Which panel for which cat</h2>
<ul>
<li><strong>Before anaesthesia</strong>: a short panel, for example before a dental (${h.a('cat-dental-cleaning-cost', 'cat dental cleaning cost')}).</li>
<li><strong>Senior screen</strong>: kidney values, thyroid (T4), blood count, often with a urine test and blood pressure.</li>
<li><strong>Sick cat</strong>: a full panel, sometimes repeated.</li>
</ul>
<h2>Kidney and thyroid: what follows</h2>
<p>A positive result usually means repeat tests a few weeks later, and treatment: a diet, tablets, or for the thyroid, radioactive iodine at a specialist centre. Each has its own price. Monitoring a chronic illness is a regular cost, often lower than the first diagnosis.</p>
<h2>Saving</h2>
<p>Ask whether the practice runs senior cat clinics, sometimes with a nurse and at a lower price, and whether a health plan includes a yearly panel. The consultation fee is on ${h.a('vet-check-up-cost', 'vet check-up cost')}.</p>`,
  },
});
