import {useLayoutEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {description,homeAt} from './levels'
import {mountTour} from './tour.js'
import plan from './plan.jpg'

const controls={choose:(_level:number)=>{},enter:()=>{}}
let publish=(level:number)=>{void level}
function FloorPicker(){
 const [level,setLevel]=useState(19)
 useLayoutEffect(()=>{publish=setLevel},[])
 return <section id="pick">
  <small>01 / THE TOWER</small><h2>Pick your floor</h2>
  <div className="step"><button id="down" aria-label="Floor down" onClick={()=>controls.choose(level-1)}>−</button>
  <output id="number">{String(level).padStart(2,'0')}</output>
  <button id="up" aria-label="Floor up" onClick={()=>controls.choose(level+1)}>+</button></div>
  <input type="range" aria-label="Floor" id="floor" min="1" max="21" value={level} onChange={e=>controls.choose(+e.target.value)}/>
  <p>{description(level)}</p>
  <div id="jump"><button onClick={()=>controls.choose(7)}>07 Gym</button><button onClick={()=>controls.choose(14)}>14 Function hall</button></div>
  <button id="ground">Explore ground lobby</button>
  <button className="enter" id="enter" onClick={()=>controls.enter()}>{homeAt(level)?'Enter floor':'Explore '+description(level)} →</button>
 </section>
}
function Experience(){
 useLayoutEffect(()=>{Object.assign(controls,mountTour(level=>publish(level)))},[])
 return <>
<div id="sky"></div><div id="haze"></div>
<div id="lens"><div id="world"><div id="building"></div><div id="crane"></div></div></div>
<div id="suite"><div id="photo" hidden></div><div id="evening"></div></div>
<canvas id="walk"></canvas><canvas id="clouds"></canvas><div id="shade"></div>
<div id="brand"><svg width="63" height="63" viewBox="0 0 60 60" fill="none" stroke="currentColor"><path d="M30 1Q33 27 59 30Q33 33 30 59Q27 33 1 30Q27 27 30 1M12 12L48 48M12 48L48 12"/><circle cx="30" cy="30" r="17"/></svg><h1>DESTINY</h1><small>MARVE ROAD　 ·　 MALAD WEST</small></div>
<nav><button id="restart" title="Replay arrival">↺　<span>Arrival</span></button><strong>DESTINY</strong><button id="plans">Floor plan　↗</button></nav>
<button id="skip">Skip to tower　→</button>
<div id="count"><small>LEVEL</small><div>01</div></div>
<FloorPicker/>
<section id="inside"><button id="back">←　Back to tower</button><h3></h3><div id="where"></div><div id="size"></div><button id="mode">Walk in 3D</button><button id="bathDoor" hidden>View bathroom door</button><small>EVENING LIGHT</small><div id="clock"></div><input id="time" type="range" min="0" max="120" defaultValue="0" aria-label="Evening time" /></section>
<div id="pads"></div><div id="tips">Drag to look · Double-click to move · WASD</div><div id="shortcuts"></div><footer> KOREVYN　　 /　　 ARTIST’S IMPRESSION</footer>
<dialog><button id="close" aria-label="Close">×</button><div><small id="label"></small><h2>Select a home</h2><p>Typical residential plan</p><div id="directory"></div><button id="toggle">Source photo</button></div><div id="map"></div><img id="original" hidden src={plan} alt="Photographed typical floor" /></dialog>
</>
}
createRoot(document.getElementById('root')!).render(<Experience/>)

