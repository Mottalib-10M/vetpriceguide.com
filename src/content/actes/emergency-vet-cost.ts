import { defineGuide } from '../../lib/guide-types';
import { tablePays, court, dit, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'emergency-vet-cost',
  group: 'routine',
  order: 4,
  outil: { actes: ['emergency_exam'], pays: 'US' },
  related: ['vet-check-up-cost', 'pyometra-surgery-cost', 'dog-ultrasound-cost', 'dog-euthanasia-cost'],
  en: {
    slug: 'emergency-vet-cost',
    nav: 'Emergency vet',
    card: 'Out-of-hours and emergency exam fees, before any treatment.',
    title: 'Emergency Vet Cost 2026: Out-of-Hours Exam Fees Published',
    description: 'Emergency vet cost in 2026: out-of-hours and emergency exam fees published by animal hospitals and practices in the US, UK, Ireland, Canada, Australia and NZ.',
    h1: 'Emergency vet cost: what the out-of-hours exam alone costs',
    intro: (h) => `Emergency vet exam, usual published fee before any treatment: ${introPays(h, ['emergency_exam'], {}, 3)}. Tests and treatment come on top.`,
    resume: (h) => `An emergency vet visit has two parts on the bill: the exam fee for being seen out of hours or without an appointment, and everything that follows: tests, fluids, X-rays, a night in hospital, surgery. Only the first part is ever published as a fixed price, and that is what this page compares. The usual published emergency exam fee is ${dit(h, ['emergency_exam'], 'US')} in the United States and ${dit(h, ['emergency_exam'], 'UK')} in the United Kingdom; Australia is at ${court(h, ['emergency_exam'], 'AU')} and New Zealand at ${court(h, ['emergency_exam'], 'NZ')}. Fees usually step up from evenings to nights, weekends and public holidays. The total of an emergency visit is often ten times the exam fee or more. At the desk, ask for an estimate before treatment starts and an update when it is about to be exceeded; you can also ask which treatment is needed tonight and which can wait for your own vet in the morning.`,
    faqs: (h) => [
      { q: 'Do I have to pay the emergency fee up front?', a: 'Many emergency hospitals ask for a deposit or the estimated total before treatment, especially for new clients. Ask about payment when you call ahead, and whether they accept a payment plan. Some hospitals take part payment and the rest at discharge; others need the full deposit before treatment begins.' },
      { q: 'Is the emergency fee lower if I call first?', a: 'Not usually, but calling first lets the team prepare and tells you if your own practice’s out-of-hours provider is the one to go to. Some UK practices send all night calls to a dedicated emergency service with its own price list.' },
      { q: 'How much more is an emergency visit than a normal one?', a: `In the UK, the published emergency exam runs ${court(h, ['emergency_exam'], 'UK')} against ${court(h, ['consult'], 'UK')} for a day consultation; in the United States ${court(h, ['emergency_exam'], 'US')} against ${court(h, ['consult'], 'US')}. On top of that, treatments given at night are often priced higher than the same treatments during the day, so the gap on the whole bill is wider still.` },
    ],
    body: (h) => `<h2>Emergency Vet Cost: emergency exam fees by country</h2>
${tablePays(h, ['emergency_exam'], {}, 'Published emergency or out-of-hours exam fees, before any treatment.')}
<p>${paysSans(h, ['emergency_exam']) ? `In ${paysSans(h, ['emergency_exam'])}, we found no published emergency exam fee on a page we could read.` : ''} Emergency hospitals publish fewer prices than day practices, and many quote on the phone only.</p>
<h2>What follows the exam</h2>
<p>Common next steps, each priced separately: blood tests (see ${h.a('dog-bloodwork-cost', 'dog bloodwork cost')}), an ultrasound scan (${h.a('dog-ultrasound-cost', 'dog ultrasound cost')}), X-rays, a drip and a night in hospital, and sometimes emergency surgery such as an infected womb (${h.a('pyometra-surgery-cost', 'pyometra surgery cost')}).</p>
<h2>How to keep the bill under control</h2>
<ol>
<li>Ask for a written estimate with a range before anything is done.</li>
<li>Ask which items are needed now and which can wait for your own vet.</li>
<li>Ask to be called when the estimate is about to be exceeded.</li>
<li>Keep a copy of your pet’s records or your practice’s phone number to avoid repeat tests.</li>
</ol>
<h2>When the decision is about the end</h2>
<p>Sometimes an emergency visit ends with euthanasia. Emergency hospitals price it like any practice, plus the out-of-hours fee; see ${h.a('dog-euthanasia-cost', 'dog euthanasia cost')} for published prices and the options for aftercare.</p>`,
  },
});
