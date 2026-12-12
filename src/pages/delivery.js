import { icons } from '../components/icons.js';
import { ctaBand, pageIntro, sectionHead } from '../components/templates.js';
import { formatPrice } from '../data/products.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';

const fee = formatPrice(site.deliveryFee);

const options = [
  {
    icon: icons.basket,
    title: 'Pickup at the clinic',
    price: 'Free',
    text: 'Ready at the front desk, usually within a few hours. We will email you when it is packed.',
  },
  {
    icon: icons.truck,
    title: 'Local delivery',
    price: fee,
    text: 'Same-day around Islamabad for orders placed before noon. We will text before we arrive.',
  },
  {
    icon: icons.returns,
    title: '30-day returns',
    price: 'Easy',
    text: 'Unopened products can come back within 30 days with a receipt. Chews and gift cards are final sale.',
  },
];

export function deliveryPage() {
  return `
  ${pageIntro({
    title: 'Delivery & returns',
    lede: 'A small shelf should be easy to get home. Pick up at the desk, have it delivered locally, or bring it back if it is not right.',
    crumbs: [{ label: 'Delivery & returns' }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Free pickup · ${fee} local delivery · 30-day returns</p>`,
  })}

  <div class="container">
    <div class="delivery-options">
      ${options
        .map(
          (option) => `<article class="delivery-option">
            <span class="delivery-option__icon">${option.icon}</span>
            <span class="delivery-option__price">${option.price}</span>
            <h2>${option.title}</h2>
            <p>${option.text}</p>
          </article>`
        )
        .join('')}
    </div>

    <section class="section">
      ${sectionHead({
        title: 'From basket to doorstep',
        subtitle: 'Three steps, no mystery.',
      })}
      <ol class="delivery-steps">
        <li><span aria-hidden="true">01</span><h3>Order before noon</h3><p>Place your order online and choose pickup or local delivery at checkout.</p></li>
        <li><span aria-hidden="true">02</span><h3>We pack it</h3><p>The clinic team checks the order, packs it carefully and emails you when it is ready.</p></li>
        <li><span aria-hidden="true">03</span><h3>Pick it up or stay in</h3><p>Collect at the front desk, or let us bring it to your door around Islamabad.</p></li>
      </ol>
    </section>

    <section class="section section--tight">
      <div class="delivery-faq">
        <div>
          <span class="care-band__kicker">The small print</span>
          <h2>Delivery questions</h2>
          <p>If something is not here, call the clinic. A real person will answer during opening hours.</p>
          <a class="section-head__link" href="${withBase('/contact')}" data-link>Contact the clinic ${icons.arrow}</a>
        </div>
        <div class="accordion">
          <details>
            <summary>How fast is local delivery?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
            <p class="accordion__body">Orders placed before noon are usually delivered the same day around Islamabad. Orders after noon go out the next working day.</p>
          </details>
          <details>
            <summary>Can I collect after hours?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
            <p class="accordion__body">The front desk is open Monday to Friday 8:00–18:00 and Saturday 9:00–14:00. If you cannot make those hours, call us and we will find a sensible arrangement.</p>
          </details>
          <details>
            <summary>What can I return?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
            <p class="accordion__body">Unopened products can be returned within 30 days with a receipt. Chews and gift cards are final sale. Anything faulty is replaced regardless.</p>
          </details>
          <details>
            <summary>Do you deliver outside Islamabad?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
            <p class="accordion__body">Local delivery covers F-7, F-6, F-8, Blue Area and the nearby sectors. For further afield, choose pickup or call and we will help you arrange a courier.</p>
          </details>
        </div>
      </div>
    </section>
  </div>

  ${ctaBand({
    title: 'Need it today?',
    text: 'Call the clinic and we will check what is on the shelf before you order.',
    primaryHref: '/shop',
    primaryLabel: 'Back to the shop',
    secondaryHref: '/contact',
    secondaryLabel: 'Call the clinic',
  })}
  `;
}
