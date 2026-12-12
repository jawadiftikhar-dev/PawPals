import { icons } from '../components/icons.js';
import { pageIntro } from '../components/templates.js';
import { formatPrice } from '../data/products.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';
import { cartTotal, clearCart, getCart, removeFromCart, setQty } from '../lib/cart.js';
import { submitForm } from '../lib/form-queue.js';
import { refreshPage } from '../lib/navigate.js';
import { checked, email, minLength, setupValidation } from '../ui/forms.js';

const DELIVERY_FEE = site.deliveryFee;

function emptyCheckout() {
  return `<div class="empty-state">
    <h2>Your basket is empty</h2>
    <p>Add something from the shelf and it will show up here. Pickup at the front desk is free.</p>
    <a class="btn btn--primary" href="${withBase('/shop')}" data-link style="margin-top: 1rem">Browse the shop</a>
  </div>`;
}

function summaryLines() {
  return getCart()
    .map(
      (line) => `<div class="order-line">
        <span>${line.product.name} × ${line.qty}</span>
        <span>${formatPrice(line.product.price * line.qty)}</span>
      </div>`
    )
    .join('');
}

export function checkoutPage() {
  const lines = getCart();
  if (!lines.length) {
    return `${pageIntro({
      title: 'Checkout',
      lede: `Pick up at the front desk for free, or have it delivered locally for ${formatPrice(DELIVERY_FEE)}.`,
      crumbs: [{ label: 'Checkout' }],
    })}
    <div class="container" style="padding-top: 24px">${emptyCheckout()}</div>`;
  }

  return `
  ${pageIntro({
    title: 'Checkout',
    lede: `Pick up at the front desk for free, or have it delivered locally for ${formatPrice(DELIVERY_FEE)}. We will email you when your order is ready.`,
    crumbs: [{ label: 'Checkout' }],
  })}

  <div class="container">
    <div id="checkout-wrap">
      <div class="checkout-layout">
        <div>
          <div class="cart-table-wrap">
            <table class="cart-table">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Price</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Total</th>
                  <th scope="col"><span class="visually-hidden">Remove</span></th>
                </tr>
              </thead>
              <tbody>
                ${lines
                  .map(
                    (line) => `<tr data-line="${line.slug}">
                      <td>${line.product.name}</td>
                      <td>${formatPrice(line.product.price)}</td>
                      <td>
                        <div class="qty-stepper">
                          <button type="button" data-checkout-qty data-delta="-1" aria-label="One fewer ${line.product.name}">-</button>
                          <output aria-label="Quantity">${line.qty}</output>
                          <button type="button" data-checkout-qty data-delta="1" aria-label="One more ${line.product.name}">+</button>
                        </div>
                      </td>
                      <td data-line-total>${formatPrice(line.product.price * line.qty)}</td>
                      <td><button class="cart-line__remove" type="button" data-checkout-remove>Remove</button></td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>

          <form class="form form-card" id="checkout-form" novalidate style="margin-top: 18px">
            <fieldset class="fieldset">
              <legend>Contact details</legend>
              <div class="field-grid">
                <div class="field">
                  <label for="checkout-name">Your name</label>
                  <input type="text" id="checkout-name" name="name" autocomplete="name" placeholder="Your full name" required aria-describedby="checkout-name-error" />
                  <span id="checkout-name-error" class="field__error" aria-live="polite"></span>
                </div>
                <div class="field">
                  <label for="checkout-email">Email</label>
                  <input type="email" id="checkout-email" name="email" autocomplete="email" placeholder="you@example.com" required aria-describedby="checkout-email-error" />
                  <span id="checkout-email-error" class="field__error" aria-live="polite"></span>
                </div>
                <div class="field">
                  <label for="checkout-phone">Phone</label>
                  <input type="tel" id="checkout-phone" name="phone" autocomplete="tel" inputmode="tel" placeholder="Best number to reach you" required aria-describedby="checkout-phone-error" />
                  <span id="checkout-phone-error" class="field__error" aria-live="polite"></span>
                </div>
              </div>
            </fieldset>

            <fieldset class="fieldset">
              <legend>How would you like it?</legend>
              <label class="check"><input type="radio" name="fulfilment" value="pickup" checked /> <span>Pick up at the clinic · free</span></label>
              <label class="check"><input type="radio" name="fulfilment" value="delivery" /> <span>Local delivery · ${formatPrice(DELIVERY_FEE)}</span></label>
              <div class="field" data-address-field hidden>
                <label for="checkout-address">Delivery address</label>
                <textarea id="checkout-address" name="address" rows="3" placeholder="Street, city, postcode" aria-describedby="checkout-address-error"></textarea>
                <span id="checkout-address-error" class="field__error" aria-live="polite"></span>
              </div>
            </fieldset>

            <div class="field">
              <label for="checkout-notes">Order notes <span class="field__hint">(optional)</span></label>
              <textarea id="checkout-notes" name="notes" rows="3" placeholder="Anything we should know about the order?"></textarea>
            </div>

            <div class="field">
              <label class="check"><input type="checkbox" id="checkout-terms" name="terms" required aria-describedby="checkout-terms-error" /> <span>I agree to the <a href="${withBase('/terms')}" data-link>terms</a> and <a href="${withBase('/privacy')}" data-link>privacy policy</a>.</span></label>
              <span id="checkout-terms-error" class="field__error" aria-live="polite"></span>
            </div>

            <button class="btn btn--primary btn--large" type="submit">Place order</button>
          </form>
        </div>

        <aside class="order-summary">
          <h2>Order summary</h2>
          <div data-summary-lines>${summaryLines()}</div>
          <div class="order-line"><span>Subtotal</span><span data-subtotal>${formatPrice(cartTotal())}</span></div>
          <div class="order-line"><span>Delivery</span><span data-delivery>Free</span></div>
          <div class="order-total"><span>Total</span><span data-total>${formatPrice(cartTotal())}</span></div>
        </aside>
      </div>
    </div>
  </div>
  `;
}

export function mountCheckout() {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  const wrap = document.getElementById('checkout-wrap');
  const addressField = document.querySelector('[data-address-field]');
  const addressInput = document.getElementById('checkout-address');

  function deliverySelected() {
    return form.querySelector('input[name="fulfilment"]:checked')?.value === 'delivery';
  }

  function updateTotals() {
    const lines = getCart();
    if (!lines.length) {
      refreshPage();
      return;
    }
    const subtotal = cartTotal();
    const fee = deliverySelected() ?DELIVERY_FEE : 0;

    document.querySelector('[data-summary-lines]').innerHTML = summaryLines();
    document.querySelector('[data-subtotal]').textContent = formatPrice(subtotal);
    document.querySelector('[data-delivery]').textContent = fee ?formatPrice(fee) : 'Free';
    document.querySelector('[data-total]').textContent = formatPrice(subtotal + fee);

    lines.forEach((line) => {
      const row = document.querySelector(`tr[data-line="${line.slug}"]`);
      if (!row) return;
      row.querySelector('output').textContent = line.qty;
      row.querySelector('[data-line-total]').textContent = formatPrice(line.product.price * line.qty);
    });
  }

  wrap.addEventListener('click', (event) => {
    const qtyBtn = event.target.closest('[data-checkout-qty]');
    if (qtyBtn) {
      const row = qtyBtn.closest('tr[data-line]');
      const line = getCart().find((entry) => entry.slug === row.dataset.line);
      if (line) setQty(line.slug, line.qty + Number(qtyBtn.dataset.delta));
      updateTotals();
      return;
    }
    const removeBtn = event.target.closest('[data-checkout-remove]');
    if (removeBtn) {
      const row = removeBtn.closest('tr[data-line]');
      removeFromCart(row.dataset.line);
      row.remove();
      updateTotals();
    }
  });

  form.querySelectorAll('input[name="fulfilment"]').forEach((radio) =>
    radio.addEventListener('change', () => {
      const delivery = deliverySelected();
      addressField.hidden = !delivery;
      addressInput.required = delivery;
      updateTotals();
    })
  );

  const validation = setupValidation(form, {
    name: minLength(2, 'Please enter your name.'),
    email: email('Please enter a valid email address.'),
    phone: minLength(7, 'Please enter a phone number.'),
    terms: checked('Please agree to the terms to place your order.'),
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (deliverySelected() && addressInput.value.trim().length < 8) {
      addressInput.setAttribute('aria-invalid', 'true');
      document.getElementById('checkout-address-error').textContent =
        'Please enter a delivery address.';
      addressInput.focus();
      return;
    }
    if (!validation.validateAll()) return;

    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    button.textContent = 'Placing order…';

    const data = Object.fromEntries(new FormData(form).entries());
    const lines = getCart().map((line) => ({
      name: line.product.name,
      qty: line.qty,
      price: line.product.price,
    }));
    const fee = deliverySelected() ?DELIVERY_FEE : 0;
    const orderNumber = `PP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    const result = await submitForm({
      type: 'order',
      orderNumber,
      items: lines,
      total: cartTotal() + fee,
      ...data,
    });

    if (result === 'failed') {
      button.disabled = false;
      button.textContent = 'Place order';
      const error = document.createElement('p');
      error.className = 'form-status form-status--error';
      error.textContent =
        'Something went wrong placing your order. Please call the clinic and we will take it from there.';
      button.before(error);
      return;
    }

    clearCart();

    wrap.innerHTML = `<div class="success-panel" tabindex="-1">
      <div style="width:64px;height:64px;margin:0 auto 1rem;border-radius:50%;background:var(--success-soft);display:grid;place-items:center;color:var(--success)">${icons.check}</div>
      <h2>Order placed</h2>
      <p>Order <strong>${orderNumber}</strong> is in. We will email ${data.email} when it is ready for ${data.fulfilment === 'delivery' ?'delivery' : 'pickup'}.</p>
      <p>Questions?Call the clinic and quote your order number.</p>
      <a class="btn btn--primary" href="${withBase('/shop')}" data-link>Back to the shop</a>
    </div>`;
    document.querySelector('.success-panel')?.focus();
  });
}
