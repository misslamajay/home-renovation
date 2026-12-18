import {hairStart,hairOuter,rightWidth,hairAxis,hairBack,redDepth,shaftX,blueWidth,cornerX,cornerWidth} from './zones-dimensions.js'
import {layout as doors,bars as original} from './pair-model.js'
import {move as coreMove,hinges as coreHinges} from './pair-model.js'
import {cut} from './pair-model.js'
export {cut}
// The original corner module retains its local coordinates for the historical pair view.
const cornerShift=35
export const leaves=[]
export function turn(id,angle){
 const door=leaves.find(d=>d.id===id)
 if(door){door.angle=angle;version++}
}
export function move(x,y,id,t){
 if(!id)return [x,y]
 if(id<=2){
  const [u,v]=coreMove(x-cornerShift,y,id,t)
  return [u+cornerShift,v]
 }
 const d=leaves.find(a=>a.id===id)
 const a=d.sign*d.angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
 return [d.x+(x-d.x)*c-(y-d.y)*s,d.y+(x-d.x)*s+(y-d.y)*c]
}
export function corners({x,y,w,d,door},t){
 return [[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([u,v])=>move(u,v,door,t))
}
export function hinges(t){
 const out=coreHinges(t).map(b=>({...b,points:b.points.map(([x,y])=>[x+cornerShift,y])}))
 for(const d of leaves)for(const z of [250,1050,2050]){
  out.push({z,points:Array.from({length:24},(_,j)=>[d.x+5*Math.cos(j*Math.PI/12),d.y+5*Math.sin(j*Math.PI/12)])})
  for(const sign of [-1,1])out.push({z,points:[[3,-6],[18,-6],[18,-3],[3,-3]].map(([u,v])=>move(...d.pt(u*sign,v),sign===1?d.id:0,t))})
 }
 return out
}
export const bars=[],boards=[]
export let version=0,ends=true
export function layout(k,full=ends){
 doors(k);ends=full;version++;bars.length=boards.length=0
 function add(i,code,n,x,y,z,w,d,h){
  bars.push({id:i+code,name:i+'柜'+n,x,y,z,w,d,h,size:30,len:Math.max(w,d,h),door:0,i})
 }
 function panel(i,n,x,y,z,w,d,h){
  boards.push({i,name:i+'柜'+n,x,y,z,w,d,h,door:0,vertical:h>30})
 }
 function unit(i,x,y,w,d){
  const a=x+w-30,b=y+d-30
  ;[[x,y],[a,y],[x,b],[a,b]].forEach(([u,v],j)=>add(i,'P'+(j+1),['左上','右上','左下','右下'][j]+'柱',u,v,30,30,30,2290))
  for(const [key,z,n] of [['B',0,'底'],['T',2320,'顶'],['M',1151,'中']]){
   if((i===1||i===5)&&key==='M')continue
   const m=key==='M'?30:0
   ;[[x+m,y,w-2*m,30],[x+m,b,w-2*m,30],[x,y+30,30,d-60],[a,y+30,30,d-60]].forEach(([u,v,l,r],j)=>add(i,key+(j+1),n+['上','下','左','右'][j]+'梁',u,v,z,l,r,30))
  }
  for(const [z,n] of [[30,'底板'],[1181,'中层板']]){
   if((i===1||i===5)&&z===1181)continue
   if(i<3)panel(i,n,x+31,y+1,z,w-62,d-2,18)
   else panel(i,n,x+1,y+31,z,w-2,d-62,18)
  }
 }
 if(full){
  unit(1,0,0,redDepth,400)
  for(const [j,y] of [0,370].entries()){
   add(1,'P'+(5+j),'光轴中柱'+(j+1),shaftX-15,y,30,30,30,2290)

  }
 }
 unit(2,redDepth,0,blueWidth,400)
 unit(4,1135,800-k,280,rightWidth+k)
 if(full){
  unit(5,1135,hairStart,280,hairOuter)
  for(const [j,x] of [1135,1385].entries())add(5,'P'+(5+j),'发饰光轴中柱'+(j+1),x,hairAxis-15,30,30,30,2290)
 }
 const end=800-k
 // Align the wall posts with the two axes of the inner L joint.
 const px=1165,py=340
 add(3,'P6','左翼靠墙层板立柱',px,0,30,30,30,2290)
 add(3,'P7','右翼靠墙层板立柱',1385,py,30,30,30,2290)
 ;[[cornerX,0],[cornerX,370],[1385,0],[1135,end-30],[1385,end-30]].forEach(([x,y],j)=>add(3,'P'+(j+1),['左后','左前','墙角','右前','右后'][j]+'柱',x,y,30,30,30,2290))
 for(const [key,z,n] of [['B',0,'底'],['T',2320,'顶'],['M',1151,'中']]){
  const m=key==='M'?30:0
  if(m){
   add(3,'M9','左后中梁靠墙角段',px+30,0,z,1385-px-30,30,30)
   add(3,'M10','右后中梁靠右柜段',1385,py+30,z,30,end-py-60,30)
  }
  const front=m?346:370,side=m?1159:1135
  ;[[cornerX+m,0,m?px-cornerX-30:cornerWidth,30],[cornerX,30,30,340],[cornerX+m,front,side-cornerX-m,30],[side,front,30,end-30-front],[1385,30,30,m?py-30:end-60],[1135+m,end-30,280-2*m,30],[cornerX+30,30,cornerWidth-60,30],[1355,60,30,end-90]].forEach(([x,y,w,d],j)=>add(3,key+(j+1),n+['左后','左端','左前','右前','右后','右端','左内托','右内托'][j]+'梁',x,y,z,w,d,30))
 }
 // Divider sheets sit inside the side frames, split around the intermediate rail.
 for(const [z,h] of [[30,1121],[1181,1139]]){
  if(full&&z===30)panel(1,'右隔板',redDepth-14,30,30,8,340,2290)
  if(full&&z===30)panel(5,'内隔板',1165,hairBack-10,30,220,10,2290)
 }
 bars.push(...original.filter(b=>b.door).map(b=>({...b,x:b.x+cornerShift,i:3})))
 leaves.length=0
 // Axis coordinates, hinge-to-pull direction and outward normal in plan.
 function leaf(id,i,x,y,ux,uy,nx,ny,width,title){
  const pt=(u,v)=>[x+ux*u+nx*v,y+uy*u+ny*v]
  const a={id,i,x,y,pt,width,title,angle:0,sign:ux*ny-uy*nx}
  leaves.push(a)
  const parts=[[1,51,20,2266,'轴边'],[width-19,51,20,2266,'拉侧'],[21,51,width-40,20,'底梁'],[21,2297,width-40,20,'顶梁']]
  for(const [j,[u,z,l,h,n]] of parts.entries()){
   const [x1,y1]=pt(u,-26),[x2,y2]=pt(u+l,-6)
   bars.push({id:i+'D'+(j+1),i,name:title+n,x:Math.min(x1,x2),y:Math.min(y1,y2),z,w:Math.abs(x2-x1),d:Math.abs(y2-y1),h,size:20,len:Math.max(l,h),door:id,u:u-1,l})
  }
 }
 leaf(3,2,cornerX-31,406,-1,0,0,1,471,'② 正面')
 if(full)leaf(4,1,-6,31,0,1,-1,0,336,'① 左端')
 leaf(5,4,1129,end+31,0,1,-1,0,rightWidth-64+k,'④ 正面')
 if(full)leaf(6,5,1384,1381,-1,0,0,1,216,'⑤ 右端')
 for(const b of bars){
  if(b.id==='2M2')b.y-=24
  if(b.id==='4M3')b.x+=24
 }
 for(const b of boards.filter(b=>b.z===1181&&!b.vertical)){
  if(b.i===2)b.d-=24
  if(b.i===4){b.x+=24;b.w-=24}
 }
 for(const b of boards.filter(b=>!b.vertical)){
  // One notched blank per run, including the fixed base and middle.
  if(b.i===2){b.name='左侧贯通'+b.name.slice(2);b.w=1384-b.x;b.run='left'}
  if(b.i===4){b.name='右侧贯通'+b.name.slice(2);b.y=b.z===30?399:375;b.d=hairStart-31-b.y;b.run='right'}
  if(b.i===1)b.d-=4
  if(b.i===5){b.x+=4;b.w-=4}
 }
}
layout(0)

export const isSupport=b=>b.id==='3P6'||b.id==='3P7'
export const finish={mode:'yellowCorner',art:true}
export const palette={黑:'#202329',蓝:'#0685e4',黄:'#ffcf08',红:'#e32b32'}
export const order=[4,3,1,2,5,6]
export const names=['','③ 左','③ 右','② 正面','① 左端','④ 正面','⑤ 右端']
export function colorKey(id){
 // Keys follow the six doors in plan order. The elevator sees positions 0,3,4,5.
 const sequence={yellowCorner:'红蓝黄黄黄黑',lift:'红蓝蓝蓝黄黑',sun:'黄蓝蓝蓝红黑',cool:'蓝蓝蓝黄红黑',photo:'黑蓝蓝黑黄红'}[finish.mode]
 return sequence?.[order.indexOf(id)]
}
export function style(mode,art){
 finish.mode=mode;finish.art=art;version++
}
export function panels(){
 if(finish.mode==='bare')return []
 const out=[]
 for(const id of order){
  const frame=bars.filter(b=>b.door===id)
  if(!frame.length)continue
  const x=Math.min(...frame.map(b=>b.x)),y=Math.min(...frame.map(b=>b.y)),z=Math.min(...frame.map(b=>b.z))
  const w=Math.max(...frame.map(b=>b.x+b.w))-x,d=Math.max(...frame.map(b=>b.y+b.d))-y
  const h=Math.max(...frame.map(b=>b.z+b.h))-z
  out.push({x:x+(w>d?20:8),y:y+(w>d?8:20),z:z+20,w:w>d?w-40:4,d:w>d?4:d-40,h:h-40,door:id,tone:colorKey(id),name:names[id],id})
 }
 // The end cabinets open sideways. Only their two front bays are fixed.
 if(ends){
  const z=48,h=2272
  for(const x of [30,shaftX+15])out.push({x,y:396,z,w:shaftX-45,d:4,h:2272,door:0,tone:colorKey(4),name:'① '+(x===30?'门侧':'内侧'),id:4})
  for(const y of [hairStart+30,hairAxis+15])out.push({x:1135,y,z,w:4,d:(hairOuter-90)/2,h,door:0,tone:colorKey(6),name:'⑤ 固定',id:6})
 }
 return out
}

// Visible openings only. The corner is one continuous sheet inside 3T7/3T8.
export const dustCovers=[
 {name:'① 左端',rects:[[30,30,redDepth-60,340]]},
 {name:'② 左柜',rects:[[redDepth+30,30,blueWidth-60,340]]},
 {name:'③ 转角',rects:[[cornerX+30,60,cornerWidth-90,310],[1165,370,190,400]]},
 {name:'④ 右柜',rects:[[1165,830,220,rightWidth-60]]},
 {name:'⑤ 右端',rects:[[1165,hairStart+30,220,hairOuter-60]]}
]
export function coverFaces(face,solo=false){
 for(const {rects} of solo?[dustCovers[solo-1]]:dustCovers){
  for(const [x,y,w,d] of rects){
   for(const z of [2333,2337])face([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],[171,219,235],1)
  }
 }
}

// Keep one panel per shelf in the schedule. Cut two 32 mm wide notches
// in its visible geometry, leaving 1 mm around each central upright.
export function boardPieces(b){
 if(b.vertical)return [b]
 // Render one continuous spine plus the material outside the post notches.
 if(b.run==='left'){
  const x=cornerX-31,r=cornerX+31
  return [{...b,y:31,d:338},
   {...b,w:x-b.x,d:30},
   {...b,w:x-b.x,y:369,d:b.d-368},
   {...b,x:r,w:1384-r,y:369,d:b.d-368}]
 }
 if(b.run==='right'){
  const y=800-cut
  return [{...b,x:1166,w:218},
   {...b,w:1166-b.x,d:y-31-b.y},
   {...b,y:y+31,w:1166-b.x,d:hairStart-31-y-31},
   {...b,x:1384,y:y+31,w:30,d:hairStart-31-y-31}]
 }
 if(b.i===5)return [{...b,d:hairAxis-16-b.y},{...b,x:1166,w:218,y:hairAxis-16,d:32},{...b,y:hairAxis+16,d:b.y+b.d-hairAxis-16}]
 if(b.i!==1)return [b]
 return [{...b,w:shaftX-47},{...b,x:shaftX-16,w:32,y:31,d:338},{...b,x:shaftX+16,w:shaftX-47}]
}
