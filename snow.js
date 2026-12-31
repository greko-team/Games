(()=>{let S=null;
const W=800,H=400,T=[[150,90],[330,70],[520,120],[680,70],[110,300],[290,250],[460,320],[640,280],[400,190]],
SP=[[50,50],[750,350],[750,50],[50,350],[400,35],[400,365]],CL=['#66001F','#2463c9','#23834a','#e8a200','#7a3db8','#222'];
const tree=(x,y,r)=>T.some(t=>Math.hypot(x-t[0],y-t[1])<r+16);
window.stopSnow=()=>{if(S){S.off();S=null}};
window.startSnow=R=>{const g=R.game;if(S&&S.id==g.id){S.R=R;return}window.stopSnow();
const el=document.createElement('div');el.className='snow';el.innerHTML='<canvas></canvas><div>Переверни телефон ↻</div><button>Вийти</button>';document.body.append(el);
const cv=el.querySelector('canvas'),c=cv.getContext('2d'),ref=db.ref(`snow/${rid}/${g.id}`),i=Math.max(0,g.order.indexOf(me));
const my={x:SP[i][0],y:SP[i][1],hp:3},O={},seen={},last={},ptr={};
let prints=[],balls=[],prev=0,sent=0,key='',cool=0,face=[1,0],msg='',mt=0,done=false,raf;
const nm=p=>S.R.players[p]?.n||'?';
const hp=p=>p==me?my.hp:O[p]?.hp??3;
const step=(p,x,y)=>{const l=last[p];if(!l||Math.hypot(x-l[0],y-l[1])>22){if(l)prints.push({x,y,a:Math.atan2(y-l[1],x-l[0]),t:Date.now()});last[p]=[x,y]}};
ref.child('p').on('value',s=>{const v=s.val()||{};for(const p in v){if(p==me)continue;if(v[p].hp<hp(p)){msg='💥 Влучили: '+nm(p);mt=Date.now()+1500}O[p]=v[p];step(p,v[p].x,v[p].y)}});
ref.child('b').on('child_added',s=>{const b=s.val();balls.push({...b,born:Date.now()});seen[b.o]=Date.now()+1200});
cv.onpointerdown=e=>{cv.setPointerCapture?.(e.pointerId);ptr[e.pointerId]={l:e.clientX<innerWidth/2,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY}};
cv.onpointermove=e=>{const p=ptr[e.pointerId];if(p){p.x=e.clientX;p.y=e.clientY}};
cv.onpointerup=e=>{const p=ptr[e.pointerId];delete ptr[e.pointerId];if(!p||p.l||my.hp<1||Date.now()<cool)return;
 const dx=p.x-p.x0,dy=p.y-p.y0,d=Math.hypot(dx,dy),[ux,uy]=d>15?[dx/d,dy/d]:face;cool=Date.now()+1000;
 const b=ref.child('b').push();b.set({o:me,x:my.x,y:my.y,dx:ux,dy:uy});setTimeout(()=>b.remove(),2000)};
cv.onpointercancel=e=>delete ptr[e.pointerId];
el.querySelector('button').onclick=()=>act.leave();
function frame(t){const dt=Math.min((t-prev)/1000||0,.05),now=Date.now();prev=t;
 const L=Object.values(ptr).find(p=>p.l);
 if(L&&my.hp>0){const dx=L.x-L.x0,dy=L.y-L.y0,d=Math.hypot(dx,dy);if(d>8){face=[dx/d,dy/d];
  const x=Math.min(W-12,Math.max(12,my.x+face[0]*110*dt)),y=Math.min(H-12,Math.max(12,my.y+face[1]*110*dt));
  if(!tree(x,my.y,10))my.x=x;if(!tree(my.x,y,10))my.y=y;step(me,my.x,my.y)}}
 const k=[my.x|0,my.y|0,my.hp]+'';if(k!=key&&now-sent>90){key=k;sent=now;ref.child('p/'+me).set({...my})}
 balls=balls.filter(b=>{b.x+=b.dx*330*dt;b.y+=b.dy*330*dt;if(now-b.born>1400||tree(b.x,b.y,2))return false;
  for(const p of g.order){const q=p==me?my:O[p];if(p!=b.o&&q&&hp(p)>0&&Math.hypot(b.x-q.x,b.y-q.y)<16){if(p==me){my.hp--;msg='Ай! У тебе влучили';mt=now+1500}return false}}return true});
 prints=prints.filter(f=>now-f.t<6000);
 const d=devicePixelRatio||1,w=innerWidth,h=innerHeight,k2=Math.min(w/W,h/H);
 if(cv.width!=(w*d|0)||cv.height!=(h*d|0)){cv.width=w*d;cv.height=h*d}
 c.setTransform(d,0,0,d,0,0);c.fillStyle='#66001F';c.fillRect(0,0,w,h);
 c.save();c.translate((w-W*k2)/2,(h-H*k2)/2);c.scale(k2,k2);c.fillStyle='#FEFCEF';c.fillRect(0,0,W,H);
 const dot=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill()};
 for(const f of prints){c.globalAlpha=.6*(1-(now-f.t)/6000);const sx=Math.sin(f.a)*4,sy=-Math.cos(f.a)*4;dot(f.x+sx,f.y+sy,3,'#7d6b8f');dot(f.x-sx-Math.cos(f.a)*7,f.y-sy-Math.sin(f.a)*7,3,'#7d6b8f')}
 c.globalAlpha=1;c.textAlign='center';c.textBaseline='middle';
 g.order.forEach((p,n)=>{const q=p==me?my:O[p];if(!q||hp(p)<1||!(p==me||my.hp<1||seen[p]>now))return;dot(q.x,q.y,12,CL[n]);c.fillStyle='#66001F';c.font='bold 13px sans-serif';c.fillText(nm(p),q.x,q.y-20)});
 for(const b of balls){dot(b.x,b.y,7,'#66001F');dot(b.x,b.y,5,'#fff')}
 c.font='44px sans-serif';for(const t of T)c.fillText('🎄',t[0],t[1]);
 c.fillStyle='#66001F';c.font='bold 18px sans-serif';c.fillText(my.hp>0?'❤️'.repeat(my.hp):'Ти вибув, дивишся 👀',my.hp>0?45:100,18);
 c.fillText(mt>now?msg:seen[me]>now&&my.hp>0?'Тебе видно! 😬':'',W/2,18);c.restore();
 c.strokeStyle='#e8a200';c.lineWidth=3;for(const p of Object.values(ptr)){c.beginPath();c.arc(p.x0,p.y0,34,0,7);c.stroke();c.beginPath();c.moveTo(p.x0,p.y0);c.lineTo(p.x,p.y);c.stroke()}
 raf=requestAnimationFrame(frame)}
const win=setInterval(()=>{const a=g.order.filter(p=>S.R.players[p]?.on&&hp(p)>0);if(a.length<2&&!done){done=true;change(r=>{if(r.status!='play'||r.game.id!=g.id)return false;r.status='end';r.game.winner=a[0]||''})}},700);
S={id:g.id,R,off(){cancelAnimationFrame(raf);clearInterval(win);ref.child('p').off();ref.child('b').off();el.remove()}};
raf=requestAnimationFrame(frame)}})();
