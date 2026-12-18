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
  const corner=id===1||id===2
  if(corner){
   const left=id===1,u=left?W-98:98
   disk(u,1140,33,left?red:black)
   box(left?u:0,1128,98,24,black)
   box(left?u:0,1131,98,18,yellow)
   disk(u,1140,10,yellow)
   continue
  }
  if(finish.decals===false)continue
  // Vector decals in local panel coordinates, in mm. Each layer follows its door.
  const cx=W/2
  function shape(points,col){
   const l=depth+=.045,c=rgb(col),p=points.map(([a,b])=>pt(cx+a,b,l))
   for(let j=1;j<p.length-1;j++)face([p[0],p[j],p[j+1],p[0]],c,1)
  }
  function oval(x,y,a,b,col,r=0){
   const cs=Math.cos(r),sn=Math.sin(r)
   shape(Array.from({length:40},(_,i)=>{
    const q=i*Math.PI/20,u=a*Math.cos(q),v=b*Math.sin(q)
    return [x+cs*u-sn*v,y+sn*u+cs*v]
   }),col)
  }
  function stroke(x,y,u,v,width,col){
   const a=Math.atan2(v-y,u-x),r=width/2,dx=r*Math.sin(a),dy=r*Math.cos(a)
   shape([[x-dx,y+dy],[u-dx,v+dy],[u+dx,v-dy],[x+dx,y-dy]],col)
   oval(x,y,r,r,col);oval(u,v,r,r,col)
  }
  function star(x,y,r,col){
   for(const i of [-1,1])for(const j of [-1,1])
    shape([[x,y],[x+i*r,y],[x+i*r*.28,y+j*r*.28],[x,y+j*r*1.18]],col)
  }
  if(id===4){
   // A curious cat, looking up at the next door.
   star(86,1490,25,yellow);star(52,1533,11,black)
   for(const s of [-1,1]){
    shape([[s*91,1371],[s*83,1473],[s*20,1412]],black)
    for(const k of [-1,1])stroke(s*65,1349+k*8,s*117,1347+k*21,7,black)
   }
   oval(0,1354,97,78,black)
   for(const x of [-36,36]){
    oval(x,1367,26,31,yellow)
    oval(x+9,1374,11,19,black)
   }
   shape([[-10,1334],[10,1334],[0,1322]],red)
   stroke(-41,1280,41,1280,18,blue)
   oval(0,1259,15,15,yellow)
   stroke(0,1250,0,1257,4,black)
  }else if(id===3){
   star(-32,1580,32,yellow);star(32,1648,17,black)
   oval(30,1555,10,10,red)
  }else if(id===5){
   stroke(0,1480,0,1297,13,black)
   oval(-35,1349,47,20,blue,-.58)
   oval(35,1382,47,20,blue,.58)
   for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    oval(65*Math.cos(a),1505+65*Math.sin(a),42,31,red,a)
   }
   oval(0,1505,57,57,black)
   oval(0,1505,50,50,yellow)
   for(const x of [-19,13])oval(x,1516,6,12,black)
   oval(-2,1496,25,19,black);oval(-2,1503,26,18,yellow)
   star(105,1618,17,black)
  }else if(id===6){
   for(const s of [-1,1]){
    oval(s*32,1407,36,26,blue,s*.85)
    oval(s*27,1358,23,26,red,s*.5)
    oval(s*39,1412,10,10,yellow)
    stroke(0,1402,s*16,1442,4,yellow)
   }
   oval(0,1383,7,34,yellow)
   star(-41,1475,14,red)
  }
 }
}
