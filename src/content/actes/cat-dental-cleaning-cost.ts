import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, dit, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'cat-dental-cleaning-cost',
  group: 'dental',
  order: 2,
  outil: { actes: ['dental_cleaning_cat'], pays: 'US' },
  related: ['dog-teeth-cleaning-cost', 'cat-blood-test-cost', 'vet-check-up-cost', 'dog-tooth-extraction-cost'],
  en: {
    slug: 'cat-dental-cleaning-cost',
    nav: 'Cat dental cleaning',
    card: 'Cat scale and polish: published prices and the resorptive lesions that add to them.',
    title: 'Cat Dental Cleaning Cost 2026: What Vet Clinics Publish',
    description: 'Cat dental cleaning cost in 2026: scale and polish prices published by vets and charities in the UK, US, Ireland, Canada, Australia and New Zealand, with dates.',
    h1: 'Cat dental cleaning: published prices in 2026',
    intro: (h) => `Cat dental cleaning under anaesthesia, usual published price: ${introPays(h, ['dental_cleaning_cat'], {}, 3)}. Extractions and dental X-rays are usually priced on top.`,
    resume: (h) => `A cat dental is a scale and polish under general anaesthesia, the same procedure as for a dog but in a smaller mouth. What makes cat dentals different is a painful condition called tooth resorption, in which the tooth dissolves from the inside; it affects a large share of adult cats and the usual treatment is extraction. So the cleaning price is often only the start. The usual published price is ${dit(h, ['dental_cleaning_cat'], 'UK')} in the United Kingdom and ${dit(h, ['dental_cleaning_cat'], 'CA')} in Canada; in the United States we found ${court(h, ['dental_cleaning_cat'], 'US')}. Few lists publish a cat dental price at all, so each country rests on a small number of providers: check the count next to every range. Cats hide mouth pain well; drooling, dropping food or chewing on one side are the signs owners notice.`,
    faqs: (h) => [
      { q: 'Why did my cat’s dental estimate double after the procedure?', a: 'Usually because teeth were extracted. Resorptive lesions and broken teeth are often found only under anaesthesia, with X-rays. Each extraction is a further line. Ask the practice to call you before extracting, and for the price per tooth. The checker shows the cleaning price only, so keep a margin for extractions when you compare.' },
      { q: 'Is a cat dental cheaper than a dog dental?', a: `Not by much. Anaesthesia and monitoring cost about the same, and cat teeth are delicate to extract. In the UK the usual published price is ${court(h, ['dental_cleaning_cat'], 'UK')} for a cat against ${court(h, ['dental_cleaning_dog'], 'UK')} for a dog. The difference comes from extra steps, not from the species: X-rays and extractions take the same care in a small mouth.` },
      { q: 'How often does a cat need a dental?', a: 'It depends on the cat. Some never need one; others with gum inflammation need one every year. Your vet will look at the teeth at the annual check-up and tell you when one is due. Brushing, dental diets and treats slow tartar in cats that accept them, and stretch the time between two dentals.' },
    ],
    body: (h) => `<h2>Cat Dental Cleaning Cost: cat dental prices we found</h2>
${tablePays(h, ['dental_cleaning_cat'], {}, 'Every published price for a cat scale and polish under anaesthesia.')}
<p>${paysSans(h, ['dental_cleaning_cat']) ? `We found no published cat dental price in ${paysSans(h, ['dental_cleaning_cat'])}.` : ''} Where a country rests on one or two providers, the range is a hint of what is charged, not a market figure. The detail under the checker shows each line, with what it includes.</p>
<h2>Tooth resorption, the hidden cost</h2>
<p>A resorptive lesion starts below the gum line, where it is invisible without an X-ray. By the time it shows as a red spot on the tooth, the tooth is often painful. Vets usually extract affected teeth, or cut the crown and leave the root to be absorbed. Both add time under anaesthesia. Practices that X-ray every cat dental find more lesions, so their bills look higher, but their patients go home with fewer painful teeth left behind.</p>
<h2>What to ask before booking</h2>
<ul>
<li>Is the price for cleaning only, or “from”, with extractions on top?</li>
<li>Are dental X-rays included, recommended or optional?</li>
<li>What is the price per extraction, and will you call me before?</li>
<li>Are blood tests required for my cat’s age?</li>
<li>Is pain relief to take home included?</li>
</ul>
<h2>Severe mouth inflammation (gingivostomatitis)</h2>
<p>A few cats have a severe inflammation of the whole mouth that does not respond to cleaning. Treatment can mean removing most or all of the teeth, a long procedure priced on estimate, sometimes by a dental referral service. Cats eat well without teeth once the pain has gone. For dogs see ${h.a('dog-teeth-cleaning-cost', 'dog teeth cleaning cost')}; for blood tests before anaesthesia, ${h.a('cat-blood-test-cost', 'cat blood test cost')}.</p>`,
  },
});
