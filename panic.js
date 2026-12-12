// Tab Disguise & Panic Key System
const PANIC_CONFIG = {
  key: '`', // Press backtick (`) or Escape to trigger panic redirect
  altKey: 'Escape',
  redirectUrl: 'https://classroom.google.com',
  disguiseTitle: 'Home - Classroom',
  disguiseIcon: 'https://ssl.gstatic.com/classroom/ic_product_classroom_32.png'
};

// Apply tab title and favicon disguise
function applyTabDisguise(title = PANIC_CONFIG.disguiseTitle, iconUrl = PANIC_CONFIG.disguiseIcon) {
  document.title = title;
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = iconUrl;
  localStorage.setItem('tabDisguise', JSON.stringify({ title, iconUrl }));
}

// Restore saved disguise on page load
(function initDisguise() {
  const saved = localStorage.getItem('tabDisguise');
  if (saved) {
    try {
      const { title, iconUrl } = JSON.parse(saved);
      applyTabDisguise(title, iconUrl);
    } catch (e) {
      applyTabDisguise();
    }
  } else {
    applyTabDisguise();
  }
})();

// Instant panic redirect listener
window.addEventListener('keydown', (e) => {
  // Ignore if user is typing inside the search bar or an input field
  const tag = document.activeElement.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea') return;

  if (e.key === PANIC_CONFIG.key || e.key === PANIC_CONFIG.altKey) {
    e.preventDefault();
    window.location.replace(PANIC_CONFIG.redirectUrl);
  }
});
