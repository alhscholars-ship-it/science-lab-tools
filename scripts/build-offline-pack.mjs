import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const outDir = path.join(root, 'public', 'downloads', 'offline-pack');
fs.mkdirSync(outDir, { recursive: true });

function walkFiles(targetPath, acc = []) {
  if (!fs.existsSync(targetPath)) return acc;
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    acc.push(targetPath);
    return acc;
  }
  if (!stat.isDirectory()) return acc;
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else if (entry.isFile()) acc.push(full);
  }
  return acc;
}

const calcPages = walkFiles(path.join(root, 'src', 'app', 'calculators')).filter((f) =>
  f.endsWith('page.tsx')
);
const scienceFiles = walkFiles(path.join(root, 'science'));

const summary = {
  generatedAt: new Date().toISOString(),
  site: 'https://sciencecalchub.com',
  packageName: 'com.sciencecalchub.twa',
  calculatorPagesDetected: calcPages.length,
  scienceAssetsDetected: scienceFiles.length,
  expectedBaseline: {
    totalTools: 327,
    biologyCalculators: 108,
    biologyArticles: 108,
  },
  chunkStrategy: {
    compression: 'gzip-chunks',
    splitAssetPacks: true,
    verifySha256BeforeApply: true,
  },
  offlineCapabilities: {
    calculators: 'bundled-local',
    biologyOs: 'bundled-local',
    formulasAndTemplates: 'bundled-local',
    searchIndex: 'bundled-local',
    liveAiDrawer: 'offline-mode-fallback-notice',
  },
};

const manifestPath = path.join(outDir, 'manifest.json');
fs.writeFileSync(manifestPath, JSON.stringify(summary, null, 2) + '\n');
const sha256 = crypto.createHash('sha256').update(fs.readFileSync(manifestPath)).digest('hex');
console.log(JSON.stringify({ manifestPath, sha256, calculatorPagesDetected: calcPages.length, scienceAssetsDetected: scienceFiles.length }, null, 2));
