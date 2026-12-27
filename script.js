const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=$('#menu'),nav=$('#nav');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')));
$$('.r').forEach(e=>io.observe(e));
const photos=$$('.hero .passport img');
const swap=()=>photos.forEach(p=>p.classList.toggle('on'));
$('#swap').onclick=swap;if(!calm)setInterval(swap,6000);
if(!calm)$$('.tilt').forEach(el=>{
  const base=el.classList.contains('book')?-24:0;
  el.onpointermove=e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.transform=`perspective(900px) rotateY(${base+x*16}deg) rotateX(${-y*10}deg)`};
  el.onpointerleave=()=>el.style.transform='';
});
// Address is assembled here so it never appears as page text
const to=['sujalballari8147','gmail.com'].join('@');
$('#mail').onclick=()=>location.href='mailto:'+to;
$('#form').onsubmit=e=>{
  e.preventDefault();
  const d=new FormData(e.target),q=encodeURIComponent;
  location.href=`mailto:${to}?subject=${q(d.get('subject'))}&body=${q(d.get('message')+'\n\n'+d.get('name')+' ('+d.get('email')+')')}`;
  $('#status').textContent='Your email app should open. The message is not sent until you press send there.';
};
const c=$('#dots'),g=c.getContext('2d');
const dots=Array.from({length:45},()=>[Math.random(),Math.random(),Math.random()+.5]);
function draw(){
  c.width=c.offsetWidth;c.height=c.offsetHeight;g.fillStyle='#3478F677';
  for(const p of dots){p[1]=(p[1]-.0004*p[2]+1)%1;g.beginPath();g.arc(p[0]*c.width,p[1]*c.height,p[2]*1.5,0,7);g.fill()}
  if(!calm)requestAnimationFrame(draw);
}
draw();
