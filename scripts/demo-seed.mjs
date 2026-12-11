// Gera o painel de demonstração (/demo/): mesmo config do /admin, mas com o backend "test-repo",
// que guarda tudo no navegador de quem testa. Os arquivos iniciais são copiados para public/seed/.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const sources = ['src/data/site.json', 'src/posts', 'public/img'];
const seedDir = 'public/seed';

const walk = (path) => (statSync(path).isDirectory() ? readdirSync(path).flatMap((f) => walk(join(path, f))) : [path]);
const files = sources.flatMap(walk).map((f) => relative('.', f).split('\\').join('/'));

rmSync(seedDir, { recursive: true, force: true });
for (const file of files) {
  mkdirSync(join(seedDir, file, '..'), { recursive: true });
  cpSync(file, join(seedDir, file));
}
writeFileSync(join(seedDir, 'manifest.json'), JSON.stringify({ files }, null, 2));

const config = readFileSync('public/admin/config.yml', 'utf8').replace(/backend:\r?\n(  .*\r?\n)+/, 'backend:\n  name: test-repo\n');
mkdirSync('public/demo', { recursive: true });
writeFileSync('public/demo/config.yml', config);
writeFileSync(
  'public/demo/index.html',
  `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex" />
    <title>painel (demonstração) · jonabug</title>
    <link href="/demo/config.yml" type="application/yaml" rel="cms-config-url" />
    <link rel="cms-seed-url" href="/seed/manifest.json" />
  </head>
  <body>
    <script src="https://unpkg.com/@sveltia/cms/dist/sveltia-cms.js"></script>
  </body>
</html>
`,
);
console.log(`demo seed: ${files.length} arquivos`);
