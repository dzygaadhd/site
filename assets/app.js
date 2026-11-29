(function(){
var P=window.DZ_POSTS||[],PAGE=20,shown=PAGE;
var qs=new URLSearchParams(location.search);
var st={q:qs.get('q')||'',cat:qs.get('cat')||'',tag:qs.get('tag')||''};
var list=document.getElementById('list'),more=document.getElementById('more'),inp=document.getElementById('q'),fl=document.getElementById('filters');
inp.value=st.q;
function norm(s){return (s||'').toLowerCase();}
function match(p){
 if(st.cat&&!p.cats.some(function(c){return c[0]===st.cat;}))return false;
 if(st.tag&&p.tags.indexOf(st.tag)<0)return false;
 if(st.q){var h=norm(p.title+' '+p.desc+' '+p.tags.join(' ')+' '+p.cats.map(function(c){return c[1];}).join(' '));
  return st.q.toLowerCase().split(/\s+/).every(function(w){return h.indexOf(w)>=0;});}
 return true;}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function render(){
 var r=P.filter(match);list.innerHTML='';
 if(!r.length){list.appendChild(el('div','empty','Нічого не знайдено'));more.style.display='none';return;}
 r.slice(0,shown).forEach(function(p){
  var a=el('a','row');a.href='post/'+p.url;
  var th;if(p.thumb){th=el('img','thumb');th.src=p.thumb;th.alt='';th.loading='lazy';}else{th=el('div','thumb ph');th.innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 9"/></svg>';}
  var d=el('div');d.style.minWidth='0';d.appendChild(el('div','t',p.title));
  var m=el('div','m');p.cats.slice(0,2).forEach(function(c){m.appendChild(el('b',null,c[1]));});
  if(p.dateText)m.appendChild(el('span',null,p.dateText));if(p.read)m.appendChild(el('span',null,'Читати '+p.read));
  d.appendChild(m);a.appendChild(th);a.appendChild(d);list.appendChild(a);});
 more.style.display=r.length>shown?'':'none';}
function url(){var u=new URLSearchParams();if(st.q)u.set('q',st.q);if(st.cat)u.set('cat',st.cat);if(st.tag)u.set('tag',st.tag);
 var s=u.toString();history.replaceState(null,'',s?'?'+s:location.pathname);}
function filters(){
 fl.querySelectorAll('.chip').forEach(function(c){var k=c.dataset.k,v=c.dataset.v;c.classList.toggle('on',(k==='all'&&!st.cat&&!st.tag)||(k==='cat'&&st.cat===v)||(k==='tag'&&st.tag===v));});
 document.querySelectorAll('.side nav a[data-k]').forEach(function(c){var k=c.dataset.k,v=c.dataset.v;c.classList.toggle('on',(k==='cat'&&st.cat===v));});
 var dd=document.getElementById('dd'),sum=document.getElementById('ddsum');
 if(dd){var inDd=false,nm='';dd.querySelectorAll('.chip[data-k]').forEach(function(c){if(c.dataset.k==='cat'&&st.cat===c.dataset.v){inDd=true;nm=c.dataset.name;}});sum.classList.toggle('on',inDd);sum.textContent=(inDd?nm:'Ще')+' ▾';}
 var tg=document.getElementById('activetag');tg.textContent=st.tag?'Тег: '+st.tag+'  ✕':'';tg.style.display=st.tag?'':'none';}
fl.addEventListener('click',function(e){var c=e.target.closest('.chip');if(!c||!c.dataset.k)return;e.preventDefault();var d=document.getElementById('dd');if(d)d.open=false;
 st.cat=c.dataset.k==='cat'?c.dataset.v:'';st.tag='';shown=PAGE;url();filters();render();});
document.querySelectorAll('.side [data-k]').forEach(function(a){a.addEventListener('click',function(e){
 e.preventDefault();var k=a.dataset.k,v=a.dataset.v;if(k==='cat'){st.cat=v;st.tag='';}else if(k==='tag'){st.tag=v;st.cat='';}
 shown=PAGE;url();filters();render();window.scrollTo(0,0);});});
document.getElementById('activetag').addEventListener('click',function(){st.tag='';url();filters();render();});
inp.addEventListener('input',function(){st.q=inp.value.trim();shown=PAGE;url();render();});
more.addEventListener('click',function(){shown+=PAGE;render();});
document.addEventListener('click',function(e){var d=document.getElementById('dd');if(d&&d.open&&!d.contains(e.target))d.open=false;});
filters();render();})();
