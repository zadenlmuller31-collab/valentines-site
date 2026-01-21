
// Password gate + graceful reveal
(function(){
  const gate = document.getElementById('gate');
  const input = document.getElementById('pw');
  const btn = document.getElementById('enter');
  const err = document.getElementById('err');
  const correct = 'sonskyn';
  function openSite(){
    gate.style.display='none';
    document.body.classList.add('unlocked');
    sessionStorage.setItem('vday-ok','1');
    spawnHearts();
  }
  btn.addEventListener('click',()=>{ if(input.value===correct) openSite(); else err.textContent='Incorrect password. Try again.'; });
  input.addEventListener('keydown',e=>{ if(e.key==='Enter') btn.click(); });
  if(sessionStorage.getItem('vday-ok')==='1'){ openSite(); }
})();

// Lightbox
(function(){
  const lb=document.getElementById('lightbox');
  const img=document.getElementById('lightbox-img');
  const close=document.getElementById('lightbox-close');
  document.querySelectorAll('.gallery img').forEach(el=>{
    el.addEventListener('click',()=>{ img.src=el.src; lb.classList.add('active'); });
  });
  close.addEventListener('click',()=> lb.classList.remove('active'));
  lb.addEventListener('click',e=>{ if(e.target===lb) lb.classList.remove('active'); });
})();

// Floating hearts for a sweet touch
function spawnHearts(){
  const wrap=document.querySelector('.hearts');
  if(!wrap) return;
  wrap.innerHTML='';
  for(let i=0;i<12;i++){
    const h=document.createElement('div');
    h.className='heart-float';
    h.style.left=Math.random()*100+'%';
    h.style.animationDelay=(Math.random()*4)+'s';
    h.style.animationDuration=(5+Math.random()*4)+'s';
    wrap.appendChild(h);
  }
}
