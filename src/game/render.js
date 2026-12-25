const line=(a,b,c,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const circle=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
let zoom=1,cx=0,cy=0;
function drawFlame(){const C=THEMES[theme],fx=Math.sin(s.a),fy=-Math.cos(s.a),nx=s.x-fx*8,ny=s.y-fy*8,time=performance.now()/1000;
 const glue=Math.max(0,1-offT*10);
 const pts=flame.filter(p=>!power||p.b===burst).reverse().map(p=>{const k=(1-Math.min(1,p.t/.16)**2)*glue;return{x:p.x+(nx-fx*p.t*330-p.x)*k,y:p.y+(ny-fy*p.t*330-p.y)*k,t:p.t}});if(power>0)pts.unshift({x:nx,y:ny,t:0});
 g.save();
 for(const p of smoke){const r=5+p.t*20;g.globalAlpha=.2*(1-p.t)*Math.min(1,p.t*6);g.drawImage(puff(),p.x-r,p.y-r,r*2,r*2)}
 g.globalCompositeOperation='lighter';
 const side=i=>{const q=pts[Math.max(0,i-1)],r=pts[Math.min(pts.length-1,i+1)],dx=r.x-q.x,dy=r.y-q.y,l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]};
 for(const[w,al,life,c]of[[19,.14,1,0],[12,.32,.95,0],[8,.6,.75,1],[4,1,.5,2]]){const L=[],R=[];
  for(let i=0;i<pts.length;i++){const p=pts[i],u=p.t/(.24*life);if(u>1)break;const[ax,ay]=side(i),jag=((i+Math.floor(time*30))%5<2?1.35:.8),h=w*(1-u)*Math.min(1,.3+u*2.5)*jag;L.push([p.x+ax*h,p.y+ay*h]);R.push([p.x-ax*h,p.y-ay*h])}
  if(L.length<2)continue;g.globalAlpha=al;g.fillStyle=C[c];g.beginPath();for(const q of L.concat(R.reverse()))g.lineTo(...q);g.fill()}
 if(power>0){const rad=34+Math.random()*6,gr=g.createRadialGradient(nx,ny,0,nx,ny,rad);gr.addColorStop(0,C[2]);gr.addColorStop(.3,C[1]);gr.addColorStop(1,'transparent');g.globalAlpha=.75;g.fillStyle=gr;g.beginPath();g.arc(nx,ny,rad,0,7);g.fill()}
 for(const r of rings){if(r.t<0)continue;const u=r.t/.45,rx=8+u*48;g.globalAlpha=1-u;const d=10+u*75,ox=s.x-fx*d,oy=s.y-fy*d;for(const[c,lw]of[[C[1],5],[C[2],1.5]]){g.strokeStyle=c;g.lineWidth=lw*(1-u*.5);g.beginPath();g.ellipse(ox,oy,rx,rx*.08,s.a,0,7);g.stroke()}}
 for(const p of sparks){const r=p.r*(1-p.t/p.life*.6),n=p.k?4:8;
  const shape=m=>{g.beginPath();for(let i=0;i<n;i++){const a=p.rot+i/n*6.283,d=m*(p.k?(i%2?r*.5:r*1.2):(i%2?r*.3:r*1.3));g.lineTo(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d)}g.fill()};
  g.globalAlpha=(1-p.t/p.life)*.3;g.fillStyle=C[1];shape(2);g.globalAlpha=1-p.t/p.life;g.fillStyle=C[p.c];shape(1)}
 g.restore()}
