const PANIC_CONFIG = {
  title: 'Home - Classroom',
  favicon: 'https://ssl.gstatic.com/classroom/favicon.png',
  redirectUrl: 'https://classroom.google.com',
  keys: ['Escape', '`']
};

function applyTabDisguise() {
  document.title = PANIC_CONFIG.title;

  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = PANIC_CONFIG.favicon;
}

function triggerPanic() {
  window.location.replace(PANIC_CONFIG.redirectUrl);
}

applyTabDisguise();

document.addEventListener('keydown', (e) => {
  const tag = e.target.tagName.toLowerCase();
  const isTyping = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;

  if (e.key === 'Escape' || (!isTyping && PANIC_CONFIG.keys.includes(e.key))) {
    triggerPanic();
  }
});

const panicNowBtn = document.getElementById('panic-now-btn');
if (panicNowBtn) {
  panicNowBtn.addEventListener('click', triggerPanic);
}
