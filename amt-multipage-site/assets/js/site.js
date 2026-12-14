/* Al-Madina Timbers – shared site script (all pages) */
(function(){
'use strict';
var $=function(s){return document.querySelectorAll(s)},PAGE=document.body.getAttribute('data-page')||'';
var WAN='918608700444',MAIL='almadinatimberstrichy@gmail.com',C=['Burma','Colombia','Nigeria','Brazil','Benin','Sudan','Ghana'];
var MB=matchMedia('(max-width:900px),(pointer:coarse)').matches;
var rv=function(){};

/* mobile menu */
var mb=document.getElementById('mb'),nv=document.getElementById('nv');
if(mb&&nv){mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false')})}

/* toast + copy */
function toast(m){var t=document.getElementById('tt');if(!t){t=document.createElement('div');t.id='tt';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(function(){t.style.display='none'},3500)}
function copyText(v){try{navigator.clipboard.writeText(v).then(function(){toast('Copied: '+v)},function(){toast(v)})}catch(x){toast(v)}}
document.addEventListener('click',function(e){var c=e.target.closest('[data-copy]');if(c){e.preventDefault();copyText(c.getAttribute('data-copy'))}});

/* timber origins selector */
$('[data-or]').forEach(function(box){var p=box.parentNode.querySelector('.pn');if(!p)return;
C.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.textContent=c;
b.addEventListener('click',function(){box.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
p.innerHTML='<h3>'+c+'</h3><p>We source quality imported timber from '+c+'. Enquire for available varieties and sizes.</p><a class="b" href="https://wa.me/'+WAN+'?text='+encodeURIComponent('Hello AL-MADINA TIMBERS, I am interested in timber from '+c+'. Please share the details.')+'" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>'});
box.appendChild(b);if(!i)b.click()})});

/* lightbox */
var lb=document.getElementById('lb');
function openLb(im){if(!lb)return;var t=lb.querySelector('img');t.src=im.currentSrc||im.src;t.alt=im.alt;lb.classList.add('on')}
if(lb){lb.addEventListener('click',function(){lb.classList.remove('on')});document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}
$('.gal img').forEach(function(i){i.addEventListener('click',function(){openLb(i)})});
document.addEventListener('click',function(e){var im=e.target.closest('img[data-lb]');if(im)openLb(im)});

/* gallery filter */
$('.fl button').forEach(function(b){b.addEventListener('click',function(){$('.fl button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
$('.gal img,.gal video').forEach(function(i){i.style.display=(b.dataset.f==='all'||i.dataset.c===b.dataset.f)?'':'none'})})});
var gio=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)x.target.classList.add('in')})},{threshold:.1});
$('.gal img').forEach(function(i){gio.observe(i)});

/* lazy video: attach file only when near the viewport, play only while visible */
var vio=new IntersectionObserver(function(en){en.forEach(function(x){var v=x.target;
if(x.isIntersecting){if(!v.getAttribute('src')&&v.dataset.v){v.src=v.dataset.v;v.load()}
if(v.hasAttribute('autoplay')||v.closest('.gal')){v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){})}}
else if(v.getAttribute('src')&&(v.hasAttribute('autoplay')||v.closest('.gal'))){v.pause()}})},{rootMargin:'200px',threshold:.01});
$('video[data-v]').forEach(function(v){vio.observe(v)});

/* animation helpers */
$('.mt').forEach(function(t){var b=t.innerHTML;t.innerHTML=b+b;t.innerHTML+=t.innerHTML});
$('.g2>img,.g2>video').forEach(function(m){if(m.closest('.vid'))return;var w=document.createElement('div');w.className='pw';m.replaceWith(w);w.appendChild(m);m.dataset.px='.1';m.dataset.sc='1.25'});
$('.hero .fb').forEach(function(m){m.dataset.px='.18';m.dataset.sc='1.4'});
$('.hero .hc').forEach(function(m){m.dataset.px='.2';m.dataset.sc='1'});
$('.cat img').forEach(function(m){m.dataset.px='.07';m.dataset.sc='1.22'});
$('.ch>img').forEach(function(m){m.dataset.px='.1';m.dataset.sc='1.2'});

