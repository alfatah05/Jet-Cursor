// node tools/import-geojson.mjs export.geojson data/maps/nama-map
import{readFileSync,writeFileSync,mkdirSync}from'node:fs';
const[src,out]=process.argv.slice(2);
if(!src||!out){console.error('pakai: node tools/import-geojson.mjs <file.geojson> <folder-output>');process.exit(1)}
const UNIT=10,TILE=2000; // unit per meter, ukuran tile
const WIDTH={motorway:14,trunk:12,primary:10,secondary:9,tertiary:8,residential:6,service:4};
const roads=JSON.parse(readFileSync(src,'utf8')).features.filter(f=>f.geometry?.type==='LineString'&&f.properties?.highway);
if(!roads.length){console.error('tidak ada jalan di file ini');process.exit(1)}
const[lon0,lat0]=roads[0].geometry.coordinates[0],M=111320,k=Math.cos(lat0*Math.PI/180);
const xy=([lon,lat])=>[Math.round((lon-lon0)*M*k*UNIT),Math.round((lat0-lat)*M*UNIT)];
const tiles={};
for(const f of roads){const t=f.properties,width=(parseFloat(t.width)||WIDTH[t.highway]||6)*UNIT,p=f.geometry.coordinates.map(xy),m=width/2+20;
 for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i];if(a===c&&b===d)continue;
  for(let x=Math.floor((Math.min(a,c)-m)/TILE);x<=Math.floor((Math.max(a,c)+m)/TILE);x++)
  for(let y=Math.floor((Math.min(b,d)-m)/TILE);y<=Math.floor((Math.max(b,d)+m)/TILE);y++)
   (tiles[`${x}_${y}`]??=[]).push([a,b,c,d,width/2,Number(t.layer)||0])}}
mkdirSync(`${out}/tiles`,{recursive:true});
for(const[key,segs]of Object.entries(tiles))writeFileSync(`${out}/tiles/${key}.json`,JSON.stringify(segs));
writeFileSync(`${out}/manifest.json`,JSON.stringify({tileSize:TILE,unitsPerMeter:UNIT,origin:[lon0,lat0],tiles:Object.keys(tiles),attribution:'© OpenStreetMap contributors'}));
console.log(`${roads.length} jalan, ${Object.keys(tiles).length} tile`)
