const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('#nav-links');
function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeNav();toggle.focus()}});
window.addEventListener('resize',()=>{if(window.innerWidth>760)closeNav()});
document.querySelector('#year').textContent=new Date().getFullYear();

const filters=document.querySelectorAll('.filters button');
filters.forEach((b,i)=>b.onclick=()=>{
 filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 document.querySelectorAll('.project-card').forEach(card=>card.hidden=i!==0&&card.classList.contains('railway-feature')!==(i===1));
});
const art=document.querySelector('.art'), motion=art.querySelector('button');
function pause(v){art.classList.toggle('paused',v);motion.textContent=v?'\u25b6':'II';motion.setAttribute('aria-label',v?'Play animation':'Pause animation')}
pause(matchMedia('(prefers-reduced-motion: reduce)').matches);
motion.onclick=()=>pause(!art.classList.contains('paused'));
const ctx=art.querySelector('canvas').getContext('2d');
ctx.translate(600,600);
const tau=2*Math.PI;
ctx.strokeStyle='#bbbaff55';ctx.lineWidth=2;
for(const r of [505,565]){ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.stroke();ctx.setLineDash([3,16])}
ctx.setLineDash([]);
const grad=ctx.createLinearGradient(-430,-240,450,280);
['#71fafa','#769eff','#ac77ff','#ff9bdb'].forEach((col,i)=>grad.addColorStop(i/3,col));
ctx.strokeStyle=grad;ctx.lineWidth=2.4;ctx.globalAlpha=.76;
for(let k=0;k<88;k++){
 const u=k*tau/88;ctx.beginPath();
 for(let j=0;j<=560;j++){
  const t=j*tau/560,r=320+105*Math.cos(3*t+.7)+104*Math.cos(u+2*t);
  const a=2*t+.23*Math.sin(u+2*t);
  ctx.lineTo(r*Math.cos(a),r*Math.sin(a)*.86+70*Math.sin(t*3+.7)+44*Math.sin(u+2*t))
 }
 ctx.closePath();ctx.stroke()
}
ctx.fillStyle='#fff';ctx.globalAlpha=1;
for(const a of [.4,2.8,4.3,5.3]){ctx.save();ctx.translate(505*Math.cos(a),505*Math.sin(a));ctx.beginPath();for(let q=0;q<8;q++){let r=q%2?5:24;ctx.lineTo(r*Math.cos(q*tau/8),r*Math.sin(q*tau/8))}ctx.fill();ctx.restore()}

document.querySelectorAll('.railway-board svg').forEach(svg=>{
 const box=document.createElement('div'), btn=document.createElement('button');
 box.className='diagram-view';
 svg.before(box);
 box.append(svg);
 box.after(btn);
 btn.type='button';
 btn.className='diagram-toggle';
 btn.textContent='Enlarge diagram +';
 btn.setAttribute('aria-expanded','false');
 btn.onclick=()=>{
  const zoom=box.classList.toggle('zoom');
  btn.setAttribute('aria-expanded',String(zoom));
  btn.textContent=zoom?'Fit diagram −':'Enlarge diagram +';
  box.tabIndex=zoom?0:-1;
  box.scrollLeft=(box.scrollWidth-box.clientWidth)/2;
 };
});


;document.querySelectorAll('.project-card').forEach((card,i)=>{
 const id=['govgrid','railway','freshcart','bmi'][i]
 const img=new Image()
 img.alt=card.querySelector('h3').textContent+' project screenshot'
 img.onload=()=>{
 const a=document.createElement('a')
 a.className='photo-open';a.href=img.src;a.target='_blank';a.rel='noopener';a.append(img)
 card.firstElementChild.replaceWith(a)
 }
 fetch('./photos/'+id+'.png',{method:'HEAD'}).then(r=>{if(r.ok)img.src=r.url}).catch(()=>{})
})
const shareButton=document.getElementById('share')
shareButton.onclick=async()=>{
 const url=location.origin+'/'
 try{
 if(navigator.share)await navigator.share({title:document.title,url})
 else{await navigator.clipboard.writeText(url);shareButton.textContent='Link copied'}
 }catch(e){if(e.name!=='AbortError')prompt('Copy portfolio link',url)}
}
