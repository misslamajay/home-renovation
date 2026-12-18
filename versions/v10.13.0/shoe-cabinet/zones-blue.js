import {rack} from './zones-racks.js'
import {redDepth,blueWidth} from './zones-dimensions.js'
export const blue={show:true}
export function shoeBays(){
 const levels=rack.levels[2]
 const slabs=levels.map(z=>({bottom:z,top:z+18}))
 slabs.push({bottom:1151,top:1199})
 slabs.sort((a,b)=>a.bottom-b.bottom)
 return slabs.map(({top},i)=>({top,clear:(slabs[i+1]?.bottom??2320)-top}))
}
// Four nested stools including a wheeled base. Cabinet front is +Y.
export function contents(face){
 if(!blue.show)return
 const center=redDepth+blueWidth/2
 function box(x,y,z,w,d,h,col){
  const a=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]]
  for(const t of [z,z+h])face(a.map(p=>[...p,t]),col,t===z?.65:1.08)
  a.forEach((p,i)=>{const q=a[(i+1)%4];face([[...p,z],[...q,z],[...q,z+h],[...p,z+h]],col,i%2?.77:.96)})
 }
 const frame=[67,79,81],green=[61,106,54],yellow=[249,202,31],red=[210,59,40],blueLeg=[43,103,159]
 const cy=192, tau=2*Math.PI
 // Revolve a bevelled profile around the seat or a wheel axle.
 function disc(x,y,z,r,h,col,wheel=false){
  const n=wheel?20:56,bevel=wheel?2:4
  const point=(a,r,t)=>wheel?[x+t,y+r*Math.cos(a),z+r*Math.sin(a)]:[x+r*Math.cos(a),y+r*Math.sin(a),z+t]
  const profile=[[0,0],[r-bevel,0],[r,bevel],[r,h-bevel],[r-bevel,h],[0,h]]
  for(let j=0;j<n;j++){
   const a=tau*j/n,b=tau*(j+1)/n
   for(let k=1;k<profile.length;k++){
    const p=profile[k-1],q=profile[k]
    face([point(a,...p),point(b,...p),point(b,...q),point(a,...q)],col,[0,.63,.76,.9,1.1,1.04][k]*(1+(k===3 ? .16*Math.cos(a-2):0)))
   }
  }
 }
 const metal=[152,160,164],rubber=[38,40,41]
 for(const sx of [-1,1])for(const sy of [-1,1]){
  const x=center+sx*138,y=cy+sy*125
  box(x-19,y-20,105,38,40,35,green)
  box(x-11,y-12,94,22,24,11,metal)
  disc(x-10,y,71,23,20,rubber,true)
  for(const sign of [-1,1]){
   box(x+sign*12-2,y-7,71,4,14,25,metal)
   disc(x+sign*14-2,y,71,6,4,metal,true)
  }
 }
 disc(center,cy,108,190,25,green)
 disc(center,cy,568,190,25,yellow)
 // The inner pair has 280 mm seats; the outer pair has 380 mm seats.
 disc(center,cy,133,140,24,red)
 disc(center,cy,544,140,24,blueLeg)
 for(let j=0;j<16;j++){
  const angle=Math.PI/2+(j-.42)*tau/16,c=Math.cos(angle),s=Math.sin(angle)
  const color=[yellow,blueLeg,green,red][j%4],inner=j%2===1
  const radius=inner?143:164,width=inner?50:57
  const pt=(u,v,h)=>[center+(radius+v)*c-u*s,cy+(radius+v)*s+u*c,h]
  function leg(left,right,base,top){
   const a=[[left,-12],[right,-12],[right,12],[left,12]]
   for(let k=0;k<4;k++){
    const p=a[k],q=a[(k+1)%4]
    face([pt(...p,base),pt(...q,base),pt(...q,top),pt(...p,top)],color,[.48,.7,.84+.16*s,.63][k])
   }
   for(const h of [base,top])face(a.map(p=>pt(...p,h)),color,.8)
  }
  const bottom=inner?157:133,top=inner?544:568
  if(!inner){
   const slot=j%4===0?bottom+37:top-95
   leg(-width/2,width/2,bottom,slot)
   leg(-width/2,-10,slot,slot+58);leg(10,width/2,slot,slot+58)
   leg(-width/2,width/2,slot+58,top)
  }else leg(-width/2,width/2,bottom,top)
 }
 const fabrics=[[65,86,110],[208,201,185],[68,105,96],[170,99,71],[54,60,70],[180,168,147],[95,120,142],[116,87,75]]
 const sole=[232,228,217]
 for(const [i,{top,clear}] of shoeBays().entries()){
  if(clear<135)continue
  for(const side of [-1,1]){
   const x=center+side*76
   // Longitudinal sections: heel to toe, half-width, upper height.
   const sections=[[0,0,85],[10,39,106],[50,47,101],[100,48,119],[135,51,125],[180,57,94],[218,60,72],[268,55,64],[305,38,55],[320,0,40]]
   function ring([y,w,h]){
    const lift=Math.max(0,y-270)*.24
    return [[-w,lift],[w,lift],[w,24+lift],[w*.86,h*.77],[w*.48,h],[-w*.48,h],[-w*.86,h*.77],[-w,24+lift]].map(([a,b])=>[x+a,345-y,top+b])
   }
   for(let j=1;j<sections.length;j++){
    const a=ring(sections[j-1]),b=ring(sections[j])
    for(let k=0;k<8;k++){
     const l=(k+1)%8
     const color=k<2||k===7?sole:k===4&&j<4?frame:fabrics[i%8]
     face([a[k],a[l],b[l],b[k]],color,[.55,.82,.67,.87,1.04,.94,.79,.92][k])
    }
   }
   for(let n=0;n<5;n++)box(x-26,203-n*14,top+124-n*9.2,52,5,3,sole)
  }
 }
}
