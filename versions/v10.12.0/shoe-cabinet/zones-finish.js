import {storage} from './zones-hats.js'
import {move,panels,finish,palette} from './zones-model.js'
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
export function acrylic(t,face){
 for(const p of panels()){
  if(storage.solo&&p.id!==storage.door)continue
  const {x,y,z,w,d,h,door,id,tone}=p,W=Math.max(w,d),color=rgb(palette[tone])
  const pt=(u,v,l)=>[...move(w>d?x+u:x+4-l,w>d?y+l:y+u,door,t),z+v]
  // Coordinates run from left to right as viewed from the front of each leaf.
  function patch(a,b,c,e,l,col,k=1){
   face([pt(a,b,l),pt(c,b,l),pt(c,e,l),pt(a,e,l)],col,k)
  }
  patch(0,0,W,h,0,color,.81)
  for(let j=0;j<48;j++){
   const r=j/48
   patch(0,h*r,W,h*(j+1)/48,4,color,.91+.09*Math.sin(r*3.14)+.04*r)
  }
  for(const [a,b,c,e] of [[0,0,0,h],[0,h,W,h],[W,h,W,0],[W,0,0,0]])
   face([pt(a,b,0),pt(c,e,0),pt(c,e,4),pt(a,b,4)],color,.7)
  if(!finish.art||!door)continue
  let depth=4.05
  const box=(u,v,width,height,col)=>patch(u,v,u+width,v+height,depth+=.035,rgb(col))
  function disk(u,v,r,col){
   depth+=.035
   for(let j=0;j<36;j++){
    const point=k=>pt(u+r*Math.cos(k*Math.PI/18),v+r*Math.sin(k*Math.PI/18),depth)
    face([point(j),point(j+1),pt(u,v,depth),pt(u,v,depth)],rgb(col),1)
   }
  }
  const {黑:black,红:red,黄:yellow,蓝:blue}=palette
  const corner=finish.mode==='yellowCorner'&&(id===1||id===2)
  if(tone==='黄'&&!corner){
   for(const u of [W/2-51,W/2+51]){
    disk(u,1575,37,black);disk(u-10,1586,9,yellow)
   }
   box(W/2-49,1458,98,18,black)
  }else if(tone==='蓝'||corner){
   if(!corner&&(finish.mode==='yellowCorner'||(id!==1&&id!==3)))continue
   const left=corner?id===1:id===3,u=left?W-98:98
   disk(u,1140,33,left?red:black)
   if(corner)box(left?u:0,1128,98,24,black)
   box(left?u:0,1131,98,18,yellow)
   disk(u,1140,10,yellow)
  }else if(tone==='黑'){
   const a=W/2-65
   box(a,1550,130,160,blue)
   disk(a+94,1673,20,yellow);disk(a+47,1593,38,red)
   box(a+9,1550,76,43,red);box(a+32,1550,30,54,black)
   box(a+78,1550,52,17,yellow)
  }else{
   const u=W/2
   box(u-72,917,144,176,black);box(u-65,924,130,162,blue)
   disk(u,1002,54,yellow);disk(u,1002,40,red);disk(u,1002,26,yellow);disk(u,1002,12,black)
  }
 }
}
