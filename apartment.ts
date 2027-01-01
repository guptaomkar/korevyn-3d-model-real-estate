import type {Builder} from './renderer'
import {furnish} from './furnishing'
export function buildApartment(builder:Builder){
 const {box,round}=builder
 const cream=0xf2e5cd,oak=0x9d6540,dark=0x462d22,gold=0xe4ad5e,linen=0xfff2d9
  function slab(x1:number,z1:number,x2:number,z2:number,tile=false){
  let x=(x1+x2)/2,z=(z1+z2)/2
  box(x,-.05,z,x2-x1,.1,z2-z1,tile?0xd0baa1:oak,tile?2:1)
  box(x,2.85,z,x2-x1,.1,z2-z1,linen)
  round(x,2.78,z,.16,.04,.16,0xffdd98,3)
 }
 slab(0,0,5.35,3.05);slab(0,-1.95,3.14,0,true);slab(2.49,-2.75,3.14,-1.95)
 slab(3.14,-2.75,6.74,0);slab(2.49,-5.835,6.74,-2.75)
 slab(1.355,-5.835,2.49,-1.95,true)
 function wall(x:number,z:number,X:number,Z:number,kind='wall'){
  const a=(x+X)/2,b=(z+Z)/2,w=Math.abs(X-x)+.065,d=Math.abs(Z-z)+.065
  if(kind==='door'){
   builder.door?.(x,z,X,Z)
   box(a,.007,b,w+.07,.014,d+.07,gold,6)
   box(a,2.52,b,w,.56,d,cream)
   box(a,2.22,b,w+.04,.09,d+.04,oak,1)
   for(let [u,v] of [[x,z],[X,Z]])box(u,1.1,v,.09,2.2,.09,oak,1)
  }else if(kind==='window'){
   box(a,1.46,b,w,2.25,d,0xffffff,4,true)
   for(let i=0;i<=4;i++)box(x+(X-x)*i/4,1.46,z+(Z-z)*i/4,.086,2.3,.086,dark)
   box(a,.18,b,w,.36,d,cream);box(a,2.69,b,w,.22,d,cream)
  }else{
   box(a,1.4,b,w,2.8,d,cream,0,true)
   box(a,.055,b,w+.03,.11,d+.03,dark,1)
   box(a,2.7,b,w+.045,.07,d+.045,oak,1)
   box(a,2.66,b,w+.035,.018,d+.035,0xffcc76,3)
  }
 }
 function row(z:number,...xs:number[]){for(let i=1;i<xs.length;i++)wall(xs[i-1],z,xs[i],z,i%2===0?'door':'wall')}
 function col(x:number,...zs:number[]){for(let i=1;i<zs.length;i++)wall(x,zs[i-1],x,zs[i],i%2===0?'door':'wall')}
 col(0,-1.95,2.02,2.98,3.05);wall(0,3.05,3.675,3.05);wall(3.675,3.05,5.25,3.05,'window');wall(5.25,3.05,5.35,3.05);wall(5.35,0,5.35,3.05)
 row(0,0,.78,1.61,2.41,3.12,6.74);row(-1.95,0,.56,1.335,2.49);slab(0,-3.01,1.355,-1.95,true);wall(0,-3.01,1.355,-3.01,"window");wall(0,-3.01,0,-1.95);box(.3,.43,-2.57,.5,.86,.65,linen,2,true);wall(1.855,-1.95,1.855,0)
 col(3.14,-2.75,-1.45,-.54,0);row(-2.75,2.49,2.54,3.25,6.74)
 wall(6.74,-5.835,6.74,-5.4);wall(6.74,-5.4,6.74,-3.1,'window');wall(6.74,-3.1,6.74,-2.52);wall(6.74,-2.52,6.74,-.32,'window');wall(6.74,-.32,6.74,0)
 wall(1.355,-5.835,6.74,-5.835);wall(1.355,-5.835,1.355,-1.95);wall(1.355,-3.965,2.49,-3.965)
 col(2.49,-5.835,-4.93,-4.08,-3.03,-2.11,-1.95)

function core(x:number,z:number){
  for(const offset of [1.04,3.08]){
   const t=z+offset
   box(x+.055,1.16,t,.09,2.32,1.79,dark,8)
   for(let i of [-1,1]){
    box(x+.11,1.09,t+i*.338,.035,2.18,.67,0xa7957b,6)
    box(x+.13,1.1,t+i*.69,.035,2.2,.025,gold,6)
   }
   box(x+.14,2.24,t,.03,.032,1.39,0xffdf99,3)
   box(x+.135,1.15,t+.79,.034,.29,.105,dark)
   box(x+.16,1.15,t+.79,.022,.046,.046,gold,3)
  }
  slab(x,z-2.8,x+2.55,z,true)
  wall(x,z-2.8,x+2.55,z-2.8);wall(x,z-2.8,x,z);wall(x+2.55,z-2.8,x+2.55,z)
  for(let i=0;i<10;i++){
   box(x+1.275,.08+i*.16,z-.14-i*.28,2.46,.16,.28,0xcbad8c,2,true)
   box(x+1.275,.13+i*.16,z-.015-i*.28,2.44,.017,.027,0xffdc98,3)
   box(x+1.275,.6+i*.16,z-.14-i*.28,.03,.91,.03,gold,6)
  }
 }
 slab(-2.55,-1.69,0,3.05,true);wall(-2.55,-1.69,-2.55,3.05);core(-2.55,-1.69)
 // Street entrance, conceptual ground lobby
 slab(-16,0,-10,6,true);wall(-16,0,-16,6);wall(-13.45,0,-10,0);wall(-10,0,-10,6);core(-16,0)
 box(-13,1.4,6,6,2.8,.06,0xffffff,10,true)
 for(let i=0;i<=6;i++)box(-16+i,1.4,5.94,.05,2.8,.06,dark,6)
 for(let i of [-1,1])box(-13+i*.11,1.17,5.86,.036,.74,.044,gold,6)
 for(let j=0;j<71;j++)box(-10.075,1.4,.15+j*.08,.08,2.76,.04,oak,8)
 box(-10.47,.26,3,.8,.51,3.8,dark,8,true)
 box(-10.48,.55,3,.82,.17,3.84,linen,5,false,.08)
 box(-10.22,.86,3,.23,.64,3.81,0xb29e78,5,false,.09)
 for(let x of [-15.55,-10.55]){
  round(x,.32,5.42,.54,.64,.54,0xa98258,2,1.2)
  for(let i=0;i<25;i++)builder.leaf(x+.23*Math.sin(i),.91+i*.036,5.42+.23*Math.cos(i),.2,.78,.05,i%2?0x47512a:0x72803c,.71,i)
 }
 for(let i=0;i<13;i++){
  const x=-12.86+.73*Math.sin(i*2.4),z=3+.73*Math.cos(i*2.4),h=.29+.03*i
  round(x,2.8-h/2,z,.014,h,.014,gold,6)
  builder.leaf(x,2.8-h,z,.18,.2,.18,0xffe0a9)
 }
 for(const m of [1,-1]){
  const X=(u:number)=>-1.275+m*u
  function piece(u:number,y:number,v:number,w:number,h:number,d:number,c:number,k=0,block=false,r=0){
   box(X(u),y,3.05+v,w,h,d,c,k,block,r)
  }
  function floorPart(u:number,v:number,U:number,V:number,t=false){slab(Math.min(X(u),X(U)),3.05+v,Math.max(X(u),X(U)),3.05+V,t)}
  floorPart(0,0,4.95,2.9);floorPart(0,2.9,2,4.6,true);floorPart(2,2.9,6.35,4.72,true)
  floorPart(2,4.72,6.35,7.57);floorPart(2,7.57,4.1,8.52,true)
  row(3.05,X(0),X(.18),X(1.12),X(m===1?1.275:4.95))
  if(m===1)wall(X(0),3.05,X(0),7.65)
  function outside(u:number,v:number,V:number){
   wall(X(u),3.05+v,X(u),3.45+v);wall(X(u),3.45+v,X(u),3.05+V-.4,'window');wall(X(u),3.05+V-.4,X(u),3.05+V)
  }
  outside(4.95,0,2.9);outside(6.35,4.72,7.57)
  row(5.95,X(0),X(2.05),X(3.29),X(6.35))
  row(6.55,X(0),X(1.06),X(1.89),X(2))
  wall(X(0),7.65,X(2),7.65);wall(X(2),6.55,X(2),11.57)
  col(X(5.15),5.95,6.18,7.05,7.77);wall(X(6.35),5.95,X(6.35),7.77,'window')
  row(7.77,X(2),X(2.22),X(3.2),X(6.35))
  row(10.62,X(2),X(2.32),X(3.21),X(6.35))
  wall(X(4.1),10.62,X(4.1),11.57);wall(X(2),11.57,X(4.1),11.57)
  piece(3.26,.27,.53,2.55,.44,.91,0xb59876,5,true,.1)
  piece(3.26,.7,.19,2.54,.72,.27,linen,5,false,.09)
  for(let i=0;i<3;i++){
   piece(2.46+.8*i,.52,.59,.79,.18,.74,linen,5,false,.08)
   piece(2.46+.8*i,.77,.48,.63,.51,.2,i===1?0x607063:0xb96539,5,false,.085)
  }
  piece(3.45,.012,1.6,2.67,.021,1.7,0xc3a280,5)
  round(X(3.68),.2,4.7,.6,.39,.6,dark,8)
  piece(3.68,.41,1.65,.92,.07,.66,oak,1,true,.032)
  piece(4.12,1.4,2.84,1.42,.84,.06,0x26242a,6)
  for(let i=0;i<4;i++){
   piece(3.44+i*.47,.45,4.4,.459,.86,.55,oak,8,true)
   piece(3.44+i*.47,.75,4.1,.22,.023,.04,gold,6)
   piece(3.44+i*.47,2.1,4.46,.459,.86,.41,cream,2)
  }
  piece(4.15,.92,4.38,1.89,.078,.64,linen,2)
  piece(4.61,.97,4.4,.55,.03,.39,dark,6)
  piece(4.62,1.11,4.59,.033,.32,.033,gold,6)
  piece(4.62,1.27,4.49,.033,.033,.22,gold,6)
  for(let i of [3.48,3.87])round(X(i),.98,7.43,.29,.04,.29,dark,6)
  piece(5.84,.42,4.32,.62,.84,.6,linen,2,true)
  piece(4.91,.24,5.8,1.82,.42,2,dark,8,true,.05)
  piece(4.91,.5,5.8,1.82,.28,2,linen,5,false,.11)
  piece(4.91,.68,6.17,1.87,.19,1.31,0x627369,5,false,.09)
  piece(4.91,.77,6.49,1.89,.055,.42,0xbc7852,5)
  piece(4.91,.88,4.85,2.02,1.27,.19,oak,8,false,.06)
  for(let i of [-1,1]){
   piece(4.91+i*.44,.73,5.22,.79,.23,.49,linen,5,false,.1)
   piece(4.91+i*1.16,.31,5.14,.44,.6,.59,oak,8,true)
   round(X(4.91+i*1.16),.84,8.2,.23,.45,.23,0xffe4ba,3,.74)
   for(let j=0;j<10;j++)round(X(6.24),1.38,9.2+i*(.87+j*.036),.074,2.7,.069,linen,5)
  }
  for(const [u,v,q] of [[.47,4.05,1],[3.67,8.04,-1]]){
   round(X(u),.24,3.05+v,.48,.45,.54,linen,2)
   round(X(u),.47,3.05+v,.31,.02,.37,dark)
   piece(u,.68,v+.34,.47,.54,.18,linen,2,false,.04)
   piece(u+.6*q,.5,v+.29,.48,.72,.32,oak,8)
   round(X(u+.6*q),.91,3.05+v+.29,.46,.13,.3,linen,2)
   builder.leaf(X(u+.6*q),1.55,3.05+v+.425,.49,.76,.05,0xacc0bd)
   piece(u+.6*q,1.09,v+.38,.029,.27,.03,gold,6)
  }
 }

 furnish(builder)
  // Sills, taps, brass hardware and tiled bathroom backs
 box(.12,1.07,-1.59,.025,.31,.025,gold,6)
 box(.21,1.22,-1.59,.19,.024,.025,gold,6)
 box(.36,1.53,-1,.06,.018,1.8,0xffe3ac,3)
 for(let i=0;i<4;i++)box(.424,1.74,-.26-.47*i,.025,.22,.022,gold)
 for(let z of [-5.835,-3.965]){
  box(1.92,1.33,z+.045,1.06,2.63,.018,0xc1aa94,2)
  box(1.92,1.67,z+.061,.58,.38,.018,dark)
  box(1.92,1.67,z+.078,.52,.32,.018,0xd6c7ab,3)
  box(1.92,1.67,z+.095,.025,.32,.018,dark)
  box(1.92,1.06,z+.075,.21,.14,.025,gold)
  box(1.55,.93,z+1.56,.025,.22,.025,gold)
  box(1.55,1.04,z+1.49,.025,.025,.15,gold)
 }

}