const THEMES={Magic:['#6a1fff','#c24dff','#ffd9ff'],Biru:['#0a4dff','#25b8ff','#e0ffff'],Api:['#ff3d00','#ff9d1c','#fff2c0']};
let smoke=[],smokeT=0;
const SMOKE={Magic:'190,170,235',Biru:'165,200,235',Api:'235,195,165'},puffs={};
function puff(){let c=puffs[theme];if(!c){c=puffs[theme]=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),gr=q.createRadialGradient(32,32,0,32,32,32),k=SMOKE[theme];gr.addColorStop(0,'rgba('+k+',1)');gr.addColorStop(.55,'rgba('+k+',.45)');gr.addColorStop(1,'rgba('+k+',0)');q.fillStyle=gr;q.fillRect(0,0,64,64)}return c}
let theme='Magic',sparks=[],rings=[],offT=1;
try{const t=localStorage.getItem('skin');if(THEMES[t])theme=t}catch(e){}
const spark=(x,y,vx,vy,life,r)=>sparks.push({x,y,vx,vy,t:0,life,r,k:Math.random()<.5,c:Math.random()<.3?2:1,rot:Math.random()*6});
