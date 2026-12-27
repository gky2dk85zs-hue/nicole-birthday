// Starfield background
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
function resizeStars(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  stars = Array.from({length: Math.min(230, Math.floor(innerWidth*innerHeight/6500))},()=>({
    x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.25,
    a:Math.random()*.7+.15,s:Math.random()*.012+.003,p:Math.random()*Math.PI*2
  }));
}
function drawStars(t){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for(const st of stars){const alpha=st.a*(.65+.35*Math.sin(t*st.s+st.p));ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,220,246,${alpha})`;ctx.fill();}
  requestAnimationFrame(drawStars);
}
window.addEventListener('resize',resizeStars);resizeStars();requestAnimationFrame(drawStars);

// Smooth navigation buttons
document.querySelectorAll('[data-scroll]').forEach(btn=>btn.addEventListener('click',()=>{
  document.getElementById(btn.dataset.scroll).scrollIntoView({behavior:'smooth'});
}));

// Letter reveal
const letterButton=document.getElementById('openLetter');
const letterCard=document.getElementById('letterCard');
letterButton.addEventListener('click',()=>{
  letterButton.classList.add('open');
  letterCard.classList.add('show');
  letterCard.setAttribute('aria-hidden','false');
  letterCard.scrollIntoView({behavior:'smooth',block:'center'});
});

// Gift reveal
const giftButton=document.getElementById('openGift');
const giftReveal=document.getElementById('giftReveal');
giftButton.addEventListener('click',()=>{
  giftButton.classList.add('open');
  giftReveal.classList.add('show');
  giftReveal.setAttribute('aria-hidden','false');
  setTimeout(()=>giftReveal.scrollIntoView({behavior:'smooth',block:'start'}),350);
});
