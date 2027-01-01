const code=require('fs').readFileSync('tour.js','utf8')
const walkCanvas={getBoundingClientRect:()=>({left:0,top:0,width:100,height:100})}
let walking=true,stopMove=0,held=new Set(),view={pose:[0,0,0,0],heading:()=>0,render(){},clear:(_,p)=>p[1]>-2}
const $=()=>({open:false}),matchMedia=()=>({matches:false}),requestAnimationFrame=f=>f(performance.now()+1100),clamp=x=>Math.min(1,x),smooth=x=>x*x*(3-2*x),locate=()=>-1
eval(code.slice(code.indexOf('walkCanvas.ondblclick'),code.indexOf('function drive')))
for(const z of [-1.75,-1.975]){walkCanvas.ondblclick({button:0,clientX:50,clientY:50,preventDefault(){}});if(Math.abs(view.pose[1]-z)>.001)throw Error('movement')}
console.log('Forward and wall stop passed')

