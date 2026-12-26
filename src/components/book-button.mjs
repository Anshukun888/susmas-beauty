export const book=(t='Book your makeup',f='',c='')=>`<a class="btn ${c}" href="contact.html${f?'?for='+encodeURIComponent(f):''}#book">${t}</a>`;
