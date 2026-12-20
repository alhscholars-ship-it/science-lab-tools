import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'public', 'downloads', 'offline-pack');
fs.mkdirSync(outDir, { recursive: true });

const targetDirs = ['lab-reports', 'scientific-method', 'biology', 'formulas', 'templates'];
const guides = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'page.tsx') {
      const raw = fs.readFileSync(full, 'utf8');
      const rel = path.relative(path.join(root, 'src', 'app'), path.dirname(full)).replace(/\\/g, '/');
      const headingMatch = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || raw.match(/title:\s*['"`]([^'"`]+)['"`]/);
      const title = headingMatch ? headingMatch[1].replace(/<[^>]+>/g, '').trim() : rel.split('/').pop();
      const text = raw
        .replace(/\/\*[\s\S]*?\*\//g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[{}()[\];<>="']/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 1200);
      guides.push({
        route: '/' + rel,
        section: rel.split('/')[0] || 'guide',
        title,
        excerpt: text,
      });
    }
  }
}

for (const d of targetDirs) walk(path.join(root, 'src', 'app', d));

const solvers = {
  molarity: { title: 'Molarity (M = n / V)', unit: 'mol/L', fields: ['moles', 'volumeL'], formula: 'n / V' },
  density: { title: 'Density (ρ = m / V)', unit: 'kg/m³', fields: ['massKg', 'volumeM3'], formula: 'm / V' },
  force: { title: 'Force (F = m × a)', unit: 'N', fields: ['massKg', 'accelMs2'], formula: 'm * a' },
  ohmsLaw: { title: 'Ohm Law (V = I × R)', unit: 'V', fields: ['currentA', 'resistanceOhm'], formula: 'I * R' },
  kineticEnergy: { title: 'Kinetic Energy (KE = ½mv²)', unit: 'J', fields: ['massKg', 'velocityMs'], formula: '0.5 * m * v * v' },
};

const guidesPath = path.join(outDir, 'guides.json');
const solversPath = path.join(outDir, 'solvers.json');
fs.writeFileSync(guidesPath, JSON.stringify({ generatedAt: new Date().toISOString(), count: guides.length, guides }, null, 2));
fs.writeFileSync(solversPath, JSON.stringify({ generatedAt: new Date().toISOString(), solvers }, null, 2));
console.log(JSON.stringify({ guidesCount: guides.length, solversCount: Object.keys(solvers).length }, null, 2));
