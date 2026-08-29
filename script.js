gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(prefersReduced) document.body.classList.add('reduced');

/* ---------- progress bar ---------- */
ScrollTrigger.create({
  start:0, end:'max', onUpdate:self=>{
    document.getElementById('progressBar').style.width = (self.progress*100)+'%';
  }
});

/* ---------- scroll cue fade ---------- */
const scrollcue = document.getElementById('scrollcue');
ScrollTrigger.create({
  trigger: document.body, start: '10% top',
  onEnter: ()=>{scrollcue.style.opacity=0;},
  onLeaveBack: ()=>{scrollcue.style.opacity=1;}
});

/* ---------- dot navigation (click to jump, natural smooth scroll) ---------- */
const dotButtons = Array.from(document.querySelectorAll('#dotnav button'));
dotButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const target = document.querySelector(btn.dataset.target);
    if(target) gsap.to(window, {duration:1, scrollTo:{y:target, offsetY:0}, ease:'power2.inOut'});
  });
});
dotButtons.forEach((btn,i)=>{
  const sec = document.querySelector(btn.dataset.target);
  if(!sec) return;
  ScrollTrigger.create({
    trigger: sec, start:'top center', end:'bottom center',
    onToggle: self=>{
      if(self.isActive){
        dotButtons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
      }
    }
  });
});

if(!prefersReduced){

/* ---------- HERO (zoom only, pure vertical) ---------- */
const heroTl = gsap.timeline({
  scrollTrigger:{ trigger:'.hero-wrap', start:'top top', end:'bottom top', scrub:0.4 }
});
heroTl
  .to('.hero-img-box img', {scale:1.3, ease:'none'}, 0)
  .to('#heroContent', {opacity:0, y:-60, ease:'none'}, 0)
  .to('#heroHeadline', {opacity:1, ease:'none'}, 0.15)
  .to('#heroHeadline', {opacity:0, y:-40, ease:'none'}, 0.55)
  .to('.hero-glow', {opacity:0.3, ease:'none'}, 0.6);

const heroStage = document.getElementById('heroStage');
const heroImgBox = document.querySelector('.hero-img-box');
if(window.matchMedia('(hover:hover)').matches){
  heroStage.addEventListener('mousemove', e=>{
    const r = heroStage.getBoundingClientRect();
    const px = (e.clientX-r.left)/r.width - 0.5;
    const py = (e.clientY-r.top)/r.height - 0.5;
    gsap.to(heroImgBox, {rotateY: px*4, rotateX: -py*4, duration:0.6, ease:'power2.out', transformPerspective:900});
  });
}

/* fire / embers canvas */
const canvas = document.getElementById('fireCanvas');
const ctx = canvas.getContext('2d');
let W,H;
function resize(){ W=canvas.width=heroStage.clientWidth; H=canvas.height=heroStage.clientHeight; }
resize(); window.addEventListener('resize', resize);
let embers = [];
function spawnEmber(){
  embers.push({
    x: W*0.5 + (Math.random()-0.5)*W*0.7, y: H*0.98,
    r: 1+Math.random()*2.4, vy: 0.6+Math.random()*1.6, vx: (Math.random()-0.5)*0.6,
    life: 0, maxLife: 90+Math.random()*140, hue: 18+Math.random()*22
  });
}
let intensity = 0.5;
function drawFlameGlow(){
  const grd = ctx.createRadialGradient(W*0.5,H*0.85,10, W*0.5,H*0.85, W*0.55);
  grd.addColorStop(0, `rgba(255,140,40,${0.35*intensity})`);
  grd.addColorStop(0.4, `rgba(255,70,20,${0.18*intensity})`);
  grd.addColorStop(1, 'rgba(255,60,20,0)');
  ctx.fillStyle = grd; ctx.fillRect(0,0,W,H);
}
function tick(){
  ctx.clearRect(0,0,W,H);
  drawFlameGlow();
  if(Math.random() < 0.6+intensity*0.8) spawnEmber();
  for(let i=embers.length-1;i>=0;i--){
    const p = embers[i]; p.life++;
    p.y -= p.vy; p.x += p.vx + Math.sin(p.life*0.05)*0.4;
    const t = p.life/p.maxLife;
    const alpha = Math.max(0, 1-t) * 0.9;
    ctx.beginPath();
    ctx.fillStyle = `hsla(${p.hue},100%,${55+t*20}%,${alpha})`;
    ctx.shadowColor = `hsla(${p.hue},100%,55%,${alpha})`;
    ctx.shadowBlur = 8;
    ctx.arc(p.x,p.y,p.r*(1-t*0.4),0,Math.PI*2);
    ctx.fill();
    if(p.life>p.maxLife) embers.splice(i,1);
  }
  requestAnimationFrame(tick);
}
tick();
ScrollTrigger.create({
  trigger:'.hero-wrap', start:'top top', end:'bottom top', scrub:true,
  onUpdate: self => { intensity = 0.5 + self.progress*1.4; }
});

/* ---------- MEAT WORDS (zoom + sequential words, pure vertical) ---------- */
const meatTl = gsap.timeline({
  scrollTrigger:{ trigger:'.meat-wrap', start:'top top', end:'bottom top', scrub:0.4 }
});
meatTl
  .to('.meat-img img', {scale:1.4, ease:'none'}, 0)
  .to('#w1', {opacity:1, y:0, ease:'none'}, 0.05)
  .to('#w1', {opacity:0, y:-30, ease:'none'}, 0.28)
  .to('#w2', {opacity:1, y:0, ease:'none'}, 0.36)
  .to('#w2', {opacity:0, y:-30, ease:'none'}, 0.58)
  .to('#w3', {opacity:1, y:0, ease:'none'}, 0.66)
  .to('#w3', {opacity:0, y:-30, ease:'none'}, 0.9);

/* ---------- REVEAL (opacity + scale crossfade — NEVER horizontal) ---------- */
gsap.set('#revealTop', {opacity:1});
gsap.timeline({
  scrollTrigger:{ trigger:'.reveal-wrap', start:'top top', end:'bottom top', scrub:0.4 }
})
.to('#revealTop', {opacity:0, scale:1.12, ease:'none'}, 0)
.to('.reveal-base img', {scale:1.15, ease:'none'}, 0);

} // end if(!prefersReduced)

/* ---------- VERTICAL GALLERY reveal-on-scroll (no pin, no horizontal) ---------- */
gsap.utils.toArray('.gitem').forEach((el, i)=>{
  gsap.to(el, {
    opacity:1, y:0, duration:0.9, ease:'power2.out',
    delay: prefersReduced ? 0 : (i%3)*0.06,
    scrollTrigger:{ trigger: el, start:'top 90%', toggleActions:'play none none reverse' }
  });
});

ScrollTrigger.refresh();
