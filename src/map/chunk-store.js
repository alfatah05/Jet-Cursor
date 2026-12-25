export class ChunkStore{
 constructor(base,read=url=>fetch(url).then(r=>{if(!r.ok)throw Error(url);return r.json()}),limit=64){Object.assign(this,{base,read,limit,cache:new Map(),manifest:null})}
 async init(){this.manifest=await this.read(`${this.base}/manifest.json`);return this}
 async around(x,y,r=1){const size=this.manifest.tileSize,cx=Math.floor(x/size),cy=Math.floor(y/size),jobs=[];
  for(let i=cx-r;i<=cx+r;i++)for(let j=cy-r;j<=cy+r;j++){const k=`${i}_${j}`;if(!this.manifest.tiles.includes(k))continue;
   const hit=this.cache.get(k)??this.read(`${this.base}/tiles/${k}.json`);this.cache.delete(k);this.cache.set(k,hit);jobs.push(hit)}
  while(this.cache.size>this.limit)this.cache.delete(this.cache.keys().next().value);
  return(await Promise.all(jobs)).flat()}}
