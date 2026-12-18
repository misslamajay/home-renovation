import {hairDepth} from './zones-dimensions.js'
import {storage as left,hair,hairDefaults,hairFits,defaultRods,fits,room} from './zones-hats.js'

export function shaftControls($,redraw){
 const labels={hat:'挂帽',scarf:'围巾',ring:'大肠发圈',banana:'香蕉夹'}
 const configs=[left,hair].map((storage,index)=>{
 const right=index===1,types=right?['ring','banana']:['hat','scarf']
 const key=right?'shoe-right-rods-v1':'shoe-left-rods-v1',min=125,max=2275,step=25,gap=100
 let local=true
 try{
  const saved=JSON.parse(localStorage.getItem(key))
  if(Array.isArray(saved)&&saved.every(({z,type},i)=>Number.isInteger(z)&&z>=min&&z<=max&&z%step===0&&(!i||saved[i-1].z-z>=gap)&&types.includes(type)))storage.rods=saved
 }catch{local=false}
 return ()=>{
 $('rodTitle').textContent=right?'⑤ 右端黑柜 · 发饰':'① 左端红柜 · 帽子与围巾'
 $('rodSize').textContent=right?'外深 160 mm · 关门净深 '+hairDepth+' mm · 轴心距门框内面和隔板各 '+hairDepth/2+' mm。光轴外露 192 mm。':'总深 250 mm，关门净深约 216 mm。光轴居中，距门外侧 125 mm。'
 $('rodType').innerHTML=types.map(type=>'<option value="'+type+'">'+labels[type]+({hat:' · 4 个夹子',scarf:' · 直接搭挂',ring:' · 2 个挂钩',banana:' · 4 个挂钩'})[type]+'</option>').join('')
 const toggle=()=>$('filled').textContent=storage.loaded?'查看空架':'查看挂放效果'
 toggle()
 $('filled').onclick=()=>{storage.loaded=!storage.loaded;toggle();redraw()}
 const current=()=>storage.rods[storage.selected]
 function update(save=true){
  const {rods,selected:i}=storage,r=current()
  if(save)try{localStorage.setItem(key,JSON.stringify(rods))}catch{local=false}
  const free=[]
  for(let z=min;z<=max;z+=step){
   const distance=Math.min(z-48,2320-z,...rods.map(p=>Math.abs(z-p.z)))
   if(distance>=gap)free.push({z,distance})
  }
  const next=free.sort((a,b)=>b.distance-a.distance)[0]
  $('rodAdd').disabled=!next
  $('rodAdd').onclick=()=>{
   if(!next)return
   const p={z:next.z,type:types[0]}
   rods.push(p);rods.sort((a,b)=>b.z-a.z)
   storage.selected=rods.indexOf(p);update()
  }
  $('rodCount').textContent=rods.length+' 根 Ø12 光轴 · '+rods.length*2+' 个轴座 · '+(right?rods.reduce((n,p)=>n+(p.type==='ring'?2:4),0)+' 个挂钩':rods.filter(p=>p.type==='hat').length*4+' 个挂夹')+(local?'':'（仅本次有效）')
  $('rodSelect').hidden=$('rodRemove').hidden=$('rodControls').hidden=!r
  $('rodSelect').innerHTML=rods.map(({z,type},j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>第 '+(j+1)+' 根 · '+labels[type]+' · '+z+' mm</option>').join('')
  if(r){
   const lo=i+1<rods.length?rods[i+1].z+gap:min,hi=i?rods[i-1].z-gap:max
   for(const el of [$('rodRange'),$('rodZ')])Object.assign(el,{min:lo,max:hi,step,value:r.z})
   $('rodDown').disabled=r.z===lo
   $('rodUp').disabled=r.z===hi
   $('rodType').value=r.type
   $('rodLimits').textContent=lo+'–'+hi+' mm'
   const hidden=rods.filter((_,j)=>!(right?hairFits(j):fits(j))).length
   const scarf=r.type==='scarf'?(room(i,storage)<200?'间距较小，仅示意折叠效果。':i===rods.length-1?'围巾对折后自然垂挂。':'围巾折短搭挂，给下排留出空间。'):''
   $('rodNote').textContent='橙色为选中光轴。轴心到下方轴座或底板 '+room(i,storage)+' mm。'+scarf+(hidden?'有 '+hidden+' 根下方空间不足，已隐藏对应挂物。':'')
  }else $('rodNote').textContent='已清空光轴。添加一根即可开始挂放。'
  if(save)redraw()
 }
 function move(z){
  const el=$('rodRange')
  if(Number.isFinite(z))current().z=Math.max(+el.min,Math.min(+el.max,Math.round(z/step)*step))
  update()
 }
 $('rodSelect').onchange=e=>{storage.selected=+e.target.value;update()}
 $('rodRemove').onclick=()=>{
  storage.rods.splice(storage.selected,1)
  storage.selected=Math.max(0,Math.min(storage.selected,storage.rods.length-1));update()
 }
 $('rodReset').onclick=()=>{storage.rods=right?hairDefaults():defaultRods();storage.selected=0;update()}
 $('rodType').onchange=e=>{current().type=e.target.value
  if(right||current().type==='scarf'){storage.loaded=true;$('filled').textContent='查看空架'}
  update()}
 $('rodDown').onclick=()=>move(current().z-step)
 $('rodUp').onclick=()=>move(current().z+step)
 $('rodRange').oninput=e=>move(+e.target.value)
 $('rodZ').onchange=e=>move(e.target.valueAsNumber)
 $('rodZ').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
 update(false)
 }
 })
 return i=>configs[i===5?1:0]()
}
