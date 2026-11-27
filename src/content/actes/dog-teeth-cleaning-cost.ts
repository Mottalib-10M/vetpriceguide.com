import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTypes, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'dog-teeth-cleaning-cost',
  group: 'dental',
  order: 1,
  outil: { actes: ['dental_cleaning_dog'], pays: 'US' },
  related: ['dog-tooth-extraction-cost', 'cat-dental-cleaning-cost', 'dog-bloodwork-cost', 'vet-check-up-cost'],
  en: {
    slug: 'dog-teeth-cleaning-cost',
    nav: 'Dog teeth cleaning',
    card: 'Scale and polish under anaesthesia: published prices, and what pushes them up.',
    title: 'Dog Teeth Cleaning Cost 2026: Vet Dental Price Lists',
    description: 'Dog teeth cleaning cost in 2026: scale and polish under anaesthesia as published by vets and charities in the US, UK, Ireland, Canada, Australia and NZ, dated.',
    h1: 'Dog teeth cleaning: what a vet dental costs in 2026',
    intro: (h) => `Dog teeth cleaning under anaesthesia, usual published price: ${introPays(h, ['dental_cleaning_dog'], {}, 3)}. Extractions, X-rays and blood tests are usually extra.`,
    resume: (h) => `A professional dental for a dog is a scale and polish under general anaesthesia: the vet or nurse removes tartar above and below the gum line, probes every tooth, polishes the surface and charts what they find. It cannot be done properly on an awake dog, which is why the price includes anaesthesia and monitoring. Across the lists we read the usual published price is ${dit(h, ['dental_cleaning_dog'], 'US')} in the United States, ${dit(h, ['dental_cleaning_dog'], 'UK')} in the United Kingdom and ${dit(h, ['dental_cleaning_dog'], 'CA')} in Canada. That is the price of a clean mouth. Most estimates grow during the procedure, because loose or broken teeth are found only once the dog is asleep: each extraction, dental X-ray, nerve block and antibiotic course is a further line. Ask for the price of the cleaning alone and a range for extractions before you sign the consent form.`,
    faqs: (h) => [
      { q: 'Why does a dog dental need general anaesthesia?', a: 'Tartar below the gum line causes most of the disease, and it cannot be reached on a dog that is awake without pain and risk of injury. Anaesthesia also protects the airway from the water spray and debris. Groomers’ “anaesthesia-free” cleaning only polishes what you can see.' },
      { q: 'How much does a dental cost if teeth need pulling?', a: `Extractions are priced on top of the cleaning, per tooth or per time spent. See the published extraction prices on the tooth extraction page; in the United Kingdom, for instance, they run ${court(h, ['tooth_extraction_dog'], 'UK')} as the usual range for the lists we found.` },
      { q: 'Are pre-anaesthetic blood tests compulsory?', a: 'Some practices require them for older dogs, others offer them as an option. They add a line to the estimate. Ask whether your dog’s age triggers them and what they cost. If your dog had blood tests recently for another reason, ask whether those results can be used instead of a new test.' },
    ],
    body: (h) => `<h2>Dog Teeth Cleaning Cost: dental cleaning prices by country</h2>
${tablePays(h, ['dental_cleaning_dog'], {}, 'Every published price for a dog scale and polish under anaesthesia.')}
<p>Few practices publish dental prices at all, because the final bill depends on what they find. The lines here are those that state a price for the cleaning itself, sometimes “from”. Read the detail under the checker to see what each covers: some include X-rays, some include blood tests, most include neither.</p>
<h2>By kind of provider</h2>
${tableTypes(h, ['dental_cleaning_dog'], {}, 'Typical price for a dog dental by kind of provider.')}
<h2>How a dental estimate grows</h2>
<ol>
<li><strong>The cleaning itself</strong>: anaesthesia, monitoring, scale, polish, charting.</li>
<li><strong>Dental X-rays</strong>: show roots and bone loss that the eye cannot see; some practices take them on every dental, others only where needed.</li>
<li><strong>Extractions</strong>: priced per tooth, with large multi-rooted teeth costing more.</li>
<li><strong>Medication</strong>: pain relief, sometimes antibiotics, to take home.</li>
<li><strong>Blood tests and a drip</strong>: often recommended for older dogs.</li>
</ol>
<p>Ask for a written estimate with a range, and leave a phone number: a good practice calls you during the procedure before doing extra work.</p>
<h2>Small breeds pay for their teeth</h2>
<p>Toy and small breeds crowd the same number of teeth into a tiny jaw, collect tartar faster and lose teeth earlier. They often need dentals more often than large dogs, even if each one costs a little less in anaesthetic. Daily brushing and dental chews slow the build-up and spread the cost out. For extractions see ${h.a('dog-tooth-extraction-cost', 'dog tooth extraction cost')}; for cats, ${h.a('cat-dental-cleaning-cost', 'cat dental cleaning cost')}.</p>`,
  },
});
