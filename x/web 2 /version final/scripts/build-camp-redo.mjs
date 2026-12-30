import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(projectRoot, '../../..');
const outDir = path.join(repoRoot, 'web', 'public', 'campredo');
const oldOutDir = path.join(repoRoot, 'web', 'public', 'camp-redo');
const BASE = '/campredo';

console.log(`Building Camp Redó into ${outDir} (base=${BASE})...`);

fs.rmSync(oldOutDir, { recursive: true, force: true });
fs.rmSync(outDir, { recursive: true, force: true });

execSync('npx astro build', {
  cwd: projectRoot,
  stdio: 'inherit',
  env: {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: '1',
    ASTRO_BASE: BASE,
    ASTRO_OUT_DIR: outDir,
  },
});

// Remove root-only files inside subpath
for (const f of ['_headers', 'robots.txt']) {
  const target = path.join(outDir, f);
  if (fs.existsSync(target)) fs.rmSync(target);
}

// Rewrite manifest.webmanifest
const manifestPath = path.join(outDir, 'manifest.webmanifest');
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  manifest.start_url = `${BASE}/`;
  manifest.scope = `${BASE}/`;
  if (Array.isArray(manifest.icons)) {
    manifest.icons = manifest.icons.map((icon) => ({
      ...icon,
      src: icon.src.startsWith('/') && !icon.src.startsWith(`${BASE}/`) ? `${BASE}${icon.src}` : icon.src,
    }));
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
}

// Prefix root-relative URLs inside generated HTML, JS, CSS
const prefixPath = (p) => {
  if (!p.startsWith('/') || p.startsWith('//') || p === BASE || p.startsWith(`${BASE}/`) || p.startsWith(`${BASE}#`)) {
    return p;
  }
  return p === '/' ? `${BASE}/` : `${BASE}${p}`;
};

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      // Attributes: href="...", src="...", content="/...", data-thumb-src="...", data-full-src="...", fallbackHref="..."
      html = html.replace(
        /\b(href|src|data-thumb-src|data-full-src)="(\/[^"]*)"/g,
        (_, attr, val) => `${attr}="${prefixPath(val)}"`
      );
      html = html.replace(
        /\bcontent="(\/(?:og-shareicon\.png|favicon[^"]*|icon-[^"]*))"/g,
        (_, val) => `content="${prefixPath(val)}"`
      );
      html = html.replace(
        /\bsrcset="(\/[^"]*)"/g,
        (_, val) => `srcset="${prefixPath(val)}"`
      );
      // Meta refresh redirect
      html = html.replace(
        /url=(\/[^"'>\s]+)/g,
        (_, val) => `url=${prefixPath(val)}`
      );
      fs.writeFileSync(full, html, 'utf8');
    } else if (entry.name.endsWith('.js')) {
      let js = fs.readFileSync(full, 'utf8');
      // Prefix local routes/assets inside i18n strings and bundled scripts
      js = js.replace(
        /(["'`])(\/(?:privacidad|terminos|cookies|reservar|precios|trabajos|app|images\/|logos\/)[^"'`]*)\1/g,
        (_, q, val) => `${q}${prefixPath(val)}${q}`
      );
      fs.writeFileSync(full, js, 'utf8');
    }
  }
}

walk(outDir);
console.log('✓ Camp Redó built and all /camp-redo paths rewritten cleanly.');
