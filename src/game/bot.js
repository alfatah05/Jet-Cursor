let home=true,botJet=false,botTurn=0,wp=1,stuck=0,ship='panah';
try{if(localStorage.getItem('ship')==='diamond')ship='diamond'}catch(e){}
const route=[];{const k=[[0,0],[1200,0],[2400,0],[3300,0],[3800,0],[3870,95],[3800,190],[2700,190],[2700,700],[2450,900],[2200,700],[1950,900],[1700,700],[1450,900],[1110,900],[1034,1084],[850,1160],[666,1084],[590,900],[100,900],[100,0]];
 k.forEach((a,i)=>{const b=k[(i+1)%k.length],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*MAP/45);for(let j=0;j<n;j++)route.push([(a[0]+(b[0]-a[0])*j/n)*U,(a[1]+(b[1]-a[1])*j/n)*U])})}
function bot(dt){stuck+=dt;for(let i=8;i>=0;i--){const p=route[(wp+i)%route.length];if(Math.hypot(p[0]-s.x,p[1]-s.y)<80){wp=(wp+i+1)%route.length;stuck=0;break}}
 if(stuck>4){const p=route[wp];s.x=p[0];s.y=p[1];s.vx=s.vy=0;stuck=0}
 const p=route[(wp+1)%route.length],dx=p[0]-s.x,dy=p[1]-s.y,l=Math.hypot(dx,dy)||1,ex=dx/l*210-s.vx,ey=dy/l*210-s.vy,need=Math.hypot(ex,ey);
 let d=Math.atan2(ex,-ey)-s.a;d=Math.atan2(Math.sin(d),Math.cos(d));botTurn=Math.max(-1,Math.min(1,d/(T.turn*dt)));botJet=need>(botJet?15:55)&&Math.abs(d)<.6}