function px(){if(MB)return;var vh=innerHeight;$('[data-px]').forEach(function(el){var p=el.parentNode.getBoundingClientRect();if(p.bottom<0||p.top>vh||!p.height)return;el.style.transform='translate3d(0,'+(-(p.top+p.height/2-vh/2)*el.dataset.px)+'px,0) scale('+el.dataset.sc+')'})}
var SEC=['timbers','plywoods','doors','hardwares','origins'];
function act(){if(PAGE!=='products')return;var cur=SEC[0];SEC.forEach(function(k){var e=document.getElementById('s-'+k);if(e&&e.getBoundingClientRect().top<190)cur=k});$('.ptab a').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-sec')===cur)})}
var pt=0;addEventListener('scroll',function(){if(!pt){pt=1;requestAnimationFrame(function(){px();rv();act();pt=0})}},{passive:true});
addEventListener('resize',function(){px();rv()});

/* text + image reveal */
(function(){
function split(el){var n=0;el.setAttribute('aria-label',el.textContent.trim());(function walk(nd){Array.prototype.slice.call(nd.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t))f.appendChild(document.createTextNode(' '));else{var w=document.createElement('span'),i=document.createElement('i');w.className='w';w.setAttribute('aria-hidden','true');i.textContent=t;i.style.setProperty('--i',n++);w.appendChild(i);f.appendChild(w)}});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})})(el)}
var items=[];
rv=function(){var vh=innerHeight;for(var i=items.length;i--;){var el=items[i],r=el.getBoundingClientRect();if(r.height&&r.top<vh*.92&&r.bottom>0){el.classList.add('in');items.splice(i,1);(function(e){setTimeout(function(){e.classList.add('done')},1800)})(el)}}};
$('h1,h2').forEach(function(el){split(el);items.push(el)});
var ci=0;$('.pw,.cat,.pf,.vs img,.loc img,.gal img,.gal video').forEach(function(el){el.classList.add('ir','hw');if(el.matches('.cat'))el.style.setProperty('--d',(ci++*.18)+'s');items.push(el)});
$('section p,.hero p,.k,.stats,.why>div,.loc>div,.tl,.pn,.cc>div').forEach(function(el){el.classList.add('fu');items.push(el)});
var c=0,iv=setInterval(function(){rv();if(++c>24)clearInterval(iv)},500);addEventListener('load',rv);
})();

/* custom cursor (mouse devices only) */
if(matchMedia('(pointer:fine)').matches){var d=document.createElement('div'),r=document.createElement('div');d.id='cd';r.id='cr';d.setAttribute('aria-hidden','true');r.setAttribute('aria-hidden','true');document.body.appendChild(d);document.body.appendChild(r);var x=0,y=0,rx=0,ry=0;
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;d.style.opacity=r.style.opacity=1;d.style.transform='translate('+x+'px,'+y+'px)';r.classList.toggle('h',!!e.target.closest('a,button,video,.gal img,.cat,.ba,.pf'));var s=e.target.closest('.dk');if(s){var b=s.getBoundingClientRect();s.style.setProperty('--mx',(x-b.left)+'px');s.style.setProperty('--my',(y-b.top)+'px')}});
document.addEventListener('mouseleave',function(){d.style.opacity=r.style.opacity=0});
(function l(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;r.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(l)})()}

/* contact page enquiry form */
var es=document.getElementById('es');
if(es){var ee=document.getElementById('ee');
function msg(){var n=document.getElementById('en').value.trim(),t=document.getElementById('et').value,m=document.getElementById('em').value.trim();return 'Hello AL-MADINA TIMBERS, '+(n?'my name is '+n+'. ':'')+'I am interested in: '+t+'.'+(m?' Details: '+m:'')}
es.addEventListener('click',function(){es.href='https://wa.me/'+WAN+'?text='+encodeURIComponent(msg())});
if(ee)ee.addEventListener('click',function(){ee.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Enquiry for AL-MADINA TIMBERS')+'&body='+encodeURIComponent(msg())})}

/* before / after slider (home) */
(function(){var b=document.getElementById('ba');if(!b)return;var f=b.querySelector('.bf'),hd=b.querySelector('.bh'),p=50,drag=false,stop=false;
function set(v){p=Math.max(0,Math.min(100,v));f.style.clipPath='inset(0 '+(100-p)+'% 0 0)';hd.style.left=p+'%';hd.setAttribute('aria-valuenow',Math.round(p))}
function pos(e){var r=b.getBoundingClientRect();if(r.width)set((e.clientX-r.left)/r.width*100)}
b.addEventListener('pointerdown',function(e){drag=true;stop=true;try{b.setPointerCapture(e.pointerId)}catch(x){}pos(e)});
b.addEventListener('pointermove',function(e){if(drag)pos(e)});
['pointerup','pointercancel','lostpointercapture'].forEach(function(t){b.addEventListener(t,function(){drag=false})});
hd.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){stop=true;set(p-5)}if(e.key==='ArrowRight'){stop=true;set(p+5)}});
var io2=new IntersectionObserver(function(en){if(en[0].isIntersecting){io2.disconnect();var t0=performance.now();(function s(t){if(stop)return;var x=(t-t0)/2600;if(x>=1){set(50);return}set(50+24*Math.sin(x*2*Math.PI));requestAnimationFrame(s)})(t0)}},{threshold:.5});io2.observe(b)})();

