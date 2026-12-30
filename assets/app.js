// Shell: hub, course loading, tabs, notes, question bank, exam mode, picture zoom
window.ECE=(()=>{
const R=document.documentElement,$0=i=>document.getElementById(i),root=$0('course'),top_=$0('top'),reg={},wait={};
const FONT={wl:'Alexandria:wght@600;700;800',ic:'Changa:wght@600;700;800',net:'Readex+Pro:wght@600;700',sat:'Reem+Kufi:wght@600;700&family=Rubik:wght@500;600;700',eth:'El+Messiri:wght@600;700'};
let cur='',P='',st={},views=[],qs=[],bq=[],vis=[],exam=null,cleanup=[];
const $=i=>$0(P+i),D0=()=>({known:{},bk:{},g:'',l:'',x:'',r:false,h:false});
const get=c=>{try{return JSON.parse(localStorage.getItem('ece-'+c))||{}}catch(e){return{}}};
const save=()=>{try{localStorage.setItem('ece-'+cur,JSON.stringify(st))}catch(e){}};
const script=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=s;e.onload=ok;e.onerror=()=>{e.remove();no()};document.body.append(e)});
const on=(t,e,f)=>{if(t)t.addEventListener(e,f)};
let kt;const katexReady=()=>window.katex?Promise.resolve():(kt=kt||script('assets/katex/katex.min.js').catch(()=>{kt=null}));
// math is drawn when its part becomes visible
const fit=r=>{r.querySelectorAll('.fx .m').forEach(m=>{const w=m.parentElement.clientWidth-6;if(w<40)return;m.style.fontSize='';m.classList.add('nw');const k=w/m.scrollWidth;if(!(k<1))return;if(k<.74)m.classList.remove('nw');else m.style.fontSize=k*.98+'em'});r.querySelectorAll('.nb li').forEach(l=>{l.style.minHeight='';l.style.minHeight=Math.ceil(l.offsetHeight/34-.06)*34+'px'})};
const tex=r=>{if(window.katex)r.querySelectorAll('.m:not([data-k])').forEach(el=>{if(el.closest('[hidden]'))return;el.dataset.k=1;const t=el.textContent,big=!!el.closest('.fx');try{katex.render((big?'\\displaystyle ':'')+t,el,{throwOnError:false})}catch(e){}});fit(r)};
const refit=()=>views.filter(v=>v.classList.contains('on')).forEach(fit);let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(refit,150)});document.fonts?.addEventListener?.('loadingdone',refit);
const views_=()=>{
 const id=decodeURIComponent(location.hash.slice(1)),t=id&&$0(id),v=(t&&t.closest('.view'))||$('home');
 views.forEach(x=>x.classList.toggle('on',x===v));
 if(t&&t.classList.contains('bq')&&(t.hidden||exam)){if(exam)stopExam();reset();filter()}
 tex(v);
 top_.querySelectorAll('a').forEach(a=>{const on=a.hash==='#'+v.id;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(on){const b=a.parentElement,r=a.getBoundingClientRect(),p=b.getBoundingClientRect();b.scrollLeft+=r.left+r.width/2-p.left-p.width/2}});
 v.querySelectorAll('[data-lab]:not([data-on])').forEach(l=>{l.dataset.on=1;const[n,a]=l.dataset.lab.split(':'),f=window.LABS&&LABS[n];if(f)f(l.querySelector('.labx'),a,tex);else l.hidden=true});
 if(t&&t!==v)t.scrollIntoView();else scrollTo(0,0)};
// lecture questions: known marks and progress
const paint=()=>{const n={},k={};qs.forEach(q=>{const l=q.dataset.l;n[l]=(n[l]||0)+1;const on=!!st.known[q.id];if(on)k[l]=(k[l]||0)+1;q.classList.toggle('known',on);const b=q.querySelector('.kn');b.setAttribute('aria-pressed',on);b.textContent=on?'عارفها':'علّم إني عارفها'});
 root.querySelectorAll('[data-pg]').forEach(p=>{const l=p.dataset.pg,a=k[l]||0;p.querySelector('.pg b').style.width=100*a/(n[l]||1)+'%';p.querySelector('small').textContent=n[l]?a+' من '+n[l]+' سؤال عارفهم':''})};
