import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'dog-mri-cost',
  group: 'tests',
  order: 1,
  outil: { actes: ['mri_dog'], pays: 'US' },
  related: ['dog-ultrasound-cost', 'dog-acl-surgery-cost', 'dog-bloodwork-cost', 'emergency-vet-cost'],
  en: {
    slug: 'dog-mri-cost',
    nav: 'Dog MRI',
    card: 'MRI scans at referral and university hospitals: the few published prices.',
    title: 'Dog MRI Cost 2026: Referral Hospital Published Prices',
    description: 'Dog MRI cost in 2026: the scan prices that referral and university veterinary hospitals publish in the UK and US, with what the price covers and the date read.',
    h1: 'Dog MRI cost: what referral hospitals publish in 2026',
    intro: (h) => `Dog MRI scan, published price: ${introPays(h, ['mri_dog'], {}, 2)}. Only a handful of hospitals publish it.`,
    resume: (h) => `An MRI scan is used for problems of the brain, spine and joints: seizures, sudden weakness of the back legs, a suspected slipped disc, or a lameness that X-rays could not explain. A dog must lie completely still for a long time, so it is done under general anaesthesia, at a referral or university hospital with its own scanner. That is why the price is high and why few places publish it. We found published prices only in the United Kingdom, at ${court(h, ['mri_dog'], 'UK')}, and in the United States, ${court(h, ['mri_dog'], 'US')}; each from very few hospitals, so treat them as a guide, not a market range. A scan rarely comes alone: a specialist consultation comes first, and if the scan shows a disc that needs surgery, that is a further estimate, often on the same day. Some hospitals quote an “all-in” price; others list the scan, the anaesthetic and the radiologist’s report separately.`,
    faqs: (h) => [
      { q: 'Why does a dog need anaesthesia for an MRI?', a: 'The scan takes a long time and the images blur with the smallest movement. People can be told to lie still; dogs cannot. The anaesthetic is part of the price, and older dogs may need blood tests before it. The anaesthetic is often the part of the bill that changes most between hospitals.' },
      { q: 'Is CT cheaper than MRI?', a: 'Often, and it is quicker, which can mean sedation rather than full anaesthesia. CT is better for bone, chest and nasal problems; MRI for the brain, spinal cord and soft tissues. Your vet or the specialist chooses which answers the question.' },
      { q: 'Does insurance cover an MRI?', a: 'Many policies do, within the annual limit, if the condition is covered. Check with your insurer before the referral, because an MRI and surgery together can use a large part of a limit. Some insurers also ask for a referral letter from your vet. Keep the estimate and the invoice, because the claim form usually needs both, and the hospital may ask you to pay first.' },
    ],
    body: (h) => `<h2>Dog MRI Cost: MRI prices we could read</h2>
${tablePays(h, ['mri_dog'], {}, 'Published dog MRI scan prices.')}
<p>${paysSans(h, ['mri_dog']) ? `In ${paysSans(h, ['mri_dog'])}, we found no hospital that publishes an MRI price on a page we could read.` : ''} Hospitals there do scan dogs; they quote after the referral. Ask for a written estimate that separates the scan, the anaesthetic and the report.</p>
<h2>What an MRI estimate usually covers</h2>
<ul>
<li>The specialist consultation before the scan (sometimes separate).</li>
<li>Anaesthesia and monitoring.</li>
<li>The scan of one region (brain, or one section of spine).</li>
<li>The radiologist’s or neurologist’s report.</li>
<li>Spinal fluid sampling, if needed, as an extra.</li>
</ul>
<h2>The path to a scan</h2>
<p>Your own vet examines the dog, runs blood tests (${h.a('dog-bloodwork-cost', 'dog bloodwork cost')}) and usually X-rays, then refers. For abdominal problems an ultrasound comes first and costs much less: see ${h.a('dog-ultrasound-cost', 'dog ultrasound cost')}. For knee problems, the decision may go straight to surgery: ${h.a('dog-acl-surgery-cost', 'dog ACL surgery cost')}.</p>
<h2>Paying for it</h2>
<p>Referral hospitals often ask for a deposit at admission. If your pet is insured, ask the hospital whether it can claim directly from the insurer. If it is not, ask your vet whether a cheaper test, or a period of treatment and rest, is a reasonable first step.</p>`,
  },
});
