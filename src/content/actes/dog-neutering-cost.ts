import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTailles, court, dit, listePays, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'dog-neutering-cost',
  group: 'neuter',
  order: 2,
  outil: { actes: ['neuter_dog'], pays: 'US' },
  related: ['cost-to-spay-a-dog', 'low-cost-spay-neuter', 'male-cat-neuter-cost', 'dog-bloodwork-cost'],
  en: {
    slug: 'dog-neutering-cost',
    nav: 'Neuter a dog',
    card: 'Male dog castration: published prices by weight, and the retained-testicle supplement.',
    title: 'Dog Neutering Cost 2026: How Much Vets and Clinics Charge',
    description: 'Dog neutering, how much in 2026? Castration prices published by vets, shelters and charities in the US, UK, Ireland, Canada, Australia and NZ, by dog weight.',
    h1: 'Dog neutering: how much clinics and shelters charge in 2026',
    intro: (h) => `The dog neutering cost that clinics publish is ${introPays(h, ['neuter_dog'], {}, 3)}. Pick a country and your dog’s weight; type a quote to see where it falls.`,
    resume: (h) => `Neutering a male dog means removing both testicles through a small cut in front of the scrotum, under general anaesthesia. It is shorter than a spay because the abdomen is not opened, which is why every price list we read puts it below the female operation for the same weight. The usual published price is ${dit(h, ['neuter_dog'], 'US')} in the United States and ${dit(h, ['neuter_dog'], 'UK')} in the United Kingdom; Ireland sits at ${court(h, ['neuter_dog'], 'IE')} and New Zealand at ${court(h, ['neuter_dog'], 'NZ')}. Two things push a castration well above these figures: a testicle that never descended and has to be found in the groin or the belly, and a very large or anxious dog that needs more drugs. A hormone implant that suppresses testosterone for some months is a different product with its own price, and it is not counted here.`,
    faqs: (h) => [
      { q: 'My dog has only one testicle down. Will neutering cost more?', a: `Usually yes. A retained (cryptorchid) testicle sits in the groin or inside the abdomen, so the vet may need a second incision or abdominal surgery, and many lists add a supplement or price it like a spay. For a medium dog in the UK the ordinary castration is published at ${court(h, ['neuter_dog'], 'UK', { kg: 18 })}; ask for the cryptorchid price in writing.` },
      { q: 'Is a chemical castration implant cheaper than surgery?', a: 'Not over time. The implant suppresses testosterone for a limited period and has to be repeated, so its price recurs, while surgery is paid once. Some owners use it as a trial to see whether behaviour changes before deciding on surgery.' },
      { q: 'Does the price include the cone and the check-up after?', a: 'Often but not always. Many charity clinics include pain relief and a cone; some private lists charge the post-operative check separately. The detail table under the checker repeats what each provider says its price covers. A cone is cheap to buy, but a missing post-operative check can cost a consultation fee if something goes wrong with the wound.' },
    ],
    body: (h) => `<h2>Dog Neutering Cost: castration prices in six countries</h2>
${tablePays(h, ['neuter_dog'], {}, 'All published prices for neutering a male dog, all weights.')}
<p>Because a castration is quicker than a spay, the difference between a shelter clinic and a private practice is smaller in absolute terms, but it is still large in proportion. A subsidised clinic often has one price for every dog; a private hospital usually has four or five bands.</p>
<h2>Does a bigger dog cost more to neuter?</h2>
${tableTailles(h, 'neuter_dog', {}, '')}
<p>A giant breed is not only heavier: it takes longer to anaesthetise and to wake, and the vessels of the spermatic cord are thicker. Practices pass that on, and so does the price of the take-home painkillers, which is calculated by the kilo.</p>
<h2>Testicles that did not come down</h2>
<p>About one dog in every few dozen has a testicle that stays in the groin or the abdomen. Vets advise removing it because a retained testicle is more likely to become cancerous later. Price lists treat the operation in three ways: a fixed supplement on top of the castration, the price of a spay, or “on estimate”. Before booking, ask which one applies and whether an ultrasound is needed to locate it.</p>
<h2>Old dogs, anxious dogs and dogs with other problems</h2>
<p>An older male may need blood tests before anaesthesia, and a dog with an enlarged prostate or a perianal swelling is sometimes castrated as part of treatment rather than as a routine procedure; the bill then follows the treatment. A very nervous dog may get a sedative at home or a premedication on arrival, which some lists add as a line. None of this is visible on a basic castration price, so compare estimates, not headlines. For the female operation see ${h.a('cost-to-spay-a-dog', 'cost to spay a dog')}, and for blood tests before surgery ${h.a('dog-bloodwork-cost', 'dog bloodwork cost')}.</p>`,
  },
});
