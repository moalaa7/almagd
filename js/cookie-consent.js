const STORAGE_KEY = 'cookie-consent';

export function initCookieConsent() {
  if (localStorage.getItem(STORAGE_KEY)) return;

  const banner = document.getElementById('cookie-consent');
  if (!banner) return;

  setTimeout(() => banner.classList.add('visible'), 1000);

  banner.querySelector('.cookie-consent__accept')?.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    banner.classList.remove('visible');
  });
}
