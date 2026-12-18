import {shaftX,hairAxis} from './zones-dimensions.js'
// End cabinet opens toward -X. All hanging fittings bridge the Y opening.
export const defaultRods=()=>[{z:2075,type:'hat'},{z:1600,type:'hat'},{z:1050,type:'scarf'}]
export const storage={solo:0,get door(){return this.solo===5?6:4},get center(){return this.solo===5?[1295,1280,1175]:[120,175,1175]},loaded:true,rods:defaultRods(),selected:0}
export const hairDefaults=()=>[1900,1650,1400,1150,900,650].map((z,i)=>({z,type:i<3?'ring':'banana'}))
export const hair={loaded:true,rods:hairDefaults(),selected:0}
export const room=(i,state=storage)=>state.rods[i].z-(state.rods[i+1]?.z+22||48)
export const hairFits=i=>room(i,hair)>=(hair.rods[i].type==='ring'?128:162)
export const fits=i=>storage.rods[i].type==='scarf'||room(i)>=360
export function hanging(face){
 if(storage.solo!==5)drawRack(face,storage,370)
 if(storage.solo!==1)drawRack((pts,c,k)=>face(pts.map(([x,y,z])=>[1135+y,hairAxis+shaftX-x,z]),c,k),hair,250)
}
function drawRack(face,state,endY){
 const silver=[191,201,207],dark=[91,108,120],tau=Math.PI*2
 function grid(n,m,pt,color,light){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const a=i/n,b=(i+1)/n,c=j/m,d=(j+1)/m
   face([pt(a,c),pt(b,c),pt(b,d),pt(a,d)],color,light((a+b)/2,(c+d)/2))
  }
 }
 function block(x,y,z,w,d,h,color){
  const p=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]]
  for(const a of [z,z+h])face(p.map(q=>[...q,a]),color,a===z?.6:1.1)
  p.forEach((a,i)=>{const b=p[(i+1)%4];face([[...a,z],[...b,z],[...b,z+h],[...a,z+h]],color,i%2?.94:.72)})
 }
 function rod(y,len,z,r,c){
  for(const end of [y,y+len]){
   const p=a=>[shaftX+r*Math.cos(a*tau),end,z+r*Math.sin(a*tau)]
   for(let i=0;i<24;i++)face([p(i/24),p((i+1)/24),[shaftX,end,z],[shaftX,end,z]],c,.82)
  }
  grid(24,1,(a,t)=>[shaftX+r*Math.cos(a*tau),y+len*t,z+r*Math.sin(a*tau)],c,a=>.84+.25*Math.sin(tau*a)+.14*Math.cos(3*tau*a))
 }
 function clip(y,z){
  grid(20,6,(a,b)=>[shaftX+(9+2*Math.cos(b*tau))*Math.cos(a*tau),y+2*Math.sin(b*tau),z+(9+2*Math.cos(b*tau))*Math.sin(a*tau)],dark,a=>1+.48*Math.cos(tau*a))
  block(shaftX-3,y-3,z-35,6,6,25,dark)
  for(const dx of [shaftX-11,shaftX+6])block(dx,y-9,z-58,5,18,27,silver)
  block(shaftX-13,y-10,z-42,26,20,5,dark)
 }
 const knit=[[225,203,165],[52,75,103],[164,87,62],[222,216,198],[99,122,106],[201,156,102],[87,84,100],[209,174,156]]
 function hat(y,z,i){
  const color=knit[i],height=258+(i%3)*19
  // Cross sections of a folded beanie with a turned cuff.
  function cloth(lo,hi,extra){
   grid(32,12,(a,b)=>{
    const t=lo+(hi-lo)*b,f=a*tau
    const scale=Math.min(1,Math.sqrt(t*2.6+.014))*(1-.08*t)
    return [shaftX+(63+extra)*scale*Math.cos(f),y+(25+extra)*scale*Math.sin(f)+2*Math.sin(5*f+t*3),z-t*height]
   },color,(a,t)=>.83-.19*Math.cos(tau*a)+.055*Math.sin(15*tau*a)+(extra ? .05 : 0)-.08*t)
  }
  cloth(0,.79,0);cloth(.77,1,4)
 }
 // One folded strip per scarf. Both tails meet the rounded fold at t=0.
 function scarf(row,i,z){
  const space=room(row),last=row===storage.rods.length-1
  const y=100+100*i,width=91
  const palette=last?[[100,102,105],[35,49,72],[59,62,78]]:[knit[0],[159,113,88],[178,166,152]]
  const color=palette[i],trim=last?knit[3]:knit[1]
  const fringe=Math.min(29,space*.095)
  const length=Math.min(last?850:425,space-fringe-13)*[.94,1,.89][i]
  const radius=a=>13+1.4*Math.cos(3*tau*a+i)
  const across=a=>y+(a-.5)*width
  grid(18,12,(a,t)=>[shaftX-radius(a)*Math.cos(t*Math.PI),across(a),z+radius(a)*Math.sin(t*Math.PI)],color,
    (a,t)=>.82+.28*Math.sin(t*Math.PI)+.055*Math.cos(3*tau*a+i))
  for(const side of [-1,1]){
   const len=length*(side<0 ? .91 : 1)
   const pt=(a,t)=>{
    const wave=Math.sin(t*4+i)*t
    const fold=Math.sin(3*tau*a+i+t)*Math.sin(t*1.9)
    return [shaftX+side*(radius(a)+4*fold+2*t)+5*wave,across(a)+3*wave,z-t*len+3*t*Math.sin(tau*a+i)]
   }
   grid(18,14,pt,color,(a,t)=>.88+.12*Math.cos(3*tau*a+i+t)-.08*t)
   if(i===1||!last)for(const h of [.84,.89,.915]){
    grid(18,1,(a,t)=>{const p=pt(a,h+t*.012);p[0]+=side*.7;return p},trim,()=>.93)
   }
   if(last&&i===1)for(const edge of [.06,.91]){
    grid(1,14,(a,t)=>{const p=pt(edge+a*.03,t*.85);p[0]+=side*.75;return p},trim,()=>.95)
   }
   for(let k=0;k<15;k++){
    const [x,v,h]=pt((k+.5)/15,1),l=fringe*(.85+.15*Math.cos(k*4))
    block(x-1,v-1.5,h-l,2,3,l+1,color)
   }
  }
 }
 // Removable hooks sit over the shaft. Accessories hang below the return.
 function accessory(y,z,j,type,show){
  const x=shaftX, color=knit[j%knit.length]
  grid(20,6,(a,b)=>{
   const u=(a*.77-.12)*tau
   return [x+(9+2*Math.cos(tau*b))*Math.cos(u),y+2*Math.sin(tau*b),z+(9+2*Math.cos(tau*b))*Math.sin(u)]
  },silver,a=>.8+.2*Math.sin(a*tau))
  block(x-11,y-2,z-28,4,4,29,silver)
  grid(14,6,(a,b)=>[x-(9+2*Math.cos(tau*b))*Math.cos(a*Math.PI),y+2*Math.sin(tau*b),z-28-(9+2*Math.cos(tau*b))*Math.sin(a*Math.PI)],silver,()=>.9)
  if(!show)return
  if(type==='ring'){
   grid(56,10,(a,b)=>{
    const u=a*tau,v=b*tau,r=13+2.4*Math.cos(14*u+v),l=28+r*Math.cos(v)+2*Math.sin(14*u)
    return [x+r*Math.sin(v),y+l*Math.cos(u),z-78+l*Math.sin(u)]
   },color,(a,b)=>.83+.16*Math.sin(tau*b)+.12*Math.cos(14*tau*a))
  }else{
   for(const side of [-1,1]){
    const span=t=>6+13*Math.sin(Math.PI*t)
    grid(22,8,(t,b)=>[x+7*Math.cos(tau*b)+12*Math.sin(Math.PI*t),y+side*span(t)+4*Math.sin(tau*b),z-33-119*t],color,(t,b)=>.84+.2*Math.cos(tau*b))
    for(let i=1;i<=10;i++){
     const t=i/11,l=span(t)
     block(x+12*Math.sin(Math.PI*t)-2,y+(side<0?-l:-1),z-33-119*t+(side<0?4:0),4,l+1,3,color)
    }
   }
   for(const dz of [33,152])rod(y-9,18,z-dz,5,color)
  }
 }
 for(const [row,{z,type}] of state.rods.entries()){
  const selected=storage.solo&&row===state.selected
  const show=state.loaded&&(state===hair?hairFits(row):fits(row))
  // Opposing shaft seats on the inward T-slots of 1P5 and 1P6.
  for(const y of [30,endY]){
   const end=(offset,len)=>y===30?y+offset:y-offset-len
   block(shaftX-11,end(0,4),z-22,22,4,44,dark)
   rod(end(4,10),10,z,10,silver)
   for(const dz of [-16,16])rod(end(4,2),2,z+dz,3,silver)
  }
  rod(44,endY-58,z,6,selected?[255,150,44]:[182,191,200])
  if(state===hair){
   const places=type==='ring'?[93,187]:[71,117,163,209]
   places.forEach((y,i)=>accessory(y,z,row*2+i,type,show))
  }else if(type==="hat")for(let j=0;j<4;j++){
   const y=83+j*78
   clip(y,z)
   if(show)hat(y,z-48,(row%2)*4+j)
  }
  else if(show)for(let j=0;j<3;j++)scarf(row,j,z)
 }
}
