import {contents} from './zones-blue.js'
import {storage,hanging} from './zones-hats.js'
import {rack,shelves,hardware,focus,detailBoards} from './zones-racks.js'
import {acrylic} from './zones-finish.js'
import {boardPieces,coverFaces,bars,move,hinges,version,boards,leaves,finish,isSupport} from './zones-model.js'

// Recessed channels are visual references only. Outside dimensions follow the BOM.
function mesh(t){
 const data=[]
 function face(points,rgb,k){
  for(const i of [0,1,2,0,2,3]) data.push(...points[i],...rgb.map(n=>n*k/255))
 }
 const detail=rack.view==='hook',inside=!!rack.view
 for(const b of detail?[focus().b]:bars){
  if((inside&&b.door)||(storage.solo&&b.i!==storage.solo))continue
  const rgb=finish.highlight&&isSupport(b)?[239,93,28]:finish.mode!=='bare'?[202,205,203]:[[180,194,205],[44,166,152],[230,146,73]][b.door]||[69,122,174]
  const axis=[b.w,b.d,b.h].indexOf(b.len),a=(axis+1)%3,d=(axis+2)%3
  function point(u,v,l){
   const p=[b.x,b.y,b.z];p[axis]+=l;p[a]+=u*b.size;p[d]+=v*b.size
   return [...move(p[0],p[1],b.door,t),p[2]]
  }
  const section=[[0,.04],[.04,0],[.12,0],[.37,0],[.37,.16],[.63,.16],[.63,0],[.96,0],[1,.04]]
  for(let j=0;j<4;j++){
   const edge=section.map(([u,v])=>[[u,v],[1-v,u],[1-u,1-v],[v,1-u]][j])
   const shade=[.78,1.05,1,.86][j]
   for(let i=0;i<8;i++){
    const p=edge[i],q=edge[i+1]
    face([point(...p,0),point(...q,0),point(...q,b.len),point(...p,b.len)],rgb,shade*[.5,1.26,1,.61,.37,.79,1.05,.55][i])
   }
  }
  for(const z of [0,b.len])face([[0,0],[1,0],[1,1],[0,1]].map(p=>point(...p,z)),rgb,.68)
 }
 for(const {points,z} of inside?[]:hinges(t)){
  if(storage.solo&&(storage.solo===1?points[0][0]>30:points[0][1]<1360))continue
  const metal=[84,101,110]
  points.forEach((p,i)=>{
   const q=points[(i+1)%points.length]
   face([[...p,z],[...q,z],[...q,z+50],[...p,z+50]],metal,1+.35*Math.sin(i*.26))
   for(const height of [z,z+50])face([[...points[0],height],[...p,height],[...q,height],[...q,height]],metal,1.3)
  })
 }
 for(const {i,x,y,z,w,d,h,vertical,adjustable,key} of detail?detailBoards():[...boards,...shelves()].flatMap(boardPieces)){
  if(storage.solo&&i!==storage.solo)continue
  const color=adjustable?(rack.zone===i&&rack.level===z&&rack.view==='rack'?[239,158,72]:[213,178,134]):vertical?[187,201,207]:[[0],[218,190,148],[136,190,180],[105,162,183],[136,190,180],[218,190,148]][i]
  const a=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]]
  for(const height of [z,z+h])face(a.map(p=>[...p,height]),color,height===z?.76:1)
  a.forEach((p,j)=>{
   const q=a[(j+1)%4]
   face([[...p,z],[...q,z],[...q,z+h],[...p,z+h]],color,j%2?.78:.92)
  })
 }
 if(!detail&&!storage.solo)contents(face)
 if(!detail)hanging(face)
 hardware(face)
 if(!inside)acrylic(t,face)
 const opaque=data.length/6
 if(!detail)coverFaces(face,storage.solo)
 return {vertices:new Float32Array(data),opaque}
}
function renderer(canvas){
 const g=canvas.getContext('webgl',{antialias:true,alpha:true})
 if(!g)return null
 const program=g.createProgram()
 function shader(kind,src){
  const s=g.createShader(kind);g.shaderSource(s,src);g.compileShader(s);g.attachShader(program,s)
 }
 shader(g.VERTEX_SHADER,`attribute vec3 pos,col; varying mediump vec3 color; varying highp vec3 world;
 uniform vec3 right,up,eye,center;uniform vec2 shift;
 void main(){world=pos;vec3 p=pos-center;
 gl_Position=vec4(vec2(dot(p,right),dot(p,up))+shift,-dot(p,eye)/3000.,1.);color=col;}`)
 shader(g.FRAGMENT_SHADER,`precision mediump float;
 varying mediump vec3 color; varying highp vec3 world;
 uniform bool clearPanel;
 uniform highp vec3 eye;
 void main(){
  if(!clearPanel){gl_FragColor=vec4(color,1.);return;}
  // Only the facing sheet surface contributes to transmission.
  if((world.z>2335.)!=(eye.z>0.))discard;
  float a=fract((world.x+world.y*.55)/590.+eye.x*.4+eye.y*.2);
  float light=1.-smoothstep(.02,.15,abs(a-.42));
  light+=.75*(1.-smoothstep(.006,.018,abs(a-.59)));
  gl_FragColor=vec4(mix(color,vec3(1.),light),.23+.17*light+.15*(1.-abs(eye.z)));
 }`)
 g.linkProgram(program)
 if(!g.getProgramParameter(program,g.LINK_STATUS))return null
 g.useProgram(program);g.enable(g.DEPTH_TEST)
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer())
 for(const [i,key] of ['pos','col'].entries()){
  const loc=g.getAttribLocation(program,key);g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,3,g.FLOAT,false,24,i*12)
 }
 const loc=k=>g.getUniformLocation(program,k)
 let prev=-1,count,opaque,delta,rev
 return (t,c,s,h,v,sx,sy,x,y)=>{
  if(t!==prev||delta!==version||rev!==rack.revision){rev=rack.revision;delta=version;const m=mesh(t);opaque=m.opaque;count=m.vertices.length/6;g.bufferData(g.ARRAY_BUFFER,m.vertices,g.DYNAMIC_DRAW);prev=t}
  g.viewport(0,0,canvas.width,canvas.height);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
  const r=rack.view==='hook'?focus():null
  g.uniform3f(loc('center'),...(r?[r.x,r.y,rack.level-12]:storage.solo?storage.center:[707.5,687.5,1175]))
  g.uniform3f(loc('right'),c*sx,s*sx,0);g.uniform3f(loc('up'),s*v*sy,-c*v*sy,h*sy)
  g.uniform3f(loc('eye'),-s*h,c*h,v);g.uniform2f(loc('shift'),x,y)
  g.uniform1i(loc('clearPanel'),0)
  g.drawArrays(g.TRIANGLES,0,opaque)
  if(count>opaque){
   g.uniform1i(loc('clearPanel'),1)
   g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ONE,g.ONE_MINUS_SRC_ALPHA)
   g.depthMask(false);g.drawArrays(g.TRIANGLES,opaque,count-opaque)
   g.depthMask(true);g.disable(g.BLEND)
  }
 }
}
export function orbit(el,fallback){
 const canvas=document.createElement('canvas')
 el.append(canvas)
 const render=renderer(canvas)
 let yaw=Math.PI/2,pitch=-.102,zoom=1,x=0,y=0,t=0,drag=null
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
 function draw(value=t){
  t=value
  const w=el.clientWidth,h=el.clientHeight
  if(!w||!h)return
  const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch)
  const margin=1+Math.max(0,...leaves.filter(d=>d.i===1||d.i===5).map(d=>.46*Math.sin(d.angle*Math.PI/180)))
  const r=rack.view==="hook"?Math.min(w,h)*zoom/170:storage.solo?Math.min(w/730,h/(2350*u+700*Math.abs(v)))*.93*zoom:Math.min(w/margin/(1415*Math.abs(c)+1375*Math.abs(s)),h/(2350*u+(1415*Math.abs(s)+1375*Math.abs(c))*Math.abs(v)))*.91*zoom
  if(!render){el.innerHTML=fallback(t,c,s,u,v,r,x,y,w,h);return}
  const ratio=Math.min(3,Math.max(2,devicePixelRatio))
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
  render(t,c,s,u,v,2*r/w,2*r/h,2*x/w,-2*y/h)
 }
 el.onpointerdown=e=>{
  el.setPointerCapture(e.pointerId)
  drag={a:e.clientX,b:e.clientY,yaw,pitch,x,y,pan:e.shiftKey||e.button===2}
 }
 el.oncontextmenu=e=>e.preventDefault()
 el.onpointermove=e=>{
  if(!drag||!el.hasPointerCapture(e.pointerId))return
  const dx=e.clientX-drag.a,dy=e.clientY-drag.b
  if(drag.pan){x=drag.x+dx;y=drag.y+dy}
  else{yaw=drag.yaw+dx*.009;pitch=clamp(drag.pitch+dy*.007,-1.57,1.57)}
  draw()
 }
 el.onlostpointercapture=()=>drag=null
 function scale(f,a=0,b=0){
  const next=clamp(zoom*f,.55,5)
  x=a+(x-a)*next/zoom;y=b+(y-b)*next/zoom;zoom=next;draw()
 }
 el.onwheel=e=>{
  e.preventDefault();const p=el.getBoundingClientRect()
  scale(Math.exp(-e.deltaY*.0018),e.clientX-p.left-p.width/2,e.clientY-p.top-p.height/2)
 }
 el.onkeydown=e=>{
  const k=e.key
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k))return
  e.preventDefault();yaw+=(k==='ArrowLeft'?-.1:k==='ArrowRight'?.1:0)
  pitch=clamp(pitch+(k==='ArrowUp'?.1:k==='ArrowDown'?-.1:0),-1.57,1.57);draw()
 }
 document.getElementById('plus').onclick=()=>scale(1.25)
 document.getElementById('minus').onclick=()=>scale(.8)
 document.getElementById('home').onclick=()=>draw.view(Math.PI/2,-.102)
 new ResizeObserver(()=>draw()).observe(el)
 draw.view=(angle,tilt=.24)=>{yaw=angle;pitch=tilt;zoom=1;x=y=0;draw()}
 return draw
}
