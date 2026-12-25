export function createFreeRoam(){let distance=0,topSpeed=0;
 return{update(dt,ship){const v=Math.hypot(ship.vx,ship.vy);distance+=v*dt;topSpeed=Math.max(topSpeed,v);return{distance,topSpeed}}}}
