import { ctaBand, pageIntro, teamCard } from '../components/templates.js';
import { clinicCat, team } from '../data/team.js';
import { withBase } from '../lib/paths.js';
export function aboutPage() {
  return `
  ${pageIntro({
    title: 'The clinic in Islamabad',
    lede: 'PawPals started in 2016 as one vet, one nurse and a very opinionated waiting-room cat. We still keep the same promise: honest advice, gentle hands and no rushed appointments.',
    crumbs: [{ label: 'About' }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Three clinicians · One in-house lab · A clinic cat named Miso</p>`,
  })}

  <div class="container">
    <div class="about-split">
      <div class="prose">
        <h2>Why we do it this way</h2>
        <p>A clinic visit is a big day for a small animal. We keep appointments long enough to go slowly, we explain what we are doing before we do it, and we tell you when the best option is to wait and watch instead of treat.</p>
        <p>Our lab is in-house, so most answers come back the same day. Our records are shared between everyone who works here, so nobody has to repeat their story at the front desk.</p>
        <p>The shop grew out of the same idea: a small shelf of things we actually recommend, rather than an aisle of things to upsell. If we would not use it on our own pets, it does not make the shelf.</p>
        <div class="about-note">
          <h2>Miso, front desk supervisor</h2>
          <p>${clinicCat.bio}</p>
          <p>He has been with us since 2021, weighs exactly one dental chew too many, and has never once apologised for the paperwork on his tail.</p>
        </div>
      </div>

      <div class="about-media">
        <figure class="about-photo">
          <img src="${withBase('/collections/clinic-edit.webp')}" alt="A veterinarian in olive scrubs gently examining a small brown dog in a warm consultation room" width="900" height="900" loading="lazy" decoding="async" />
          <figcaption class="about-photo__caption">Dr. Ayesha Siddiqui with a patient at the F-7 clinic.</figcaption>
        </figure>
      </div>
    </div>

    <div class="values-grid">
      <div class="value-card">
        <span class="value-card__num" aria-hidden="true">01</span>
        <h3>Consent before anything</h3>
        <p>Every plan and every price is explained before we begin.</p>
      </div>
      <div class="value-card">
        <span class="value-card__num" aria-hidden="true">02</span>
        <h3>Low-stress handling</h3>
        <p>Treats, towels and time. No wrestling matches.</p>
      </div>
      <div class="value-card">
        <span class="value-card__num" aria-hidden="true">03</span>
        <h3>Straight answers</h3>
        <p>If something can wait, we will be the first to say so.</p>
      </div>
    </div>
  </div>

  <section class="section section--tight">
    <div class="container">
      <div class="section-head">
        <div class="section-head__copy">
          <h2>The people holding the leash</h2>
          <p class="section-head__sub">The same faces at every visit, from the first puppy check to the senior years.</p>
        </div>
      </div>
      <div class="team-grid">
        ${team.map(teamCard).join('')}
      </div>
    </div>
  </section>

  ${ctaBand({
    title: 'Come and meet us.',
    text: 'Bring your pet, your questions, and the treat they actually like.',
  })}
  `;
}
