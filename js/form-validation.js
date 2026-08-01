import { t } from './i18n.js';

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('toast--visible');
  setTimeout(() => toast.classList.remove('toast--visible'), 4000);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearErrors(form) {
  form.querySelectorAll('.error').forEach((el) => el.classList.remove('error'));
  form.querySelectorAll('.form-error').forEach((el) => el.remove());
}

function showError(input, message) {
  input.classList.add('error');
  const error = document.createElement('p');
  error.className = 'form-error';
  error.textContent = message;
  error.setAttribute('role', 'alert');
  input.parentNode.appendChild(error);
}

function validateForm(form, fields) {
  clearErrors(form);
  let valid = true;

  fields.forEach(({ id, required, type, minLength }) => {
    const input = form.querySelector(`#${id}`);
    if (!input) return;

    const value = input.value.trim();

    if (required && !value) {
      showError(input, 'This field is required');
      valid = false;
    } else if (type === 'email' && value && !validateEmail(value)) {
      showError(input, 'Please enter a valid email');
      valid = false;
    } else if (minLength && value.length < minLength) {
      showError(input, `Minimum ${minLength} characters required`);
      valid = false;
    }
  });

  return valid;
}

export function initFormValidation() {
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = validateForm(contactForm, [
      { id: 'contact-name', required: true },
      { id: 'contact-company', required: true },
      { id: 'contact-country', required: true },
      { id: 'contact-email', required: true, type: 'email' },
      { id: 'contact-phone', required: true },
      { id: 'contact-product', required: true },
      { id: 'contact-message', required: true, minLength: 10 },
    ]);

    if (valid) {
      showToast(t('contact.success'));
      contactForm.reset();
    }
  });

  const quoteForm = document.getElementById('quote-form');
  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = validateForm(quoteForm, [
      { id: 'quote-name', required: true },
      { id: 'quote-email', required: true, type: 'email' },
      { id: 'quote-product', required: true },
      { id: 'quote-message', required: true, minLength: 5 },
    ]);

    if (valid) {
      showToast(t('modal.success'));
      quoteForm.reset();
      import('./modal.js').then(({ closeQuoteModal }) => closeQuoteModal());
    }
  });

  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    clearErrors(newsletterForm);

    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
      showError(emailInput, 'Please enter a valid email');
      return;
    }

    showToast(t('contact.newsletterSuccess'));
    newsletterForm.reset();
  });

  document.getElementById('whatsapp-contact')?.addEventListener('click', () => {
    const locale = localStorage.getItem('locale') || 'en';
    const message = locale === 'ar'
      ? 'مرحباً، أود الاستفسار عن منتجاتكم الزراعية للتصدير.'
      : 'Hello, I would like to inquire about your agricultural export products.';
    window.open(`https://wa.me/201234567890?text=${encodeURIComponent(message)}`, '_blank');
  });
}

export function updateWhatsAppLink() {
  const fab = document.querySelector('.whatsapp-fab');
  if (!fab) return;
  const locale = localStorage.getItem('locale') || 'en';
  const message = locale === 'ar'
    ? 'مرحباً، أود الاستفسار عن منتجات المجد للصادرات الزراعية.'
    : 'Hello, I would like to inquire about Al Magd Agricultural Exports products.';
  fab.href = `https://wa.me/201234567890?text=${encodeURIComponent(message)}`;
}
