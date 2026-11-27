import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTypes, court, dit, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'dog-acl-surgery-cost',
  group: 'surgery',
  order: 1,
  outil: { actes: ['acl_surgery_dog'], pays: 'US' },
  related: ['dog-mri-cost', 'dog-bloodwork-cost', 'emergency-vet-cost', 'cherry-eye-surgery-cost'],
  en: {
    slug: 'dog-acl-surgery-cost',
    nav: 'Dog ACL surgery',
    card: 'Cruciate ligament repair: TPLO and lateral suture prices from practices and hospitals.',
    title: 'Dog ACL Surgery Cost 2026: TPLO and Cruciate Prices',
    description: 'Dog ACL surgery cost in 2026: TPLO, TTA and lateral suture prices published by practices and specialist hospitals in the UK, US, Ireland, Canada, Australia, NZ.',
    h1: 'Dog ACL surgery: what cruciate repair costs in 2026',
    intro: (h) => `Dog ACL (cruciate) surgery, usual published price: ${introPays(h, ['acl_surgery_dog'], {}, 3)}. The technique and the hospital change the price more than anything else.`,
    resume: (h) => `A torn cranial cruciate ligament, the dog’s equivalent of the human ACL, is the most common reason for orthopaedic surgery in dogs. There are two families of repair. A lateral suture replaces the ligament with a strong nylon line outside the joint; it is cheaper and often used in smaller dogs. Bone-cutting procedures such as TPLO or TTA change the angle of the tibia so the knee is stable without the ligament; they need implants and a surgeon trained in them, and are the usual choice for large, active dogs. That is why published prices spread so widely: the usual range is ${dit(h, ['acl_surgery_dog'], 'UK')} in the United Kingdom and ${dit(h, ['acl_surgery_dog'], 'US')} in the United States. A price for one knee often excludes the X-rays before and after, the overnight stay, the pain relief and the physiotherapy, and around half of dogs later tear the other knee too.`,
    faqs: (h) => [
      { q: 'TPLO or lateral suture: which costs less?', a: 'The lateral suture, usually by a large margin, because it needs no bone cut and no plate. Whether it suits your dog depends on its weight and activity; ask your vet or a surgeon to explain the choice and price both.' },
      { q: 'Why is a referral hospital so much more expensive?', a: `A specialist surgeon, a dedicated team and post-operative care overnight. In the UK we read ${court(h, ['acl_surgery_dog'], 'UK', { types: ['specialist'] })} at specialist and university hospitals against ${court(h, ['acl_surgery_dog'], 'UK', { types: ['private'] })} at general practices that operate themselves. The higher price often includes things a practice charges separately, such as X-rays, the overnight stay and the follow-up visits, so compare the full estimates.` },
      { q: 'Does the price include the X-rays and recovery?', a: 'Sometimes. Some hospitals publish an all-inclusive TPLO package; others list the surgery alone. The detail table under the checker repeats what each line covers. Ask for the cost of the six-week X-ray check and any physiotherapy. A lower headline price with many extras can end up close to an inclusive package.' },
    ],
    body: (h) => `<h2>Dog ACL Surgery Cost: cruciate surgery prices by country</h2>
${tablePays(h, ['acl_surgery_dog'], {}, 'Published prices for cruciate ligament surgery in dogs, all techniques.')}
<p>${paysSans(h, ['acl_surgery_dog']) ? `We found no published cruciate surgery price in ${paysSans(h, ['acl_surgery_dog'])}.` : ''} Where a country rests on one or two lines, it is a single hospital’s list, not a national figure. The detail under the checker names the technique for each line.</p>
<h2>General practice or specialist</h2>
${tableTypes(h, ['acl_surgery_dog'], {}, 'Usual published cruciate surgery price by kind of provider.')}
<h2>What a full estimate should list</h2>
<ul>
<li>The technique (lateral suture, TPLO, TTA or other) and whether implants are included.</li>
<li>Pre-operative X-rays and sedation.</li>
<li>Anaesthesia, surgery, the hospital stay and medication to take home.</li>
<li>Post-operative X-rays at around six to eight weeks.</li>
<li>Physiotherapy or hydrotherapy, if recommended.</li>
</ul>
<h2>Recovery is part of the cost</h2>
<p>Recovery takes weeks of strict lead walks, sometimes a crate and a ramp. Complications such as infection or a loose implant add visits. Weight control lowers the risk on the other knee. When the diagnosis is not clear, an MRI or an arthroscopy may come first: see ${h.a('dog-mri-cost', 'dog MRI cost')}.</p>`,
  },
});
