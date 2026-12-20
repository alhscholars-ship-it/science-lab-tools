(async function () {
  const statusEl = document.getElementById('status');
  const listEl = document.getElementById('list');
  const searchEl = document.getElementById('search');
  const statsEl = document.getElementById('stats');
  const CACHE_KEY = 'alh_advance_catalog_v1';

  let data = null;
  try {
    const res = await fetch('./offline-pack/catalog.json', { cache: 'no-store' });
    data = await res.json();
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    statusEl.textContent = 'Offline bundle loaded & cached locally.';
  } catch (_) {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      data = JSON.parse(cached);
      statusEl.textContent = 'Airplane / Offline Mode: Loaded from local storage.';
    } else {
      statusEl.textContent = 'Offline Mode: No cached bundle found.';
      return;
    }
  }

  const routes = (data.routes && data.routes.calculators) || [];
  const counts = data.counts || {};
  statsEl.textContent =
    'Tools baseline: ' + (counts.expectedTotalTools || 327) +
    ' | Detected routes: ' + routes.length +
    ' | Biology OS: ' + (counts.biologyCalculators || 108) + ' calcs + ' + (counts.biologyArticles || 108) + ' articles';

  function render(filter) {
    const q = (filter || '').trim().toLowerCase();
    const filtered = q ? routes.filter((r) => r.toLowerCase().includes(q)) : routes;
    listEl.innerHTML = '';
    for (const r of filtered.slice(0, 120)) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = 'https://sciencecalchub.com' + r;
      a.textContent = r;
      a.rel = 'noopener noreferrer';
      li.appendChild(a);
      listEl.appendChild(li);
    }
  }

  searchEl.addEventListener('input', (e) => render(e.target.value));
  render('');
})();
