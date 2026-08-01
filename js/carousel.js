import { testimonials } from './data/testimonials.js';
import { t } from './i18n.js';

let currentIndex = 0;
let autoplayInterval = null;
let track = null;
let slides = [];

function goTo(index) {
  if (!track || slides.length === 0) return;
  currentIndex = ((index % slides.length) + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  document.querySelectorAll('.carousel__dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

function startAutoplay() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  stopAutoplay();
  autoplayInterval = setInterval(() => goTo(currentIndex + 1), 5000);
}

function stopAutoplay() {
  if (autoplayInterval) clearInterval(autoplayInterval);
}

export function renderTestimonials() {
  const container = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('carousel-dots');
  if (!container) return;

  container.innerHTML = testimonials.map((item) => `
    <div class="carousel__slide">
      <div class="testimonial-card">
        <p class="testimonial-card__quote">${t(item.quoteKey)}</p>
        <p class="testimonial-card__author">${t(item.authorKey)}</p>
        <p class="testimonial-card__role">${t(item.roleKey)}</p>
      </div>
    </div>
  `).join('');

  if (dotsContainer) {
    dotsContainer.innerHTML = testimonials.map((_, i) => `
      <button class="carousel__dot ${i === 0 ? 'active' : ''}" aria-label="Slide ${i + 1}" data-index="${i}"></button>
    `).join('');
  }

  track = container;
  slides = container.querySelectorAll('.carousel__slide');
  currentIndex = 0;
  goTo(0);
}

export function initCarousel() {
  renderTestimonials();

  document.querySelector('.carousel__prev')?.addEventListener('click', () => {
    goTo(currentIndex - 1);
    startAutoplay();
  });

  document.querySelector('.carousel__next')?.addEventListener('click', () => {
    goTo(currentIndex + 1);
    startAutoplay();
  });

  document.getElementById('carousel-dots')?.addEventListener('click', (e) => {
    const dot = e.target.closest('.carousel__dot');
    if (dot) {
      goTo(parseInt(dot.dataset.index, 10));
      startAutoplay();
    }
  });

  const carousel = document.querySelector('.testimonials__carousel');
  let touchStartX = 0;

  carousel?.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    stopAutoplay();
  }, { passive: true });

  carousel?.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
    }
    startAutoplay();
  }, { passive: true });

  startAutoplay();
}
