import { faqItems } from './data/faq.js';
import { t } from './i18n.js';

export function renderFAQ() {
  const list = document.getElementById('faq-list');
  if (!list) return;

  list.innerHTML = faqItems.map((item, i) => `
    <div class="faq-item" data-index="${i}">
      <button class="faq-item__question" aria-expanded="false" aria-controls="faq-answer-${i}">
        <span>${t(item.questionKey)}</span>
        <svg class="faq-item__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>
      <div class="faq-item__answer" id="faq-answer-${i}" role="region">
        <p>${t(item.answerKey)}</p>
      </div>
    </div>
  `).join('');
}

export function initFAQ() {
  renderFAQ();

  document.getElementById('faq-list')?.addEventListener('click', (e) => {
    const question = e.target.closest('.faq-item__question');
    if (!question) return;

    const item = question.closest('.faq-item');
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach((faq) => {
      faq.classList.remove('active');
      faq.querySelector('.faq-item__question')?.setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      item.classList.add('active');
      question.setAttribute('aria-expanded', 'true');
    }
  });
}
