import {amenities} from './amenities'
import {homeAt} from './levels'
import street from './street.png'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import tiles from './materials.png'
import skyline from './sky.png'
import { buildApartment } from './apartment'

type Pose=[number,number,number,number]
type Rect=[number,number,number,number]
export type Builder={box:(x:number,y:number,z:number,w:number,h:number,d:number,color:number,mat?:number,block?:boolean,radius?:number,rotation?:number)=>void,
round:(x:number,y:number,z:number,w:number,h:number,d:number,color:number,mat?:number,narrow?:number)=>void,
door?:(x:number,z:number,X:number,Z:number)=>void,leaf:(x:number,y:number,z:number,w:number,h:number,d:number,color:number,rx?:number,ry?:number,rz?:number)=>void}
export function createWalk(canvas:HTMLCanvasElement,options:{level:()=>number;dusk:()=>number;active:()=>boolean}){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false
 renderer.toneMapping=T.ACESFilmicToneMapping
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(72,1,.025,55)
 const pmrem=new T.PMREMGenerator(renderer),env=new RoomEnvironment()
 scene.environment=pmrem.fromScene(env,.04).texture
 env.dispose();pmrem.dispose()
 scene.environmentIntensity=.28
 const obstacles:Rect[]=[]
 const batches=new Map<number,T.BufferGeometry[]>()
 const size=[368,40,192],voxels=new Uint8Array(368*40*192)
 function occupy(x:number,y:number,z:number,w:number,h:number,d:number){
  const low=[x-w/2+19,y-h/2+.15,z-d/2+6.15].map(v=>Math.max(0,Math.round(v*10)))
  const high=[x+w/2+19,y+h/2+.15,z+d/2+6.15].map((v,i)=>Math.min(size[i],Math.round(v*10)))
  for(let k=low[2];k<high[2];k++)for(let j=low[1];j<high[1];j++){
   let offset=368*(j+40*k);voxels.fill(255,offset+low[0],offset+high[0])
  }
 }
 function add(g:T.BufferGeometry,x:number,y:number,z:number,color:number,mat:number,rx=0,ry=0,rz=0){
  if(g.index)g=g.toNonIndexed()
  const pos=g.getAttribute('position'),normal=g.getAttribute('normal'),uv=g.getAttribute('uv')
  const colors=new Float32Array(pos.count*3),c=new T.Color(color)
  for(let i=0;i<pos.count;i++){
   c.toArray(colors,3*i)
   if(mat===4)continue
   let axis=Math.abs(normal.getY(i))>.68?1:Math.abs(normal.getX(i))>.7?0:2
   let u=axis===0?pos.getZ(i):pos.getX(i),v=axis===1?pos.getZ(i):pos.getY(i)
   if(mat===8)[u,v]=[v,u]
   uv.setXY(i,u+x,v+z)
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  g.rotateX(rx);g.rotateZ(rz);g.rotateY(ry);g.translate(x,y,z)
  if(!batches.has(mat))batches.set(mat,[])
  batches.get(mat)!.push(g)
 }
 const box:Builder['box']=(x,y,z,w,h,d,c,m=0,block=false,r=0,ry=0)=>{
  if(block)obstacles.push([x-w/2-.115,z-d/2-.115,x+w/2+.115,z+d/2+.115])
  if(m!==4&&m!==3&&Math.min(w,d,h)>.035)occupy(x,y,z,w,h,d)
  add(r?new RoundedBoxGeometry(w,h,d,r>.04?3:1,r):new T.BoxGeometry(w,h,d),x,y,z,c,m,0,ry)
 }
 const round:Builder['round']=(x,y,z,w,h,d,c,m=0,narrow=1)=>{
  add(new T.CylinderGeometry(.5*narrow,.5,h,40).scale(w,1,d),x,y,z,c,m)
  if(w>.14&&h>.09)occupy(x,y,z,w*.8,h,d*.8)
 }
 const leaf:Builder['leaf']=(x,y,z,w,h,d,c,rx=0,ry=0,rz=0)=>add(new T.SphereGeometry(.5,12,8).scale(w,h,d),x,y,z,c,9,rx,ry,rz)
 const bounce=new T.PointLight(0xffdeb3,4,5,2)
 scene.add(bounce)
 const covers:{home:number,mesh:T.Mesh}[]=[]
 const doors:{panel:T.Group,a:number,b:number,vertical:boolean}[]=[]
 function door(x:number,z:number,X:number,Z:number){
  const a=(x+X)/2,b=(z+Z)/2,vertical=x===X,width=Math.hypot(x-X,z-Z)-.075
  if(z===0||z===5.95)return
  const panel=new T.Group()
  panel.userData.bath=vertical?x===2.49:Math.abs(z-6.55)<.001||Math.abs(z-10.62)<.001
  panel.rotation.y=vertical?-Math.PI/2:0
  panel.userData.shift=(vertical?-1:a< -1.275?-1:1)*width
  const oak=new T.MeshStandardMaterial({color:0x6f4029,roughness:.48})
  const trim=new T.MeshStandardMaterial({color:0x46251c})
  const brass=new T.MeshStandardMaterial({color:0xf4c078,metalness:.67,roughness:.24})
  const parts=new Map<T.Material,T.BufferGeometry[]>()
  function part(u:number,y:number,v:number,w:number,h:number,d:number,mat:T.Material){
   if(!parts.has(mat))parts.set(mat,[])
   parts.get(mat)!.push(new T.BoxGeometry(w,h,d).translate(u,y,v))
  }
  part(0,1.09,0,width,2.16,.039,oak)
  for(const side of [-1,1]){
   if(panel.userData.bath){
    part(.035,1.61,.023*side,width*.49,.61,.006,brass)
    part(.035,1.61,.028*side,width*.46,.58,.006,new T.MeshStandardMaterial({color:0xb1c6bd,roughness:.39}))
    for(let j=0;j<8;j++)part(.035+(j-3.5)*width*.052,1.61,.033*side,.006,.58,.004,trim)
   }
   for(let j=0;j<8;j++)part(-width*.42+j*.023,1.09,.021*side,.009,2.14,.005,trim)
   part(-width*.42+.19,1.09,.021*side,.009,2.14,.005,brass)
   part(width*.35,1,.031*side,.053,.21,.022,trim)
   part(width*.35,1,.061*side,.027,.026,.062,brass)
   part(width*.35-.065,1,.09*side,.156,.029,.024,brass)
  }
  for(const [material,shapes] of parts)panel.add(new T.Mesh(mergeGeometries(shapes),material))
  scene.add(panel);doors.push({panel,a,b,vertical})
  const label=x===0&&vertical?'01':z===3.05?(a< -1.275?'03':'02'):''
  if(label){
   const mesh=new T.Mesh(new T.BoxGeometry(1.24,2.8,.145),new T.MeshStandardMaterial({color:0xe6d3b5}))
   mesh.rotation.y=panel.rotation.y;mesh.position.set(a-(vertical?.035:0),1.4,b-(vertical?0:.035))
   covers.push({home:Number(label),mesh});scene.add(mesh)
   const canvas=document.createElement('canvas');canvas.width=256;canvas.height=96
   const ctx=canvas.getContext('2d')!
   ctx.fillStyle='#30201a';ctx.fillRect(0,0,256,96);ctx.fillStyle='#ffd79a';ctx.font='54px Georgia';ctx.textAlign='center';ctx.fillText(label,128,67)
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
   const sign=new T.Mesh(new T.PlaneGeometry(.49,.184),new T.MeshBasicMaterial({map}))
   sign.position.set(a-(vertical?.06:0),2.41,b-(vertical?0:.06));sign.rotation.y=vertical?-Math.PI/2:Math.PI;scene.add(sign)
  }
 }
 buildApartment({box,round,leaf,door})
 amenities({box,round,leaf})

 const volume=new T.Data3DTexture(voxels,368,40,192)
 volume.format=T.RedFormat;volume.generateMipmaps=true;volume.magFilter=T.LinearFilter;volume.minFilter=T.LinearMipmapLinearFilter;volume.needsUpdate=true
 const daylight={value:1},elevation={value:0}
 const atlas=new T.TextureLoader().load(tiles,()=>render())
 atlas.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 const sky=new T.TextureLoader().load(skyline,()=>render())
 const road=new T.TextureLoader().load(street,()=>render());road.colorSpace=sky.colorSpace=T.SRGBColorSpace
 function surface(m:number):T.Material{
  if(m===4||m===10)return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{sky:{value:m===10?road:sky},daylight,elevation},vertexShader:`
   varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform sampler2D sky;uniform float daylight,elevation;varying vec3 w;
   void main(){vec3 ray=normalize(w-cameraPosition);float angle=w.z>2.98?atan(ray.x,ray.z):w.x>6.6?atan(-ray.z,ray.x):atan(ray.x,-ray.z);vec2 st=vec2(.448+.292*angle,.31+asin(ray.y)*.35-.065*elevation);
   if(w.x < -9.)st=vec2(.5-.76*atan(ray.x,ray.z),.61+1.18*asin(ray.y));else if(w.x>14.)st.x=.5+.29*atan(-ray.z,ray.x);else if(w.z>3.1)st.x=.5+.29*atan(ray.z,abs(ray.x));vec3 c=texture2D(sky,clamp(st,.002,.998)).rgb;
   gl_FragColor=vec4(c*mix(vec3(.12,.19,.38),vec3(1.6,1.28,1.03),daylight),1.);
   #include <colorspace_fragment>
   }`})
  if(m===3)return new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:m===6?.27:m===2?.38:m===1||m===8?.51:.84,metalness:m===6?.72:0,map:atlas})
  mat.customProgramCacheKey=()=> 'destiny-studio'
  mat.onBeforeCompile=s=>{
   s.uniforms.finishKind={value:m};s.uniforms.field={value:volume};s.uniforms.sunlight=daylight
   s.vertexShader='varying vec3 locationWS;varying vec3 nWS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocationWS=position;nWS=normal;')
   s.fragmentShader='varying vec3 locationWS;varying vec3 nWS;uniform float finishKind;uniform highp sampler3D field;uniform float sunlight;\n'+s.fragmentShader
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
    vec3 Nw=normalize(nWS);
    vec2 coord=vMapUv*(finishKind==5.?3.1:(finishKind==1.||finishKind==8.?.72:.63));
    vec2 tile=finishKind==1.||finishKind==8.?vec2(0.,.5):finishKind==2.?vec2(.5,.5):finishKind==5.?vec2(0.):vec2(.5,0.);
    vec2 q=1.-abs(mod(coord,2.)-1.);
    vec3 tx=texture2D(map,tile+.004+.492*q).rgb;
    if(finishKind==1.||finishKind==8.)diffuseColor.rgb*=pow(tx/vec3(.49,.305,.185),vec3(1.38));
    else if(finishKind==5.)diffuseColor.rgb*=pow(tx/.82,vec3(1.6));
    else if(finishKind==2.)diffuseColor.rgb*=pow(tx/.82,vec3(1.35));
    else if(finishKind==0.)diffuseColor.rgb*=tx/.93;
    if(locationWS.y<.005 && Nw.y>.9){
     vec2 plank=locationWS.xz*vec2(1.,5.);plank.x+=floor(plank.y)*.37;
     if(finishKind==2.)plank=locationWS.xz*1.66;
     vec2 seam=abs(fract(plank+.5)-.5)/max(fwidth(plank),vec2(.0001));
     diffuseColor.rgb*=.71+.29*smoothstep(.0,.66,min(seam.x,seam.y));
    }
    vec3 co=(locationWS+vec3(19.,.15,6.15))/vec3(36.8,4.,19.2);
    vec3 dir=Nw/vec3(36.8,4.,19.2);
    float ao=textureLod(field,co+dir*.055,1.).r*.9+textureLod(field,co+dir*.125,2.3).r*.78+textureLod(field,co+dir*.25,3.45).r*.69;
    diffuseColor.rgb*=max(.21,1.-ao);
   `).replace('#include <opaque_fragment>',`
    float glow=exp(-abs(locationWS.y-2.63)*9.)*(1.-abs(Nw.y));
    outgoingLight+=vec3(1.,.47,.13)*glow*.68;
    #include <opaque_fragment>`)
  }
  return mat
 }
 for(const [m,list] of batches){
  const geo=mergeGeometries(list),mesh=new T.Mesh(geo,surface(m))
  mesh.castShadow=m!==3&&m!==4&&m!==10;mesh.receiveShadow=true
  scene.add(mesh)
  list.forEach(g=>g.dispose())
 }
 batches.clear()
 const fill=new T.HemisphereLight(0xffead4,0xba8569,1)
 const sun=new T.DirectionalLight(0xffcc96,3.4)
 sun.position.set(12,11,14);sun.target.position.set(-4,0,2)
 Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.1,far:48})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.00023;sun.shadow.normalBias=.012;sun.shadow.radius=3
 sun.castShadow=true;renderer.shadowMap.needsUpdate=true
 scene.add(fill,sun,sun.target)
 for(const [x,y,z,strength,range] of [[1.57,2.08,1.9,3,3.6],[4.4,1.9,1.25,2.8,3],[1.25,2,-.95,2.5,2.7],[3.63,1.36,-5.17,1.5,2.1],[5,2.45,-4,3,3.4],[4.32,1.28,-2.32,1.35,2.1],[5.4,2.38,-1.48,2.6,3],[1.95,2.23,-3.2,1.3,1.85],[1.95,2.23,-5,1.3,1.85],[2.82,2.3,-1.65,1.3,2.15]]){
  scene.add(new T.PointLight(0xffbe80,strength,range,2))
 }
 let prev=0,avg=16,ratio=Math.min(1.6,devicePixelRatio),frames=0
 renderer.compileAsync(scene,camera).catch(console.warn)
 const state={pose:[2.55,1.48,-1,-.15] as Pose,render,clear,heading}
 function render(){
  if(!options.active())return
  const now=performance.now(),elapsed=now-prev;prev=now
  if(elapsed<180&&elapsed>5){avg=avg*.92+elapsed*.08;if(++frames%28===0)ratio=T.MathUtils.clamp(ratio+(avg>26?-.16:avg<18?.1:0),.85,Math.min(1.6,devicePixelRatio))}
  const w=Math.round(innerWidth*ratio),h=Math.round(innerHeight*ratio)
  if(canvas.width!==w||canvas.height!==h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=camera.aspect<1?86:71;camera.updateProjectionMatrix()}
  const [x,z,yaw,pitch]=state.pose
  camera.position.set(x,1.47,z);camera.rotation.set(pitch,-yaw,0,'YXZ')
  daylight.value=1-options.dusk();elevation.value=options.level()/21
  sun.intensity=daylight.value*4.6
  fill.intensity=.4+daylight.value*.58
  renderer.toneMappingExposure=1.07+.09*options.dusk()
  bounce.position.set(x,2.28,z)
  bounce.intensity=x>7?5:x<0||z>3.05?4.2:1.1
  for(const {home,mesh} of covers)mesh.visible=home!==homeAt(options.level())
  for(const {panel,a,b,vertical} of doors){
   const dist=Math.hypot(x-a,z-b)
   const normal=Math.abs(vertical?x-a:z-b)
   const f=panel.userData.bath?T.MathUtils.smoothstep(Math.max(normal,dist-.36),.13,.38):T.MathUtils.smoothstep(dist,.69,1.76)
   panel.scale.x=Math.max(.001,f)
   panel.visible=f>.002
   panel.position.set(a+(vertical?0:1)*panel.userData.shift*.5*(1-f),0,b+(vertical?1:0)*panel.userData.shift*.5*(1-f))
  }
  renderer.render(scene,camera)
 }
 function heading(x:number,y:number){
  const ray=new T.Raycaster()
  ray.setFromCamera(new T.Vector2(x,y),camera)
  const d=ray.ray.direction
  return Math.atan2(d.x,-d.z)
 }
 function clear([x,z]:number[],[X,Z]:number[]){
  const n=Math.ceil(Math.hypot(X-x,Z-z)*40)||1
  for(let i=1;i<=n;i++){
   const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
   const home=homeAt(options.level())
   if(u>-.16&&u<.16&&v>1.97&&v<3.05&&home!==1)return false
   if(v>2.88&&v<3.22&&u>-2.55&&u<0&&home!==(u< -1.275?3:2))return false
   if(obstacles.some(([a,b,c,d])=>u>a&&u<c&&v>b&&v<d))return false
  }
  return true
 }
 return state
}


