import type {Builder} from './renderer'
export function furnish({box,round,leaf}:Builder){
 const linen=0xf1dcc3,clay=0xb34f26,oak=0x965733,dark=0x4a2617,gold=0xe3ad58,black=0x29201e,white=0xfff0db
 function plant(x:number,y:number,z:number,s:number){
  round(x,y+s*.14,z,.27*s,.28*s,.27*s,0xc6a582,2,1.28)
  round(x,y+s*.28,z,.31*s,.01,.31*s,dark)
  for(let i=0;i<22;i++){
   let a=i*2.4,r=s*(.08+.14*Math.sin(i*3.9)**2)
   leaf(x+r*Math.sin(a),y+s*(.36+i*.024),z+r*Math.cos(a),.112*s,s*.48,s*.032,[0x43562b,0x6a7832,0x253b1a,0x789345][i%4],.58+i*.018,a)
  }
 }
 function pendant(x:number,z:number,y:number,s:number){
  round(x,(2.8+y)/2,z,.012,2.8-y,.012,black,6)
  round(x,y+.12*s,z,.08*s,.2*s,.08*s,gold,6)
  round(x,y,z,.49*s,.16*s,.49*s,0xc59357,1,.48)
  for(let i=0;i<5;i++)round(x,y-i*s*.039,z,(.5-i*.055)*s,.032*s,(.5-i*.055)*s,i%2?0xffdf99:0xc28245,i%2?3:1)
  leaf(x,y-.18*s,z,.155*s,.10*s,.155*s,0xffdd9f)
 }
 function curtains(x:number,z:number,side:boolean){
  for(let i=0;i<13;i++){
   const r=(i-6)*.036
   round(x+(side?0:r),1.4,z+(side?r:0),.065,2.7,.066,i%2?0xb5997e:0xe0be97,5,.8)
  }
 }
 // Living and dining
 box(.52,.24,1.05,.91,.34,1.68,linen,5,true,.13)
 box(.16,.62,1.05,.28,.77,1.68,linen,5,false,.12)
 for(let z of [.26,1.84])box(.54,.48,z,.92,.61,.22,linen,5,false,.10)
 for(let i=0;i<3;i++){
  box(.57,.442,.52+i*.53,.76,.19,.53,white,5,false,.085)
  box(.365,.755,.52+i*.53,.25,.52,.53,linen,5,false,.116)
 }
 for(let [z,c] of [[1.17,clay],[ .52,0x9b7e63],[1.58,0xedc797]])box(.54,.73,z,.19,.4,.41,c,5,false,.09,z===1.17?-.22:.24)
 box(1.52,.013,1.81,2.07,.026,2.32,0xc9ad88,5)
 round(1.57,.19,1.91,.49,.36,.78,dark,8,.82)
 round(1.57,.39,1.91,.74,.065,1.16,oak,1)
 box(1.57,.2,1.91,.59,.4,1.01,dark,1,true,.06)
 box(1.55,.447,2.15,.23,.044,.31,0xddd0a8,0,false,0,.22)
 round(1.48,.501,2.15,.091,.076,.091,white,2)
 plant(1.61,.425,1.68,.45)
 pendant(1.57,1.91,2.21,1.37)
 plant(4.91,0,2.61,1.55)
 for(let i=0;i<40;i++)box(.052,1.36,.1+i*.046,.052,2.54,.046,oak,8)
 box(.094,1.7,1.05,.066,1.02,1.39,black)
 box(.131,1.7,1.05,.012,.96,1.33,0xe1c6a5,0)
 for(let i=0;i<3;i++)leaf(.143+i*.012,1.58+.1*i,.75+i*.3,.023,.47+i*.1,.43,[0x885137,0xbb6932,0x464735][i])
 for(let x of [3.93,5.08])curtains(x,2.95,false)
 box(4.42,.77,1.24,1.26,.074,.88,white,2,true,.035)
 round(4.42,.38,1.24,.48,.73,.44,dark,8)
 for(let z of [.51,1.97])for(let x of [4.12,4.72]){
  box(x,.44,z,.49,.13,.45,0xad8062,5,true,.06)
  box(x,.65,z+(z<1?-.19:.19),.49,.54,.10,0x99664a,5,false,.045)
  for(let a of [-.17,.17])for(let b of [-.14,.14])round(x+a,.21,z+b,.032,.42,.032,black,6)
 }
 pendant(4.42,1.24,2.02,1.01);plant(4.42,.81,1.24,.49)
 for(let [x,z,w] of [[4.85,-4.7,1.8],[5.31,-1.89,1.42]]){
  const wall=w>1.5?-5.78:-2.695,accent=w>1.5?clay:0x516974
  box(x,.19,z,w,.35,1.82,dark,1,true,.06)
  box(x,.456,z,w,.275,1.84,white,5,false,.103)
  box(x,.625,z+.2,w+.07,.19,1.55,linen,5,false,.087)
  box(x,.71,z+.28,w+.09,.093,1.35,white,5,false,.044)
  box(x,.77,z+.58,w+.1,.085,.56,accent,5,false,.04)
  for(let side of [-1,1])box(x+side*(w/2+.012),.59,z+.58,.075,.39,.56,accent,5,false,.035)
  for(let i=0;i<42;i++)box(x-1.32+i*.064,1.38,wall,.049,2.58,.046,i%3?oak:dark,8)
  for(let i=0;i<6;i++)box(x+(i-2.5)*w/6,.95,z-.743,w/6-.006,1.19,.14,0xbd9472,5,false,.064)
  for(let side of [-1,1]){
   box(x+side*w*.24,.83,z-.46,w*.45,.31,.355,white,5,false,.15,.06*side)
   box(x+side*w*.19,.91,z-.24,w*.32,.35,.19,side===1?accent:0xe1b887,5,false,.09,.07*side)
   const u=x+side*(w/2+.295)
   box(u,.325,z-.48,.49,.54,.46,oak,1,true,.025)
   box(u,.43,z-.24,.21,.015,.02,gold,6)
   pendant(u,z-.48,1.38,.62)
   if(side===1)plant(u,.6,z-.49,.43)
   else {round(u,.67,z-.48,.16,.14,.16,0xe6ae6b,6);round(u,.743,z-.48,.142,.011,.142,0xffde9a,3)}
  }
  box(x,.015,z+.78,w+.55,.029,1.61,0xc9ad94,5)
  curtains(6.605,w>1.5?-5.42:-2.43,true);curtains(6.605,w>1.5?-3.14:-.32,true)
 }
 // Kitchen
 box(.27,.43,-.98,.49,.86,1.82,oak,8,true)

 box(.28,.89,-.98,.54,.06,1.05,white,2,false,.012)

 for(let i=0;i<4;i++){
  const z=-.26-.47*i
  box(.22,1.98,z,.39,.85,.459,oak,8,false,.008)
  box(.519,.47,z,.016,.75,.452,oak,8)
  box(.539,.75,z,.022,.025,.24,gold,6)
 }

 box(.052,1.22,-.98,.031,.65,1.8,0xe8d1ad,2)
 box(.3,.93,-.75,.39,.025,.6,black,6)
 for(let z of [-.6,-.9]){round(.29,.96,z,.192,.028,.192,0x4b4442,6);round(.29,.98,z,.13,.023,.13,black,6)}
 box(.29,.93,-1.59,.36,.028,.51,black,6)
 for(let x of [.11,.47])box(x,.95,-1.59,.023,.025,.54,gold,6)
 round(.29,.95,-1.59,.08,.018,.08,white,6)
 for(let i=0;i<3;i++){round(.16,1.04,-.2-i*.13,.12,.24,.12,white,2);round(.16,1.17,-.2-i*.13,.123,.03,.123,oak,1)}
 // Baths
 for(let z of [-5.835,-3.965]){
  round(1.94,.23,z+.36,.40,.42,.51,white,2,1.08)
  box(1.94,.63,z+.164,.42,.48,.18,white,2,false,.057)
  round(1.94,.46,z+.39,.441,.055,.52,white,0)
  round(1.94,.49,z+.39,.30,.012,.367,0x70645a)
  box(1.55,.49,z+1.36,.31,.57,.6,oak,8,true,.022)
  round(1.557,.824,z+1.36,.312,.12,.515,white,2)
  leaf(1.415,1.49,z+1.36,.07,.78,.56,0xb0bdb7)
  box(2.43,2.04,z+.34,.05,.34,.05,gold,6);round(2.287,2.18,z+.34,.29,.045,.29,gold,6)
  for(let i=0;i<4;i++)box(2.445,1.32,z+.27+i*.45,.023,2.56,.444,0xd9c4a9,2)
  round(2.294,.082,z+.71,.135,.16,.135,0x606361,6)
 }
}
