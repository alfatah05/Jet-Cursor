export function buy(p,item){if(p.owned.includes(item.id)||p.credits<item.price)return false;p.credits-=item.price;p.owned.push(item.id);return true}
export function equip(p,id){if(!p.owned.includes(id))return false;p.skin=id;return true}
export function customize(p,id,{color,effect}){if(!p.owned.includes(id))return false;p.custom[id]={...p.custom[id],...(color&&{color}),...(effect&&{effect})};return true}
