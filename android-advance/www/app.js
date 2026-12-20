(async function () {
  const statusEl = document.getElementById('status');
  const listEl = document.getElementById('list');
  const guidesEl = document.getElementById('guides');
  const readerEl = document.getElementById('reader');
  const searchEl = document.getElementById('search');
  const calcModeEl = document.getElementById('calc-mode');
  const calcAEl = document.getElementById('calc-a');
  const calcBEl = document.getElementById('calc-b');
  const calcOutEl = document.getElementById('calc-out');

  async function loadJson(rel, key) {
    try {
      const r = await fetch(rel, { cache: 'no-store' });
      const j = await r.json();
      localStorage.setItem(key, JSON.stringify(j));
      return j;
    } catch (_) {
      const c = localStorage.getItem(key);
      return c ? JSON.parse(c) : null;
    }
  }

  const catalog = await loadJson('./offline-pack/catalog.json', 'alh_catalog_v2');
  const guidesData = await loadJson('./offline-pack/guides.json', 'alh_guides_v2');
  statusEl.textContent = catalog
    ? 'Offline ready: ' + ((catalog.routes && catalog.routes.calculators && catalog.routes.calculators.length) || 0) + ' routes | ' + ((guidesData && guidesData.count) || 0) + ' guidance pages cached.'
    : 'Offline bundle missing.';

  function runCalc() {
    const a = parseFloat(calcAEl.value);
    const b = parseFloat(calcBEl.value);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      calcOutEl.textContent = 'Enter two valid numbers.';
      return;
    }
    const mode = calcModeEl.value;
    let out = 0, unit = '';
    if (mode === 'molarity') { out = b === 0 ? NaN : a / b; unit = 'mol/L'; }
    else if (mode === 'density') { out = b === 0 ? NaN : a / b; unit = 'kg/m³'; }
    else if (mode === 'force') { out = a * b; unit = 'N'; }
    else if (mode === 'ohms') { out = a * b; unit = 'V'; }
    else if (mode === 'ke') { out = 0.5 * a * b * b; unit = 'J'; }
    calcOutEl.textContent = Number.isFinite(out) ? ('Result: ' + out.toFixed(4) + ' ' + unit) : 'Division by zero.';
  }
  document.getElementById('calc-run').addEventListener('click', runCalc);
  calcAEl.value = '0.5'; calcBEl.value = '0.25'; runCalc();

  const routes = (catalog && catalog.routes && catalog.routes.calculators) || [];
  const guides = (guidesData && guidesData.guides) || [];

  function renderLists(q) {
    const needle = (q || '').trim().toLowerCase();
    const rFiltered = needle ? routes.filter((x) => x.toLowerCase().includes(needle)) : routes;
    listEl.innerHTML = '';
    for (const rt of rFiltered.slice(0, 80)) {
      const li = document.createElement('li');
      li.textContent = rt + ' (Offline Solver Ready via Calculator Deck)';
      listEl.appendChild(li);
    }

    const gFiltered = needle ? guides.filter((g) => (g.title + ' ' + g.route + ' ' + g.excerpt).toLowerCase().includes(needle)) : guides;
    guidesEl.innerHTML = '';
    for (const g of gFiltered.slice(0, 60)) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = (g.title || g.route) + ' — ' + g.route;
      btn.addEventListener('click', () => {
        readerEl.innerHTML = '<h3>' + (g.title || g.route) + '</h3><p class="muted">' + g.route + '</p><p>' + (g.excerpt || 'No offline excerpt.') + '</p>';
      });
      li.appendChild(btn);
      guidesEl.appendChild(li);
    }
  }

  searchEl.addEventListener('input', (e) => renderLists(e.target.value));
  renderLists('');
})();
