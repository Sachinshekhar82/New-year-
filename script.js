'use strict';
const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const countdownDate = new Date('2027-01-01T00:00:00+05:30').getTime(); // India, IST
let countdownInterval = null;
function updateCountdown() {
  const remaining = Math.max(0, countdownDate - Date.now());
  const seconds = Math.floor(remaining / 1000);
  const values = {days:Math.floor(seconds/86400),hours:Math.floor(seconds/3600)%24,minutes:Math.floor(seconds/60)%60,seconds:seconds%60};
  for (const [id,value] of Object.entries(values)) $(id).textContent=String(value).padStart(2,'0');
  if (remaining === 0) {
    $('count-heading').textContent='Our new chapter is here!';
    $('count-message').textContent='Happy New Year 2027, my love. Here’s to us!';
    $('timer').hidden=true;
    if (countdownInterval !== null) { clearInterval(countdownInterval); countdownInterval=null; }
    return false;
  }
  return true;
}
if (updateCountdown()) countdownInterval=setInterval(updateCountdown, 1000);
if (!reducedMotion.matches) {
  const fragment=document.createDocumentFragment();
  for(let i=0;i<18;i++) {
    const petal=document.createElement('span');
    petal.className='petal';
    petal.style.left=Math.random()*100+'%';
    petal.style.animationDuration=(11+Math.random()*11)+'s';
    petal.style.animationDelay=(-Math.random()*20)+'s';
    petal.style.setProperty('--drift',(Math.random()*160-80)+'px');
    fragment.append(petal);
  }
  $('petals').append(fragment);
}
const letter=$('love-letter');
$('open-letter').addEventListener('click',()=>letter.showModal());
$('close-letter').addEventListener('click',()=>letter.close());
letter.addEventListener('click',event=>{if(event.target===letter) letter.close();});
$('letter-celebrate').addEventListener('click',()=>{letter.close(); celebrate(); $('open-letter').focus({preventScroll:true});});
let roses=3;
const roseMessages=[
  'A rose for your beautiful smile.',
  'A rose for the kindness in your heart.',
  'A rose for all the little things that make you, you.',
  'A rose for every dream you are chasing.',
  'A rose because you deserve to feel loved, every day.',
  'A rose for all the memories we have yet to make.'
];
$('send-rose').addEventListener('click',()=>{
  roses++;
  const rose=document.createElement('span'); rose.textContent='🌹'; rose.className='new-rose';
  const bouquet=$('bouquet');
  if (bouquet.childElementCount>=18) bouquet.firstElementChild.remove();
  bouquet.append(rose);
  $('rose-status').textContent=roseMessages[(roses-4)%roseMessages.length]+' ('+roses+' roses)';
  if (!reducedMotion.matches && roses%5===0) celebrate();
});
const canvas=$('celebration'),ctx=canvas.getContext('2d');
let particles=[],animationFrame=null,previous=null;
const colors=['#ff759e','#ffb3bf','#ffd4a1','#fff8e4','#cf3159','#ffe88d'];
function resizeCanvas(){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=window.innerWidth*dpr;canvas.height=window.innerHeight*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
function celebrate(){
  if(reducedMotion.matches || !ctx) return;
  resizeCanvas();
  for(let i=0;i<105;i++){
    const angle=Math.random()*Math.PI*2, speed=2+Math.random()*8;
    particles.push({x:window.innerWidth*(.22+.56*Math.random()),y:window.innerHeight*(.18+.35*Math.random()),vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-2,r:2+Math.random()*4,life:1,decay:.005+Math.random()*.006,rotation:Math.random()*Math.PI,spin:(Math.random()-.5)*.2,color:colors[Math.floor(Math.random()*colors.length)],heart:i%7===0});
  }
  particles=particles.slice(-350);
  if(animationFrame===null){previous=null;animationFrame=requestAnimationFrame(frame);}
}
function frame(now){
  const scale=previous===null?1:Math.min((now-previous)/16.67,2);
  previous=now;
  ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
  particles=particles.filter(p=>p.life>0 && p.y<window.innerHeight+45);
  for(const p of particles){
    p.x+=p.vx*scale;p.y+=p.vy*scale;p.vy+=.075*scale;p.rotation+=p.spin*scale;p.life-=p.decay*scale;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;
    if(p.heart){
      const s=p.r*1.4;ctx.beginPath();ctx.moveTo(0,s);ctx.bezierCurveTo(-s*2,-s*.5,-s,-s*2,0,-s*.5);ctx.bezierCurveTo(s,-s*2,s*2,-s*.5,0,s);ctx.fill();
    }else ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r);
    ctx.restore();
  }
  if(particles.length) animationFrame=requestAnimationFrame(frame);else{animationFrame=null;ctx.clearRect(0,0,window.innerWidth,window.innerHeight);}
}
$('celebrate').addEventListener('click',()=>{celebrate();$('wish-status').textContent='May every little wish of yours come true. ♡';});
$('final-celebrate').addEventListener('click',()=>{celebrate();$('final-celebrate').textContent='Here’s to us! ♡';});
window.addEventListener('resize',()=>{if(ctx)resizeCanvas();});
