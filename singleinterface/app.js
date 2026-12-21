(function(){
  var bar=document.getElementById('bar'),here=document.getElementById('here');
  var secs=[].slice.call(document.querySelectorAll('.sec[data-title]'));
  function onScroll(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    bar.style.transform='scaleX('+(max>0?Math.min(1,h.scrollTop/max):0)+')';
    var cur=null;secs.forEach(function(s){if(s.getBoundingClientRect().top<120)cur=s});
    here.textContent=cur?cur.getAttribute('data-title'):'Singleinterface prep';
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  var cards=[].slice.call(document.querySelectorAll('.card[data-q]'));
  if(!cards.length)return;
  var KEY='si-prep-practised',done={};
  try{done=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
  var count=document.getElementById('count');
  function render(){
    var n=0;cards.forEach(function(c){var on=!!done[c.dataset.q];c.classList.toggle('done',on);if(on)n++});
    if(count)count.textContent=n+' of '+cards.length+' practised';
  }
  cards.forEach(function(c){
    var ans=c.querySelector('.ans');
    var l=document.createElement('label');l.className='practised';
    var i=document.createElement('input');i.type='checkbox';i.checked=!!done[c.dataset.q];
    i.addEventListener('change',function(){done[c.dataset.q]=i.checked;try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}render()});
    l.appendChild(i);l.appendChild(document.createTextNode('Practised out loud'));ans.appendChild(l);
  });
  render();
})();
