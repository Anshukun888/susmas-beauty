import { icons } from './icons.mjs';

export const faq=(h,a)=>`<section class="faq sec"><div class="wrap split"><div class="stick"><h2>${h}</h2><p class="lead" style="margin:22px 0 30px">Something else on your mind? Send Susma a message.</p><a class="btn" data-wa="Hello Susma, I have a question.">${icons.wa}Ask on WhatsApp</a></div><div class="qs">${a.map(([q,x],i)=>`<details name="q"${i?'':' open'}><summary><h3>${q}</h3><i aria-hidden="true"></i></summary><div><p>${x}</p></div></details>`).join('')}</div></div></section>`;
