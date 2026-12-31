(()=>{let S=null;
const W=800,H=400,SP=[[250,200],[550,200],[400,110],[400,290],[290,130],[510,270]],CL=['#66001F','#d63447','#23834a','#e8a200','#7a3db8','#222'];
const FX={heavy:['🏋️','Важкий: тебе не зрушити',8],light:['🎈','Легкий як кулька: відлітаєш далеко',8],spikes:['🥾','Шипи: не ковзаєш',8],soap:['🧼','Мило під ногами',7],dash:['⚡','Ривки без відпочинку',6],bear:['🐻','Ведмежа сила',8],dizzy:['🌀','Ходиш навпаки',5],ring:['🛟','Круг: один раз врятує',20]};
const T=[];for(let y=60;y<=340;y+=40)for(let x=120;x<=680;x+=40)if(((x-400)/300)**2+((y-200)/165)**2<=1)T.push([x,y]);
const tileAt=(x,y)=>T.findIndex(t=>Math.abs(x-t[0])<=20&&Math.abs(y-t[1])<=20);
window.stopIce=()=>{if(S){S.off();S=null}};
window.startIce=R=>{const g=R.game;if(S&&S.id==g.id){S.R=R;return}window.stopIce();const{oval,person}=window.art;
const el=document.createElement('div');el.className='snow';el.innerHTML='<canvas></canvas><div>Переверни телефон ↻</div><button>Вийти</button>';document.body.append(el);
const cv=el.querySelector('canvas'),c=cv.getContext('2d'),ref=db.ref(`ice/${rid}/${g.id}`),i=Math.max(0,g.order.indexOf(me));
const my={x:SP[i][0],y:SP[i][1],vx:0,vy:0,out:0},O={},V={},ptr={},eff={},gifts={},cr={};
const rnd=n=>Math.abs(Math.sin(n*12.9898+g.id%997)*43758.5)%1,score=t=>((t[0]-400)/300)**2+((t[1]-200)/165)**2,
order=T.map((t,n)=>[n,score(t)+rnd(n)*.4]).sort((a,b)=>b[1]-a[1]),rank=[];order.forEach(([n],k)=>rank[n]=k);
let parts=[],face=[1,0],prev=0,sent=0,cool=0,dashT=0,hitT=0,penT=0,spawn=Date.now(),msg='',mt=0,done=false,raf,view=[0,0,1],walk=0;
const has=k=>eff[k]>Date.now(),nm=p=>S.R.players[p]?.n||'?',isOut=p=>p==me?my.out:O[p]?.out;
const fallen=()=>Math.max(0,Math.min(T.length-4,Math.floor((Date.now()-g.id-7000)/1100)));
const gone=n=>n<0||rank[n]<fallen()||(cr[n]&&Date.now()-cr[n]>1500);
const burst=(x,y,f)=>{for(let n=0;n<18;n++)parts.push({x,y,vx:Math.cos(n*.35)*(30+n*7),vy:Math.sin(n*.35)*(30+n*7),l:.6,f})};
ref.child('p').on('value',s=>{const v=s.val()||{};for(const p in v){if(p==me)continue;if(v[p].out&&!O[p]?.out){burst(v[p].x,v[p].y,'#bfe3ff');msg='💦 '+nm(p)+' у воді!';mt=Date.now()+1800}O[p]=v[p]}});
ref.child('c').on('child_added',s=>{cr[s.val().n]=Date.now()});
ref.child('u').on('child_added',s=>{gifts[s.key]={...s.val(),born:Date.now()}});ref.child('u').on('child_removed',s=>{delete gifts[s.key]});
const dash=()=>{const now=Date.now();if(my.out||now<cool)return;cool=now+(has('dash')?400:2000);dashT=now+300;my.vx+=face[0]*300;my.vy+=face[1]*300};
cv.onpointerdown=e=>{cv.setPointerCapture?.(e.pointerId);const l=e.clientX<innerWidth/2;
 if(my.out){const n=tileAt((e.clientX-view[0])/view[2],(e.clientY-view[1])/view[2]);if(!gone(n)&&!cr[n]&&Date.now()>penT){penT=Date.now()+5000;ref.child('c').push().set({n});return}}else if(!l){dash();return}
 ptr[e.pointerId]={l,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY}};
cv.onpointermove=e=>{const p=ptr[e.pointerId];if(p){p.x=e.clientX;p.y=e.clientY}};
cv.onpointerup=cv.onpointercancel=e=>delete ptr[e.pointerId];
el.querySelector('button').onclick=()=>act.leave();
function penguin(x,y,n){oval(c,x,y+8,16,6,'#ffffff55');oval(c,x,y,10,13,'#1c1c2b');oval(c,x,y+3,6,9,'#fff');oval(c,x-3,y-6,1.6,1.6,'#fff');oval(c,x+3,y-6,1.6,1.6,'#fff');oval(c,x,y-2,4,2.5,'#f0961f');oval(c,x,y+4,7,2.5,CL[n])}
function frame(t){const dt=Math.min((t-prev)/1000||0,.05),now=Date.now();prev=t;
 const L=Object.values(ptr).find(p=>p.l);let ix=0,iy=0;
 if(L){const dx=L.x-L.x0,dy=L.y-L.y0,d=Math.hypot(dx,dy);if(d>8){const m=has('dizzy')?-1:1;ix=m*dx/d;iy=m*dy/d;face=[ix,iy];walk+=dt*12}}
 if(my.out){my.x=Math.min(W-15,Math.max(15,my.x+ix*90*dt));my.y=Math.min(H-15,Math.max(20,my.y+iy*90*dt))}
 else{const grip=has('spikes')?6:has('soap')?.5:1.7,acc=has('spikes')?900:320;my.vx+=ix*acc*dt;my.vy+=iy*acc*dt;const k=Math.exp(-grip*dt);my.vx*=k;my.vy*=k;
  for(const p of g.order){const q=O[p];if(p==me||!q||q.out)continue;const dx=my.x-q.x,dy=my.y-q.y,d=Math.hypot(dx,dy)||1;if(d>26)continue;const nx=dx/d,ny=dy/d,w=(has('heavy')?.35:has('light')?2:1)*(q.pw?2:1);
   my.x+=nx*(26-d)*.5;my.y+=ny*(26-d)*.5;const rel=(q.vx-my.vx)*nx+(q.vy-my.vy)*ny;if(rel>0){my.vx+=nx*rel*.9*w;my.vy+=ny*rel*.9*w}
   if(now>hitT){hitT=now+400;const f=(q.d?260:60)*w;my.vx+=nx*f;my.vy+=ny*f;burst((my.x+q.x)/2,(my.y+q.y)/2,'#fff')}}
  my.x+=my.vx*dt;my.y+=my.vy*dt;
  if(gone(tileAt(my.x,my.y))){burst(my.x,my.y,'#bfe3ff');if(has('ring')){delete eff.ring;const s=T[order[order.length-1][0]];Object.assign(my,{x:s[0],y:s[1],vx:0,vy:0});msg='🛟 Врятував круг!'}else{my.out=1;msg='💦 Ти пінгвін! Тапни по крижині';for(const id in ptr)delete ptr[id]}mt=now+2500}}
 my.d=now<dashT?1:0;my.pw=has('bear')?1:0;
 if(now-sent>80){sent=now;ref.child('p/'+me).set({x:my.x|0,y:my.y|0,vx:my.vx|0,vy:my.vy|0,out:my.out,d:my.d,pw:my.pw})}
 if(now-spawn>5000&&g.order.find(p=>S.R.players[p]?.on)==me){spawn=now;const free=T.filter((_,n)=>!gone(n));const s=free[Math.random()*free.length|0];if(s&&Object.keys(gifts).length<2)ref.child('u').push().set({x:s[0],y:s[1]})}
 for(const id in gifts){const u=gifts[id];if(gone(tileAt(u.x,u.y))){delete gifts[id];ref.child('u/'+id).remove()}
  else if(now-u.born>1500&&!my.out&&Math.hypot(u.x-my.x,u.y-my.y)<22){delete gifts[id];ref.child('u/'+id).remove();const K=Object.keys(FX),f=K[Math.random()*K.length|0];eff[f]=now+FX[f][2]*1000;msg=FX[f][0]+' '+FX[f][1];mt=now+2500}}
 parts=parts.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;return(p.l-=dt)>0});
 const d=devicePixelRatio||1,w=innerWidth,h=innerHeight,k2=Math.min(w/W,h/H);view=[(w-W*k2)/2,(h-H*k2)/2,k2];
 if(cv.width!=(w*d|0)||cv.height!=(h*d|0)){cv.width=w*d;cv.height=h*d}
 c.setTransform(d,0,0,d,0,0);c.fillStyle='#0f3a63';c.fillRect(0,0,w,h);c.save();c.translate(view[0],view[1]);c.scale(k2,k2);
 c.strokeStyle='#5fa8d355';c.lineWidth=2;for(let n=0;n<45;n++){c.beginPath();c.arc((n*173+now*.012)%W,(n*89)%H+Math.sin(now/500+n)*3,11,.3,2.8);c.stroke()}
 T.forEach(([x,y],n)=>{if(!gone(n)){c.fillStyle='#5f93bd';c.fillRect(x-20,y-12,41,42)}});
 T.forEach(([x,y],n)=>{if(gone(n))return;const warn=cr[n]||rank[n]<fallen()+3,s=warn?Math.sin(now/40+n)*1.5:0;c.fillStyle=warn?'#c3ddf2':rnd(n)>.5?'#f4faff':'#e6f2fc';c.fillRect(x-20+s,y-20,41,41);oval(c,x-8+s,y-9,6,2,'#fff');
  if(warn){c.strokeStyle='#2d6a99';c.beginPath();c.moveTo(x-18,y-6);c.lineTo(x-4,y+3);c.lineTo(x+2,y-8);c.moveTo(x-4,y+3);c.lineTo(x+8,y+18);c.stroke()}});
 c.textAlign='center';c.textBaseline='middle';c.font='26px sans-serif';c.fillStyle='#000';for(const u of Object.values(gifts))c.fillText('🎁',u.x,u.y-Math.max(0,1-(now-u.born)/1500)*200);
 g.order.forEach((p,n)=>{const q=p==me?my:O[p];if(!q||!S.R.players[p])return;let x=q.x,y=q.y,v=V[p]=V[p]||{x,y,a:1.5,w:0};
  if(p!=me){const k=Math.min(1,dt*14),mx=(q.x+q.vx*.08-v.x)*k,my2=(q.y+q.vy*.08-v.y)*k;v.x+=mx;v.y+=my2;x=v.x;y=v.y;if(Math.hypot(mx,my2)>.4){v.a=Math.atan2(my2,mx);v.w+=dt*13}}
  if(q.out)penguin(x,y+Math.sin(now/250+n)*3,n);else{if(q.d)oval(c,x,y,20,20,'#e8a20066');person(c,x,y,p==me?Math.atan2(face[1],face[0]):v.a,CL[n],p==me?walk:v.w)}
  c.fillStyle=p==me?'#e8a200':'#66001F';c.font='bold 14px sans-serif';c.fillText(nm(p),x,y-35)});
 for(const p of parts)oval(c,p.x,p.y,3,3,p.f);
 for(let n=0;n<45;n++)oval(c,(n*137+Math.sin(now/900+n)*20+W)%W,(n*71+now*.025)%H,1.6,1.6,'#fffa');
 c.fillStyle='#fff';c.font='bold 17px sans-serif';c.fillText(mt>now?msg:now-g.id<7000?'Крижина трісне за '+Math.ceil((g.id+7000-now)/1000):'',W/2,18);
 c.fillText(Object.keys(eff).filter(has).map(f=>FX[f][0]+' '+Math.ceil((eff[f]-now)/1000)).join('   '),W/2,H-14);c.restore();
 if(!my.out){oval(c,w-70,h-70,40,40,now<cool?'#ffffff44':'#e8a200');c.fillStyle='#66001F';c.font='bold 15px sans-serif';c.fillText('РИВОК',w-70,h-70)}
 c.strokeStyle='#e8a200';c.lineWidth=3;for(const p of Object.values(ptr)){c.beginPath();c.arc(p.x0,p.y0,34,0,7);c.stroke();c.beginPath();c.moveTo(p.x0,p.y0);c.lineTo(p.x,p.y);c.stroke()}
 raf=requestAnimationFrame(frame)}
const win=setInterval(()=>{const a=g.order.filter(p=>S.R.players[p]?.on&&!isOut(p));if(a.length<2&&!done){done=true;change(r=>{if(r.status!='play'||r.game.id!=g.id)return false;r.status='end';r.game.winner=a[0]||''})}},700);
S={id:g.id,R,off(){cancelAnimationFrame(raf);clearInterval(win);['p','c','u'].forEach(k=>ref.child(k).off());el.remove()}};
raf=requestAnimationFrame(frame)}})();
