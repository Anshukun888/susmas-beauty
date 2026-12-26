import { GOOGLE_REVIEWS } from '../site.mjs';
import { img } from '../components/image.mjs';
import { book } from '../components/book-button.mjs';
import { reviews } from '../components/reviews.mjs';
import { cta } from '../components/cta.mjs';
import { page } from '../components/layout.mjs';

export default page('about',"About Susma Rana Magar | Makeup Artist in Hetauda","Susma Rana Magar is the founder of Susma's Beauty Academy & Makeup Studio in Hetauda. Makeup artist, trainer and mentor.",`
<section class="ptop"><div class="wrap g"><div class="tx"><h1>Susma Rana Magar, makeup artist and teacher</h1><p class="lead">Susma is the founder of Susma’s Beauty Academy & Makeup Studio. She is an internationally certified makeup artist, and she trains the next ones herself.</p></div><div class="im">${img('susma_portrait','Portrait of Susma Rana Magar in a sea green dress',{eager:1})}</div></div></section>
<section class="nums"><div class="wrap"><a href="${GOOGLE_REVIEWS}" target="_blank" rel="noopener"><b data-g="rating">4.9</b><span>stars on Google, from <span data-g="count">313</span> reviews</span></a><a href="https://www.tiktok.com/@susmasmakeupstudio" target="_blank" rel="noopener"><b>172.5K</b><span>followers on TikTok</span></a><div><b>15</b><span>years of the academy, celebrated in 2082 BS</span></div><a href="https://www.facebook.com/htdnepal/" target="_blank" rel="noopener"><b>47K</b><span>followers on Facebook</span></a></div></section>
<section class="sec"><div class="wrap duo"><div class="dt"><h2>She sets the veil herself</h2><p class="lead">Susma still works on brides with her own hands. Here she lowers the veil over a finished bride, then opens it.</p><a class="more" href="gallery.html#bridal">See more brides</a></div><div class="ph d1">${img('veil1','Susma lowers a red veil over a bride',{s:'(max-width:820px) 90vw,30vw'})}</div><div class="ph d2" data-depth=".35">${img('veil2','Susma opens the veil around the finished bride',{s:'(max-width:820px) 90vw,30vw'})}</div></div></section>
<section class="dark sec say"><div class="wrap"><p>“Your trust is our responsibility, and your success is our greatest achievement.”</p><div class="figs"><span>From Susma’s message to her students</span></div></div></section>
<section class="green sec"><div class="wrap split"><div class="ph" style="aspect-ratio:.68" data-depth=".4">${img('withsusma','Susma standing beside a bride she has just finished')}</div><div style="align-self:center"><h2>In the studio</h2><p class="lead" style="margin:24px 0 72px">Weddings, engagements, mehendi and parties. Susma and her team get everyone ready here.</p><h2>In the classroom</h2><p class="lead" style="margin:24px 0 32px">The same room fills with students. They learn makeup, hair, nails, lashes and mehendi, and leave with a certificate.</p><a class="btn gold" href="academy.html">See the courses</a></div></div></section>
<section class="grad">${img('grad','Susma and her team in sage green sarees with graduates of the academy',{cls:'big'})}</section>
${reviews}
${cta('Come and meet us',book('Book a visit','Studio visit','gold'))}`);
