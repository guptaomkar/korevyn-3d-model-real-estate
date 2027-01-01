const fs=require('fs'),strip=require('node:module').stripTypeScriptTypes,read=n=>fs.readFileSync(''+n,'utf8')
const room=read('tour.js'),renderer=read('renderer.ts')
let logic=room.slice(room.indexOf('const rooms'),room.indexOf('const map'))+room.slice(room.indexOf('function findPath'),room.indexOf('let look=null'))
const ts=read('apartment.ts')+read('furnishing.ts')+'\n'+read('levels.ts')+'\n'+read('amenities.ts')
eval(strip(ts.replace(/^import .*$/gm,'').replaceAll('export function','function')+'\n'+renderer.slice(renderer.indexOf('function clear'),renderer.indexOf('return state')))+logic+`
const unit=i=>i===19?1:i===6?0:i<6?1:i<13?2:3;const obstacles=[]
buildApartment({box(x,y,z,w,h,d,c,m,block){if(block)obstacles.push([x-w/2-.115,z-d/2-.115,x+w/2+.115,z+d/2+.115])},round(){},leaf(){}})
let level=1
const options={level:()=>level}
amenities({box(x,y,z,w,h,d,c,m,block){if(block)obstacles.push([x-w/2-.115,z-d/2-.115,x+w/2+.115,z+d/2+.115])},round(){},leaf(){}})
view={clear}
let count=0
for(level=1;level<=21;level++){
 const h=homeAt(level)
 if(h!==Number('111111022222203333333'[level-1]))throw Error('Floor '+level)
 for(const [id,x,z,X,Z] of [[1,-.4,2.51,.45,2.51],[2,-.62,2.55,-.62,3.7],[3,-1.94,2.55,-1.94,3.7]]){
  if(clear([x,z],[X,Z])!==(id===h))throw Error('Door '+id+' floor '+level)
 }
 if(!h){
  const views=level===7?[[12,2.27],[12,-.9],[11.77,-1.69],[11.52,1.62]]:[[12,11.55],[12,8.1],[12,9.05],[12,6.56]]
  for(const p of views)if(!clear(views[0],p))throw Error('Amenity '+p)
  continue
 }
 const list=rooms.filter((_,i)=>i===6||unit(i)===h)
 for(const a of list)for(const b of list){
  const route=findPath(way[a[5]],b[5])
  if(!route||route.at(-1)!==b[5])throw Error('No route '+level+' '+a[0]+' '+b[0])
  count++
 }
}
console.log(count+' guided routes, 63 entrance checks and 8 amenity views passed')
`)
