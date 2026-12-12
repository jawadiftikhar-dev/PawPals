import { icons } from '../components/icons.js';
import { hoursList, pageIntro } from '../components/templates.js';
import { serviceGroups } from '../data/services.js';
import { site } from '../data/site.js';
import { submitForm } from '../lib/form-queue.js';
import { withBase } from '../lib/paths.js';
import {
  checked,
  email,
  futureDate,
  minLength,
  required,
  selected,
  setupValidation,
} from '../ui/forms.js';

const services = serviceGroups.flatMap((group) =>
  group.services.map((service) => ({ name: service.name, group: group.title }))
);

export function appointmentPage() {
  return `
  ${pageIntro({
    title: 'Book a visit',
    lede: 'Tell us a little about your pet and when suits you. We will confirm by email within one working day, and call you straight away if anything sounds urgent.',
    crumbs: [{ label: 'Book a visit' }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">A request, not a confirmed booking · We reply within one working day</p>`,
  })}

  <div class="container">
    <div class="appointment-layout">
      <div id="appointment-form-wrap" class="form-card">
        <div id="appointment-status" role="status" aria-live="polite" class="form-status"></div>
        <form class="form" id="appointment-form" novalidate>
          <fieldset class="fieldset">
            <legend>Your details</legend>
            <div class="field-grid">
              <div class="field">
                <label for="name">Your name</label>
                <input type="text" id="name" name="name" autocomplete="name" placeholder="Your full name" required aria-describedby="name-error" />
                <span id="name-error" class="field__error" aria-live="polite"></span>
              </div>
              <div class="field">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" autocomplete="email" placeholder="you@example.com" required aria-describedby="email-error" />
                <span id="email-error" class="field__error" aria-live="polite"></span>
              </div>
              <div class="field">
                <label for="phone">Phone</label>
                <input type="tel" id="phone" name="phone" autocomplete="tel" inputmode="tel" placeholder="Best number to reach you" required aria-describedby="phone-error" />
                <span id="phone-error" class="field__error" aria-live="polite"></span>
              </div>
            </div>
          </fieldset>

          <fieldset class="fieldset">
            <legend>About your pet</legend>
            <div class="field-grid">
              <div class="field">
                <label for="petName">Pet's name</label>
                <input type="text" id="petName" name="petName" placeholder="e.g. Miso" required aria-describedby="petName-error" />
                <span id="petName-error" class="field__error" aria-live="polite"></span>
              </div>
              <div class="field">
                <label for="petType">Kind of pet</label>
                <select id="petType" name="petType" required aria-describedby="petType-error">
                  <option value="">Select…</option>
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="rabbit">Rabbit</option>
                  <option value="bird">Bird</option>
                  <option value="other">Other small companion</option>
                </select>
                <span id="petType-error" class="field__error" aria-live="polite"></span>
              </div>
            </div>
          </fieldset>

          <fieldset class="fieldset">
            <legend>The visit</legend>
            <div class="field-grid">
              <div class="field field--full">
                <label for="service">What do you need?</label>
                <select id="service" name="service" required aria-describedby="service-error">
                  <option value="">Select a service…</option>
                  ${services.map((service) => `<option value="${service.name}">${service.name} · ${service.group}</option>`).join('')}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                <span id="service-error" class="field__error" aria-live="polite"></span>
              </div>
              <div class="field">
                <label for="date">Preferred date</label>
                <input type="date" id="date" name="date" required aria-describedby="date-error" />
                <span id="date-error" class="field__error" aria-live="polite"></span>
              </div>
              <div class="field">
                <label for="slot">Preferred time</label>
                <select id="slot" name="slot" required aria-describedby="slot-error">
                  <option value="">Select a time…</option>
                  <option value="morning">Morning · 8:00–12:00</option>
                  <option value="afternoon">Afternoon · 12:00–16:00</option>
                  <option value="evening">Evening · 16:00–18:00</option>
                </select>
                <span id="slot-error" class="field__error" aria-live="polite"></span>
              </div>
              <div class="field field--full">
                <label for="notes">Anything we should know? <span class="field__hint">(optional)</span></label>
                <textarea id="notes" name="notes" placeholder="Symptoms, nerves, allergies, or a treat they love."></textarea>
              </div>
            </div>
          </fieldset>

          <div class="field">
            <label class="check" for="consent">
              <input type="checkbox" id="consent" name="consent" required aria-describedby="consent-error" />
              <span>I understand this is an appointment request, not a confirmed booking, and that PawPals will contact me to confirm.</span>
            </label>
            <span id="consent-error" class="field__error" aria-live="polite"></span>
          </div>

          <button class="btn btn--primary btn--large" type="submit">Request appointment</button>
        </form>
      </div>

      <aside class="appointment-aside">
        <div class="aside-card">
          <h2>Opening hours</h2>
          ${hoursList()}
        </div>
        <div class="aside-card">
          <h2>What to bring</h2>
          <ul>
            <li>Any previous records or medication</li>
            <li>A list of what your pet eats</li>
            <li>A carrier or leash</li>
            <li>Their favourite blanket, if they are nervous</li>
          </ul>
        </div>
        <div class="aside-card aside-card--tint">
          <h2>Urgent?</h2>
          <p>Call <a href="${site.emergencyHref}">${site.emergency}</a> before driving over. The emergency line is answered 24/7.</p>
        </div>
      </aside>
    </div>
  </div>
  `;
}

export function mountAppointment() {
  const form = document.getElementById('appointment-form');
  if (!form) return;

  const dateInput = document.getElementById('date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;

  const validation = setupValidation(form, {
    name: minLength(2, 'Please enter your name.'),
    email: email('Please enter a valid email address.'),
    phone: minLength(7, 'Please enter a phone number we can reach you on.'),
    petName: required("Please enter your pet's name."),
    petType: selected('Please choose what kind of pet we will be seeing.'),
    service: selected('Please choose a service, or pick “Not sure yet”.'),
    date: futureDate('Please choose today or a future date.'),
    slot: selected('Please choose a time of day.'),
    consent: checked('Please confirm that you understand this is a request.'),
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!validation.validateAll()) return;

    const submitButton = form.querySelector('[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';

    const data = Object.fromEntries(new FormData(form).entries());
    const result = await submitForm({ type: 'appointment', ...data });

    if (result === 'failed') {
      const status = document.getElementById('appointment-status');
      status.className = 'form-status form-status--error';
      status.textContent =
        'Something went wrong saving your request. Please call the clinic and we will book you in.';
      submitButton.disabled = false;
      submitButton.textContent = 'Request appointment';
      return;
    }

    const wrap = document.getElementById('appointment-form-wrap');
    const offlineNote =
      result === 'queued'
        ? `<p class="form-status form-status--pending">You are offline, so the request is saved on this device and will send automatically when you reconnect.</p>`
        : '';

    wrap.innerHTML = `<div class="success-panel" tabindex="-1">
      <div style="width:64px;height:64px;margin:0 auto 1rem;border-radius:50%;background:var(--success-soft);display:grid;place-items:center;color:var(--success)">${icons.check}</div>
      <h2>Request received</h2>
      <p>Thanks, ${data.name.split(' ')[0]}. We have your request for ${data.petName} and will confirm by email within one working day.</p>
      ${offlineNote}
      <p>If ${data.petName} cannot wait, call <a href="${site.emergencyHref}">${site.emergency}</a>.</p>
      <a class="btn btn--primary" href="${withBase('/')}" data-link>Back to home</a>
    </div>`;
    wrap.querySelector('.success-panel')?.focus();
  });
}
