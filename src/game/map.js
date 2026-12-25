const ring=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;ring.push([850+260*Math.cos(a),900+260*Math.sin(a)])}
const roads=[
[300,[[0,0],[200,0]]],[140,[[200,0],[2400,0]]],[100,[[2400,0],[3300,0]]],
[140,[[3300,0],[3800,0],[3870,95],[3800,190],[2700,190],[2700,700]]],
[140,[[2700,700],[2450,900],[2200,700],[1950,900],[1700,700],[1450,900],[1110,900]]],
[140,ring],[140,[[590,900],[100,900],[100,0]]],[140,[[1700,0],[1700,700]]]];
for(const r of roads){r[0]*=MAP;r[1]=r[1].map(p=>[p[0]*U,p[1]*U])}
const segs=[];for(const[w,p]of roads)for(let i=1;i<p.length;i++)if(p[i-1][0]!==p[i][0]||p[i-1][1]!==p[i][1])segs.push([...p[i-1],...p[i],w/2]);
const CELL=200,grid=new Map();
for(const sg of segs){const[a,b,c,d,h]=sg,m=h+20;
 for(let i=Math.floor((Math.min(a,c)-m)/CELL);i<=Math.floor((Math.max(a,c)+m)/CELL);i++)
 for(let j=Math.floor((Math.min(b,d)-m)/CELL);j<=Math.floor((Math.max(b,d)+m)/CELL);j++){const k=i+','+j;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(sg)}}
const paths=roads.map(([w,p])=>{const path=new Path2D();p.forEach((q,i)=>i?path.lineTo(...q):path.moveTo(...q));return[w,path]});
function clr(x,y){let m=-20;for(const[a,b,c,d,h]of grid.get(Math.floor(x/CELL)+','+Math.floor(y/CELL))||[]){const dx=c-a,dy=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));m=Math.max(m,h-Math.hypot(x-a-dx*t,y-b-dy*t))}return m}
function normal(x,y){const gx=clr(x+2,y)-clr(x-2,y),gy=clr(x,y+2)-clr(x,y-2),l=Math.hypot(gx,gy)||1;return[gx/l,gy/l]}
