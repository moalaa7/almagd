import { galleryImages } from './data/testimonials.js';

let currentLightboxIndex = 0;
let lightboxEl = null;

function openLightbox(index) {
  lightboxEl = document.getElementById('lightbox');
  if (!lightboxEl) return;

  currentLightboxIndex = index;
  updateLightboxImage();
  lightboxEl.classList.add('lightbox--open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightboxEl?.classList.remove('lightbox--open');
  document.body.style.overflow = '';
}

function updateLightboxImage() {
  const img = lightboxEl?.querySelector('.lightbox__img');
  if (img && galleryImages[currentLightboxIndex]) {
    img.src = galleryImages[currentLightboxIndex].src;
    img.alt = galleryImages[currentLightboxIndex].alt;
  }
}

function navigateLightbox(direction) {
  currentLightboxIndex = (currentLightboxIndex + direction + galleryImages.length) % galleryImages.length;
  updateLightboxImage();
}

export function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = galleryImages.map((img, i) => `
    <div class="gallery-item" data-index="${i}" role="button" tabindex="0" aria-label="View ${img.alt}">
      <img src="${img.src}" alt="${img.alt}" loading="lazy" width="400" height="300">
      <div class="gallery-item__overlay">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/>
        </svg>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => openLightbox(parseInt(item.dataset.index, 10)));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(parseInt(item.dataset.index, 10));
      }
    });
  });
}

export function initGallery() {
  renderGallery();

  document.querySelector('.lightbox__close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.querySelector('.lightbox__prev')?.addEventListener('click', () => navigateLightbox(-1));
  document.querySelector('.lightbox__next')?.addEventListener('click', () => navigateLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!lightboxEl?.classList.contains('lightbox--open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}
