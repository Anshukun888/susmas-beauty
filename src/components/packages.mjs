import { img } from './image.mjs';

export const packs=`<div class="packs">${[['Diamond','red_studio','A bride in a red and gold saree with a gold necklace'],['Gold','red_smile','A smiling bride in a red saree with gold embroidery'],['Silver','red_down','A bride in red looking down, flowers in her hair']].map(([t,i,a])=>`<a class="pack" href="contact.html?for=${t}%20bridal%20package#book">${img(i,a,{s:'(max-width:820px) 90vw,30vw'})}<div><h3>${t}</h3><span data-price="${t.toLowerCase()}">Ask price</span></div></a>`).join('')}</div>`;
