// Live Search Filter
const searchBar = document.getElementById('search-bar');
const gameCards = document.querySelectorAll('.game-card');

searchBar.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();

  gameCards.forEach((card) => {
    const title = card.getAttribute('data-title').toLowerCase();
    const visibleText = card.textContent.toLowerCase();

    if (title.includes(query) || visibleText.includes(query)) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
});

// Open Site in about:blank
const cloakBtn = document.getElementById('cloak-btn');

cloakBtn.addEventListener('click', () => {
  const win = window.open('about:blank', '_blank');
  if (!win) {
    alert('Pop-up blocked! Please allow pop-ups for this site to use about:blank.');
    return;
  }

  const doc = win.document;
  doc.title = 'Classes'; // Tab disguise title
  
  const iframe = doc.createElement('iframe');
  iframe.src = window.location.href;
  iframe.style.position = 'fixed';
  iframe.style.top = '0';
  iframe.style.left = '0';
  iframe.style.width = '100vw';
  iframe.style.height = '100vh';
  iframe.style.border = 'none';
  iframe.style.margin = '0';

  doc.body.style.margin = '0';
  doc.body.appendChild(iframe);
});
