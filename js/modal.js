let modalOverlay = null;

export function openQuoteModal(productName = '') {
  modalOverlay = document.getElementById('quote-modal');
  if (!modalOverlay) return;

  const productSelect = modalOverlay.querySelector('#quote-product');
  if (productSelect && productName) {
    for (const option of productSelect.options) {
      if (option.textContent.includes(productName) || option.value === productName) {
        option.selected = true;
        break;
      }
    }
  }

  modalOverlay.classList.add('modal--open');
  modalOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const firstInput = modalOverlay.querySelector('input, select, textarea');
  firstInput?.focus();

  trapFocus(modalOverlay);
}

export function closeQuoteModal() {
  if (!modalOverlay) modalOverlay = document.getElementById('quote-modal');
  if (!modalOverlay) return;

  modalOverlay.classList.remove('modal--open');
  modalOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function trapFocus(container) {
  const focusable = container.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  container.addEventListener('keydown', function handler(e) {
    if (e.key === 'Escape') {
      closeQuoteModal();
      container.removeEventListener('keydown', handler);
    }
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

export function initModal() {
  const modal = document.getElementById('quote-modal');
  if (!modal) return;

  modal.querySelector('.modal__close')?.addEventListener('click', closeQuoteModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeQuoteModal();
  });

  document.querySelectorAll('[data-open-quote]').forEach((btn) => {
    btn.addEventListener('click', () => openQuoteModal(btn.dataset.product || ''));
  });
}
