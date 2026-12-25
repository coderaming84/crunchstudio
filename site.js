/* Crunch Studio website: the playable scene at the top and the rocket on the flight path. The art comes from the game itself. */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2,$=i=>document.getElementById(i);

/* ---------- the scene: friends run over a planet towards you; as in the game, a tap counts only while a friend is in the ring ---------- */
const cv=$('scene'),c=cv.getContext('2d'),art=new Image(),kitty=new Image(),CW=174,CH=188,WORDS=['BOING','SQUEAK','CRUNCH','POP'],COL=['#ffc44d','#ff8fd3','#5fe9ff','#c9b4ff'];
const FROM=.93,TO=1.08,inRing=f=>!f.sq&&!f.off&&f.z>=FROM&&f.z<=TO;
let W=0,H=0,back=null,run=[],bits=[],score=0,streak=0,tap=[-9,-9,-9],t=0,last=0,raf=0,next=0,turn=0,seenIt=true,sound=true,ac=null;
const wide=()=>W>900,cx=()=>wide()?W*.7:W*.5,hor=()=>H*.61,near=()=>H*(wide()?.93:.9),laneW=()=>wide()?Math.min(W*.13,185):W*.29;
/* z: 0 far away on the horizon, 1 at the ring close to you */
const at=(lane,z)=>{const k=.13+.87*z*z;return{x:cx()+lane*laneW()*k,y:hor()+(near()-hor())*(k-.13)/.87,k}};
const size=()=>(wide()?Math.min(W*.1,150):Math.min(W*.27,130))/CW;
function paint(){
 const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;
 back=document.createElement('canvas');back.width=W*d;back.height=H*d;const b=back.getContext('2d');b.scale(d,d);
 let s=7;const R=()=>(s=s*16807%2147483647)/2147483647,disc=(x,y,r,f)=>{b.fillStyle=f;b.beginPath();b.arc(x,y,r,0,TAU);b.fill()};
 for(let i=0;i<W*H/5200;i++){const y=R()*hor()*.86;b.globalAlpha=(.35+R()*.65)*(1-y/hor()*.7);disc(R()*W,y,R()<.08?2.1:.5+R(),'#fff')}b.globalAlpha=1;
 /* the big ringed planet, with its shadow side */
 const px=wide()?W*.86:W*.86,py=hor()-(wide()?H*.27:H*.1),pr=wide()?Math.min(W*.115,150):W*.15,ring=(a,z)=>{b.save();b.translate(px,py);b.rotate(-.32);b.lineWidth=pr*.17;b.strokeStyle='#ffd98a';b.beginPath();b.ellipse(0,0,pr*1.72,pr*.42,0,a,z);b.stroke();b.lineWidth=pr*.05;b.strokeStyle='#ff9f6b';b.beginPath();b.ellipse(0,0,pr*1.5,pr*.35,0,a,z);b.stroke();b.restore()};
 ring(Math.PI,TAU);b.save();b.beginPath();b.arc(px,py,pr,0,TAU);b.clip();disc(px,py,pr,'#ff8a5c');b.fillStyle='#ffb07a';for(const[y,h]of[[-.62,.2],[-.1,.26],[.5,.16]]){b.beginPath();b.ellipse(px,py+pr*y,pr*1.2,pr*h*.6,-.32,0,TAU);b.fill()}b.fillStyle='#8c2a6d99';b.beginPath();b.arc(px,py,pr*1.5,0,TAU);b.arc(px-pr*.36,py-pr*.3,pr*1.08,0,TAU,true);b.fill();b.restore();ring(0,Math.PI);
 const mx=wide()?W*.56:W*.12,my=hor()-(wide()?H*.33:H*.13),mr=wide()?34:17;disc(mx,my,mr,'#5fe9ff');b.save();b.beginPath();b.arc(mx,my,mr,0,TAU);b.clip();b.fillStyle='#1b6fa8aa';b.beginPath();b.arc(mx,my,mr*2,0,TAU);b.arc(mx-mr*.4,my-mr*.35,mr,0,TAU,true);b.fill();b.restore();
 /* hills far away, then the ground you stand on */
 const hill=(col,a,f,p,y)=>{b.fillStyle=col;b.beginPath();b.moveTo(0,H);for(let x=0;x<=W+10;x+=10)b.lineTo(x,y-Math.abs(Math.sin(x/W*f+p))*a);b.lineTo(W,H);b.fill()};
 hill('#7a1f78',H*.075,7,.4,hor()+4);hill('#4f1a70',H*.05,11,2,hor()+6);
 const g=b.createLinearGradient(0,hor(),0,H);g.addColorStop(0,'#5b3bb8');g.addColorStop(1,'#1b0f45');b.fillStyle=g;b.beginPath();b.moveTo(0,H);b.lineTo(0,hor()+H*.035);b.quadraticCurveTo(W/2,hor()-H*.035,W,hor()+H*.035);b.lineTo(W,H);b.fill();
 for(let i=0;i<(wide()?26:12);i++){const z=R(),y=hor()+H*.05+z*z*(H-hor()),x=R()*W,r=(8+R()*26)*(.3+z);b.fillStyle='#2c1a6b';b.beginPath();b.ellipse(x,y,r,r*.32,0,0,TAU);b.fill();b.fillStyle='#7f62d6';b.beginPath();b.ellipse(x,y-r*.07,r*.98,r*.3,0,Math.PI*1.02,Math.PI*1.98);b.lineWidth=2;b.strokeStyle='#8d72e0';b.stroke()}
 for(const l of[-1,0,1]){const a=at(l,0),z=at(l,1.12),q=laneW()*.42;b.fillStyle='#ffffff1f';b.beginPath();b.moveTo(a.x-q*a.k,a.y);b.lineTo(a.x+q*a.k,a.y);b.lineTo(z.x+q*z.k,z.y);b.lineTo(z.x-q*z.k,z.y);b.fill();
  b.strokeStyle=['#ff5fc4','#ffc44d','#5fe9ff'][l+1];b.lineWidth=2.5;for(const e of[-1,1]){b.beginPath();b.moveTo(a.x+e*q*a.k,a.y);b.lineTo(z.x+e*q*z.k,z.y);b.stroke()}
  const p=at(l,1);b.lineWidth=5;b.beginPath();b.ellipse(p.x,p.y,q*.86,q*.27,0,0,TAU);b.stroke()}
}
const spawn=z=>{const lane=[0,-1,1,0,1,-1][turn%6];run.push({lane,z,i:turn*3%8,who:turn++,sq:0,off:0})};
function friend(f){
 const p=at(f.lane,f.z),s=size()*p.k,gone=f.off?(t-f.off):0;let sx=1,sy=1,m=0,x=p.x,y=p.y,a=1,hop=0;
 if(f.sq){const u=t-f.sq;m=1;sy=u<.09?1-.62*u/.09:u<.3?.38:Math.max(.02,.38+(u-.3)*1.5);sx=1+(1-Math.min(1,sy))*.75;if(u>.3){y-=(u-.3)*(u-.3)*H*1.6;sx=sy=1;a=1-(u-.75)*3}}
 else if(gone){m=2;x+=(f.lane||(f.i%2?1:-1))*gone*W*.5}
 if(!f.sq&&!calm)hop=Math.abs(Math.sin(t*7+f.who))*13*p.k;
 c.globalAlpha=Math.max(0,Math.min(1,a));
 c.fillStyle='#0c052455';c.beginPath();c.ellipse(x,p.y+3*p.k,46*s*sx*1.2,13*s,0,0,TAU);c.fill();
 if(!f.sq){c.strokeStyle='#fff';c.lineCap='round';c.lineWidth=11*s;const k=calm?0:Math.sin(t*14+f.who)*13*s;for(const e of[-1,1]){c.beginPath();c.moveTo(x+e*16*s,y-hop-20*s);c.lineTo(x+e*16*s+e*k,y-3*s);c.stroke()}}
 c.save();c.translate(x,y-hop-(f.sq?0:12*s));c.scale(sx,sy);if(!calm&&!f.sq)c.rotate(Math.sin(t*7+f.who)*.07);c.drawImage(art,f.i*CW,m*CH,CW,CH,-CW*s/2,-CH*s,CW*s,CH*s);c.restore();c.globalAlpha=1}
