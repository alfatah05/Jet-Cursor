export const expFor=level=>100*level*level;
export const levelOf=exp=>Math.floor(Math.sqrt(exp/100))+1;
export function reward(p,{exp=0,credits=0}){p.exp+=exp;p.credits+=credits;return p}
