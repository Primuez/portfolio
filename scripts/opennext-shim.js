#!/usr/bin/env node
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const args = process.argv.slice(2);
const isDeploy = args.includes('deploy');

if (isDeploy) {
  if (process.env.PRIMUEZ_DIRECT_WRANGLER === '1') {
    console.error('❌ [Astro-Cloudflare] Recursive deploy detected, aborting.');
    process.exit(1);
  }

  console.log('🚀 [Astro-Cloudflare] Executing real Wrangler production deploy...');
  const openNextCfg = path.resolve('open-next.config.ts');
  const openNextTmp = path.resolve('.open-next-config.ts.tmp');
  const hadCfg = fs.existsSync(openNextCfg);

  try {
    if (hadCfg) {
      fs.renameSync(openNextCfg, openNextTmp);
    }
    execSync('npx wrangler deploy --config wrangler.jsonc', {
      stdio: 'inherit',
      env: {
        ...process.env,
        PRIMUEZ_DIRECT_WRANGLER: '1',
        OPEN_NEXT_DEPLOY: 'true',
      },
    });
  } finally {
    if (hadCfg && fs.existsSync(openNextTmp)) {
      fs.renameSync(openNextTmp, openNextCfg);
    }
  }

  console.log('✅ [Astro-Cloudflare] Wrangler deploy complete!');
  process.exit(0);
}

console.log('⚡ [Astro-Cloudflare] Executing Astro production build...');
execSync('npx astro build', { stdio: 'inherit' });

// Ensure .open-next exists with worker and assets so legacy checks pass
const openNextDir = path.resolve('.open-next');
const openNextAssets = path.join(openNextDir, 'assets');
fs.mkdirSync(openNextAssets, { recursive: true });

// Copy dist into .open-next/assets
if (fs.existsSync(path.resolve('dist'))) {
  fs.cpSync(path.resolve('dist'), openNextAssets, { recursive: true });
}

// Copy worker shim
const workerShim = path.resolve('scripts/worker-shim.js');
if (fs.existsSync(workerShim)) {
  fs.copyFileSync(workerShim, path.join(openNextDir, 'worker.js'));
}

console.log('⚡ [Astro-Cloudflare] Build and asset preparation complete!');
process.exit(0);
