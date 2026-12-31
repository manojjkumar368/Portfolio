(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i),net=$('net'),wv=$('wave'),n=net.getContext('2d'),w=wv.getContext('2d');
let W,H,mx=-999,my=-999,t=0;
const dots=Array.from({length:55},()=>[Math.random(),Math.random(),(Math.random()-.5)/1500,(Math.random()-.5)/1500]);
function size(){W=net.width=innerWidth;H=net.height=innerHeight;wv.width=wv.clientWidth;wv.height=120}
addEventListener('resize',size);size();
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
addEventListener('scroll',()=>$('bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%');
function draw(){t+=.04;n.clearRect(0,0,W,H);
const P=dots.map(d=>{d[0]=(d[0]+d[2]+1)%1;d[1]=(d[1]+d[3]+1)%1;return[d[0]*W,d[1]*H]});
P.forEach((a,i)=>{n.fillStyle='#cfd9f5';n.fillRect(a[0],a[1],2,2);P.slice(i+1).concat([[mx,my]]).forEach(b=>{const l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(l<130){n.strokeStyle=`rgba(207,217,245,${.35*(1-l/130)})`;n.beginPath();n.moveTo(...a);n.lineTo(...b);n.stroke()}})});
w.clearRect(0,0,wv.width,120);w.strokeStyle='#4da3ff';w.lineWidth=2;w.beginPath();
for(let x=0;x<=wv.width;x+=3){const y=60+Math.sin(x/28-t*2)*22*Math.sin(x/170+t/2)+(Math.sin(x/90-t)>.9?-18:0);x?w.lineTo(x,y):w.moveTo(x,y)}w.stroke();
}
if(!calm)document.querySelectorAll('article').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(600px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`};c.onpointerleave=()=>c.style.transform=''})})();
