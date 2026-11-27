import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, dit, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'dog-tooth-extraction-cost',
  group: 'dental',
  order: 3,
  outil: { actes: ['tooth_extraction_dog'], pays: 'US' },
  related: ['dog-teeth-cleaning-cost', 'cat-dental-cleaning-cost', 'dog-bloodwork-cost', 'emergency-vet-cost'],
  en: {
    slug: 'dog-tooth-extraction-cost',
    nav: 'Dog tooth extraction',
    card: 'Pulling a dog’s tooth: per-tooth and per-procedure prices that vets publish.',
    title: 'Dog Tooth Extraction Cost 2026: Per-Tooth Vet Prices',
    description: 'Dog tooth extraction cost in 2026: what vets publish per tooth or per procedure in the UK, US, Ireland, Canada, Australia and New Zealand, read and dated by us.',
    h1: 'Dog tooth extraction: what vets charge per tooth in 2026',
    intro: (h) => `Dog tooth extraction, usual published price: ${introPays(h, ['tooth_extraction_dog'], {}, 3)}. Read what each price covers: some are per tooth, some for the whole procedure.`,
    resume: (h) => `Pulling a dog’s tooth ranges from lifting out a loose incisor in a minute to cutting a large back tooth into sections, removing each root and stitching the gum, which can take most of an hour. Price lists reflect this in different ways: a price per simple tooth, a price per surgical extraction, a price per block of time, or a package that includes the anaesthetic and the cleaning. That is why the lines are hard to compare and why we show what each covers. The usual published price is ${dit(h, ['tooth_extraction_dog'], 'UK')} in the United Kingdom and ${dit(h, ['tooth_extraction_dog'], 'CA')} in Canada; in the United States we found ${court(h, ['tooth_extraction_dog'], 'US')}. Most extractions happen during a dental under the same anaesthetic, so look at the cleaning price too.`,
    faqs: (h) => [
      { q: 'Is it cheaper to pull a broken tooth than to save it?', a: 'Usually yes at the time: a root canal or crown is done by a dental specialist and costs several times an extraction. But a big chewing tooth is useful to the dog, and some owners choose to save it. Ask your vet to refer you for a quote if the tooth matters.' },
      { q: 'Why is a canine or carnassial tooth so expensive to pull?', a: 'They have long or multiple roots anchored in bone, so the vet cuts the tooth, lifts a gum flap, removes bone and sutures the gum. It takes much longer than a small incisor. Lists that price per tooth often have a higher line for these.' },
      { q: 'Does an extraction always need general anaesthesia?', a: `Yes, for anything beyond a tooth that is already hanging loose. That is why extractions are usually priced with or added to a dental; the UK dental cleaning range we found is ${court(h, ['dental_cleaning_dog'], 'UK')}. A loose baby tooth in a puppy may come out during another procedure, such as a neutering, at little or no extra cost.` },
    ],
    body: (h) => `<h2>Dog Tooth Extraction Cost: extraction prices we found</h2>
${tablePays(h, ['tooth_extraction_dog'], {}, 'Published prices for extracting a dog’s tooth, as each provider words them.')}
<p>${paysSans(h, ['tooth_extraction_dog']) ? `In ${paysSans(h, ['tooth_extraction_dog'])}, we found too few published lines to say much: one provider is a hint, not a range.` : ''} Many practices do not publish extraction prices at all and give them on estimate after the examination.</p>
<h2>Four ways practices price an extraction</h2>
<ol>
<li><strong>Per tooth, simple</strong>: a loose or single-rooted tooth.</li>
<li><strong>Per tooth, surgical</strong>: a multi-rooted tooth, sectioned, with a gum flap and stitches.</li>
<li><strong>By time</strong>: so many minutes of surgery, whatever the number of teeth.</li>
<li><strong>Package</strong>: a dental with “up to” a number of extractions included.</li>
</ol>
<p>When comparing two estimates, ask each practice to price the same case: say, two simple and one surgical extraction, with X-rays.</p>
<h2>After the extraction</h2>
<p>Expect pain relief for a few days, soft food for a week or two, and a check of the gum. Dissolving stitches are usual. A dog that stops eating, or whose face swells, should be seen again; a practice that included the post-operative check in its price will not charge for it. For emergencies out of hours, see ${h.a('emergency-vet-cost', 'emergency vet cost')}.</p>
<h2>Keeping the next bill smaller</h2>
<p>Most extractions follow years of tartar and gum disease. Brushing, a dental diet and an annual look in the mouth at the check-up catch problems while a cleaning is still enough. See ${h.a('dog-teeth-cleaning-cost', 'dog teeth cleaning cost')} for the cleaning itself.</p>`,
  },
});