function frame(now){
 const dt=Math.min(.05,(now-last)/1000||0);last=now;t+=dt;const d=cv.width/W;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.drawImage(back,0,0);c.setTransform(d,0,0,d,0,0);
 if(kitty.complete&&kitty.naturalWidth){const h=wide()?H*.2:H*.12,w=h*238/330,x=(wide()?W*.66:W*.34)+Math.sin(t*.45)*(wide()?W*.05:W*.12),y=hor()-h*(wide()?1.32:1.12)+Math.sin(t*1.7)*7;c.drawImage(kitty,x-w/2,y,w,h)}
 if(!calm){if(t>next){spawn(0);next=t+(wide()?1.05:1.2)}for(const f of run)if(!f.sq&&!f.off){f.z+=dt*(.3+Math.min(.12,score*.004));if(f.z>TO){f.off=t;if(streak){streak=0;tell()}}}}
 /* the ring lights up while a friend is in it */
 for(const l of[-1,0,1]){const on=run.some(f=>f.lane===l&&inRing(f)),u=(t-tap[l+1])/.25;if(!on&&u>1)continue;const p=at(l,1),q=laneW()*.42,k=['#ff5fc4','#ffc44d','#5fe9ff'][l+1];c.beginPath();c.ellipse(p.x,p.y,q*.86,q*.27,0,0,TAU);if(on){c.globalAlpha=.55;c.fillStyle=k;c.fill()}c.globalAlpha=1;c.lineWidth=on?8:5;c.strokeStyle=on?'#fff':k;c.stroke();if(u<1){c.globalAlpha=1-u;c.lineWidth=5;c.strokeStyle='#fff';c.beginPath();c.ellipse(p.x,p.y,q*(.86+u*.35),q*(.27+u*.11),0,0,TAU);c.stroke();c.globalAlpha=1}}
 run=run.filter(f=>!(f.sq&&t-f.sq>1.1)&&!(f.off&&t-f.off>1.3));run.sort((a,b)=>a.z-b.z).forEach(friend);
 bits=bits.filter(b=>t-b.t<.9);for(const b of bits){const u=t-b.t;c.globalAlpha=1-u/.9;if(b.s){c.save();c.translate(b.x,b.y-u*70);c.rotate(-.08);c.font='800 '+(wide()?34:26)+'px Unbounded,sans-serif';c.textAlign='center';c.lineWidth=8;c.lineJoin='round';c.strokeStyle='#1b0f45';c.strokeText(b.s,0,0);c.fillStyle=b.c;c.fillText(b.s,0,0);c.restore()}else{c.fillStyle=b.c;c.beginPath();c.arc(b.x+b.vx*u,b.y+b.vy*u+420*u*u,b.r,0,TAU);c.fill()}}c.globalAlpha=1;
 raf=seenIt&&!document.hidden&&(!calm||bits.length||run.some(f=>f.sq))?requestAnimationFrame(frame):0}