function drawHomeDots(now){
  if(!W||!H) return;
  const spacing=36;
  const t=now*0.015;
  g.fillStyle='#222';
  g.globalAlpha=0.45;
  for(let gx=0;gx<W+spacing;gx+=spacing){
    for(let gy=0;gy<H+spacing;gy+=spacing){
      const x=((gx + t*18) % spacing + spacing) % spacing + Math.floor(gx/spacing)*spacing - spacing;
      const y=((gy + t*12) % spacing + spacing) % spacing + Math.floor(gy/spacing)*spacing - spacing;
      g.beginPath();
      g.arc(x, y, 1.4, 0, Math.PI*2);
      g.fill();
    }
  }
  g.globalAlpha=1;
}
const REF=60;
function draw(fr){
if(home){
  g.fillStyle='#000';
  g.fillRect(0,0,W||innerWidth,H||innerHeight);
  drawHomeDots(performance.now());
  return;
}
const ease=a=>1-Math.pow(1-a,fr);
const v=Math.hypot(s.vx,s.vy);
zoom+=(Math.min(W,H*1.8)/480/(1+v/500)-zoom)*ease(.05);
const look=overview?0:.25,rate=ease(overview?.12:.05);cx+=(s.vx*look-cx)*rate;cy+=(s.vy*look-cy)*rate;
g.fillStyle='#000';g.fillRect(0,0,W,H);
g.save();
const k=shake/.15*6;g.translate(W/2+(Math.random()-.5)*k*2,H/2+(Math.random()-.5)*k*2);const jet=held('A')||keys.KeyW||keys.ArrowUp||keys.Space;
if(jet&&!gest.size&&(overview||view.z!==1||view.x||view.y)){overview=false;anim=null;if(!ret)ret=.02}
if(jet||anim)fling.x=fling.y=0;
if(!gest.size){view.x-=fling.x*16*fr/(zoom*view.z);view.y-=fling.y*16*fr/(zoom*view.z);const d=Math.pow(.94,fr);fling.x*=d;fling.y*=d}
if(anim){const e=ease(.12);view.z*=Math.pow(anim.z/view.z,e);view.x+=(anim.x-view.x)*e;view.y+=(anim.y-view.y)*e;if(Math.abs(view.z/anim.z-1)<.01)anim=null}
if(ret>0){ret=Math.min(1,ret+.02*fr);const k=.07*ret;view.z*=Math.pow(1/view.z,ease(k));const m=Math.pow(1-Math.min(1,k*2.2),fr);view.x*=m;view.y*=m;if(Math.abs(view.z-1)<.002&&Math.hypot(view.x,view.y)<.5){view.z=1;view.x=view.y=0;ret=0}}
const Z=zoom*view.z;g.scale(Z,Z);g.translate(-s.x-cx-view.x,-s.y-cy-view.y);
g.lineCap=g.lineJoin='round';
for(const[col,sg]of[['#fff',1],['#000',-1]]){const ex=sg*Math.max(3,.7/Z);g.strokeStyle=col;for(const[w,path]of paths){g.lineWidth=w+ex;g.stroke(path)}}
g.strokeStyle='#fff';g.lineWidth=2;
if(hit){const[nx,ny]=hit.n,t=performance.now()/25;g.beginPath();for(let i=-18;i<=18;i+=2){const a=Math.sin(i*.7+t)*3*hit.dep*(1-Math.abs(i)/18);g.lineTo(hit.x-ny*i+nx*a,hit.y+nx*i+ny*a)}g.stroke()}
for(let i=1;i<trail.length;i++){if(trail[i].b!==trail[i-1].b)continue;g.strokeStyle=THEMES[theme][1];g.globalAlpha=trail[i].t/.4*.6;line(trail[i-1].x,trail[i-1].y,trail[i].x,trail[i].y)}
g.strokeStyle='#fff';for(const p of parts){g.globalAlpha=p.t/.4;line(p.x,p.y,p.x-p.vx*.03,p.y-p.vy*.03)}
if(view.z<.6&&Z<.45){g.globalAlpha=1;g.lineWidth=2/Z;circle(s.x,s.y,9/Z);g.lineWidth=2}
if(view.z<.7&&Z<.5){g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=11/Z+'px system-ui';
 for(const[n,x,y,a]of[['Plaza Start',150,-200,0],['Jl. Lurus Utama',1200,0,0],['Lorong Sempit',2850,0,0],['Jl. Tikungan Balik',3250,190,0],['Jl. Zigzag',2200,810,0],['Bundaran Orbit',850,900,0],['Jl. Lingkar Barat',100,450,-1.5708],['Jl. Simpang',1700,350,-1.5708]]){g.save();g.translate(x*U,y*U);g.rotate(a);g.fillText(n,0,0);g.restore()}
 g.textBaseline='alphabetic'}
drawFlame();sonicDraw();g.globalAlpha=1;g.translate(s.x,s.y);g.rotate(s.a);
drawShip(g);
if(flash>0){g.lineWidth=2;circle(0,0,18+(.15-flash)*200)}
g.restore();
if(!home){g.strokeStyle=g.fillStyle='#fff';g.lineWidth=2;g.globalAlpha=.6;
g.textAlign='center';
for(const[k,x,y,r]of pads()){const on=k==='J'?!!joy:held(k);g.globalAlpha=on?1:.55;circle(x,y,r);
 if(k==='J'){const dx=joy?joy.dx:0,dy=joy?joy.dy:0,l=Math.hypot(dx,dy),q=l>40?40/l:1;circle(x+dx*q,y+dy*q,22)}
 else{g.font='18px system-ui';g.fillText(k==='L'?'\u25c0':k==='R'?'\u25b6':'Jet',x,y+6)}}
g.globalAlpha=.6;g.font='14px system-ui';
g.textAlign='left';g.fillText(Math.round(v*.36)+' km/j',14,24);g.globalAlpha=1;
}g.globalAlpha=1;if(!$('cust').hidden)preview();
if(ac){master.gain.value=muted||home?0:.6;const t=ac.currentTime;screechG.gain.setTargetAtTime(sonic*.16,t,.08);screech.frequency.setTargetAtTime(1500+v*1.6+Math.sin(t*38)*45,t,.02);thG.gain.setTargetAtTime(power*.25,t,.03);thF.frequency.setTargetAtTime(600+v*3,t,.05);hum.frequency.setTargetAtTime(55+v*.25,t,.05);humG.gain.setTargetAtTime(power*.2,t,.03);scG.gain.setTargetAtTime(scrape*.12,t,.03)}}
