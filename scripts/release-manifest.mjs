import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const downloadsDir = path.join(root, 'public', 'downloads');
const standardApk = path.join(downloadsDir, 'ScienceCalcHub.apk');
const advanceApk = path.join(downloadsDir, 'ScienceCalcHub-Advance.apk');

function sha256File(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const baseVersion = pkg.version || '0.1.0';
const versionCode = Number(process.env.RELEASE_VERSION_CODE || 2);
const channel = process.env.RELEASE_CHANNEL || 'stable';
const minSupportedVersion = process.env.MIN_SUPPORTED_VERSION || '0.1.0';

const channels = {};
if (fs.existsSync(standardApk)) {
  channels.standard = {
    mode: 'standard-lite',
    version: baseVersion,
    versionCode,
    channel,
    minSupportedVersion,
    sha256: sha256File(standardApk),
    sizeBytes: fs.statSync(standardApk).size,
    downloadUrl: '/downloads/ScienceCalcHub.apk',
    changelog: 'Preserved Standard / Online-Lite APK with TWA assetlinks support.',
  };
}
if (fs.existsSync(advanceApk)) {
  channels.advance = {
    mode: 'advance-offline',
    version: baseVersion,
    versionCode,
    channel,
    minSupportedVersion,
    sha256: sha256File(advanceApk),
    sizeBytes: fs.statSync(advanceApk).size,
    downloadUrl: '/downloads/ScienceCalcHub-Advance.apk',
    changelog: 'Advance Offline APK with 327 calculators, Biology OS (108 calcs + 108 articles), formulas, templates, and local search.',
  };
}

const manifest = {
  packageName: 'com.sciencecalchub.twa',
  generatedAt: new Date().toISOString(),
  offlineFallback: {
    aiDrawer: 'offline-mode-notice',
    bundledCatalogs: ['calculators-327', 'biology-os-108-calcs', 'biology-os-108-articles', 'formulas-templates', 'search-index'],
  },
  channels,
};

fs.writeFileSync(path.join(downloadsDir, 'releases.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('Wrote public/downloads/releases.json');
