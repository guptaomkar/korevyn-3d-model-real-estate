import type {Builder} from './renderer'
export function amenities(builder:Builder){
 const oak=0x90613d,ink=0x25282b,gold=0xd5a45b,ivory=0xffecd1,green=0x365b52
 for(const gym of [true,false]){
  const z0=gym?-5:4
  const box:Builder['box']=(x,y,z,...p)=>builder.box(x,y,z+z0,...p)
  const round:Builder['round']=(x,y,z,...p)=>builder.round(x,y,z+z0,...p)
  box(12,-.05,4,8,.1,8,gym?0x54504d:0xc19567,gym?2:1)
  box(12,3.25,4,8,.1,8,ivory)
  for(const z of [0,8])box(12,1.6,z,8,3.2,.1,ivory,0,true)
  box(8,1.6,4,.1,3.2,8,oak,8,true)
  box(16,1.6,4,.08,3.2,8,0xffffff,4,true)
  for(let i=0;i<=8;i++)box(15.94,1.6,i,.1,3.2,.06,ink,6)
  for(const x of [8.2,10.7,13.3,15.8]){
   box(x,3.14,4,.1,.09,8,oak,8)
   box(x,3.08,4,.065,.025,7.94,0xffdfad,3)
  }
  for(let j=0;j<52;j++)box(8.09,1.6,.16+j*.15,.08,3.19,.075,oak,8)
  for(const x of [8.65,15.34]){
   round(x,.35,.62,.58,.7,.58,ivory,2,1.2)
   for(let i=0;i<17;i++)builder.leaf(x+.27*Math.sin(i),.99+i*.042,.62+z0+.27*Math.cos(i),.24,.94,.048,i%2?green:0x728544,.66,i)
  }
  if(gym){
   // Treadmills face the glazing.
   for(const z of [1.65,3.45,5.25]){
    box(14.42,.12,z,2.12,.22,.93,ink,6,true,.06)
    box(14.35,.24,z,1.85,.04,.73,0x484742,5)
    for(const sign of [-1,1]){
     box(15.15,.81,z+sign*.41,.078,1.28,.067,ink,6)
     box(14.88,1.06,z+sign*.41,.7,.065,.074,ink,6,false,.025)
     box(14.31,.244,z+sign*.422,1.89,.034,.042,gold,6)
    }
    box(15.12,1.4,z,.13,.39,.98,ink,6,false,.038)
    box(15.05,1.41,z,.02,.25,.62,0x508d95,3)
    for(let i=0;i<8;i++)box(15.03,1.38,z-.24+.07*i,.02,.035+.08*Math.sin(i)**2,.036,ivory,3)
   }
   box(8.48,.57,3.4,.55,1.12,3.7,ink,6,true)
   for(const y of [.63,1.16]){
    box(8.67,y,3.4,.46,.045,3.7,oak,1)
    for(let i=0;i<7;i++){
     const z=1.88+i*.51
     box(8.73,y+.12,z,.048,.046,.38,gold,6)
     for(const d of [-.15,.15])box(8.73,y+.12,z+d,.23,.23,.11,ink,6,false,.032)
    }
   }
   for(const z of [2.45,4.45]){
    box(10,.51,z,1.72,.16,.54,green,5,true,.065)
    for(const x of [9.42,10.58])box(x,.22,z,.11,.44,.44,ink,6)
   }
   for(const x of [9,10.24])box(x,.024,6.52,.86,.045,1.94,green,5,false,.02)
   for(let i=0;i<5;i++)box(10.4+i*.8,1.62,.082,.78,2.67,.05,i%2?green:ink)
   for(let i=0;i<24;i++)box(9.96+i*.174,1.6,.13,.036,.22+Math.abs(Math.sin(i*.66))*1.04,.025,gold,3)
  }else{
   box(12,.16,1.08,5.45,.32,2.08,oak,1,true)
   box(12,.27,2.13,5.4,.035,.02,0xffcb79,3)
   for(let i=0;i<45;i++)round(9.36+i*.12,1.75,.23,.15,2.96,.17,i%2?green:0x234a40,5)
   for(let j=0;j<3;j++){
    const w=3.42-j*.57
    box(12,1.51,.4+j*.06,w,2.29,.055,j===2?ivory:oak,8)
    for(const side of [-1,1])box(12+side*w/2,1.51,.45+j*.06,.033,2.32,.045,gold,3)
   }
   for(const x of [10.54,13.46]){
    round(x,.76,1.21,.41,.9,.41,gold,6,.75)
    for(let i=0;i<26;i++)builder.leaf(x+.27*Math.cos(i),1.25+.13*Math.cos(i*4),z0+1.21+.24*Math.sin(i),.19,.22,.19,i%3?ivory:0xc8765a)
   }
   for(const x of [9.85,14.15])for(const z of [3.66,6.19]){
    box(x,.37,z,1.46,.73,1.46,ivory,5,true,.19)
    round(x,.77,z,1.6,.08,1.6,ivory,2)
    round(x,.94,z,.16,.28,.16,gold,6)
    for(let i=0;i<6;i++){
     const a=i*Math.PI/3,dx=Math.sin(a),dz=Math.cos(a)
     round(x+.57*dx,.83,z+.57*dz,.29,.028,.29,0xffffff,2)
     round(x+.57*dx,.849,z+.57*dz,.22,.013,.22,0xd9c5aa,2)
     box(x+1.09*dx,.46,z+1.09*dz,.46,.15,.46,green,5,true,.055,a)
     box(x+1.29*dx,.81,z+1.29*dz,.46,.61,.085,green,5,true,.04,a)
     round(x+1.09*dx,.2,z+1.09*dz,.18,.4,.18,gold,6)
     builder.leaf(x+.11*dx,1.13,z0+z+.11*dz,.16,.15,.16,i%2?ivory:0xd68163)
    }
    round(x,2.81,z,.025,.76,.025,gold,6)
    round(x,2.43,z,.91,.09,.91,gold,6)
    round(x,2.37,z,.85,.045,.85,0xffde96,3)
   }
  }
 }
}
