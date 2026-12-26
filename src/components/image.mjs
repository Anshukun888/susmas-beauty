// Photo tag. Every photo needs its width and height in data/image-sizes.json.
import fs from 'node:fs';

const dim=JSON.parse(fs.readFileSync(new URL('../data/image-sizes.json',import.meta.url)));
export const img=(n,alt,{s=0,eager=0,cls='',x=''}={})=>{const[w,h]=dim[n];return`<img src="assets/img/${n}${s?'-s':''}.webp" ${s?`srcset="assets/img/${n}-s.webp ${Math.round(w*.55)}w, assets/img/${n}.webp ${w}w" sizes="${s}"`:''} width="${w}" height="${h}" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async"${cls?` class="${cls}"`:''} ${x}>`};
