const fling={x:0,y:0,t:0};
function pan(e){const p=mid([...gest.values()]);gest.set(e.pointerId,[e.clientX,e.clientY]);const q=mid([...gest.values()]);
 if(anim)return;let f=q[2]/p[2];
 if(!overview&&gest.size>1){if(q[2]<pinch0*.9){fullView();return}f=Math.max(1,f)}
 ret=0;const now=performance.now(),ms=Math.max(8,now-fling.t);fling.t=now;fling.x=fling.x*.6+(q[0]-p[0])/ms*.4;fling.y=fling.y*.6+(q[1]-p[1])/ms*.4;
 zoomAt(p[0],p[1],q[0],q[1],f)}
addEventListener('wheel',e=>{if(e.target.id!=='c')return;e.preventDefault();if(anim)return;if(!overview&&e.deltaY>0){fullView();return}ret=0;zoomAt(e.clientX,e.clientY,e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))},{passive:false});
cv.onpointerdown=e=>{audio();$('panel').hidden=true;cv.setPointerCapture(e.pointerId);const z=zone(e.clientX,e.clientY);
 if(z==='J'){if(!joy){const p=pads()[0];joy={id:e.pointerId,x:p[1],y:p[2],dx:e.clientX-p[1],dy:e.clientY-p[2]}}}
 else if(z)touch.set(e.pointerId,z);
 else{fling.x=fling.y=0;gest.set(e.pointerId,[e.clientX,e.clientY]);if(gest.size===2)pinch0=mid([...gest.values()])[2]}};
cv.onpointermove=e=>{const id=e.pointerId;if(gest.has(id)){pan(e);return}
 if(joy&&id===joy.id){joy.dx=e.clientX-joy.x;joy.dy=e.clientY-joy.y}
 else if(touch.has(id)&&touch.get(id)!=='A'){const z=zone(e.clientX,e.clientY);touch.set(id,z==='L'||z==='R'?z:'')}};
cv.onpointerup=cv.onpointercancel=e=>{if(gest.has(e.pointerId)&&performance.now()-fling.t>80)fling.x=fling.y=0;gest.delete(e.pointerId);touch.delete(e.pointerId);if(joy&&e.pointerId===joy.id)joy=null};
addEventListener('keydown',e=>{audio();keys[e.code]=1;if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0;touch.clear();gest.clear();joy=null});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
