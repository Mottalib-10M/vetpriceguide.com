import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'cherry-eye-surgery-cost',
  group: 'surgery',
  order: 2,
  outil: { actes: ['cherry_eye_surgery'], pays: 'US' },
  related: ['dog-acl-surgery-cost', 'vet-check-up-cost', 'pyometra-surgery-cost', 'cost-to-spay-a-dog'],
  en: {
    slug: 'cherry-eye-surgery-cost',
    nav: 'Cherry eye surgery',
    card: 'Replacing a prolapsed third-eyelid gland: the few prices clinics publish.',
    title: 'Cherry Eye Surgery Cost 2026: Published Vet Prices',
    description: 'Cherry eye surgery cost in 2026: the prices vets and charity clinics publish for replacing a dog’s prolapsed third-eyelid gland, with dates and providers named.',
    h1: 'Cherry eye surgery: the prices clinics publish in 2026',
    intro: (h) => `The cherry eye surgery cost that clinics publish is ${introPays(h, ['cherry_eye_surgery'], {}, 4)}. Very few clinics publish it: check how many prices each range rests on.`,
    resume: (h) => `A cherry eye is the gland of the third eyelid slipping out of place and showing as a red lump in the inner corner of the eye. It is common in young dogs of some breeds, such as bulldogs, beagles and cocker spaniels. The usual treatment is a short operation under anaesthesia to tuck the gland back into a pocket and stitch it in place; removing the gland, once common, is avoided now because the gland makes a large part of the tears. Few clinics publish a price, so the figures here are thin: in the United States we found ${court(h, ['cherry_eye_surgery'], 'US')} as the usual range of ${h.M.resume(['cherry_eye_surgery'], 'US')?.n ?? 0} published prices. A price for one eye is often followed by the other eye within months, and some lists publish a lower price for both eyes at once. Recurrence after surgery happens in a minority of dogs and may mean a second operation.`,
    faqs: (h) => [
      { q: 'Can cherry eye go back on its own?', a: 'Occasionally it pops back for a while, especially early on, and some vets try gentle massage or anti-inflammatory drops first. Most cases come back, though, and surgery is the lasting fix. Waiting too long lets the gland swell and dry, which makes the repair harder, so ask your vet how long to try drops before booking surgery.' },
      { q: 'Is it cheaper to do both eyes at once?', a: 'Yes, where a clinic publishes both: one anaesthetic instead of two. If only one eye is affected, ask your vet about the chance that the other will follow in your dog’s breed. Some practices also price the second eye lower if it is done within a few months of the first; ask whether such a discount exists before you book.' },
      { q: 'Why not just remove the gland?', a: 'Because that gland makes a large share of the tears. Removing it raises the risk of dry eye for life, which needs daily drops and is far more expensive over the years than replacing the gland now. Most vets now remove the gland only when it cannot be saved, for example after repeated failed repairs, and they will tell you if that is the case.' },
    ],
    body: (h) => `<h2>Cherry Eye Surgery Cost: cherry eye prices we found</h2>
${tablePays(h, ['cherry_eye_surgery'], {}, 'Every published price for cherry eye surgery we could read.')}
<p>${paysSans(h, ['cherry_eye_surgery']) ? `We found no published cherry eye price in ${paysSans(h, ['cherry_eye_surgery'])}.` : ''} With so few lines, treat any range here as a pointer: call two practices near you and ask for a written estimate for one eye and for both.</p>
<h2>What the estimate should include</h2>
<ul>
<li>Anaesthesia and the surgery for one eye, or both.</li>
<li>Eye drops or ointment and a cone to take home.</li>
<li>A check of the eye after a week or two.</li>
<li>Whether a second operation for recurrence is charged in full.</li>
</ul>
<h2>Breeds and timing</h2>
<p>Cherry eye mostly appears in the first two years. In flat-faced breeds the eye anatomy can make the repair harder and recurrence more likely, and some general practices refer them to an eye specialist, at a higher price. Combining the surgery with a planned neutering saves one anaesthetic; ask whether your practice can do both: see ${h.a('cost-to-spay-a-dog', 'cost to spay a dog')}.</p>
<h2>Is it an emergency?</h2>
<p>No, but do not wait months: a gland that stays out dries, swells and becomes harder to replace. An ordinary appointment is enough; see ${h.a('vet-check-up-cost', 'vet check-up cost')} for the consultation fee.</p>`,
  },
});
