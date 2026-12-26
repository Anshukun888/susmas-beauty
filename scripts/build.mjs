// Builds src/ into website/. Run: npm install, then npm run build
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { SITE, NAV } from '../src/site.mjs';
import home from '../src/pages/home.mjs';
import bridal from '../src/pages/bridal.mjs';
import academy from '../src/pages/academy.mjs';
import gallery from '../src/pages/gallery.mjs';
import about from '../src/pages/about.mjs';
import contact from '../src/pages/contact.mjs';
import notFound from '../src/pages/404.mjs';

const src=fileURLToPath(new URL('../src/',import.meta.url));
const out=fileURLToPath(new URL('../website/',import.meta.url));
const write=(file,text)=>fs.writeFileSync(out+file,text);

// pages
for(const {id,html} of [home,bridal,academy,gallery,about,contact,notFound])write(id+'.html',html);

// sitemap.xml and robots.txt, only when the domain is set in src/site.mjs
if(SITE){write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${NAV.map(([h])=>h).concat('').map(h=>`<url><loc>${SITE}/${h}</loc></url>`).join('')}</urlset>`);write('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)}

// Cloudflare settings
write('_headers',`/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n`);

// design and behaviour
fs.copyFileSync(src+'css/style.css',out+'assets/css/style.css');
const js=(name,extra)=>build({entryPoints:[src+'js/'+name],outfile:out+'assets/js/'+name,bundle:true,minify:true,format:'iife',target:'es2022',logLevel:'info',...extra});
await js('main.js');
await js('veil.js',{globalName:'SusmaVeil'});
console.log('Done. The website folder is updated.');
