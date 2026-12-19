import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const backupApk = '/tmp/apk-backup/ScienceCalcHub.apk.bak';
const expectedBackupSha = 'd38c72fbf8f97eecc0b3be42a55748f577377d81d5c0b05302db95ee0145ae62';

if (!fs.existsSync(backupApk)) {
  throw new Error(`Missing backup APK: ${backupApk}`);
}
const actualSha = crypto.createHash('sha256').update(fs.readFileSync(backupApk)).digest('hex');
if (actualSha !== expectedBackupSha) {
  throw new Error(`Backup SHA-256 mismatch! expected=${expectedBackupSha} actual=${actualSha}`);
}
console.log('Backup APK SHA-256 verified:', actualSha);

const advanceApk = path.join(root, 'public', 'downloads', 'ScienceCalcHub-Advance.apk');
const keystore = process.env.RELEASE_KEYSTORE;
const ksPass = process.env.RELEASE_KEYSTORE_PASSWORD;
const keyAlias = process.env.RELEASE_KEY_ALIAS;

if (fs.existsSync(advanceApk) && keystore && ksPass && keyAlias) {
  const buildToolsDir = path.join(process.env.HOME || '', 'Android/Sdk/build-tools/35.0.0');
  const zipalign = path.join(buildToolsDir, 'zipalign');
  const apksigner = path.join(buildToolsDir, 'apksigner');
  const alignedApk = '/tmp/apk-backup/ScienceCalcHub-Advance-aligned.apk';

  execFileSync(zipalign, ['-f', '-p', '4', advanceApk, alignedApk], { stdio: 'inherit' });
  execFileSync(
    apksigner,
    ['sign', '--ks', keystore, '--ks-key-alias', keyAlias, '--ks-pass', `pass:${ksPass}`, '--out', advanceApk, alignedApk],
    { stdio: 'inherit' },
  );
  execFileSync(apksigner, ['verify', '--print-certs', advanceApk], { stdio: 'inherit' });
} else {
  console.log('Advance APK signing skipped (set ScienceCalcHub-Advance.apk + RELEASE_KEYSTORE, RELEASE_KEYSTORE_PASSWORD, RELEASE_KEY_ALIAS to sign & verify).');
}
