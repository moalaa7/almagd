import { initI18n } from './i18n.js';
import { initTheme } from './theme.js';
import { initNavigation, initScrollReveal } from './navigation.js';
import { initModal } from './modal.js';
import { initCarousel, renderTestimonials } from './carousel.js';
import { initGallery, renderGallery } from './gallery.js';
import { initMap, renderExportMap } from './map.js';
import { initFormValidation, updateWhatsAppLink } from './form-validation.js';
import { renderProducts, initProductSearch, populateProductSelects } from './product-search.js';
import { initFAQ, renderFAQ } from './faq.js';
import { initCookieConsent } from './cookie-consent.js';

function refreshDynamicContent() {
  renderProducts();
  renderFAQ();
  renderTestimonials();
  renderGallery();
  renderExportMap();
  populateProductSelects();
  updateWhatsAppLink();
  initProductSearch();
}

async function init() {
  initTheme();

  await initI18n(refreshDynamicContent);

  initNavigation();
  initScrollReveal();
  initModal();
  initCarousel();
  initGallery();
  initMap();
  initFormValidation();
  initFAQ();
  initCookieConsent();

  renderProducts();
  populateProductSelects();
  initProductSearch();
  updateWhatsAppLink();
}

document.addEventListener('DOMContentLoaded', init);
