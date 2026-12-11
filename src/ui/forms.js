/**
 * Small progressive validation helper for the site's forms.
 * Each field is described by a validator; error messages live in
 * `<id>-error` elements and are announced politely.
 */
export function setupValidation(form, validators) {
  const fields = Object.entries(validators).map(([name, validate]) => {
    const input = form.elements[name];
    const error = document.getElementById(`${input?.id}-error`);
    return { name, input, error, validate };
  });

  function validateField(field) {
    if (!field.input) return true;
    const message = field.validate(field.input);
    if (message) {
      field.input.setAttribute('aria-invalid', 'true');
      if (field.error) field.error.textContent = message;
      return false;
    }
    field.input.setAttribute('aria-invalid', 'false');
    if (field.error) field.error.textContent = '';
    return true;
  }

  fields.forEach((field) => {
    if (!field.input) return;
    field.input.addEventListener('blur', () => validateField(field));
    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') validateField(field);
    });
    if (field.input.type === 'checkbox' || field.input.tagName === 'SELECT') {
      field.input.addEventListener('change', () => validateField(field));
    }
  });

  return {
    validateAll() {
      const results = fields.map(validateField);
      const firstInvalid = fields.find(
        (field) => field.input?.getAttribute('aria-invalid') === 'true'
      );
      if (firstInvalid) firstInvalid.input.focus();
      return results.every(Boolean);
    },
    reset() {
      fields.forEach((field) => {
        if (!field.input) return;
        field.input.setAttribute('aria-invalid', 'false');
        if (field.error) field.error.textContent = '';
      });
    },
  };
}

export const required =
  (message) =>
  (input) =>
    input.value.trim() ? '' : message;

export const minLength =
  (length, message) =>
  (input) =>
    input.value.trim().length >= length ? '' : message;

export const email =
  (message) =>
  (input) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()) ? '' : message;

export const selected =
  (message) =>
  (input) =>
    input.value ? '' : message;

export const futureDate =
  (message) =>
  (input) => {
    if (!input.value) return 'Please choose a date.';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${input.value}T00:00:00`);
    return chosen >= today ? '' : message;
  };

export const checked =
  (message) =>
  (input) =>
    input.checked ? '' : message;
