import {storage} from './zones-hats.js'
import {bars,boards,boardPieces} from './zones-model.js'

// Model heights are shelf undersides measured from the floor, in mm.
export const rack={zone:2,level:775,view:'',revision:0,levels:Array.from({length:6},(_,k)=>defaults(k))}
export function defaults(k){
 if(k===2)return [775,975,1375,1550,1725,1900,2100]
 if(k===3)return [175,375,550]
 if(k===4)return [275,450,625,850,1050,1275,1450,1650,1825,2000]
 return []
}
export const activeKey=()=>rack.zone
export const combined=(i,levels=rack.levels)=>[2,3,4].includes(i)?[...levels[2],...levels[3],...levels[4]].sort((a,b)=>a-b):levels[i]
export function heights(b){
 if(b.i!==3)return rack.levels[b.i]
 if(['3P1','3P2'].includes(b.id))return [...rack.levels[2],...rack.levels[3]].sort((a,b)=>a-b)
 if(['3P4','3P5'].includes(b.id))return rack.levels[4]
 return combined(3)
}
export const ranges=[[75,1125],[1225,2300]]
export const step=25
// Floor panel top + chair clearance + lowest part of the clip.
export const chairMin=Math.ceil((48+700+21)/step)*step
export const slots=ranges.flatMap(([lo,hi])=>Array.from({length:(hi-lo)/step-2},(_,i)=>lo+50+i*step))
export function choices(zone,except){
 const keys=[2,3,4].includes(zone)?[2,3,4]:[zone]
 return slots.filter(h=>(zone!==2||h>=chairMin)&&keys.every(k=>{
  const gap=(k===4)!==(zone===4)?50:100
  return rack.levels[k].every(z=>(zone===k&&z===except)||Math.abs(z-h)>=gap)
 }))
}
export function rails(){
 return bars.filter(b=>b.id[1]==='P'&&b.i!==1).map(b=>{
  const j=Number(b.id[2]),left=j%2?1:-1,back=j<3?1:-1
  // [normal X, normal Y, lateral extension]. At front stiles turn away from the door.
  const [nx,ny,offset]=b.i===3?[[0,1,-26],[0,-1,26],[0,1,26],[1,0,-26],[0,-1,-26],[0,1,0],[-1,0,0]][j-1]:
    b.i===2&&j>2?[0,-1,left*26]:b.i===4&&j%2?[1,0,back*26]:
    b.i<3?[left,0,0]:[0,back,0]
  return {b,nx,ny,offset,x:b.x+15+15*nx,y:b.y+15+15*ny}
 })
}
export function shelves(){
 const short=rack.levels[3].map(z=>({i:3,key:3,name:'转角左翼小层板',x:816,y:31,z,w:568,d:344,h:18,adjustable:true,door:0}))
 return short.concat(boards.filter(b=>b.z===1181&&!b.vertical).flatMap(b=>{
  const key=b.i
  return rack.levels[key].map(z=>{
  const p={...b,z,key,adjustable:true}
  if(key===4){p.d+=p.y-31;p.y=31}
  if(b.i===5){p.x+=4;p.w-=8}
  return p
 })}))
}
export function focus(){
 const id=['','1P1','2P1','3P6','4P2','5P1'][rack.zone]
 return rails().find(r=>r.b.id===id)
}
export function detailBoards(){
 const r=focus()
 return shelves().flatMap(boardPieces).filter(b=>b.i===rack.zone&&b.z===rack.level&&r.y>=b.y-30&&r.y<=b.y+b.d+30&&r.x>=b.x-30&&r.x<=b.x+b.w+30).map(b=>{
  const x=Math.max(b.x,r.x-80),y=Math.max(b.y,r.y-80)
  return {...b,x,y,w:Math.min(b.x+b.w,r.x+80)-x,d:Math.min(b.y+b.d,r.y+80)-y}
 })
}
export function hardware(face){
 const detail=rack.view==='hook'
 for(const {b,nx,ny,x,y,offset} of detail?[focus()]:rails()){
  if(storage.solo&&b.i!==1)continue
  const pt=(s,d,z)=>[x-ny*s+nx*d,y+nx*s+ny*d,z]
  const quad=(s,t,d,z,h,c,k=1)=>face([pt(s,d,z),pt(t,d,z),pt(t,d,z+h),pt(s,d,z+h)],c,k)
  const steel=[106,108,110],hole=[23,28,33],clip=[70,75,81]
  function box(s,t,a,d,z,h,c){
   quad(s,t,d,z,h,c,.84);quad(s,t,a,z,h,c,.68)
   for(const u of [s,t])face([pt(u,a,z),pt(u,d,z),pt(u,d,z+h),pt(u,a,z+h)],c,.7)
   for(const u of [z,z+h])face([pt(s,a,u),pt(t,a,u),pt(t,d,u),pt(s,d,u)],c,u===z?.65:1.32)
  }
  for(const [lo,hi] of ranges){
   // Recessed strip: two continuous side ribs and a perforated web.
   box(-3.6,-2.4,-3.8,-.25,lo,hi-lo,steel)
   box(2.4,3.6,-3.8,-.25,lo,hi-lo,steel)
   quad(-2.5,2.5,-3.7,lo,hi-lo,hole)
   for(let a=lo;a<hi;a+=step){
    const h=a+15
    quad(-2.4,2.4,-.25,a,13,steel)
    quad(-2.4,2.4,-.25,h+2,8,steel)
    if(detail){
     for(const u of [h-2,h+2])face([pt(-2.4,-3.7,u),pt(2.4,-3.7,u),pt(2.4,-.25,u),pt(-2.4,-.25,u)],steel,.6)
     if((a-lo)%100===0){
      for(let i=0;i<16;i++){
       const p=j=>pt(2.65*Math.cos(j*Math.PI/8),-.05,a+5+2.65*Math.sin(j*Math.PI/8))
       face([p(i),p(i+1),pt(0,-.05,a+5),pt(0,-.05,a+5)],steel,1.48)
      }
      quad(-1.9,1.9,0,a+4.7,.6,hole);quad(-.3,.3,0,a+3.1,3.8,hole)
     }
    }
   }
  }
  for(const z of heights(b)){
   if(detail&&z!==rack.level)continue
   const selected=rack.view==='rack'&&(b.i===rack.zone||b.i===3)&&rack.level===z
   const c=selected?[227,105,34]:clip
   box(-2,2,-3,2,z-11.5,3,c)
   box(-2,2,-3,-1.8,z-16,6,c)
   box(-3,3,.1,2,z-21,13,c)
   box(Math.min(-3,offset-5),Math.max(3,offset+5),.3,6,z-10,4,c)
   box(offset-5,offset+5,.3,23,z-6,6,c)
   for(const s of [-2,2])face([pt(s,2,z-21),pt(s,17,z-6),pt(s,2,z-6),pt(s,2,z-6)],c,.82)
  }
 }
}
