import { icons } from '../components/icons.js';
import { hoursList, pageIntro } from '../components/templates.js';
import { site } from '../data/site.js';
import { submitForm } from '../lib/form-queue.js';
import { email, minLength, selected, setupValidation } from '../ui/forms.js';

const mapHref =
  'https://www.openstreetmap.org/search?query=Willow%20Lane%20Maplewood%20Oregon';

export function contactPage() {
  return `
  ${pageIntro({
    title: 'Come say hello',
    lede: 'Call, write or just stop by. A real person answers the phone during opening hours, and the emergency line is answered around the clock.',
    crumbs: [{ label: 'Contact' }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Step-free entrance · Two parking spaces · Space for large dogs</p>`,
  })}

  <div class="container">
    <div class="contact-grid">
      <div class="contact-cards">
        <div class="contact-card">
          <h2>Find the clinic</h2>
          <p>${site.address.line1}<br />${site.address.line2}</p>
          <p style="margin-top: 8px"><a href="${mapHref}" target="_blank" rel="noopener">Get directions</a></p>
        </div>
        <div class="contact-card">
          <h2>Call or write</h2>
          <p><a href="${site.phoneHref}">${site.phone}</a> · clinic</p>
          <p><a href="${site.emergencyHref}">${site.emergency}</a> · emergencies, 24/7</p>
          <p><a href="${site.emailHref}">${site.email}</a></p>
        </div>
        <div class="contact-card">
          <h2>Opening hours</h2>
          ${hoursList()}
        </div>
        <figure class="map-card">
          <span class="map-card__pin" aria-hidden="true">${icons.pin}</span>
          <figcaption>48 Willow Lane · <a href="${mapHref}" target="_blank" rel="noopener">Open map</a></figcaption>
        </figure>
      </div>

      <div class="form-card">
        <div id="contact-status" role="status" aria-live="polite" class="form-status"></div>
        <form class="form" id="contact-form" novalidate>
          <div class="field-grid">
            <div class="field">
              <label for="contact-name">Your name</label>
              <input type="text" id="contact-name" name="name" autocomplete="name" placeholder="Your name" required aria-describedby="contact-name-error" />
              <span id="contact-name-error" class="field__error" aria-live="polite"></span>
            </div>
            <div class="field">
              <label for="contact-email">Email</label>
              <input type="email" id="contact-email" name="email" autocomplete="email" placeholder="you@example.com" required aria-describedby="contact-email-error" />
              <span id="contact-email-error" class="field__error" aria-live="polite"></span>
            </div>
          </div>
          <div class="field">
            <label for="contact-subject">What is it about?</label>
            <select id="contact-subject" name="subject" required aria-describedby="contact-subject-error">
              <option value="">Select a topic…</option>
              <option value="appointment">An appointment</option>
              <option value="shop">A shop order</option>
              <option value="records">Records or insurance</option>
              <option value="feedback">Feedback</option>
              <option value="other">Something else</option>
            </select>
            <span id="contact-subject-error" class="field__error" aria-live="polite"></span>
          </div>
          <div class="field">
            <label for="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="6" placeholder="How can we help?" required aria-describedby="contact-message-error"></textarea>
            <span id="contact-message-error" class="field__error" aria-live="polite"></span>
          </div>
          <button class="btn btn--primary btn--large" type="submit">Send message</button>
          <p class="field__hint">We usually reply within one working day. For urgent care, please call instead.</p>
        </form>
      </div>
    </div>
  </div>
  `;
}

export function mountContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const validation = setupValidation(form, {
    name: minLength(2, 'Please enter your name.'),
    email: email('Please enter a valid email address.'),
    subject: selected('Please choose a topic.'),
    message: minLength(10, 'Please write at least a sentence so we can help.'),
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!validation.validateAll()) return;

    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    button.textContent = 'Sending…';

    const data = Object.fromEntries(new FormData(form).entries());
    const result = await submitForm({ type: 'contact', ...data });

    const status = document.getElementById('contact-status');
    if (result === 'failed') {
      status.className = 'form-status form-status--error';
      status.textContent =
        'Something went wrong sending your message. Please call the clinic and we will help from there.';
    } else {
      status.className = 'form-status form-status--success';
      status.textContent = `Thanks, ${data.name.split(' ')[0]}. Your message is on its way and we will reply to ${data.email} soon.`;
      form.reset();
      validation.reset();
    }
    button.disabled = false;
    button.textContent = 'Send message';
  });
}
