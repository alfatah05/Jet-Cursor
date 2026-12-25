export function createRace(checkpoints,laps=1,radius=80){
 let next=0,lap=0,time=0,done=false;
 return{update(dt,ship){if(!done){time+=dt;const[x,y]=checkpoints[next];
   if(Math.hypot(ship.x-x,ship.y-y)<radius&&++next===checkpoints.length){next=0;done=++lap===laps}}
  return{next,lap,time,done}}}}
