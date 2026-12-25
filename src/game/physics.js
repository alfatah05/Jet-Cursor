let blast=0;
function repulsion(fx,fy){const len=T.jet*(blast>0?1.5:1);let best=0,out=null;const ox=s.x-fx*5*K,oy=s.y-fy*5*K;
 for(const a of[-.44,-.22,0,.22,.44]){const c=Math.cos(a),q=Math.sin(a),rx=-fx*c+fy*q,ry=-fy*c-fx*q;
  let d=0;while(d<len){const m=clr(ox+rx*d,oy+ry*d);if(m<.4)break;d+=m}
  if(d>=len)continue;
  const hx=ox+rx*d,hy=oy+ry*d,n=normal(hx,hy),fall=1-d/len,f=fall*fall*Math.max(0,-(n[0]*rx+n[1]*ry))*c*c;
  if(f>best){best=f;out={x:hx,y:hy,n,dep:f}}}
 return out}
function step(dt){
if(home){bot(dt);s.a+=botTurn*T.turn*dt}else s.a+=dt*T.turn*(((keys.KeyD||keys.ArrowRight||held('R'))?1:0)-((keys.KeyA||keys.ArrowLeft||held('L'))?1:0));
if(joy&&Math.hypot(joy.dx,joy.dy)>10){let d=Math.atan2(joy.dx,-joy.dy)-s.a;d=Math.atan2(Math.sin(d),Math.cos(d));const m=T.turn*dt;s.a+=Math.max(-m,Math.min(m,d))}
const on=home?botJet:held('A')||keys.KeyW||keys.ArrowUp||keys.Space;power=on?1:0;
const fx=Math.sin(s.a),fy=-Math.cos(s.a),mass=1.2;
cd-=dt;blast-=dt;if(on&&offT>.25)blast=.15;hit=on?repulsion(fx,fy):null;
let ax=-s.vx*T.drag,ay=-s.vy*T.drag;
if(on){ax+=fx*T.thrust/mass;ay+=fy*T.thrust/mass;
 if(hit){const f=hit.dep*T.wall*(blast>0?3.5:1)/mass;ax+=hit.n[0]*f;ay+=hit.n[1]*f;
  if(hit.dep>.12&&cd<=0){whoosh(.1+.5*hit.dep);cd=.22}
  if(Math.random()<.4){const k=(Math.random()-.5)*90;parts.push({x:hit.x,y:hit.y,vx:hit.n[0]*60-hit.n[1]*k,vy:hit.n[1]*60+hit.n[0]*k,t:.4})}}}
s.vx+=ax*dt;s.vy+=ay*dt;
const v=Math.hypot(s.vx,s.vy);
s.x+=s.vx*dt;s.y+=s.vy*dt;
scrape=Math.max(0,scrape-dt*8);
for(let it=0;it<3;it++){let nx=0,ny=0,deep=0;
 for(let i=0;i<24;i++){const a=i*Math.PI/12,cx=Math.cos(a),cy=Math.sin(a),c=clr(s.x+cx*8*K,s.y+cy*8*K);if(c<0){nx+=cx*c;ny+=cy*c;deep=Math.max(deep,-c)}}
 const l=Math.hypot(nx,ny);if(!l)break;nx/=l;ny/=l;s.x+=nx*(deep+.03);s.y+=ny*(deep+.03);
 const vn=s.vx*nx+s.vy*ny;if(vn<0){s.vx=(s.vx-nx*vn)*T.grip-nx*vn*T.bounce;s.vy=(s.vy-ny*vn)*T.grip-ny*vn*T.bounce;
  if(-vn>40){tone(140,40,Math.min(.9,-vn/250),.18,'sine');buzz(Math.min(60,-vn/5));if(-vn>150)shake=.15}
  scrape=Math.min(1,v/200)}}
if(power>0){const a=(Math.random()-.5)*60;flame.push({x:s.x-fx*7,y:s.y-fy*7,vx:s.vx-fx*480-fy*a,vy:s.vy-fy*480+fx*a,t:0,b:burst})}else burst++;
const air=Math.exp(-9*dt);for(const p of flame){p.t+=dt;p.vx*=air;p.vy*=air;p.x+=p.vx*dt;p.y+=p.vy*dt;const c=clr(p.x,p.y);if(c<0){const n=normal(p.x,p.y),vn=p.vx*n[0]+p.vy*n[1];p.x-=n[0]*c;p.y-=n[1]*c;if(vn<0){p.vx-=n[0]*vn*1.4;p.vy-=n[1]*vn*1.4}}}
fastT=Math.hypot(s.vx,s.vy)*.36>150?fastT+dt:0;sonic=Math.max(0,Math.min(1,sonic+(fastT>=2?dt/.25:-dt/.25)));
if(sonic>0)wake.push({x:s.x,y:s.y,a:s.a,t:0});for(const p of wake)p.t+=dt;wake=sonic>0?wake.filter(p=>p.t<.4):[];
magic(dt,fx,fy);
for(const p of flame)if(p.t>=.24)trail.push({x:p.x,y:p.y,b:p.b,t:.4});
flame=flame.filter(p=>p.t<.24);
for(const p of trail)p.t-=dt;while(trail[0]&&trail[0].t<=0)trail.shift();
for(const p of parts){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt}parts=parts.filter(p=>p.t>0);
shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt)}
