import { products } from './data/products.js';
import { t } from './i18n.js';
import { openQuoteModal } from './modal.js';

function renderProductCard(product) {
  const name = t(product.nameKey);
  const desc = t(product.descKey);
  const season = t(product.seasonKey);

  return `
    <article class="card product-card ${product.comingSoon ? 'coming-soon' : ''}" data-name="${name.toLowerCase()}" data-category="${product.category}">
      <img class="card__image" src="${product.image}" alt="${name}" loading="lazy">
      <div class="card__body">
        ${product.comingSoon ? `<span class="badge badge--muted">${t('products.comingSoon')}</span>` : ''}
        ${product.featured ? `<span class="badge">${t('products.label')}</span>` : ''}
        <h3 class="card__title">${name}</h3>
        <p class="card__text">${desc}</p>
        <div class="product-card__specs">
          <div class="product-card__spec">
            <span class="product-card__spec-label">${t('products.sizes')}</span>
            <span>${product.sizes.join(', ')}</span>
          </div>
          <div class="product-card__spec">
            <span class="product-card__spec-label">${t('products.packaging')}</span>
            <span>${product.packaging.join(', ')}</span>
          </div>
          <div class="product-card__spec">
            <span class="product-card__spec-label">${t('products.season')}</span>
            <span>${season}</span>
          </div>
        </div>
        <div class="product-card__markets">
          ${product.markets.map((m) => `<span class="product-card__market">${m}</span>`).join('')}
        </div>
        ${!product.comingSoon ? `<button class="btn btn--primary btn--sm" data-open-quote data-product="${name}">${t('products.requestQuote')}</button>` : ''}
      </div>
    </article>
  `;
}

export function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  grid.innerHTML = products.map(renderProductCard).join('');

  grid.querySelectorAll('[data-open-quote]').forEach((btn) => {
    btn.addEventListener('click', () => openQuoteModal(btn.dataset.product));
  });
}

let searchInitialized = false;

export function initProductSearch() {
  const searchInput = document.getElementById('product-search');
  if (!searchInput || searchInitialized) return;
  searchInitialized = true;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    document.querySelectorAll('.product-card').forEach((card) => {
      const name = card.dataset.name || '';
      const category = card.dataset.category || '';
      const match = !query || name.includes(query) || category.includes(query);
      card.style.display = match ? '' : 'none';
    });
  });
}

export function populateProductSelects() {
  const selects = ['contact-product', 'quote-product'];
  selects.forEach((id) => {
    const select = document.getElementById(id);
    if (!select) return;

    const currentValue = select.value;
    const placeholder = select.querySelector('option[value=""]')?.textContent || t('contact.selectProduct');

    select.innerHTML = `<option value="">${placeholder}</option>`;
    products.filter((p) => !p.comingSoon).forEach((p) => {
      const option = document.createElement('option');
      option.value = p.id;
      option.textContent = t(p.nameKey);
      select.appendChild(option);
    });

    if (currentValue) select.value = currentValue;
  });
}
