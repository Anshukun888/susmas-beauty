import { img } from '../components/image.mjs';
import { page } from '../components/layout.mjs';

export default page('404',"Page not found | Susma's","This page does not exist. Find bridal makeup, courses and booking at Susma's in Hetauda.",`<section class="ptop nf"><div class="wrap g"><div class="tx"><h1>This page isn’t here</h1><p class="lead">The link may be old. Everything else is still in its place.</p><div class="row"><a class="btn gold" href="index.html">Go to the home page</a><a class="btn line" href="gallery.html">See the gallery</a></div></div><div class="im">${img('red_down','A bride in red looking down')}</div></div></section>`);