const go=()=>{if(!raf&&art.complete&&W){last=performance.now();raf=requestAnimationFrame(frame)}};
/* squish sounds: made ready while the page loads, so that a tap only has to start them. The audio device is woken by the first
   touch or key anywhere on the page and then stays awake, because waking it is what makes a first sound late. */
const SND=[];
const AC=window.AudioContext||window.webkitAudioContext,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
/* 0 to 3 are the four squishes, 4 is the soft tock of a tap that hit nobody */
if(OC)[.42,.17,.16,.12,.09].forEach((d,k)=>{const o=new OC(1,Math.ceil(44100*d),44100),g=o.createGain();g.connect(o.destination);g.gain.setValueAtTime(k==4?.3:.55,0);g.gain.exponentialRampToValueAtTime(k==4?.12:.4,d*.35);g.gain.exponentialRampToValueAtTime(.001,d);
 const nz=o.createBuffer(1,o.length,44100),a=nz.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(k==2?(Math.random()<.13?1:.12):Math.exp(-i/90)*.5);const n=o.createBufferSource();n.buffer=nz;n.connect(g);n.start(0);
 if(k!=2){const v=o.createOscillator(),[f,z,e]=[[260,95,.36],[620,1250,.13],0,[330,880,.09],[230,130,.08]][k];v.type=k==1?'triangle':'sine';v.frequency.setValueAtTime(f,0);v.frequency.exponentialRampToValueAtTime(z,e);if(!k){const l=o.createOscillator(),lg=o.createGain();l.frequency.value=17;lg.gain.value=46;l.connect(lg).connect(v.frequency);l.start(0)}v.connect(g);v.start(0)}
 o.oncomplete=e=>{SND[k]=e.renderedBuffer};o.startRendering()});
