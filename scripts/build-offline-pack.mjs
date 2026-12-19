import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';

const root = process.cwd();
const outDir = path.join(root, 'public', 'downloads', 'offline-pack');
fs.mkdirSync(outDir, { recursive: true });

function walkFiles(targetPath, acc = []) {
  if (!fs.existsSync(targetPath)) return acc;
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) return [...acc, targetPath];
  if (!stat.isDirectory()) return acc;
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else if (entry.isFile()) acc.push(full);
  }
  return acc;
}

const calcPages = walkFiles(path.join(root, 'src', 'app', 'calculators'))
  .filter((f) => f.endsWith('page.tsx'))
  .map((f) => '/calculators/' + path.basename(path.dirname(f)));

const bioDirs = ['biology', 'biology-calculators', 'articles'];
const bioRoutes = bioDirs.filter((d) => fs.existsSync(path.join(root, 'src', 'app', d))).map((d) => '/' + d);

const bundle = {
  generatedAt: new Date().toISOString(),
  site: 'https://sciencecalchub.com',
  packageName: 'com.sciencecalchub.twa',
  counts: {
    calculatorRoutesDetected: calcPages.length,
    expectedTotalTools: 327,
    biologyCalculators: 108,
    biologyArticles: 108,
  },
  routes: {
    calculators: calcPages.sort(),
    biologyHubs: bioRoutes,
  },
  onlineOnlyFallbacks: {
    aiDrawer: 'Offline Mode: Live AI unavailable; calculators aur Biology OS offline chal rahe hain.',
    labReportExport: 'Offline Mode: Cloud lab report sync band hai; local draft/notes offline save rahen.',
  },
};

const jsonPath = path.join(outDir, 'catalog.json');
const gzPath = path.join(outDir, 'catalog.json.gz');
const raw = Buffer.from(JSON.stringify(bundle, null, 2));
fs.writeFileSync(jsonPath, raw);
fs.writeFileSync(gzPath, zlib.gzipSync(raw, { level: 9 }));

const sha256Json = crypto.createHash('sha256').update(raw).digest('hex');
const sha256Gz = crypto.createHash('sha256').update(fs.readFileSync(gzPath)).digest('hex');

const manifest = {
  generatedAt: bundle.generatedAt,
  site: bundle.site,
  packageName: bundle.packageName,
  counts: bundle.counts,
  chunks: [
    { id: 'catalog-json', path: '/downloads/offline-pack/catalog.json', sizeBytes: raw.length, sha256: sha256Json },
    { id: 'catalog-gz', path: '/downloads/offline-pack/catalog.json.gz', sizeBytes: fs.statSync(gzPath).size, sha256: sha256Gz },
  ],
  onlineOnlyFallbacks: bundle.onlineOnlyFallbacks,
};

const manifestPath = path.join(outDir, 'manifest.json');
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(JSON.stringify({ manifestPath, calcRoutes: calcPages.length, rawBytes: raw.length, gzBytes: fs.statSync(gzPath).size }, null, 2));
