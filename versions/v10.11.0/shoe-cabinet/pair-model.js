import {leftLeafWidth} from './zones-dimensions.js'
const pivot=1098-leftLeafWidth-1
export const bars=[]
function add(id,name,x,y,z,w,d,h,door=0){
 const size=door?20:30
 bars.push({id,name,x,y,z,w,d,h,door,size,len:Math.max(w,d,h)})
}
export let cut=0
export function layout(delta){
 cut=delta
 bars.length=0
 const posts=[[200,0,'左后'],[200,370,'左前'],[670,370,'左门轴侧'],[1350,0,'墙角'],[1100,800-cut,'右门轴侧'],[1100,1120,'右前'],[1350,1120,'右后']]
posts.forEach(([x,y,n],i)=>add('P'+(i+1),n+'柱',x,y,30,30,30,2290))
for(const z of [0,2320]){
 const beams=[[200,0,1180,30,'左后'],[200,30,30,340,'左端'],[200,370,900,30,'左前'],[1100,370,30,750,'右前'],[1350,30,30,1090,'右后'],[1100,1120,280,30,'右端']]
 beams.forEach(([x,y,w,d,n],i)=>add((z?'T':'B')+(i+1),n+(z?'顶':'底')+'梁',x,y,z,w,d,30))
}
for(const side of [1,2]){
 const k=side===2?cut:366-leftLeafWidth
 const pieces=[[0,51,20,2266,'轴边'],[346-k,51,20,2266,'合缝边'],[20,51,326-k,20,'底梁'],[20,2297,326-k,20,'顶梁']]
 pieces.forEach(([u,z,w,h,n],i)=>side===1?add('L'+(i+1),'左门'+n,pivot+1+u,380,z,w,20,h,1):add('R'+(i+1),'右门'+n,1100,768-k-u-w,z,20,w,h,2))
}
}
layout(0)
export function move(x,y,side,t){
 if(!side)return [x,y]
 const a=(side===1?Math.min(t,180):Math.max(0,t-180))*Math.PI/180
 const c=Math.cos(a),s=Math.sin(a),u=side===1?x-pivot:769-cut-y,v=side===1?y-406:1094-x
 const r=u*c-v*s,q=u*s+v*c
 return side===1?[pivot+r,406+q]:[1094-q,769-cut-r]
}
export function corners({x,y,w,d,door},t){
 return [[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([a,b])=>move(a,b,door,t))
}

export function hinges(t){
 const parts=[]
 for(const side of [1,2])for(const z of [160,1150,2140]){
  function pt(u,v,moving=false){
   const [x,y]=side===1?[pivot+u,406+v]:[1094-v,769-cut-u]
   return move(x,y,moving?side:0,t)
  }
  const ring=Array.from({length:24},(_,i)=>pt(5*Math.cos(i*Math.PI/12),5*Math.sin(i*Math.PI/12)))
  parts.push({z,points:ring})
  for(const k of [-1,1]){
   const points=[[3,-6],[18,-6],[18,-3],[3,-3]].map(([u,v])=>pt(k*u,v,k===1))
   parts.push({z,points})
  }
 }
 return parts
}
