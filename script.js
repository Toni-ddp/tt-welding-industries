(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
// imagini lipsă: rămâne placeholderul
all('.ph img,.hbg').forEach(i=>{const m=()=>{i.hidden=true;const b=i.closest('button');if(b)b.disabled=true};i.addEventListener('error',m);if(i.complete&&!i.naturalWidth)m()});
// taburi servicii (schimbă și poza)
const tabs=all('[role=tab]');
function pick(t){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
const f='img/servicii/'+t.dataset.k+'.webp',im=$('#si');im.hidden=false;im.src=f;im.alt=t.textContent;$('#sf').dataset.ph='Poză: '+f}
tabs.forEach((t,i)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;const n=tabs[(i+k+tabs.length)%tabs.length];pick(n);n.focus()}});
// galerie
const gal=all('#gal li'),lb=$('#lb');let cur=[],ci=0;
all('.flt button').forEach(b=>b.onclick=()=>{all('.flt button').forEach(x=>x.setAttribute('aria-pressed',x===b));gal.forEach(li=>li.hidden=b.dataset.f!=='all'&&li.dataset.c!==b.dataset.f)});
function show(k){ci=(k+cur.length)%cur.length;const b=cur[ci],m=b.querySelector('img');$('#li').src=m.src;$('#li').alt=m.alt;$('#lc').textContent=b.dataset.cap;if(!lb.open)lb.showModal()}
gal.forEach(li=>li.firstElementChild.onclick=e=>{cur=gal.filter(x=>!x.hidden).map(x=>x.firstElementChild).filter(x=>!x.disabled);show(cur.indexOf(e.currentTarget))});
$('#lx').onclick=()=>lb.close();$('#lp').onclick=()=>show(ci-1);$('#ln').onclick=()=>show(ci+1);
lb.onclick=e=>{if(e.target===lb)lb.close()};lb.onkeydown=e=>{if(e.key==='ArrowLeft')show(ci-1);if(e.key==='ArrowRight')show(ci+1)};
let tx=0;
lb.addEventListener('touchstart',e=>{tx=e.changedTouches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(ci+(d<0?1:-1))});})();