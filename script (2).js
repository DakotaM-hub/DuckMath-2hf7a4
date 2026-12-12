const gameGrid = document.getElementById('game-grid');
const searchBar = document.getElementById('search-bar');
const categoryButtons = document.querySelectorAll('.cat-btn');

let allGames = [];
let activeCategory = 'all';

function renderGames(games) {
  gameGrid.innerHTML = '';

  if (games.length === 0) {
    gameGrid.innerHTML = '<p class="status-msg">No games match your search.</p>';
    return;
  }

  games.forEach((game) => {
    const card = document.createElement('a');
    const encodedPath = encodeURIComponent(game.path);
    const encodedTitle = encodeURIComponent(game.title);

    card.href = `play.html?game=${encodedPath}&title=${encodedTitle}`;
    card.className = 'game-card';

    const img = document.createElement('img');
    img.src = game.image;
    img.alt = game.title;
    img.loading = 'lazy';
    img.onerror = function () {
      this.src = `https://placehold.co/300x200/222/fff?text=${encodeURIComponent(game.title)}`;
    };

    const titleDiv = document.createElement('div');
    titleDiv.className = 'game-title';
    titleDiv.textContent = game.title;

    card.appendChild(img);
    card.appendChild(titleDiv);
    gameGrid.appendChild(card);
  });
}

function filterGames() {
  const query = searchBar.value.toLowerCase().trim();

  const filtered = allGames.filter((game) => {
    const title = (game.title || '').toLowerCase();
    const tags = (game.tags || '').toLowerCase();
    const category = (game.category || '').toLowerCase();

    const matchesSearch = title.includes(query) || tags.includes(query);
    const matchesCategory = activeCategory === 'all' || category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  renderGames(filtered);
}

async function loadGames() {
  try {
    const response = await fetch('games.json');
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    allGames = await response.json();
    renderGames(allGames);
  } catch (error) {
    gameGrid.innerHTML = '<p class="status-msg">Could not load games.json. Run this site on a local server or web host (GitHub Pages, Cloudflare, etc.).</p>';
    console.error('Error loading games.json:', error);
  }
}

searchBar.addEventListener('input', filterGames);

categoryButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    categoryButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.getAttribute('data-category');
    filterGames();
  });
});

// Open Site in about:blank
const cloakBtn = document.getElementById('cloak-btn');

if (cloakBtn) {
  cloakBtn.addEventListener('click', () => {
    const win = window.open('about:blank', '_blank');
    if (!win) {
      alert('Pop-up blocked! Please allow pop-ups for this site to use about:blank.');
      return;
    }

    const doc = win.document;
    doc.title = 'Classes';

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

loadGames();
