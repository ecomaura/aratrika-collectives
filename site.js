/* ===== EDIT THESE ===== */
const WA_NUMBER = "919999999999"; // country code + number, no + or spaces
/* Artworks: add "img":"assets/art/file.jpg" once photos are ready */
const ART = [
 {t:"Sri Venkateswara on board",k:"tanjore",s:"",h:8,img:"assets/art/venkateswara-board.jpg"},
 {t:"Shiva in colour",k:"acrylic",s:"",h:350,img:"assets/art/shiva-colour.jpg"},
 {t:"Sri Venkateswara in teak frame",k:"tanjore",s:"",h:210,img:"assets/art/venkateswara-teak-frame.jpg"},
 {t:"Horse in blue and gold",k:"acrylic",s:"",h:195,img:"assets/art/horse-blue-gold.jpg"},
 {t:"Lily pond reflections",k:"acrylic",s:"",h:340,img:"assets/art/lily-pond.jpg"},
 {t:"Dancer in terracotta",k:"acrylic",s:"",h:225,img:"assets/art/dancer-terracotta.jpg"},
 {t:"Sri Venkateswara, framed",k:"tanjore",s:"",h:12,img:"assets/art/venkateswara-framed.jpg"}
];
const P={
 whatsapp:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
 gem:'<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6M2 9h20"/>',
 brush:'<path d="m9 12 8-8a2.8 2.8 0 1 1 4 4l-8 8"/><path d="M7 15c-1.7 0-3 1.3-3 3 0 1.3-2.5 1.5-2 2 1 1 2.5 2 4 2 2.2 0 4-1.8 4-4a3 3 0 0 0-3-3z"/>',
 ruler:'<path d="M21 15a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L3 9a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2"/>',
 truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11h3M15 18H9M19 18h2v-4l-3-5h-4"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
 frame:'<path d="M22 6H2M22 18H2M6 2v20M18 2v20"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.5 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/>'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
function yantra(cls=''){let s='';const c=(x)=>`pathLength="1"`;
 [44,35,26,17,9].forEach((r,i)=>{const y=52+(i%2?1:0)*1.5;s+=`<polygon ${c()} points="50,${y-r} ${50+r*.95},${y+r*.6} ${50-r*.95},${y+r*.6}"/>`});
 [40,31,22,13].forEach(r=>{s+=`<polygon ${c()} points="50,${52+r} ${50+r*.95},${52-r*.6} ${50-r*.95},${52-r*.6}"/>`});
 return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="Sri Yantra"><circle ${c()} cx="50" cy="50" r="48.5"/>${s}</svg>`}
const wa=(m)=>`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(m)}`;
const page=location.pathname.split('/').pop()||'index.html';
const links=[['index.html','Home'],['gallery.html','Gallery'],['process.html','Process'],['commissions.html','Commissions'],['courses.html','Courses'],['about.html','About'],['contact.html','Contact']];
document.querySelector('[data-header]').innerHTML=`<header><div class="wrap nav"><a class="brand" href="index.html">${yantra().replace('<svg','<svg style="fill:none;stroke:#b8782a;stroke-width:1"')}<span>Aratrika<small>COLLECTIVES</small></span></a>
<button class="menu" aria-label="Menu" aria-expanded="false">${ic('menu')}</button><ul>${links.map(l=>`<li><a href="${l[0]}" ${page==l[0]?'aria-current="page"':''}>${l[1]}</a></li>`).join('')}</ul></div></header>`;
const mb=document.querySelector('.menu'),ul=document.querySelector('.nav ul');
mb.onclick=()=>{mb.setAttribute('aria-expanded',ul.classList.toggle('on'))};
document.querySelector('[data-footer]').innerHTML=`<footer><div class="wrap"><div><img src="assets/logo.png" alt="Aratrika Collectives logo"><p style="margin-top:1rem;max-width:34ch">Sacred Strokes by Aarti. Tanjore paintings, contemporary acrylics and sculptural forms, made by hand.</p></div>
<nav>${links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('')}</nav><div><a href="${wa('Hello Aratrika Collectives')}" target="_blank" rel="noopener">${ic('whatsapp')} Chat on WhatsApp</a><p style="margin-top:1rem">&copy; 2026 Aratrika Collectives</p></div></div></footer>
<div class="wa"><div class="wa-panel" id="wap" hidden role="dialog" aria-label="WhatsApp chat"><header><b>Aratrika Collectives</b><span>Usually replies within a few hours</span></header><div class="wa-body"><p>Namaste. What can we help you with?</p>
${['I would like to enquire about a painting','I want to commission a custom piece','Please share sizes and shipping details'].map(t=>`<button class="o" data-m="${t}">${t}</button>`).join('')}</div>
<div class="wa-send"><input id="wai" placeholder="Type your message" aria-label="Your message"><button aria-label="Send on WhatsApp" id="was">${ic('send')}</button></div></div>
<button id="wab" aria-label="Chat on WhatsApp" aria-expanded="false" aria-controls="wap">${ic('whatsapp')}</button></div>`;
const wp=document.getElementById('wap'),wb=document.getElementById('wab');
const tog=(o)=>{wp.hidden=!o;wb.setAttribute('aria-expanded',o)};
wb.onclick=()=>tog(wp.hidden);
document.addEventListener('keydown',e=>{if(e.key==='Escape')tog(false)});
wp.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>window.open(wa(b.dataset.m),'_blank'));
const send=()=>{const v=document.getElementById('wai').value.trim();window.open(wa(v||'Hello Aratrika Collectives'),'_blank')};
document.getElementById('was').onclick=send;document.getElementById('wai').onkeydown=e=>{if(e.key==='Enter')send()};
function fig(a){return `<figure data-k="${a.k}"><div class="arch" style="--h:${a.h}">${a.img?`<img src="${a.img}" alt="${a.t}" loading="lazy">`:`<div>${yantra()}<span>Photograph coming soon</span></div>`}</div>
<figcaption>${a.t}<small>${a.k=='tanjore'?'Tanjore with gold leaf':'Acrylic on canvas'}${a.s?', '+a.s:''}</small></figcaption><button class="q" data-t="${a.t}">${ic('whatsapp')} Enquire</button></figure>`}
document.querySelectorAll('[data-art]').forEach(el=>{const n=+el.dataset.art||ART.length;el.innerHTML=ART.filter(a=>!el.dataset.kind||a.k==el.dataset.kind).slice(0,n).map(fig).join('')});
document.addEventListener('click',e=>{const q=e.target.closest('.q');if(q)window.open(wa(`Hello, I would like to know more about "${q.dataset.t}".`),'_blank')});
const ef=document.getElementById('ef');if(ef)ef.onsubmit=e=>{e.preventDefault();const d=new FormData(ef);window.open(wa(`Hello, I am ${d.get('n')}.\nMy inquiry is about: ${d.get('w')}.\n${d.get('m')||''}`),'_blank')};
const cf=document.getElementById('cf');if(cf)cf.onsubmit=e=>{e.preventDefault();const d=new FormData(cf);
 window.open(wa(`Hello, I am ${d.get('n')}.\nI am interested in: ${d.get('w')}.\nApprox. size: ${d.get('s')||'not decided'}.\n${d.get('m')||''}`),'_blank')};

document.querySelectorAll('[data-icon]').forEach(e=>e.outerHTML=ic(e.dataset.icon));
document.querySelectorAll('[data-yantra]').forEach(e=>e.outerHTML=yantra(e.dataset.yantra));
document.querySelectorAll('[data-wa]').forEach(e=>{e.href=wa(e.dataset.wa);e.target='_blank';e.rel='noopener'});
