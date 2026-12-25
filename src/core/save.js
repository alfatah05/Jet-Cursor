const KEY='spacerace.save';
export const fresh=()=>({version:1,exp:0,credits:0,owned:['magic'],skin:'magic',custom:{},missions:{},best:{}});
export function load(store=globalThis.localStorage){try{return{...fresh(),...JSON.parse(store.getItem(KEY))}}catch{return fresh()}}
export function save(data,store=globalThis.localStorage){try{store.setItem(KEY,JSON.stringify(data));return true}catch{return false}}