const openQ=(q,on)=>{const a=q.querySelector('.abox'),s=q.querySelector('.sh');a.hidden=!on;s.setAttribute('aria-expanded',on);s.textContent=on?'اخفي الإجابة':'الإجابة';q.querySelectorAll('.ops [data-ok]').forEach(b=>b.classList.toggle('ok',on));if(!on)q.querySelectorAll('.ops .no').forEach(b=>b.classList.remove('no'));else tex(a)};
const mk=q=>{const on=!!st.bk[q.dataset.k];q.classList.toggle('known',on);const b=q.querySelector('.bact .kn');b.setAttribute('aria-pressed',on);b.textContent=on?'عارفه':'عرفته'};
const txt=new WeakMap(),T=q=>{if(!txt.has(q))txt.set(q,q.textContent.toLowerCase());return txt.get(q)};
const count=()=>{const k=vis.filter(q=>st.bk[q.dataset.k]).length;$('fn').textContent=vis.length+' سؤال ظاهر'+(k?'، عارف منهم '+k:'')};
const filter=()=>{const f=$('fq').value.trim().toLowerCase();vis=bq.filter(q=>{const d=q.dataset;const ok=(st.g===''||d.g===st.g)&&(st.l===''||(st.l==='in'?d.l!=='0':d.l===st.l))&&(st.x===''||(st.x==='ex'?d.n!=='0':d.x.split(' ').includes(st.x)))&&(!st.r||+d.n>1)&&(!st.h||!st.bk[d.k])&&(!f||T(q).includes(f));q.hidden=!ok;return ok});
 root.querySelectorAll('.bh').forEach(h=>h.hidden=!vis.some(q=>q.dataset.g===h.dataset.g));$('f0').hidden=vis.length>0;$('fo').setAttribute('aria-pressed','false');$('fo').textContent='افتح كل الإجابات الظاهرة';
 $('fg').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.g));$('fl').value=st.l;$('fx').value=st.x;$('fr').checked=st.r;$('fk').checked=st.h;count();if($('bank').classList.contains('on'))tex($('bl'))};
const reset=()=>{Object.assign(st,{g:'',l:'',x:'',r:false,h:false});$('fq').value='';save()};
// exam mode: 20 questions, weighted to the ones that appeared most
const stopExam=()=>{exam=null;$('bank').classList.remove('inex');$('exbar').hidden=true;bq.forEach(q=>openQ(q,false));filter()};
const bar=()=>{const d=exam.done,n=exam.q.length,s=$('exs');s.textContent=d<n?`جاوبت ${d} من ${n}، صح ${exam.ok}`:`نتيجتك ${exam.ok} من ${n} (${Math.round(100*exam.ok/n)}%)`};
const startExam=()=>{const pool=bq.filter(q=>q.querySelector('.ops')&&q.dataset.l!=='0').map(q=>[Math.pow(Math.random(),1/(1+2*+q.dataset.n)),q]).sort((a,b)=>b[0]-a[0]).slice(0,20).map(x=>x[1]);const S=new Set(pool);
 bq.forEach(q=>{openQ(q,false);q.hidden=!S.has(q);delete q.dataset.ans;q.querySelector('.bact').hidden=true});exam={q:pool,ok:0,done:0};$('bank').classList.add('inex');$('exbar').hidden=false;$('f0').hidden=true;bar();tex($('bl'));$('exbar').scrollIntoView()};
