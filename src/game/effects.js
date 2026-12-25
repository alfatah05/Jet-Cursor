function magic(dt,fx,fy){const nx=s.x-fx*9,ny=s.y-fy*9;
 if(power>0){
  if(offT>.25){rings.push({t:0},{t:-.1});
   for(let i=0;i<36;i++){const a=Math.atan2(-fy,-fx)+(Math.random()-.5)*1.1,q=80+Math.random()*260;spark(nx,ny,s.vx*.5+Math.cos(a)*q,s.vy*.5+Math.sin(a)*q,.35+Math.random()*.4,3+Math.random()*5)}
   shake=Math.max(shake,.1);tone(260,1500,.22,.35,'sine');tone(900,2600,.1,.45,'triangle');whoosh(.5);buzz(25)}
  offT=0;
  if(Math.random()<.3){const a=(Math.random()-.5)*220;spark(nx,ny,s.vx-fx*260-fy*a,s.vy-fy*260+fx*a,.3+Math.random()*.4,2+Math.random()*4)}
 }else offT+=dt;
 const air=Math.exp(-5*dt);for(const p of sparks){p.t+=dt;p.vx*=air;p.vy*=air;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=dt*3}
 sparks=sparks.filter(p=>p.t<p.life);for(const r of rings)r.t+=dt;rings=rings.filter(r=>r.t<.45);
 smokeT+=dt;if(power>0&&smokeT>=.02){smokeT=0;const w=Math.sin(performance.now()/150)*30;smoke.push({x:nx-fx*14,y:ny-fy*14,vx:s.vx*.3-fx*90-fy*w,vy:s.vy*.3-fy*90+fx*w,t:0})}
 const slow=Math.exp(-3*dt);for(const p of smoke){p.t+=dt;p.vx*=slow;p.vy*=slow;p.x+=p.vx*dt;p.y+=p.vy*dt}smoke=smoke.filter(p=>p.t<1)}
let fastT=0,sonic=0,screech,screechG,screechF;
let wake=[];
function sonicDraw(){if(sonic<=0)return;const C=THEMES[theme],c=Math.cos(s.a),q=Math.sin(s.a),spd=Math.hypot(s.vx,s.vy),reach=Math.min(520,240+spd*.55),time=performance.now()/1000;
 const world=(x,y)=>[s.x+x*c-y*q,s.y+x*q+y*c],apex=-36;
 const arm=(k,scale,aft,bow)=>{const pts=[],n=40;for(let i=0;i<=n;i++){const t=i/n,side=reach*scale*(t*.22+t*t*.78),y=apex+reach*aft*t+Math.sin(t*Math.PI)*bow;pts.push(world(side*k,y))}return pts};
 const stroke=(pts,w,al,col)=>{g.beginPath();for(let i=0;i<pts.length;i++)i?g.lineTo(pts[i][0],pts[i][1]):g.moveTo(pts[i][0],pts[i][1]);g.strokeStyle=col;g.globalAlpha=al;g.lineWidth=w;g.stroke()};
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';
 const L=arm(-1,1,.14,reach*.045),R=arm(1,1,.14,reach*.045);
 g.beginPath();g.moveTo(...world(0,apex));for(const p of R)g.lineTo(p[0],p[1]);for(let i=L.length-1;i>=0;i--)g.lineTo(L[i][0],L[i][1]);g.closePath();g.fillStyle=C[1];g.globalAlpha=sonic*.08;g.fill();
 for(const k of[-1,1]){const pts=arm(k,1,.14,reach*.05+Math.sin(time*5+k)*4);stroke(pts,22,sonic*.14,C[1]);stroke(pts,7,sonic*.4,C[1]);stroke(pts,2,sonic*.95,C[2]);
  const inner=arm(k,.66,.08,reach*.025);stroke(inner,10,sonic*.1,C[1]);stroke(inner,1.4,sonic*.55,C[2])}
 const[gx,gy]=world(0,apex),rad=28,gr=g.createRadialGradient(gx,gy,0,gx,gy,rad);gr.addColorStop(0,C[2]);gr.addColorStop(.4,C[1]);gr.addColorStop(1,'transparent');g.globalAlpha=sonic*.55;g.fillStyle=gr;g.beginPath();g.arc(gx,gy,rad,0,7);g.fill();g.restore()}
