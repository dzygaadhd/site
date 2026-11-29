(function(){var d=document.documentElement,b=document.getElementById('theme'),m=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)');
function eff(){var t=d.getAttribute('data-theme');return t||(m&&m.matches?'dark':'light');}
function sync(){var e=eff();d.setAttribute('data-eff',e);if(b){var l=e==='dark'?'Світла тема':'Темна тема';b.setAttribute('aria-label',l);b.title=l;}}
if(b)b.addEventListener('click',function(){var n=eff()==='dark'?'light':'dark';d.setAttribute('data-theme',n);try{localStorage.setItem('dz-theme',n);}catch(e){}sync();});
if(m&&m.addEventListener)m.addEventListener('change',sync);
var mb=document.getElementById('menu');if(mb)mb.addEventListener('click',function(){document.querySelector('.layout').classList.toggle('open');});
document.addEventListener('click',function(e){var l=document.querySelector('.layout');if(!l||!l.classList.contains('open')||e.target.closest('.menu-btn'))return;if(e.target.closest('.side a')||!e.target.closest('.side'))l.classList.remove('open');});
document.addEventListener('click',function(e){var im=e.target.closest('.article figure:not(.logo) img');if(!im||im.closest('a'))return;var o=document.createElement('div');o.className='lb';var c=document.createElement('img');c.src=im.currentSrc||im.src;c.alt=im.alt||'';o.appendChild(c);o.addEventListener('click',function(){o.remove();});document.body.appendChild(o);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.querySelector('.lb');if(o)o.remove();}});
sync();})();