const wake=()=>{if(!sound||!AC)return;try{if(!ac)ac=new AC({latencyHint:'interactive'});if(ac.state!='running')ac.resume()}catch(e){}};
for(const e of['pointerdown','keydown','touchstart'])addEventListener(e,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
/* a phone can let the sound engine stand still although it says that it runs, for example after headphones were connected: then the next tap gets a new one */
let at0=-1,stuck=0;const alive=()=>{const c=ac;at0=c.currentTime;clearTimeout(stuck);stuck=setTimeout(()=>{if(ac===c&&!document.hidden&&c.currentTime===at0){ac=null;try{c.close()}catch(e){}}},400)};
function squish(k){if(!sound||!ac||!SND[k])return;alive();const s=ac.createBufferSource();s.buffer=SND[k];s.playbackRate.value=.94+Math.random()*.12;s.connect(ac.destination);s.start()}
const tell=()=>{$('score').textContent=score?`${score} squished`+(streak>1?`, ${streak} in a row`:''):'Tap the circle when a friend is in it'};
/* a tap belongs to the lane under the finger. It squishes the friend in that ring; anywhere else it only says why not */
function press(l){tap[l+1]=t;const p=at(l,1),f=run.find(f=>f.lane===l&&inRing(f)),say=(s,k,y=0)=>bits.push({t,x:p.x,y:p.y-CH*size()*.75+y,s,c:k});
 if(!f){const n=run.some(f=>f.lane===l&&!f.sq&&!f.off&&f.z>.45);squish(4);say(n?'Too early':'Nobody here','#fff',50);if(streak){streak=0;tell()}go();return}
 const q=at(l,f.z),k=f.who%4;squish(k);f.sq=t;score++;streak++;tell();say(WORDS[k]+'!',COL[k]);for(let i=0;i<14;i++)bits.push({t,x:q.x,y:q.y-20,vx:(Math.random()-.5)*430,vy:-(90+Math.random()*260),r:2+Math.random()*5,c:COL[i%4]});if(calm)run.push({lane:l,z:1,i:turn*3%8,who:turn++,sq:0,off:0});go()}
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(y<hor())return;let l=0,bd=1e9;for(const i of[-1,0,1]){const d=Math.abs(x-at(i,1).x);if(d<bd){bd=d;l=i}}const p=at(l,1);if(bd<laneW()*.5&&y>p.y-CH*size()&&y<p.y+laneW()*.3)press(l);else if(!bits.some(b=>b.s)){bits.push({t,x:at(0,1).x,y:near()-CH*size()*.75+50,s:'Tap in the circle',c:'#fff'});go()}});
addEventListener('keydown',e=>{const l={ArrowLeft:-1,ArrowDown:0,ArrowRight:1,1:-1,2:0,3:1}[e.key];if(l==null||!seenIt||e.key=='ArrowDown'||/INPUT|TEXTAREA/.test(e.target.tagName))return;press(l)});
$('snd').addEventListener('click',()=>{sound=!sound;wake();$('snd').textContent=sound?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',sound)});
const size0=()=>{if(cv.clientWidth==W&&Math.abs(cv.clientHeight-H)<2)return;paint();if(raf){cancelAnimationFrame(raf);raf=0}go()};
art.onload=()=>{paint();(calm?[1,.8,.55,.28]:[.8,.55,.28]).forEach(spawn);next=.7;go()};art.src='/img/friends.webp';kitty.src='/img/boss5.webp';kitty.onload=go;
new ResizeObserver(()=>{if(art.complete&&art.naturalWidth)size0()}).observe(cv);
new IntersectionObserver(e=>{seenIt=e[0].isIntersecting;if(seenIt)go()}).observe(cv);document.addEventListener('visibilitychange',()=>{if(!document.hidden)go()});

/* ---------- the flight path: a line through the ten planets, and a rocket that flies along as you scroll ---------- */
const route=$('route'),NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),far=document.createElementNS(NS,'path'),done=document.createElementNS(NS,'path');svg.id='path';svg.setAttribute('aria-hidden','true');far.setAttribute('class','far');done.setAttribute('class','gone');svg.append(far,done);
const ship=document.createElement('li');ship.id='ship';ship.setAttribute('aria-hidden','true');ship.style.cssText='display:block;padding:0;z-index:2';
ship.innerHTML='<svg viewBox="0 0 78 112" width="100%" height="100%" style="overflow:visible"><path d="M29 84q10 40 10 40t10-40z" fill="#ff7a3d"/><path d="M33 84q6 24 6 24t6-24z" fill="#ffe08a"/><path d="M18 58 4 82l3 10 14-9zM60 58l14 24-3 10-14-9z" fill="#ff5fc4"/><path d="M39 0C58 18 62 44 58 86H20C16 44 20 18 39 0z" fill="#fff"/><path d="M39 0C58 18 62 44 58 86H45C50 44 48 18 39 0z" fill="#d9d0f2"/><path d="M39 0c9 8 14 18 17 28H22C25 18 30 8 39 0z" fill="#ff5fc4"/><circle cx="39" cy="50" r="17" fill="#1b0f45"/><g clip-path="circle(14px at 39px 50px)"><rect x="24" y="35" width="30" height="30" fill="#5fe9ff"/></g><circle cx="39" cy="50" r="15.5" fill="none" stroke="#ffc44d" stroke-width="4"/></svg><span style="position:absolute;left:50%;top:44.6%;width:174px;height:150px;background:url(/img/friends.webp) 0 0/1392px 564px;transform:translate(-50%,-50%) scale(.2)"></span>';
route.append(ship);route.prepend(svg);
let len=0,pts=null;
function line(){const b=route.getBoundingClientRect(),p=[...route.querySelectorAll('.planet')].map(e=>{const r=e.getBoundingClientRect();return[r.left-b.left+r.width/2,r.top-b.top+r.height/2]});let d=`M${p[0]}`;for(let i=1;i<p.length;i++){const[a,q]=p[i-1],[x,y]=p[i],m=(q+y)/2;d+=`C${a} ${m} ${x} ${m} ${x} ${y}`}
 far.setAttribute('d',d);done.setAttribute('d',d);len=far.getTotalLength();pts=[];const n=240;for(let i=0;i<=n;i++){const o=far.getPointAtLength(len*i/n);pts.push([o.x,o.y])}fly()}
function fly(){if(!pts)return;const b=route.getBoundingClientRect(),y=calm?0:innerHeight*.56-b.top;let i=pts.findIndex(p=>p[1]>=y);if(i<0)i=pts.length-1;i=Math.max(1,i);const[x0,y0]=pts[i-1],[x1,y1]=pts[i],k=Math.max(0,Math.min(1,(y-y0)/((y1-y0)||1))),x=x0+(x1-x0)*k,yy=y0+(y1-y0)*k,a=Math.atan2(y1-y0,x1-x0)+Math.PI/2;ship.style.transform=`translate(${x}px,${yy}px) rotate(${a}rad)`;const g=len*(i-1+k)/(pts.length-1);done.style.strokeDasharray=`${g} ${len}`}
let tick=0;addEventListener('scroll',()=>{if(!tick){tick=1;requestAnimationFrame(()=>{tick=0;fly()})}},{passive:true});new ResizeObserver(line).observe(route);
const eye=new IntersectionObserver(e=>e.forEach(x=>x.target.classList.toggle('on',x.isIntersecting)),{rootMargin:'80px'});route.querySelectorAll('li:not(#ship)').forEach(l=>eye.observe(l));
}
