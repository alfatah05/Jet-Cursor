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
function sonicDraw(){if(sonic<=0)return;const C=THEMES[theme],c=Math.cos(s.a),q=Math.sin(s.a),len=Math.min(520,160+Math.hypot(s.vx,s.vy)*.55),time=performance.now()/1000;
 const world=(x,y)=>[s.x+x*c-y*q,s.y+x*q+y*c];
 g.save();g.globalCompositeOperation='lighter';g.lineCap='butt';
 for(const k of[-1,1]){const pts=[];
  for(let i=0;i<=10;i++){const t=i/10,m=1-t,x=3*m*m*t*6+3*m*t*t*15+t*t*t*24,y=-(m*m*m*24+3*m*m*t*24+3*m*t*t*20)+t*t*t*2;pts.push([...world(x*k,y),0])}
  for(let i=wake.length-1;i>=0;i--){const p=wake[i],u=p.t/.4,w=(24+u*len*1.15)*k,free=Math.min(1,u*1.4)**2,
   r=world(w,2+u*len),fx=p.x+Math.cos(p.a)*w-Math.sin(p.a)*2,fy=p.y+Math.sin(p.a)*w+Math.cos(p.a)*2,flap=Math.sin(u*9-time*18+k)*u*u*5;
   pts.push([r[0]+(fx-r[0])*free+c*flap,r[1]+(fy-r[1])*free+q*flap,u])}
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],al=sonic*Math.max(0,1-b[2])**1.6;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);
   g.strokeStyle=C[1];g.globalAlpha=al*.14;g.lineWidth=6;g.stroke();g.strokeStyle=C[2];g.globalAlpha=al*.4;g.lineWidth=1.2;g.stroke()}}
 const[gx,gy]=world(0,-23),gr=g.createRadialGradient(gx,gy,0,gx,gy,13);gr.addColorStop(0,C[2]);gr.addColorStop(.4,C[1]);gr.addColorStop(1,'transparent');g.globalAlpha=sonic*.35;g.fillStyle=gr;g.beginPath();g.arc(gx,gy,13,0,7);g.fill();g.restore()}
