// Ce script tourne automatiquement à chaque déploiement Vercel (voir "build" dans
// package.json). Il copie src/index.html vers dist/index.html en remplaçant
// __BUILD_VERSION__ par un identifiant unique (le SHA du commit si Vercel le fournit,
// sinon un timestamp). Ainsi le marqueur de version change à CHAQUE déploiement sans
// jamais avoir besoin d'y toucher à la main.
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'src', 'index.html');
const outDir = path.join(__dirname, 'dist');
const out = path.join(outDir, 'index.html');

const buildVersion = process.env.VERCEL_GIT_COMMIT_SHA || String(Date.now());

let html = fs.readFileSync(src, 'utf8');
html = html.split('__BUILD_VERSION__').join(buildVersion);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(out, html);

console.log('Build OK — version stampée :', buildVersion);