/* hero butterfly (home) */
try{(function(){var hc=document.querySelector('.hero .hc');if(!hc)return;var h1=hc.querySelector('h1'),b=document.createElement('div');b.className='bfy';b.setAttribute('aria-hidden','true');
b.innerHTML='<svg viewBox="0 0 22 22"><g class="wg"><path d="M11 10.5C6.5 1.5 1.5 2.5 2 7.5C2.4 11 7.5 12 11 11Z" fill="#E8B957"/><path d="M11 11.5C7 11.5 3.5 14 4.5 17.5C5.5 20.5 9.5 19 11 14Z" fill="#D9A441"/><circle cx="5.2" cy="7" r="1" fill="#0F1B2D"/></g><g class="wg"><path d="M11 10.5C15.5 1.5 20.5 2.5 20 7.5C19.6 11 14.5 12 11 11Z" fill="#E8B957"/><path d="M11 11.5C15 11.5 18.5 14 17.5 17.5C16.5 20.5 12.5 19 11 14Z" fill="#D9A441"/><circle cx="16.8" cy="7" r="1" fill="#0F1B2D"/></g><ellipse cx="11" cy="12" rx="1" ry="5" fill="#0F1B2D"/><path d="M11 7.5L9 4M11 7.5L13 4" stroke="#0F1B2D" stroke-width=".6" fill="none"/></svg>';hc.appendChild(b);
var started=false,landed=null;
function at(word){var w=Array.prototype.slice.call(h1.querySelectorAll('.w>i')).filter(function(i){return i.textContent.trim()===word})[0];if(!w||!w.firstChild)return null;var n=w.firstChild,r=document.createRange();r.setStart(n,n.length-1);r.setEnd(n,n.length);var t=r.getBoundingClientRect(),c=hc.getBoundingClientRect();if(!t.width)return null;var fs=parseFloat(getComputedStyle(w).fontSize);return{x:t.left+t.width/2-c.left,y:t.top+fs*.37-c.top}}
function fly(){if(started)return;var t=at('TRUST'),s=at('SINCE');if(!t||!s)return;started=true;landed=t;
var P0=s,P1={x:Math.max(s.x,t.x)+150,y:(s.y+t.y)/2-20},P2=t,N=70,pts=[],i;
for(i=0;i<=N;i++){var u=i/N,v=1-u;pts.push({x:v*v*P0.x+2*v*u*P1.x+u*u*P2.x+Math.cos(u*13)*6*Math.sin(u*Math.PI),y:v*v*P0.y+2*v*u*P1.y+u*u*P2.y+Math.sin(u*17)*8*Math.sin(u*Math.PI)})}
var fr=pts.map(function(p,i){var q=pts[Math.min(i+1,N)],pr=pts[Math.max(i-1,0)],u=i/N,a=Math.atan2(q.y-pr.y,q.x-pr.x)*180/Math.PI+90;a=a*(1-Math.pow(u,5))*Math.min(1,u*8);return{transform:'translate('+p.x+'px,'+p.y+'px) rotate('+a+'deg)',offset:u}});
b.style.transform='translate('+P0.x+'px,'+P0.y+'px)';b.classList.add('on','sit');
setTimeout(function(){b.classList.remove('sit');var an=b.animate(fr,{duration:4400,easing:'cubic-bezier(.35,.1,.25,1)',fill:'forwards'});
an.onfinish=function(){b.style.transform='translate('+P2.x+'px,'+P2.y+'px)';an.cancel();b.classList.add('sit')}},900)}
setTimeout(fly,2500);
addEventListener('resize',function(){if(landed&&b.classList.contains('sit')&&b.getAnimations().length===0){var t=at('TRUST');if(t){landed=t;b.style.transform='translate('+t.x+'px,'+t.y+'px)'}}})})()}catch(e){}

px();rv();act();
})();
