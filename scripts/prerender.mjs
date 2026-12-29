// Prerender: inject the server-rendered App HTML into dist/index.html so
// crawlers and no-JS visitors get the full page content as real HTML.
// The client bundle still boots with createRoot and replaces it in-browser.
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrEntry = path.join(root, 'dist-server', 'entry-server.js');
const distIndex = path.join(root, 'dist', 'index.html');

const {render} = await import(ssrEntry);
const appHtml = render();

const html = fs.readFileSync(distIndex, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) {
  throw new Error('prerender: <div id="root"></div> not found in dist/index.html');
}
const out = html.replace(marker, `<div id="root">${appHtml}</div>`);
fs.writeFileSync(distIndex, out);
console.log(`prerender: injected ${appHtml.length} chars of static HTML into dist/index.html`);
