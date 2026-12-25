const keys={};
const $=id=>document.getElementById(id);
const cv=document.getElementById('c'),g=cv.getContext('2d');let W,H;
function size(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0)}addEventListener('resize',size);size();
const touch=new Map(),gest=new Map(),view={z:1,x:0,y:0};
let ret=0,overview=false,anim=null,pinch0=0,flame=[],burst=0,joy=null,joyMode=false,muteLabel;
try{joyMode=localStorage.getItem('joy')==='1'}catch(e){}
const pads=()=>joyMode?[['J',100,H-85,55,70],['A',W-100,H-75,44,54]]:[['L',70,H-75,42,52],['R',175,H-75,42,52],['A',W-100,H-75,44,54]];
function zone(x,y){let best=null,m=1e9;for(const[k,px,py,,h]of pads()){const d=Math.hypot(x-px,y-py);if(d<=h&&d<m){m=d;best=k}}return best}
const held=z=>[...touch.values()].includes(z);
const pts0=roads.flatMap(([w,p])=>p.flatMap(q=>[[q[0]-w/2,q[1]-w/2],[q[0]+w/2,q[1]+w/2]]));
const bx=pts0.map(p=>p[0]),by=pts0.map(p=>p[1]),box=[Math.min(...bx),Math.min(...by),Math.max(...bx),Math.max(...by)];
function fullView(){overview=true;ret=0;const fit=Math.min(W/2/Math.max(s.x-box[0],box[2]-s.x),(H/2-30)/Math.max(s.y-box[1],box[3]-s.y))*.95;
 anim={z:fit/zoom,x:0,y:0}}
function zoomAt(ax,ay,bx,by,f){const z0=zoom*view.z;view.z=Math.max(.05,Math.min(2.5,view.z*f));const z1=zoom*view.z;view.x+=(ax-W/2)/z0-(bx-W/2)/z1;view.y+=(ay-H/2)/z0-(by-H/2)/z1}
const mid=a=>a.length>1?[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2,Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1]:[a[0][0],a[0][1],1];
