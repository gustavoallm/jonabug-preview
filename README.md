# jonabug-site (protótipo)

Protótipo da parte pública do site da jonabug: estética old-web/fanzine, só leitura, sem painel.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/ (estático, sobe em qualquer host: Cloudflare Pages, Netlify, Neocities)
```

## Como o conteúdo está organizado

- `src/data/site.json`: seções da home (ordem, tipo e título), avisos do letreiro, shows, música, galeria, sobre e links. No V1 este arquivo vira o que o painel (Sveltia CMS) edita.
- `src/posts/*.md`: posts do blog, com o campo `section` (diário de turnê, lançamentos...) que vira as abas de filtro.
- `src/components/sections/`: um componente por tipo de seção. Criar um tipo novo = um componente novo + registrar em `src/pages/index.astro`.
- Skins (`três tigres`, `torpor`, `xerox`) são variáveis CSS em `src/styles/global.css`, trocadas pelo rodapé.

## Painel (Sveltia CMS)

- **`/admin/index.html`**: painel de verdade. Local: `npm run dev`, abrir no Chrome/Edge, "Trabalhar com Repositório Local" e escolher esta pasta. As alterações gravam direto nos arquivos e o site recarrega na hora. Configuração em `public/admin/config.yml`.
- **`/demo/index.html`**: painel de demonstração (backend `test-repo`). Tudo fica só no navegador de quem testa, nada vai para o site. Gerado por `scripts/demo-seed.mjs` (roda sozinho no `predev`/`prebuild`).
- Tipos de seção: novidades, shows, música, galeria, sobre, texto livre, links. Um tipo novo = um componente em `src/components/sections/` + registro em `src/pages/index.astro` + um bloco em `types` no `config.yml`.

## Fora do protótipo (V1)

Repositório no GitHub + deploy no Cloudflare Pages, login do painel em produção (OAuth do GitHub), otimização das fotos enviadas, contador de visitas real, domínio próprio.

As fotos em `public/img/` foram recortadas de um print do Instagram da banda, só para a demonstração.