const answer=(q,b)=>{const ok=b.hasAttribute('data-ok');if(exam){if(q.dataset.ans)return;q.dataset.ans=ok?1:2;exam.done++;if(ok)exam.ok++;openQ(q,true);if(!ok)b.classList.add('no');
  if(exam.done===exam.q.length){const bad=exam.q.filter(q=>q.dataset.ans==='2');exam.q.forEach(q=>q.hidden=q.dataset.ans==='1');bar();$('exs').textContent+=bad.length?'. دي اللي غلطت فيها، راجعها:':'. ممتاز، مفيش ولا غلطة';$('exbar').scrollIntoView()}else bar();return}
 q.querySelectorAll('.ops .no').forEach(x=>x.classList.remove('no'));openQ(q,true);if(!ok)b.classList.add('no')};
// pictures travel in one pack per lecture; a pack loads only when one of its pictures comes near the screen
const PK={},PW={},blank=i=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${i.getAttribute('width')}" height="${i.getAttribute('height')}"/>`);
const need=i=>{const p=i.dataset.p;if(!p||i.dataset.ok)return Promise.resolve();return(PK[p]?Promise.resolve():PW[p]=PW[p]||script('packs/'+p+'.js')).then(()=>{i.dataset.ok=1;i.src='data:image/webp;base64,'+PK[p][i.dataset.i]},()=>{delete PW[p];i.removeAttribute('src')})};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);need(e.target)}}),{rootMargin:'900px 0px'});
const pics=()=>root.querySelectorAll('img[data-p]').forEach(i=>{i.src=blank(i);io.observe(i)});
// picture zoom
let zs=[],zi=0;const zd=$0('zoom'),zshow=()=>{const i=zs[zi].querySelector('img'),at=zi;need(i).then(()=>{if(at===zi)$0('zimg').src=i.currentSrc||i.src});$0('zimg').alt=i.alt;$0('zimg').classList.remove('big');$0('zt').textContent=(zi+1)+' / '+zs.length;$0('zp').disabled=!zi;$0('zn').disabled=zi===zs.length-1;zd.querySelector('.zi').scrollTo(0,0)},zgo=d=>{if(zs[zi+d]){zi+=d;zshow()}};
on($0('zp'),'click',()=>zgo(-1));on($0('zn'),'click',()=>zgo(1));on($0('zc'),'click',()=>zd.close());on($0('zimg'),'click',()=>$0('zimg').classList.toggle('big'));on(zd,'keydown',e=>{if(e.key==='ArrowRight')zgo(1);if(e.key==='ArrowLeft')zgo(-1)});
// one listener for everything inside a course
on(root,'click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('zm')){zs=[...(b.closest('.grid')||b.closest('.ens')||b.closest('.pr')||b.closest('.bq')||b.closest('.view')).querySelectorAll('.zm')];zi=zs.indexOf(b);zshow();zd.showModal();return}
 if(b.classList.contains('all')){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'اقفل كل الإجابات':'افتح كل الإجابات';b.closest('.view').querySelectorAll('.qs .q').forEach(q=>q.open=on);return}
 if(b.classList.contains('allb')){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'خبي الكلمات تاني':'اظهر كل الكلمات الناقصة';b.closest('.view').querySelectorAll('.blk').forEach(x=>x.classList.toggle('on',on));return}
 if(b.classList.contains('blk')){b.classList.toggle('on');return}
 const q=b.closest('.bq');if(!q)return;
 if(b.classList.contains('sh'))openQ(q,q.querySelector('.abox').hidden);
 else if(b.classList.contains('kn')){const k=q.dataset.k;if(st.bk[k])delete st.bk[k];else st.bk[k]=1;save();mk(q);if(st.h)filter();else count()}
 else if(b.closest('.ops'))answer(q,b)});
