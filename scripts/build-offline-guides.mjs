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
      const h1 = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      const metaTitle = raw.match(/title:\s*['"`]([^'"`]+)['"`]/);
      const metaDesc = raw.match(/description:\s*['"`]([^'"`]+)['"`]/);
      const title = (h1 ? h1[1] : metaTitle ? metaTitle[1] : rel.split('/').pop() || 'Guide')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const summary = metaDesc ? metaDesc[1].replace(/\s+/g, ' ').trim() : '';
      const body = raw
        .replace(/\/\*[\s\S]*?\*\//g, ' ')
        .replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?/g, ' ')
        .replace(/export\s+(const|async\s+function|function)\s+[^{]+{/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[{}()[\];<>="'`]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 3200);
      guides.push({
        route: '/' + rel,
        section: rel.split('/')[0] || 'guide',
        title,
        summary,
        excerpt: body,
      });
    }
  }
}

for (const d of targetDirs) walk(path.join(root, 'src', 'app', d));

const solvers = [
  { id: 'molarity', name: 'Molarity (M = n / V)', unit: 'mol/L', aLabel: 'Moles (n)', bLabel: 'Volume (L)', aDef: '0.5', bDef: '0.25', op: 'div' },
  { id: 'molality', name: 'Molality (m = n / kg)', unit: 'mol/kg', aLabel: 'Moles (n)', bLabel: 'Solvent (kg)', aDef: '1.0', bDef: '0.5', op: 'div' },
  { id: 'dilution_c2', name: 'Dilution V2 (C1×V1 / C2)', unit: 'L', aLabel: 'C1 × V1', bLabel: 'C2 (Final M)', aDef: '2.0', bDef: '0.5', op: 'div' },
  { id: 'density', name: 'Density (ρ = m / V)', unit: 'kg/m³', aLabel: 'Mass (kg)', bLabel: 'Volume (m³)', aDef: '1000', bDef: '1', op: 'div' },
  { id: 'force', name: 'Force (F = m × a)', unit: 'N', aLabel: 'Mass (kg)', bLabel: 'Accel (m/s²)', aDef: '10', bDef: '9.81', op: 'mul' },
  { id: 'accel', name: 'Acceleration (a = F / m)', unit: 'm/s²', aLabel: 'Force (N)', bLabel: 'Mass (kg)', aDef: '50', bDef: '10', op: 'div' },
  { id: 'ke', name: 'Kinetic Energy (½mv²)', unit: 'J', aLabel: 'Mass (kg)', bLabel: 'Velocity (m/s)', aDef: '2', bDef: '5', op: 'ke' },
  { id: 'pe', name: 'Potential Energy (mgh)', unit: 'J', aLabel: 'm × g', bLabel: 'Height (m)', aDef: '98.1', bDef: '10', op: 'mul' },
  { id: 'ohms', name: 'Ohm Voltage (V = I × R)', unit: 'V', aLabel: 'Current (A)', bLabel: 'Resistance (Ω)', aDef: '2', bDef: '12', op: 'mul' },
  { id: 'power_dc', name: 'DC Power (P = V × I)', unit: 'W', aLabel: 'Voltage (V)', bLabel: 'Current (A)', aDef: '12', bDef: '2', op: 'mul' },
  { id: 'wavelength', name: 'Wavelength (λ = c / f)', unit: 'm', aLabel: 'Wave Speed (m/s)', bLabel: 'Frequency (Hz)', aDef: '300000000', bDef: '100000000', op: 'div' },
  { id: 'ph', name: 'pH from [H⁺] (-log10)', unit: 'pH', aLabel: '[H⁺] (mol/L)', bLabel: 'Unused (1)', aDef: '0.001', bDef: '1', op: 'ph' },
];

fs.writeFileSync(path.join(outDir, 'guides.json'), JSON.stringify({ generatedAt: new Date().toISOString(), count: guides.length, guides }, null, 2));
fs.writeFileSync(path.join(outDir, 'solvers.json'), JSON.stringify({ generatedAt: new Date().toISOString(), count: solvers.length, solvers }, null, 2));
console.log(JSON.stringify({ guidesCount: guides.length, solversCount: solvers.length }, null, 2));
