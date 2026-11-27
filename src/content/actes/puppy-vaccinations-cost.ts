import { defineGuide } from '../../lib/guide-types';
import { tablePays, tableTypes, court, dit, listePays, paysSans, introPays } from '../../lib/blocs';

export default defineGuide({
  id: 'puppy-vaccinations-cost',
  group: 'routine',
  order: 1,
  outil: { actes: ['puppy_vaccine_course', 'vaccine_booster_dog'], pays: 'US' },
  related: ['low-cost-puppy-shots', 'vet-check-up-cost', 'cost-to-spay-a-dog', 'dog-neutering-cost'],
  en: {
    slug: 'puppy-vaccinations-cost',
    nav: 'Puppy vaccinations',
    card: 'The primary course and the yearly booster: published prices in six countries.',
    title: 'Puppy Vaccinations Cost 2026: Course and Booster Prices',
    description: 'Puppy vaccinations cost in 2026: primary course and annual booster prices published by vets and charities in the UK, Ireland, US, Canada, Australia and NZ.',
    h1: 'Puppy vaccinations: what the course and the booster cost in 2026',
    intro: (h) => `Puppy vaccination course, usual published price: ${introPays(h, ['puppy_vaccine_course'], {}, 2)}. The yearly booster after it: ${introPays(h, ['vaccine_booster_dog'], {}, 3)}.`,
    resume: (h) => `A puppy needs a primary course of two or three vaccine visits a few weeks apart, then a booster a year later and regularly after that. British and Irish practices usually publish the course as one price, often with a health check, worming and sometimes a microchip; in the United Kingdom that is ${dit(h, ['puppy_vaccine_course'], 'UK')}, and in Ireland ${court(h, ['puppy_vaccine_course'], 'IE')}. North American, Australian and New Zealand clinics more often price each visit or each vaccine, so the course total is something you add up yourself: count the visits your vet plans. The single vaccine visit or annual booster is published at ${court(h, ['vaccine_booster_dog'], 'US')} in the United States, ${court(h, ['vaccine_booster_dog'], 'CA')} in Canada and ${court(h, ['vaccine_booster_dog'], 'NZ')} in New Zealand. Which vaccines are core depends on the country: rabies is required in many US states and in Canada, but not used routinely in the UK, Ireland, Australia or New Zealand.`,
    faqs: (h) => [
      { q: 'How many vaccine visits does a puppy need?', a: 'Usually two or three, a few weeks apart, starting at about eight weeks old, with the last one at around sixteen weeks in many protocols. Your vet sets the schedule according to the vaccines used and local risks. A course priced as a package covers them all; a per-visit price is paid each time.' },
      { q: 'Why is the course cheaper in some countries than others?', a: `Partly because of what is included: a package with a microchip, worming and pet insurance cover is not the same as an injection. And partly because of which vaccines are given: a US course with rabies and other optional vaccines adds visits. In the UK the usual course is ${court(h, ['puppy_vaccine_course'], 'UK')}.` },
      { q: 'Do I really need the yearly booster?', a: 'Not every vaccine is given every year: some last three years, while leptospirosis and kennel cough protection are shorter. The annual visit is also the health check. Ask your vet which vaccines are due this year, which explains why two booster prices can differ.' },
    ],
    body: (h) => `<h2>Puppy Vaccinations Cost: puppy course prices</h2>
${tablePays(h, ['puppy_vaccine_course'], {}, 'Published prices for a full puppy vaccination course.')}
<p>${paysSans(h, ['puppy_vaccine_course']) ? `In ${paysSans(h, ['puppy_vaccine_course'])}, clinics we read price per visit rather than per course, or did not publish a course price; use the booster table below and multiply by the number of visits your vet plans.` : ''}</p>
<h2>A single vaccine visit or the yearly booster</h2>
${tablePays(h, ['vaccine_booster_dog'], {}, 'Published prices for one dog vaccine visit or annual booster.')}
${tableTypes(h, ['vaccine_booster_dog'], {}, 'Booster prices by kind of provider.')}
<h2>What a puppy package can include</h2>
<ul>
<li>All primary vaccine injections and the health checks at each visit.</li>
<li>Worming and flea treatment, sometimes for several months.</li>
<li>A microchip, which is a legal requirement for dogs in the UK and Ireland.</li>
<li>A free first month of insurance, offered through the practice.</li>
<li>A discounted neutering later, or entry to a monthly health plan.</li>
</ul>
<p>Two packages at the same price can be quite different. The detail table under the checker repeats what each provider includes.</p>
<h2>Health plans</h2>
<p>Many practices sell a monthly plan that covers the annual booster, a check-up, parasite treatments and a discount on other work. Over a year it can cost less than paying each item, if you use what it includes. For subsidised clinics see ${h.a('low-cost-puppy-shots', 'low-cost puppy shots')}; for the visit fee, ${h.a('vet-check-up-cost', 'vet check-up cost')}.</p>`,
  },
});
