import{reward}from'./progression.js';
// stats: {distance, topSpeed, time, crashes, checkpoints}
export const isDone=(m,stats)=>m.goal.max!==undefined?stats[m.goal.stat]<=m.goal.max:stats[m.goal.stat]>=m.goal.min;
export function complete(p,m,stats){if(p.missions[m.id]||!isDone(m,stats))return false;p.missions[m.id]=true;reward(p,m.reward);return true}
