// Reads .env and generates gitignored js/env.js for static browser runtime
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const envPath = path.join(root, '.env');
const outPath = path.join(root, 'js', 'env.js');

if (!fs.existsSync(envPath)) {
  console.error('Missing .env file. Copy .env.example to .env first.');
  process.exit(1);
}

const vars = {};
for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (!m) continue;
  let val = m[2].trim();
  if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
    val = val.slice(1, -1);
  }
  vars[m[1]] = val;
}

const out = `// Auto-generated from .env — do not commit\nwindow.__ENV__ = ${JSON.stringify({
  SUPABASE_URL: vars.SUPABASE_URL || '',
  SUPABASE_ANON_KEY: vars.SUPABASE_ANON_KEY || ''
}, null, 2)};\n`;

fs.writeFileSync(outPath, out, 'utf8');
console.log('Generated js/env.js from .env');
