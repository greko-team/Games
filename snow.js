(()=>{let S=null;
const W=800,H=400,T=[[150,90],[330,70],[520,120],[680,70],[110,300],[290,250],[460,320],[640,280],[400,190]],
SP=[[50,50],[750,350],[750,50],[50,350],[400,35],[400,365]],CL=['#66001F','#2463c9','#23834a','#e8a200','#7a3db8','#222'];
const tree=(x,y,r)=>T.some(t=>Math.hypot(x-t[0],y-t[1])<r+16);
const FX={ghost:['👻','Привид: ти без слідів',8],smart:['🧲','Хитра сніжка трохи доводить',10],boots:['⚡','Швидкі чоботи',8],triple:['🎯','Три сніжки за раз',7],shield:['🧥','Шуба: гасить одне влучання',15],heart:['❤️','Плюс сердечко',0],torch:['🔦','Ти бачиш усіх',4],spot:['📢','Ой! Тебе всі бачать',6],slow:['🐌','Мокрі валянки',6],dizzy:['🌀','Голова обертом: ходиш навпаки',5]};
const oval=(c,x,y,a,b,f)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=f;c.fill()};
const poly=(c,f,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fillStyle=f;c.fill()};
function yard(){const b=document.createElement('canvas');b.width=W*2;b.height=H*2;const c=b.getContext('2d');c.scale(2,2);c.fillStyle='#dbe7f6';c.fillRect(0,0,W,H);
 for(let i=0;i<40;i++)oval(c,i*197%W,i*113%H,30+i*7%45,12+i*5%18,i%2?'#e8f0fb':'#cfddf1');
 oval(c,230,170,70,38,'#a9cdea');oval(c,220,163,45,20,'#c4e0f5');
 for(let i=0;i<250;i++)oval(c,i*331%W,i*157%H,1.3,1.3,'#fff');
 oval(c,575,215,20,8,'#b9c9e2');oval(c,575,203,15,14,'#fff');oval(c,575,184,10,10,'#fff');poly(c,'#e8862a',575,184,590,187,575,188);oval(c,572,181,1.6,1.6,'#222');oval(c,579,181,1.6,1.6,'#222');c.fillStyle='#66001F';c.fillRect(567,168,16,8);c.fillRect(563,175,24,3);
 for(const[x,y]of T){oval(c,x+6,y+18,24,8,'#a9bbd9');c.fillStyle='#6b4226';c.fillRect(x-4,y+8,8,12);
  for(let k=0;k<3;k++){const t=y+10-k*13,r=24-k*5;poly(c,['#14523a','#1b6647','#22794f'][k],x-r,t,x+r,t,x,t-24);poly(c,'#fff',x-7,t-17,x,t-24,x+7,t-17,x+2,t-15,x-2,t-18)}}
 return b}
function person(c,x,y,a,col,walk){const dx=Math.cos(a),dy=Math.sin(a),s=Math.sin(walk)*5;oval(c,x,y+11,13,5,'#0003');
 oval(c,x-dy*6+dx*s,y+dx*6+dy*s,5,4,'#2b1d1d');oval(c,x+dy*6-dx*s,y-dx*6-dy*s,5,4,'#2b1d1d');
 oval(c,x,y,12,12,col);oval(c,x-dy*12,y+dx*12,4,4,col);oval(c,x+dy*12,y-dx*12,4,4,col);oval(c,x,y-3,11,5,'#FEFCEF');
 oval(c,x,y-10,9,9,'#f2c59b');c.beginPath();c.arc(x,y-13,9.5,Math.PI,0);c.fillStyle=col;c.fill();c.fillStyle='#FEFCEF';c.fillRect(x-10,y-14,20,3);oval(c,x,y-23,4,4,'#fff');
 if(dy>-.6){oval(c,x+dx*4-3,y-8,1.5,1.8,'#222');oval(c,x+dx*4+3,y-8,1.5,1.8,'#222')}}
window.stopSnow=()=>{if(S){S.off();S=null}};
window.startSnow=R=>{const g=R.game;if(S&&S.id==g.id){S.R=R;return}window.stopSnow();
const el=document.createElement('div');el.className='snow';el.innerHTML='<canvas></canvas><div>Переверни телефон ↻</div><button>Вийти</button>';document.body.append(el);
const cv=el.querySelector('canvas'),c=cv.getContext('2d'),ref=db.ref(`snow/${rid}/${g.id}`),i=Math.max(0,g.order.indexOf(me));
const my={x:SP[i][0],y:SP[i][1],hp:3},O={},seen={},last={},ptr={};
const bg=yard(),eff={},gifts={},V={};let parts=[],shake=0,spawn=Date.now(),walk=0,prints=[],balls=[],prev=0,sent=0,key='',cool=0,face=[1,0],msg='',mt=0,done=false,raf;
const nm=p=>S.R.players[p]?.n||'?';
const has=k=>eff[k]>Date.now(),hp=p=>p==me?my.hp:O[p]?.hp??3;
const step=(p,x,y)=>{if(p==me?has('ghost'):O[p]?.gh){delete last[p];return}const l=last[p];if(!l||Math.hypot(x-l[0],y-l[1])>22){if(l)prints.push({x,y,a:Math.atan2(y-l[1],x-l[0]),t:Date.now()});last[p]=[x,y]}};
ref.child('p').on('value',s=>{const v=s.val()||{};for(const p in v){if(p==me)continue;if(v[p].hp<hp(p)){msg='💥 Влучили: '+nm(p);mt=Date.now()+1500}O[p]=v[p];step(p,v[p].x,v[p].y)}});
ref.child('u').on('child_added',s=>{gifts[s.key]={...s.val(),born:Date.now()}});ref.child('u').on('child_removed',s=>{delete gifts[s.key]});
const throwBall=(ux,uy)=>{const b=ref.child('b').push();b.set({o:me,x:my.x,y:my.y,dx:ux,dy:uy,h:has('smart')?1:0});setTimeout(()=>b.remove(),2000)};
const burst=(x,y,f)=>{for(let n=0;n<14;n++)parts.push({x,y,vx:Math.cos(n*.45)*(40+n*6),vy:Math.sin(n*.45)*(40+n*6),l:.5,f})};
ref.child('b').on('child_added',s=>{const b=s.val();balls.push({...b,born:Date.now()});seen[b.o]=Date.now()+1200});
cv.onpointerdown=e=>{cv.setPointerCapture?.(e.pointerId);ptr[e.pointerId]={l:e.clientX<innerWidth/2,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY}};
cv.onpointermove=e=>{const p=ptr[e.pointerId];if(p){p.x=e.clientX;p.y=e.clientY}};
cv.onpointerup=e=>{const p=ptr[e.pointerId];delete ptr[e.pointerId];if(!p||p.l||my.hp<1||Date.now()<cool)return;
 const dx=p.x-p.x0,dy=p.y-p.y0,d=Math.hypot(dx,dy),[ux,uy]=d>15?[dx/d,dy/d]:face;cool=Date.now()+1000;
 for(const a of has('triple')?[-.28,0,.28]:[0])throwBall(ux*Math.cos(a)-uy*Math.sin(a),ux*Math.sin(a)+uy*Math.cos(a))};
cv.onpointercancel=e=>delete ptr[e.pointerId];
el.querySelector('button').onclick=()=>act.leave();
function frame(t){const dt=Math.min((t-prev)/1000||0,.05),now=Date.now();prev=t;
 const L=Object.values(ptr).find(p=>p.l);
 if(L&&my.hp>0){const dx=L.x-L.x0,dy=L.y-L.y0,d=Math.hypot(dx,dy);if(d>8){const m=has('dizzy')?-1:1,v=has('boots')?180:has('slow')?60:115;face=[m*dx/d,m*dy/d];walk+=dt*v/9;
  const x=Math.min(W-14,Math.max(14,my.x+face[0]*v*dt)),y=Math.min(H-14,Math.max(24,my.y+face[1]*v*dt));
  if(!tree(x,my.y,10))my.x=x;if(!tree(my.x,y,10))my.y=y;step(me,my.x,my.y)}}
 my.gh=has('ghost')?1:0;my.rv=has('spot')?1:0;my.sh=has('shield')?1:0;
 const k=[my.x|0,my.y|0,my.hp,my.gh,my.rv,my.sh]+'';if(k!=key&&now-sent>90){key=k;sent=now;ref.child('p/'+me).set({...my})}
 if(now-spawn>5000&&g.order.find(p=>S.R.players[p]?.on)==me){spawn=now;const x=60+Math.random()*680,y=60+Math.random()*290;if(Object.keys(gifts).length<3&&!tree(x,y,20))ref.child('u').push().set({x,y})}
 for(const id in gifts){const u=gifts[id],age=now-u.born;if(age>15000){delete gifts[id];ref.child('u/'+id).remove()}
  else if(age>1500&&my.hp>0&&Math.hypot(u.x-my.x,u.y-my.y)<22){delete gifts[id];ref.child('u/'+id).remove();const keys=Object.keys(FX),f=keys[Math.random()*keys.length|0];if(f=='heart')my.hp=Math.min(3,my.hp+1);else eff[f]=now+FX[f][2]*1000;msg=FX[f][0]+' '+FX[f][1];mt=now+2500;burst(u.x,u.y,'#e8a200')}}
 balls=balls.filter(b=>{if(b.h){let best,bd=220;for(const p of g.order){const q=p==me?my:O[p];if(p!=b.o&&q&&hp(p)>0){const d=Math.hypot(q.x-b.x,q.y-b.y);if(d<bd){bd=d;best=q}}}
   if(best){let an=Math.atan2(b.dy,b.dx),df=Math.atan2(best.y-b.y,best.x-b.x)-an;df=Math.atan2(Math.sin(df),Math.cos(df));an+=Math.max(-1.4*dt,Math.min(1.4*dt,df));b.dx=Math.cos(an);b.dy=Math.sin(an)}}
  b.x+=b.dx*330*dt;b.y+=b.dy*330*dt;if(now-b.born>1400||tree(b.x,b.y,2)){burst(b.x,b.y,'#fff');return false}
  for(const p of g.order){const q=p==me?my:O[p];if(p!=b.o&&q&&hp(p)>0&&Math.hypot(b.x-q.x,b.y-q.y)<17){burst(b.x,b.y,'#fff');if(p==me){if(has('shield')){delete eff.shield;msg='🧥 Шуба врятувала!'}else{my.hp--;msg='💥 У тебе влучили!';shake=now+350}mt=now+1500}return false}}return true});
 prints=prints.filter(f=>now-f.t<6000);parts=parts.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;return(p.l-=dt)>0});
 const d=devicePixelRatio||1,w=innerWidth,h=innerHeight,k2=Math.min(w/W,h/H);
 if(cv.width!=(w*d|0)||cv.height!=(h*d|0)){cv.width=w*d;cv.height=h*d}
 c.setTransform(d,0,0,d,0,0);c.fillStyle='#66001F';c.fillRect(0,0,w,h);
 c.save();c.translate((w-W*k2)/2+(shake>now?Math.random()*10-5:0),(h-H*k2)/2);c.scale(k2,k2);c.drawImage(bg,0,0,W,H);
 for(const f of prints){c.globalAlpha=.7*(1-(now-f.t)/6000);const sx=Math.sin(f.a)*4,sy=-Math.cos(f.a)*4;oval(c,f.x+sx,f.y+sy+9,3.5,2.5,'#5b6f9c');oval(c,f.x-sx-Math.cos(f.a)*8,f.y-sy-Math.sin(f.a)*8+9,3.5,2.5,'#5b6f9c')}
 c.globalAlpha=1;c.textAlign='center';c.textBaseline='middle';
 for(const id in gifts){const u=gifts[id],fall=Math.max(0,1-(now-u.born)/1500),y=u.y-fall*200+Math.sin(now/300)*2;oval(c,u.x,u.y+12,12*(1-fall*.6),4,'#0003');if(fall){c.beginPath();c.arc(u.x,y-24,16,Math.PI,0);c.fillStyle='#66001F';c.fill();c.fillRect(u.x-1,y-24,2,16)}c.font='28px sans-serif';c.fillStyle='#000';c.fillText('🎁',u.x,y)}
 g.order.forEach((p,n)=>{const q=p==me?my:O[p];if(!q||hp(p)<1||!(p==me||my.hp<1||has('torch')||q.rv||seen[p]>now))return;
  const v=V[p]=V[p]||{x:q.x,y:q.y,a:1.5,w:0},mx=(q.x-v.x)*Math.min(1,dt*14),my2=(q.y-v.y)*Math.min(1,dt*14);v.x+=mx;v.y+=my2;if(Math.hypot(mx,my2)>.4){v.a=Math.atan2(my2,mx);v.w+=dt*13}
  const x=p==me?my.x:v.x,y=p==me?my.y:v.y;c.globalAlpha=p==me&&my.gh?.55:1;person(c,x,y,p==me?Math.atan2(face[1],face[0]):v.a,CL[n],p==me?walk:v.w);c.globalAlpha=1;
  if(q.sh){c.beginPath();c.arc(x,y-5,22,0,7);c.strokeStyle='#e8a200';c.lineWidth=3;c.stroke()}c.fillStyle='#66001F';c.font='bold 13px sans-serif';c.fillText(nm(p),x,y-35)});
 for(const b of balls){oval(c,b.x-b.dx*10,b.y-b.dy*10,4,4,'#fff9');oval(c,b.x,b.y,7,7,b.h?'#e8a200':'#7f93bd');oval(c,b.x-1,b.y-1,5.5,5.5,'#fff')}
 for(const p of parts)oval(c,p.x,p.y,3,3,p.f);
 for(let n=0;n<60;n++)oval(c,(n*137+Math.sin(now/900+n)*20+W)%W,(n*71+now*(.02+n%3*.008))%H,1.5+n%3*.6,1.5+n%3*.6,'#fffc');
 for(let x=10;x<W;x+=40)for(const y of[3,H-3])oval(c,x,y,4,4,['#d63447','#e8a200','#23834a','#2463c9'][((x/40|0)+(now/500|0))%4]);
 c.fillStyle='#66001F';c.font='bold 18px sans-serif';c.fillText(my.hp>0?'❤️'.repeat(my.hp):'Ти вибув, дивишся 👀',my.hp>0?45:100,20);
 c.fillText(mt>now?msg:seen[me]>now&&my.hp>0?'Тебе видно! 😬':'',W/2,22);
 c.font='bold 15px sans-serif';c.fillText(Object.keys(eff).filter(has).map(f=>FX[f][0]+' '+Math.ceil((eff[f]-now)/1000)).join('   '),W/2,H-18);c.restore();
 c.strokeStyle='#e8a200';c.lineWidth=3;for(const p of Object.values(ptr)){c.beginPath();c.arc(p.x0,p.y0,34,0,7);c.stroke();c.beginPath();c.moveTo(p.x0,p.y0);c.lineTo(p.x,p.y);c.stroke()}
 raf=requestAnimationFrame(frame)}
const win=setInterval(()=>{const a=g.order.filter(p=>S.R.players[p]?.on&&hp(p)>0);if(a.length<2&&!done){done=true;change(r=>{if(r.status!='play'||r.game.id!=g.id)return false;r.status='end';r.game.winner=a[0]||''})}},700);
S={id:g.id,R,off(){cancelAnimationFrame(raf);clearInterval(win);ref.child('p').off();ref.child('b').off();ref.child('u').off();el.remove()}};
raf=requestAnimationFrame(frame)}})();
