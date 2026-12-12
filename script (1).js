const searchBar = document.getElementById('search-bar');
const categoryButtons = document.querySelectorAll('.cat-btn');
const gameCards = document.querySelectorAll('.game-card');
const cloakBtn = document.getElementById('cloak-btn');

let activeCategory = 'all';

function filterGames() {
  const query = searchBar ? searchBar.value.toLowerCase().trim() : '';

  gameCards.forEach((card) => {
    const title = (card.getAttribute('data-title') || '').toLowerCase();
    const visibleText = card.textContent.toLowerCase();
    const cardCategory = (card.getAttribute('data-category') || 'all').toLowerCase();

    const matchesSearch = title.includes(query) || visibleText.includes(query);
    const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;

    card.style.display = (matchesSearch && matchesCategory) ? 'flex' : 'none';
  });
}

if (searchBar) {
  searchBar.addEventListener('input', filterGames);
}

categoryButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    categoryButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.getAttribute('data-category');
    filterGames();
  });
});

if (cloakBtn) {
  cloakBtn.addEventListener('click', () => {
    const win = window.open('about:blank', '_blank');
    if (!win) {
      alert('Pop-up blocked! Please allow pop-ups for this site to use about:blank.');
      return;
    }

    const doc = win.document;
    doc.title = 'Home - Classroom';

    const link = doc.createElement('link');
    link.rel = 'icon';
    link.href = 'https://ssl.gstatic.com/classroom/favicon.png';
    doc.head.appendChild(link);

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
}
