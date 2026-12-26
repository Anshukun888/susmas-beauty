import { photos } from '../data/gallery.mjs';
import { img } from '../components/image.mjs';
import { book } from '../components/book-button.mjs';
import { cta } from '../components/cta.mjs';
import { page } from '../components/layout.mjs';

export default page('gallery',"Bridal & Makeup Gallery | Susma's, Hetauda","Photos of brides, receptions, mehendi looks and academy students from Susma's Makeup Studio in Hetauda.",`
<section class="ptop"><div class="wrap tx"><h1>Gallery of brides and students</h1><p class="lead">Real clients and real classes, photographed in the studio.</p></div></section>
<section class="sec" style="padding-top:64px"><div class="wrap"><div class="filters" role="group" aria-label="Filter photos">${[['all','All photos'],['bridal','Brides'],['reception','Engagement and reception'],['mehendi','Mehendi'],['academy','Academy']].map(([k,t],i)=>`<button data-k="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="wall">${photos.map(([i,k,a],n)=>`<button data-k="${k}">${img(i,a,{s:'(max-width:820px) 45vw,24vw',x:`data-f="assets/img/${i}.webp"`})}</button>`).join('')}</div></div></section>
${cta('Want a look like this?',book('Book your makeup','','gold'))}`);
