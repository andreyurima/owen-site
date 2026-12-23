# Aprovações (Sim / Ajuste)

One Cloudflare Worker + D1 database for every client page. Each client has its own id and private codes.
Nothing here is published by merging; publishing is a manual step that needs André's yes.

Test: `node --test tools/aprovacoes/test.mjs` · Try locally: `node tools/aprovacoes/local.mjs`

## Publish (once)
1. `npx wrangler d1 create owen-aprovacoes` and put the id in `wrangler.toml`.
2. `npx wrangler d1 execute owen-aprovacoes --remote --file schema.sql`
3. Create one long random code per person, then `npx wrangler secret put KEYS` with
   `{"instatotem":{"<sha256 of code>":"Gustavo","<sha256 of code>":"André"}}`
4. `npx wrangler deploy`, then put the Worker address in `instatotemaqa/config.js`.

Private link: `https://andreyurima.github.io/owen-site/instatotemaqa/#aprovar&k=CODE`

## Add a client
Add its id and code hashes to `KEYS`; copy `app.js`, `config.js` and a `data.js` with that client's own content.
To cancel a link, remove its hash from `KEYS`.
