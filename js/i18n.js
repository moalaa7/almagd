let translations = {};
let currentLocale = localStorage.getItem('locale') || 'en';

export function t(key) {
  const keys = key.split('.');
  let value = translations;
  for (const k of keys) {
    value = value?.[k];
  }
  return value ?? key;
}

export function getLocale() {
  return currentLocale;
}

function getNestedValue(obj, key) {
  return key.split('.').reduce((o, k) => o?.[k], obj);
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = getNestedValue(translations, key);
    if (value) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = value;
      } else {
        el.textContent = value;
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const value = getNestedValue(translations, key);
    if (value) el.placeholder = value;
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    const value = getNestedValue(translations, key);
    if (value) el.alt = value;
  });

  document.title = t('meta.title');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = t('meta.description');

  document.documentElement.lang = currentLocale;
  document.documentElement.dir = currentLocale === 'ar' ? 'rtl' : 'ltr';
}

async function loadTranslations(locale) {
  const response = await fetch(`lang/${locale}.json`);
  translations = await response.json();
  currentLocale = locale;
  localStorage.setItem('locale', locale);
  applyTranslations();
}

export async function initI18n(onLocaleChange) {
  await loadTranslations(currentLocale);

  document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLocale);
    btn.addEventListener('click', async () => {
      const lang = btn.dataset.lang;
      if (lang === currentLocale) return;
      await loadTranslations(lang);
      document.querySelectorAll('.lang-switch__btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.lang === lang);
      });
      if (onLocaleChange) onLocaleChange();
    });
  });
}

export { applyTranslations, loadTranslations };
