import { courses } from '../data/courses.mjs';
import { img } from '../components/image.mjs';
import { book } from '../components/book-button.mjs';
import { faq } from '../components/faq.mjs';
import { cta } from '../components/cta.mjs';
import { li } from '../components/price-list.mjs';
import { page } from '../components/layout.mjs';

export default page('academy',"Beautician & Makeup Courses in Hetauda | Susma's Beauty Academy","CTEVT-affiliated beautician diploma, master makeup, nail art, eyelash and mehendi courses in Hetauda with Susma Rana Magar.",`
<section class="ptop"><div class="wrap g"><div class="tx"><h1>Beauty courses in Hetauda</h1><p class="lead">Learn makeup, hair, nails and lashes from Susma and her team. The academy is affiliated to CTEVT.</p><div class="row">${book('Ask for a seat','Diploma in Beautician','gold')}<a class="btn line" href="#courses">See the courses</a></div></div><div class="im">${img('class1','Susma teaching a class of students in the studio',{eager:1})}</div></div></section>
<section class="sec" id="courses"><div class="wrap split rev"><div><h2 style="margin-bottom:40px">Courses</h2>${li(courses)}</div><div class="stick ph" style="aspect-ratio:.72">${img('creative','A creative butterfly eye look made by a student')}</div></div></section>
<section class="grad"><div class="wrap" style="padding-top:clamp(72px,9vw,140px);padding-bottom:56px"><h2>Our graduates</h2></div>${img('grad','Graduates of the academy holding certificates and trophies',{cls:'big'})}</section>
<section class="green sec"><div class="wrap split"><div><h2>You learn with your hands</h2><p class="lead" style="margin:24px 0 32px">In May 2024 our students passed the CTEVT Beautician Level 1 test.</p>${book('Join the next batch','Diploma in Beautician','gold')}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:20px"><div class="ph" style="aspect-ratio:.7" data-depth=".5">${img('lash','A trainer applies eyelash extensions under a lamp')}</div><div class="ph" style="aspect-ratio:.7;margin-top:90px" data-depth="1.1">${img('class2','Students film a nail class while the teacher works')}</div></div></div></section>
${faq('Before you join',[['How long is the diploma?','The Diploma in Beautician takes 6 months.'],['Do I get a certificate?','Yes. Students leave with a certificate, and the academy is affiliated to CTEVT.'],['Can I learn only makeup or only nails?','Yes. Makeup, nail art, eyelash extension, mehendi and hair are separate courses. There is also a special class built around what you want to learn.'],['When does the next class start, and what does it cost?','Send a message on WhatsApp with the course you want, and Susma will tell you the start date and the fee.']])}
${cta('Start with one message',book('Ask for a seat','Diploma in Beautician','gold'))}`);
