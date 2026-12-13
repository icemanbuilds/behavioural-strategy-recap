(function(){
  for(const c of document.querySelectorAll('.stack td')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}
  const bar=document.getElementById('prog'),pct=document.getElementById('pct');
  function onScroll(){const h=document.documentElement;const p=Math.min(100,Math.max(0,Math.round(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)));bar.style.width=p+'%';pct.textContent=p+'% read'}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}},{threshold:.08});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
  const key=document.body.dataset.store;let done={};
  try{done=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  const btns=[...document.querySelectorAll('[data-done]')];
  function paint(){btns.forEach(b=>{const k=b.dataset.done;b.classList.toggle('on',!!done[k]);b.textContent=done[k]?'Done':'Mark done';const a=document.querySelector('.toc a[href="#'+k+'"]');if(a)a.classList.toggle('done',!!done[k])});
    const s=document.getElementById('score');if(s){const n=btns.filter(b=>done[b.dataset.done]).length;s.textContent=n===btns.length?'All '+n+' sections done. Go sleep.':n+' of '+btns.length+' sections marked done'}}
  btns.forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.done;done[k]=!done[k];try{localStorage.setItem(key,JSON.stringify(done))}catch(e){}paint();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}));
  paint();
})();
