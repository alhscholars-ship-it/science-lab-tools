(async function () {
  const statusEl = document.getElementById('status');
  const metaEl = document.getElementById('meta');
  const solverSel = document.getElementById('solver-select');
  const formulaEl = document.getElementById('solver-formula');
  const labelA = document.getElementById('label-a');
  const labelB = document.getElementById('label-b');
  const inputA = document.getElementById('input-a');
  const inputB = document.getElementById('input-b');
  const resultEl = document.getElementById('solver-result');
  const searchEl = document.getElementById('search');
  const guidesEl = document.getElementById('guides-list');
  const routesEl = document.getElementById('routes-list');
  const readerEl = document.getElementById('reader-body');
  const notesEl = document.getElementById('notes-box');
  const notesStatus = document.getElementById('notes-status');

  const tabs = document.querySelectorAll('[data-tab]');
  const panels = document.querySelectorAll('[data-panel]');
  tabs.forEach((btn) => btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');
    tabs.forEach((b) => b.classList.toggle('active', b === btn));
    panels.forEach((p) => p.classList.toggle('hidden', p.getAttribute('data-panel') !== target));
  }));

  async function loadJson(rel, key) {
    try {
      const res = await fetch(rel, { cache: 'no-store' });
      const data = await res.json();
      localStorage.setItem(key, JSON.stringify(data));
      return data;
    } catch (_) {
      const cached = localStorage.getItem(key);
      return cached ? JSON.parse(cached) : null;
    }
  }

  const [catalog, guidesData, solversData] = await Promise.all([
    loadJson('./offline-pack/catalog.json', 'alh_pro_catalog_v1'),
    loadJson('./offline-pack/guides.json', 'alh_pro_guides_v1'),
    loadJson('./offline-pack/solvers.json', 'alh_pro_solvers_v1'),
  ]);

  const routes = (catalog && catalog.routes && catalog.routes.calculators) || [];
  const guides = (guidesData && guidesData.guides) || [];
  const solvers = (solversData && solversData.solvers) || [];
  const counts = (catalog && catalog.counts) || {};

  statusEl.textContent = navigator.onLine ? 'Advance Offline Bundle (Synced)' : 'Airplane / Offline Mode (Local Storage Active)';
  metaEl.textContent =
    (counts.expectedTotalTools || 327) + ' baseline tools · ' +
    routes.length + ' routes · ' +
    guides.length + ' guidance articles · ' +
    solvers.length + ' offline solvers';

  function compute() {
    const s = solvers[Number(solverSel.value)] || solvers[0];
    if (!s) return;
    formulaEl.textContent = s.name + '  [' + s.unit + ']';
    labelA.textContent = s.aLabel;
    labelB.textContent = s.bLabel;
    const a = parseFloat(inputA.value);
    const b = parseFloat(inputB.value);
    if (!Number.isFinite(a) || (s.op !== 'ph' && !Number.isFinite(b))) {
      resultEl.textContent = 'Enter valid numeric values.';
      return;
    }
    let val = NaN;
    if (s.op === 'div') val = b === 0 ? NaN : a / b;
    else if (s.op === 'mul') val = a * b;
    else if (s.op === 'ke') val = 0.5 * a * b * b;
    else if (s.op === 'ph') val = a <= 0 ? NaN : -Math.log10(a);
    resultEl.textContent = Number.isFinite(val) ? (val.toFixed(4) + ' ' + s.unit) : 'Invalid input / division by zero';
  }

  solverSel.innerHTML = '';
  solvers.forEach((s, idx) => {
    const opt = document.createElement('option');
    opt.value = String(idx);
    opt.textContent = s.name;
    solverSel.appendChild(opt);
  });

  function applySolverDefaults() {
    const s = solvers[Number(solverSel.value)] || solvers[0];
    if (!s) return;
    inputA.value = s.aDef;
    inputB.value = s.bDef;
    compute();
  }

  solverSel.addEventListener('change', applySolverDefaults);
  inputA.addEventListener('input', compute);
  inputB.addEventListener('input', compute);
  applySolverDefaults();

  function renderGuide(g) {
    readerEl.innerHTML = '';
    const h = document.createElement('h3');
    h.textContent = g.title || g.route;
    const sub = document.createElement('div');
    sub.className = 'muted';
    sub.textContent = g.section.toUpperCase() + ' · ' + g.route;
    const p1 = document.createElement('p');
    p1.textContent = g.summary || 'Offline reference entry.';
    const p2 = document.createElement('p');
    p2.className = 'excerpt';
    p2.textContent = g.excerpt || 'Full article text unavailable in compact pack.';
    readerEl.append(h, sub, p1, p2);
    const guideTab = document.querySelector('[data-tab="guides"]');
    if (guideTab) guideTab.click();
  }

  function renderLists(q) {
    const needle = (q || '').trim().toLowerCase();
    const filteredGuides = needle
      ? guides.filter((g) => (g.title + ' ' + g.route + ' ' + g.summary + ' ' + g.excerpt).toLowerCase().includes(needle))
      : guides;
    guidesEl.innerHTML = '';
    filteredGuides.slice(0, 80).forEach((g) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = '<strong>' + (g.title || g.route) + '</strong><span>' + g.route + '</span>';
      btn.addEventListener('click', () => renderGuide(g));
      li.appendChild(btn);
      guidesEl.appendChild(li);
    });

    const filteredRoutes = needle ? routes.filter((r) => r.toLowerCase().includes(needle)) : routes;
    routesEl.innerHTML = '';
    filteredRoutes.slice(0, 120).forEach((r) => {
      const li = document.createElement('li');
      li.textContent = r;
      routesEl.appendChild(li);
    });
  }

  searchEl.addEventListener('input', (e) => renderLists(e.target.value));
  renderLists('');
  if (guides[0]) renderGuide(guides[0]);

  notesEl.value = localStorage.getItem('alh_offline_notes_v1') || '';
  document.getElementById('save-notes').addEventListener('click', () => {
    localStorage.setItem('alh_offline_notes_v1', notesEl.value);
    notesStatus.textContent = 'Saved locally on device.';
  });
})();
