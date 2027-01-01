import {homeAt,description} from './levels'
import {createWalk} from './renderer'
export function mountTour(onFloor){
const $=s=>document.querySelector(s),body=document.body,world=$('#world'),building=$('#building'),range=$('#floor')
const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t
let seed=134
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function facade(bare){
 const c=document.createElement('canvas');c.width=1344;c.height=128
 const g=c.getContext('2d');g.scale(4,4)
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function grad(...colors){let a=g.createLinearGradient(0,0,0,32);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
 rect(0,0,336,32,grad('#302834','#7c5a46','#29242a'))
 for(let j=0;j<12;j++){
  let x=j*28,on=rand()>.57
  if(!bare){
   rect(x,0,28,32,grad('#171725',on?'#fbcc91':'#3f4054',on?'#90634d':'#665362','#15171e'))
   rect(x,3,28,23,grad('#131622aa',on?'#fdae5b':'#555d71',on?'#ffe6a1':'#252b38','#27232d'))
   for(let a=0;a<6;a++)rect(x+2+a*1.1,3,.65,24,'#291e2480')
   rect(x+rand()*16,19,10,7,'#1a152077')
   for(let v of [0,7,18,26])rect(x+v,2,.65,25,'#211d21')
   rect(x,13,28,.55,'#231c23')
   rect(x,23,28,5,'#23233177')
   rect(x,22,28,.65,'#181923')
   rect(x,26,28,5,grad('#60372e','#ebb477','#b2815f'))
  }
  rect(x,0,3.2,32,bare?'#ba9783':'#deb688')
  rect(x+3.2,0,1.6,32,'#744d37')
  rect(x,0,28,2,'#ffdda3')
  rect(x,2,28,2,'#28161d80')
 }
 for(let i=0;i<4500;i++)rect(rand()*336,rand()*32,.4,.3,rand()>.5?'#fff1':'#0002')
 return 'url('+c.toDataURL()+')'
}
function part(name,y=0){const e=document.createElement('div');e.className=name;e.style.top=y+'px';building.append(e);return e}
const raw=facade(true),levels=[]
part('lobby',672);part('base',711)
for(let i=1;i<=21;i++){
 const y=32*(21-i),face=part('level',y),left=part('flank',y),right=part('flank',y)
 face.style.left='0';face.dataset.floor=i
 left.style.transform='rotateY(90deg)';right.style.left='336px';right.style.transform='rotateY(90deg)'
 left.style.backfaceVisibility='visible';right.style.backfaceVisibility='visible'
 face.onclick=()=>{if(stage==='pick'&&!moved){if(i===floor)fly();else choose(i)}}
 levels.push({face,left,right,finish:facade(false)})
}
const roof=part('roof'),cap=part('cap',-12),fins=[64,244].map(x=>{let f=part('fin',-30);f.style.left=x+'px';return f})
const room=part('room'),glass=part('glass')
let moved=false;let stage='intro',floor=19,flight=0,angle=13,origin=performance.now(),tween=0,drag=null
function choose(i){
 floor=Math.max(1,Math.min(21,i));onFloor(floor)
 $('#plans').textContent=homeAt(floor)?'Floor plan ↗':stage==='room'?'Reset view':'Explore level'
 levels.forEach(({face},idx)=>face.classList.toggle('selected',stage==='pick'&&idx+1===floor))
 for(const el of [room,glass])el.style.top=32*(21-floor)+4+'px'
 $('#label').textContent='FLOOR '+floor+'　 /　 DESTINY'

}
function setStage(s){if(stage==='room'&&s!=='room')leaveHome();body.dataset.stage=stage=s;choose(floor);if(s==='room')enterHome()}
function build(n,finished){
 levels.forEach(({face,left,right,finish},i)=>{
  for(let el of [face,left,right])el.hidden=i>=n
  let key=i<finished?'finish':'raw'
  if(face.dataset.surface!==key){face.dataset.surface=key;face.style.backgroundImage=i<finished?finish:raw}
 })
 roof.style.top=(21-n)*32+'px'
 for(let el of [cap,...fins,glass,room])el.hidden=finished<21
 $('#crane').hidden=finished===21
 document.getElementById('crane').style.height=(168+n*32)+'px';document.getElementById('crane').style.transform='translateZ(-80px)'
 $('#count div').textContent=String(n).padStart(2,'0')
}
function camera(f=0,arrival=1){
 const W=innerWidth,H=innerHeight,mobile=W<=850,p=Math.max(W,H)*.92
 const base=Math.min(H*(mobile?.65:.755)/743,W*(mobile?.71:.39)/370)
 const zoom=Math.max(W/46,H/24)*1.08
 const scale=base*(1+.5*(1-arrival))*Math.pow(zoom/base,f)
 const yaw=(angle+14*(1-arrival))*(1-smooth(f*1.55))
 const pitch=(26*(1-arrival)-2)*(1-smooth(f*1.6))
 const x=(mobile?0:W*.095)*(1-smooth(f*1.6)),y=(mobile?-H*.045:H*.04)*(1-smooth(f*1.6))
 const aim=mix(345+260*(1-arrival),32*(21-floor)+17,smooth(f*1.8))
 $('#lens').style.perspective=p+'px'
 world.style.transform='translateZ('+(p-p/scale)+'px) translate3d('+x/scale+'px,'+y/scale+'px,0) rotateX('+pitch+'deg) rotateY('+yaw+'deg) translateY('+(-aim)+'px)'
 $('#sky').style.transform='scale('+(1.02+.28*(1-arrival)+f*.5)+') translateY('+((arrival-1)*13+f*(floor-11)*.6)+'%)'
 $('#suite').style.opacity=smooth((f-.81)/.17)
 glass.style.opacity=1-smooth((f-.65)/.26)
 $('#lens').style.visibility=f>=.995?'hidden':'visible'
}
const clouds=$('#clouds'),ctx=clouds.getContext('2d')
clouds.width=1536;clouds.height=864
let sky=ctx.createLinearGradient(0,0,0,864)
;['#5685a6','#a4b9cb','#f7cda7','#fff1dc','#9d91a0'].forEach((c,i)=>sky.addColorStop(i/4,c))
ctx.fillStyle=sky;ctx.fillRect(0,0,1536,864)
for(let i=0;i<2700;i++){
 const x=rand()*1650-50,y=440+rand()*530+Math.sin(x*.009)*55,r=10+rand()*120
 let cloud=ctx.createRadialGradient(x,y,0,x,y,r)
 cloud.addColorStop(0,rand()>.36?'#fff0db75':'#8c859931');cloud.addColorStop(1,'#ffedd500');ctx.fillStyle=cloud;ctx.fillRect(x-r,y-r,2*r,2*r)
}
function intro(now){
 if(!['intro','rise'].includes(stage))return
 const t=(now-origin)/1000
 if(t>=9){tower();return}
 if(t>3&&stage==='intro')setStage('rise')
 clouds.style.opacity=1-smooth((t-1.95)/1.6)
 clouds.style.transform='scale('+(1+t*t*.035)+')'
 $('#brand').style.opacity=1-smooth((t-1.65)/.85)
 $('#haze').style.opacity=1-smooth((t-3)/5)
 const n=Math.min(21,1+Math.floor(clamp((t-3)/4.1)*20))
 build(n,Math.floor(smooth((t-5.8)/2.65)*21))
 camera(0,smooth((t-2.1)/6.55))
 requestAnimationFrame(intro)
}
function tower(){
 tween++;setStage('pick');flight=0
 for(let e of [clouds,$('#brand'),$('#haze')])e.style.opacity=0
 build(21,21);camera()
}
function travel(dest){
 const start=performance.now(),id=++tween,from=flight
 setStage('flight')
 function tick(now){
  if(id!==tween)return
  const t=clamp((now-start)/(matchMedia('(prefers-reduced-motion: reduce)').matches?1:dest?3500:2300))
  flight=mix(from,dest,smooth(t));camera(flight)
  if(t<1)requestAnimationFrame(tick)
  else if(dest)setStage('room');else tower()
 }
 requestAnimationFrame(tick)
}
function fly(){if(stage==='pick'){document.getElementById("time").value=0;light();travel(1)}}
$('#back').onclick=()=>travel(0)


$('#skip').onclick=tower
$('#restart').onclick=()=>{tween++;flight=0;angle=13;origin=performance.now();let prev=stage;setStage('intro');if(!['intro','rise'].includes(prev))intro(origin)}
$('#plans').onclick=()=>{if(stage!=='room'&&stage!=='pick')tower();$('dialog').showModal()}
$('#close').onclick=()=>$('dialog').close()
for(let i=0;i<290;i++){
 const dot=document.createElement('i')
 dot.style.left=(2+rand()*53)+'%'
 dot.style.top=(52+rand()*18)+'%'
 dot.style.opacity=.2+rand()*.8
 $('#evening').append(dot)
}
function light(){
 const t=+$('#time').value,v=t/120,m=326+t
 $('#clock').textContent=Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+' pm'
 $('#suite').style.filter='brightness('+(1-v*.21)+') saturate('+(1+.1*v)+')'
 $('#evening').style.opacity=v
}
$('#time').oninput=light;light()
const lens=$('#lens')
lens.onpointerdown=e=>{moved=false;if(stage==='pick')drag=[e.clientX,angle]}
window.onpointermove=e=>{if(drag&&stage==='pick'){if(Math.abs(e.clientX-drag[0])>5)moved=true;angle=Math.max(-32,Math.min(32,drag[1]+(e.clientX-drag[0])*.12));camera()} }
window.onpointerup=window.onpointercancel=()=>drag=null
window.onresize=()=>camera(flight)
window.onkeydown=e=>{
 if($('dialog').open||e.target.tagName==='BUTTON')return
 if(stage==='pick'&&e.key==='Enter')fly()
 if(stage==='room'&&e.key==='Escape')travel(0)
 if(stage==='pick'&&e.target!==range&&['ArrowUp','ArrowDown'].includes(e.key))choose(floor+(e.key==='ArrowUp'?1:-1))
}
window.onwheel=e=>{if(stage==='pick'&&!$('dialog').open&&Math.abs(e.deltaY)>12)choose(floor-Math.sign(e.deltaY))}
choose(19)
if(matchMedia('(prefers-reduced-motion: reduce)').matches)tower();else intro(performance.now())




// Units are metres. X increases to the right of the plan, Z toward the entrance side.
const rooms=[
 ['Hall', '5.35 × 3.05', 3.29,.58, -2.19,0, 34,83],
 ['Kitchen','1.854 × 2.00',1.18,-.66,-.62,2,24,47],
 ['Bedroom 2','3.60 × 2.75',3.83,-.96,1.23,4,71,53],
 ['Primary bedroom','4.25 × 3.085',3.49,-3.43,.72,6,61,28],
 ['Common bath','1.135 × 2.02',1.95,-2.56,-.25,8,34.5,31],
 ['En suite','1.135 × 1.87',1.95,-4.48,-.18,10,34.5,16.5]
]
const way=[[3.29,.58],[1.18,.53],[1.18,-.66],[2.88,-.96],[3.83,-.96],[2.91,-3.43],[3.49,-3.43],[2.88,-2.56],[1.95,-2.56],[3.49,-4.48],[1.95,-4.48],[2.88,.55],[2.88,-1.58],[2.91,-2.56]]
const paths=[[0,1],[1,2],[0,11],[11,3],[3,4],[3,12],[12,7],[7,8],[7,5],[5,6],[6,9],[9,10]]

function branch(parent,x,z){
 const id=way.push([x,z])-1;paths.push([parent,id]);return id
}
const foyer=branch(branch(branch(branch(0,2.55,2.68),1.18,2.68),.43,2.5),-1.24,2.5)
rooms.push(['Lift lobby','2.55 × 4.74',-1.42,-.12,2.89,branch(foyer,-1.42,-.12)])
for(const m of [1,-1]){
 function add(parent,u,v,name,dim,yaw){
  const x=-1.275+m*u,z=3.05+v,id=branch(parent,x,z)
  if(name)rooms.push([name,dim,x,z,m*yaw,id])
  return id
 }
 const entry=add(foyer,.65,-.49)
 const hall=add(entry,.65,1.47,'Hall','4.95 × 2.90',1.35)
 const k=add(add(hall,2.69,1.87),2.69,3.53,'Kitchen','3.15 × 1.82',1.94)
 const bed=add(k,2.69,6.54,'Bedroom','4.35 × 2.85',1.13)
 add(add(add(k,2.49,3.2),1.48,3.2),1.48,3.93,'Common bath','1.925 × 1.10',-1.84)
 add(bed,2.75,7.98,'En suite','2.10 × 0.95',1.75)
 add(k,5.68,3.53,'Dry yard','1.20 × 1.90',1.84)
}
rooms.push(['Dry yard','1.355 × 1.06',.98,-2.47,-.65,branch(2,.98,-2.47)])
let current=6,walking=false,stopMove=0,view=null,targetRoom=6,ground=false
const map=$('#map'),walkCanvas=$('#walk'),pads=$('#pads'),shortcuts=$('#shortcuts')
const homes=[6,0,7,13],unit=i=>i===19?1:i===6?0:i<6?1:i<13?2:3
const pitch=i=>i===6?.015:/bath|suite/.test(rooms[i][0])?-.57:-.18
function button(parent,title,action){
 const b=document.createElement('button');b.textContent=title;b.onclick=action;parent.append(b);return b
}
for(const [n,x,y] of [[0,59,35],[1,69,39],[2,68,54],[3,51,54]]){
 function select(){
  $('dialog').close()
  if(stage==='pick'){targetRoom=homes[n];fly()}
  else if(ground){ground=false;start(homes[n])}
  else visit(homes[n])
 }
 const pin=button(map,n?'0'+n:'L',select)
 pin.style.left=x+'%';pin.style.top=y+'%'
 button($('#directory'),n?'0'+n+' · '+(n===1?'2 BHK · 57.11':'1 BHK · 43.15')+' m²':'Lift lobby',select)
}
function syncPlan(){
 const home=homeAt(floor)
 $('dialog h2').textContent=description(floor)
 $('dialog p').textContent=home?'Level '+floor+' · Selected layout':'Level '+floor+' · Concept layout'
 for(const parent of [map,$('#directory')])Array.from(parent.children).forEach((b,i)=>b.hidden=!home||!!i&&i!==home)
}
function syncRoom(){
 const n=unit(current),[name,dim]=rooms[current],home=homeAt(floor),amenity=!home&&!ground
 syncPlan()
 $('#where').textContent=ground?'Arrival lobby':amenity?description(floor):name
 $('#size').textContent=ground?'Concept · street view':amenity?'Concept layout':dim+' m'
 $('#inside h3').textContent=ground?'Ground floor':'Floor '+floor+(n?' · Home 0'+n:'')+(amenity?' · Amenities':'')
 $('#label').textContent='LEVEL '+floor+' / '+description(floor)
 $('#mode').textContent=ground?'Lift to floor '+floor:'Ground lobby'
 body.classList.toggle('walking',walking)
 $('#suite').style.visibility=walking?'hidden':''
 const doorButton=$('#bathDoor')
 doorButton.hidden=ground||amenity||!/bath|suite/.test(name)
 doorButton.onclick=()=>{
  stopMove++
  const p=view.pose
  const [a,b]=n===1?[2.49,current===4?-2.57:-4.505]:[-1.275+(n===2?1:-1)*(name==='En suite'?2.765:1.475),name==='En suite'?10.62:6.55]
  p[2]=Math.atan2(a-p[0],p[1]-b);p[3]=-.27;view.render()
 }
 shortcuts.replaceChildren()
 if(amenity){
  const views=floor===7?[['Gym',12,2.27,0],['Cardio',12,-.9,1.28],['Weights',11.77,-1.69,-1.55],['Stretch',11.52,1.62,-1.44]]:[['Hall',12,11.55,0],['Stage',12,8.1,0],['Dining',12,9.05,1.29],['Audience',12,6.56,Math.PI]]
  for(const [label,x,z,yaw] of views)button(shortcuts,label,()=>{stopMove++;view.pose=[x,z,yaw,-.16];view.render()})
 }else if(ground){
  for(const [name,pose] of [['Street',[-13,1.2,Math.PI,-.04]],['Lifts',[-12,4.8,-.99,-.13]],['Stairs',[-14.7,4.7,0,-.14]]])
   button(shortcuts,name,()=>{stopMove++;view.pose=[...pose];view.render()})
 }else{
  for(const i of n?[6,...rooms.map((_,j)=>j).filter(j=>unit(j)===n)]:[6,homes[home]]){
   const b=button(shortcuts,i===6?'Lobby':n?rooms[i][0]:'Home 0'+unit(i),()=>visit(i))
   b.classList.toggle('chosen',i===current)
  }
 }
}
function visit(i){if(!homeAt(floor)||i!==6&&unit(i)!==homeAt(floor))return;current=i;syncRoom();moveToRoom(i)}
function prepareScene(){
 if(!view)view=createWalk(walkCanvas,{level:()=>floor,dusk:()=>+$('#time').value/120,active:()=>walking})
}
function start(i){
 stopMove++;prepareScene();if(i!==6&&unit(i)!==homeAt(floor))i=6;current=i;walking=true;syncRoom()
 const r=rooms[i]
 view.pose=ground?[-13,1.2,Math.PI,-.04]:floor===7?[12,2.27,0,-.16]:floor===14?[12,11.55,0,-.16]:[r[2],r[3],r[4],pitch(i)]
 view.render()
}
function enterHome(){start(targetRoom);targetRoom=6}
function leaveHome(){stopMove++;walking=false;ground=false;targetRoom=current=6;syncRoom()}
$('#mode').onclick=()=>{ground=!ground;start(6)}
$('#ground').onclick=()=>{ground=true;setStage('room')}
$('#toggle').onclick=()=>{map.hidden=!map.hidden;$('#original').hidden=!map.hidden;$('#toggle').textContent=map.hidden?'Interactive plan':'Source photo'}
$('#plans').onclick=()=>{
 if(stage!=='room'&&stage!=='pick')tower()
 if(!homeAt(floor)){
  if(stage==='pick')fly();else{ground=false;start(6)}
  return
 }
 if(map.hidden)$('#toggle').click()
 syncRoom();$('dialog').showModal()
}
function moveToRoom(index){
 const r=rooms[index],route=findPath(view.pose,r[5]),token=++stopMove
 if(!route){start(index);return}
 let last=performance.now()
 function tick(now){
  if(token!==stopMove||!walking)return
  const p=view.pose,dt=Math.min(.05,(now-last)/1000);last=now
  let yaw=r[4]
  if(route.length){
   const [x,z]=way[route[0]],dx=x-p[0],dz=z-p[1],d=Math.hypot(dx,dz)
   const step=Math.min(1,dt*2.2/(d||1))
   p[0]+=dx*step;p[1]+=dz*step
   yaw=Math.atan2(dx,-dz)
   if(d<.035)route.shift()
  }
  let delta=Math.atan2(Math.sin(yaw-p[2]),Math.cos(yaw-p[2]))
  p[2]+=delta*Math.min(1,dt*9)
  p[3]+=((pitch(index))-p[3])*Math.min(1,dt*7)
  view.render()
  if(route.length||Math.abs(delta)>.01||yaw!==r[4])requestAnimationFrame(tick)
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){view.pose=[r[2],r[3],r[4],pitch(index)];view.render()}else requestAnimationFrame(tick)
}
function findPath(p,end){
 const candidates=way.map(([x,z],i)=>[i,Math.hypot(x-p[0],z-p[1])]).sort((a,b)=>a[1]-b[1])
 const start=candidates.find(([i])=>view.clear(p,way[i]))?.[0]??candidates[0][0]
 let queue=[[start]],seen=new Set([start])
 while(queue.length){
  let path=queue.shift(),last=path.at(-1)
  if(last===end)return path
  for(let [a,b] of paths){
   if(a!==last&&b!==last||!view.clear(way[a],way[b]))continue
   let next=a===last?b:b===last?a:-1
   if(next>=0&&!seen.has(next)){queue.push([...path,next]);seen.add(next)}
  }
 }
}

let look=null,held=new Set(),frameId=0
walkCanvas.onpointerdown=e=>{stopMove++;look=[e.clientX,e.clientY];walkCanvas.setPointerCapture(e.pointerId)}
walkCanvas.onpointermove=e=>{
 if(!look||!walking)return
 let p=view.pose;p[2]-=(e.clientX-look[0])*.005;p[3]=Math.max(-1.22,Math.min(1.1,p[3]+(e.clientY-look[1])*.005))
 look=[e.clientX,e.clientY];view.render()
}
walkCanvas.onlostpointercapture=()=>look=null
function locate([x,z]){
 if(ground||!homeAt(floor))return 6
 if(z>=3.05){
  const v=z-3.05,u=Math.abs(x+1.275)
  return (x< -1.275?13:7)+(v<2.9?0:v>7.57?4:v>=4.72?2:u<2&&v>3.5?3:u>5.15?5:1)
 }
 if(x<0)return 6
 if(z< -1.95&&x<1.355)return 19
 if(z>=0)return 0
 if(z>=-1.95&&x<1.855)return 1
 if(x>3.14&&z>=-2.75)return 2
 if(z< -1.95&&x<2.49)return z< -3.965?5:4
 if(z< -2.75)return 3
 return -1
}
walkCanvas.ondblclick=e=>{
 if(!walking||e.button!==0||held.size)return
 e.preventDefault()
 const rect=walkCanvas.getBoundingClientRect(),p=view.pose
 const yaw=view.heading(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height)
 const delta=Math.atan2(Math.sin(yaw-p[2]),Math.cos(yaw-p[2]))
 const [x,z,angle]=p,token=++stopMove
 let distance=0
 for(let i=1;i<=70;i++){
  const step=i*.025
  if(!view.clear(p,[x+step*Math.sin(yaw),z-step*Math.cos(yaw)]))break
  distance=step
 }
 const begin=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:220+distance*340
 function advance(now){
  if(token!==stopMove||!walking||$('dialog').open)return
  const t=clamp((now-begin)/duration),d=distance*smooth(t)
  p[0]=x+d*Math.sin(yaw);p[1]=z-d*Math.cos(yaw);p[2]=angle+delta*smooth(t)
  const next=locate(p)
  if(next>=0&&next!==current){current=next;syncRoom()}
  view.render()
  if(t<1)requestAnimationFrame(advance)
 }
 requestAnimationFrame(advance)
}

function drive(last,now){
 frameId=0
 if(!walking||!held.size||$('dialog').open){held.clear();return}
 let p=view.pose,d=Math.min(.05,(now-last)/1000),speed=d*1.65
 p[2]+=(held.has('ArrowRight')-held.has('ArrowLeft'))*d*1.65
 let f=(Number(held.has('w')||held.has('ArrowUp'))-Number(held.has('s')||held.has('ArrowDown')))*speed
 let r=(held.has('d')-held.has('a'))*speed
 let x=p[0]+Math.sin(p[2])*f+Math.cos(p[2])*r,z=p[1]-Math.cos(p[2])*f+Math.sin(p[2])*r
 if(view.clear(p,[x,p[1]]))p[0]=x
 if(view.clear(p,[p[0],z]))p[1]=z
 let next=locate(p)
 if(next>=0&&next!==current){current=next;syncRoom()}
 view.render();frameId=requestAnimationFrame(t=>drive(now,t))
}
function hold(key){
 held.add(key);stopMove++
 if(!frameId){let last=performance.now();frameId=requestAnimationFrame(t=>drive(last,t))}
}
for(const [key,icon,title] of [['ArrowLeft','↶','Turn left'],['w','↑','Walk forward'],['s','↓','Walk backward'],['ArrowRight','↷','Turn right']]){
 const b=document.createElement('button');b.textContent=icon;b.setAttribute('aria-label',title)
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);hold(key)}
 b.onlostpointercapture=()=>held.delete(key);pads.append(b)
}
function normal(e){return e.key.length===1?e.key.toLowerCase():e.key}
addEventListener('keydown',e=>{
 if(!walking||$('dialog').open||e.target.type==='range')return
 const k=normal(e)
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(k)){e.preventDefault();hold(k)}
})
addEventListener('keyup',e=>held.delete(normal(e)))
addEventListener('blur',()=>held.clear())
addEventListener('resize',()=>view?.render())
$('#time').addEventListener('input',()=>view?.render())




return {choose,enter:fly}
}

