import { exportCountries } from './data/export-map.js';
import { t } from './i18n.js';

let tooltip = null;

function showTooltip(e, country) {
  if (!tooltip) tooltip = document.getElementById('map-tooltip');
  if (!tooltip) return;

  tooltip.innerHTML = `
    <div class="map-tooltip__country">${country.name}</div>
    <div class="map-tooltip__products">${t('map.productsLabel')}: ${country.products}</div>
    <div class="map-tooltip__years">${t('map.yearsLabel')}: ${country.years}+</div>
  `;

  tooltip.style.left = `${e.clientX + 12}px`;
  tooltip.style.top = `${e.clientY + 12}px`;
  tooltip.classList.add('visible');
}

function hideTooltip() {
  tooltip?.classList.remove('visible');
}

export function renderExportMap() {
  const svg = document.getElementById('world-map');
  if (!svg) return;

  const existingMarkers = svg.querySelectorAll('.export-map__marker');
  existingMarkers.forEach((m) => m.remove());

  exportCountries.forEach((country) => {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', country.cx);
    circle.setAttribute('cy', country.cy);
    circle.setAttribute('r', '8');
    circle.setAttribute('fill', '#4CAF50');
    circle.setAttribute('stroke', '#D4AF37');
    circle.setAttribute('stroke-width', '2');
    circle.setAttribute('class', 'export-map__marker');
    circle.setAttribute('tabindex', '0');
    circle.setAttribute('role', 'button');
    circle.setAttribute('aria-label', `${country.name}: ${country.products}`);

    circle.addEventListener('mouseenter', (e) => showTooltip(e, country));
    circle.addEventListener('mousemove', (e) => {
      if (tooltip) {
        tooltip.style.left = `${e.clientX + 12}px`;
        tooltip.style.top = `${e.clientY + 12}px`;
      }
    });
    circle.addEventListener('mouseleave', hideTooltip);
    circle.addEventListener('focus', (e) => showTooltip(e, country));
    circle.addEventListener('blur', hideTooltip);

    svg.appendChild(circle);
  });
}

export function initMap() {
  renderExportMap();
}