on(document,'click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash)route()});
root.addEventListener('toggle',e=>{if(e.target.open)tex(e.target)},true);
const mount=c=>{cleanup.forEach(f=>f());cleanup=[];cur=c;P=c+'-';exam=null;R.dataset.c=c;st={...D0(),...get(c)};st.known=st.known||{};st.bk=st.bk||{};
 if(!$0('font-'+c)){const l=document.createElement('link');l.id='font-'+c;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+FONT[c]+'&display=swap';document.head.append(l)}
 io.disconnect();root.innerHTML=reg[c].html;pics();top_.innerHTML='<div><a class="hubl" href="#home"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z"/></svg>كل المواد</a><span class="sep"></span>'+reg[c].nav+'</div>';
 views=[...root.querySelectorAll('.view')];qs=[...root.querySelectorAll('.q[data-l]')];bq=[...root.querySelectorAll('.bq')];
 qs.forEach(q=>{const b=document.createElement('button');b.type='button';b.className='kn';b.addEventListener('click',()=>{if(st.known[q.id])delete st.known[q.id];else st.known[q.id]=1;save();paint()});q.querySelector('.abox').append(b)});
 $('fg').querySelectorAll('button').forEach(b=>on(b,'click',()=>{st.g=b.dataset.v;save();filter()}));
 on($('fl'),'change',e=>{st.l=e.target.value;save();filter()});on($('fx'),'change',e=>{st.x=e.target.value;save();filter()});on($('fr'),'change',e=>{st.r=e.target.checked;save();filter()});on($('fk'),'change',e=>{st.h=e.target.checked;save();filter()});
 let tq;on($('fq'),'input',()=>{clearTimeout(tq);tq=setTimeout(filter,140)});
 on($('fo'),'click',()=>{const o=$('fo').getAttribute('aria-pressed')!=='true';vis.forEach(q=>openQ(q,o));$('fo').setAttribute('aria-pressed',o);$('fo').textContent=o?'اقفل كل الإجابات':'افتح كل الإجابات الظاهرة'});
 on($('ego'),'click',startExam);on($('exq'),'click',()=>{bq.forEach(q=>q.querySelector('.bact').hidden=false);stopExam();$('bank').scrollIntoView()});
 paint();bq.forEach(mk);filter();
 if(reg[c].init)reg[c].init({$,st,save,tex,qs,views,paint,root,later:f=>cleanup.push(f)});
 katexReady().then(()=>{if(cur===c){views.filter(v=>v.classList.contains('on')).forEach(tex);const t=$0(location.hash.slice(1));if(t&&!t.classList.contains('view'))t.scrollIntoView()}})};
const hub=()=>{document.querySelectorAll('[data-door]').forEach(d=>{const c=d.dataset.door,s=get(c),n=Object.keys(s.known||{}).length+Object.keys(s.bk||{}).length,t=+d.dataset.t;d.querySelector('.dpr b').style.width=Math.min(100,100*n/t)+'%';d.querySelector('.go').textContent=n?`كمّل، عرفت ${n} سؤال`:'ادخل'})};
let tok=0;
const route=async()=>{const h=decodeURIComponent(location.hash.slice(1)),c=h.split('-')[0],my=++tok;
 if(!FONT[c]){cur='';R.dataset.c='';root.replaceChildren();views=[];cleanup.forEach(f=>f());cleanup=[];$0('hub').hidden=false;top_.hidden=true;root.hidden=true;document.title='ECE Term 1 Final Revision';hub();if(h&&$0(h)&&h!=='home')$0(h).scrollIntoView();else scrollTo(0,0);return}
 $0('hub').hidden=true;root.hidden=false;top_.hidden=false;
 if(!reg[c]){R.dataset.c=c;top_.innerHTML='<div><a class="hubl" href="#home">كل المواد</a></div>';root.innerHTML='<p class="load">بيحمل المادة…</p>';cur='';
  try{await(wait[c]=wait[c]||script('courses/'+c+'.js'))}catch(e){delete wait[c];if(my===tok)root.innerHTML='<p class="load">المادة ماحملتش. اتأكد من النت وحدّث الصفحة.</p>';return}if(my!==tok)return}
 if(cur!==c)mount(c);document.title=reg[c].title||'ECE Term 1 Final Revision';views_()};
addEventListener('hashchange',route);
return{add:(c,o)=>{reg[c]=o},pk:(k,o)=>{PK[k]=o},start:()=>{R.classList.add('js');route()}}})();
