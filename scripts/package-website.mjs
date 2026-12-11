import { execSync } from 'node:child_process';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';

// Packages the website source (no node_modules, no secrets, no build output)
// into dist/easyitsetup-website.zip using the system tar (base64+gzip fallback
// is not needed; tar is available on this environment).

const OUT = 'dist/easyitsetup-website.zip';
const STAGING = 'dist/site-package/easyitsetup-website';

mkdirSync('dist/site-package', { recursive: true });

// Build a clean source tree copy
execSync(`rm -rf ${STAGING} && mkdir -p ${STAGING}`);
execSync(
  `cp -r index.html package.json package-lock.json vite.config.ts tailwind.config.js postcss.config.js tsconfig.json tsconfig.app.json tsconfig.node.json eslint.config.js src public ${STAGING}/`
);
execSync(`cp .gitignore ${STAGING}/ 2>/dev/null || true`);

// Redact anything secret-shaped before packaging
for (const f of ['src/lib/supabase.ts']) {
  const p = `${STAGING}/${f}`;
  if (existsSync(p)) {
    const c = readFileSync(p, 'utf8');
    if (/sk-|key-|secret|password/i.test(c)) {
      console.warn(`WARNING: possible secret material in ${f}; file redacted from package.`);
      writeFileSync(p, '// redacted\n');
    }
  }
}

// Create the archive: zip if available, otherwise a tar.gz
let archive = OUT;
try {
  execSync(`cd dist/site-package && zip -qr easyitsetup-website.zip easyitsetup-website`);
} catch {
  archive = 'dist/easyitsetup-website.tar.gz';
  execSync(`cd dist/site-package && tar -czf easyitsetup-website.tar.gz easyitsetup-website`);
}

console.log(`PACKAGED:${archive}`);
