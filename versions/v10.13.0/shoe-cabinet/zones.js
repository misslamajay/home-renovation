import {rightWidth,hairStart,hairOuter} from './zones-dimensions.js'
import {contents,blue,shoeBays} from './zones-blue.js'
import {shaftControls} from './zones-shafts.js'
import {storage,hanging} from './zones-hats.js'
import {chairMin,activeKey,combined,heights,defaults,rack,rails,slots,choices,focus,shelves,detailBoards,hardware} from './zones-racks.js'
import {orbit} from './zones-orbit.js'
import {boardPieces,dustCovers,coverFaces,bars,corners,move,layout,cut,boards,ends,leaves,turn,panels,finish,style,palette,colorKey,order,isSupport} from './zones-model.js'
const $=id=>document.getElementById(id),ink='#284b54',green='#08796e',orange='#c0672e'
const svg=(box,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" font-family="system-ui,sans-serif" text-anchor="middle" fill="${ink}">${s}</svg>`
const label=(x,y,s,n=44,color=ink,rot=0)=>`<text transform="translate(${x} ${y}) rotate(${rot})" font-size="${n}" fill="${color}" dy=".34em">${s}</text>`
const poly=(p,c,b=ink,w=3)=>`<polygon points="${p.join(' ')}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`
const rect=(x,y,w,d,c,b='none')=>poly(corners({x,y,w,d},0),c,b)
const dim=(x,y,l,v=false)=>`<g transform="translate(${x} ${y}) rotate(${v?90:0})"><path d="M0 -20v40M0 0h${l}M${l} -20v40" stroke="#62828c" stroke-width="3"/>${label(l/2,-46,l,52)}</g>`
let t=0,iso=true
function plan(){
 let s='<defs><pattern id="h" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32L32 0" stroke="#c9d3d1" stroke-width="5"/></pattern></defs>'
 for(const [x,y,w,h,n,color] of [[0,0,250,400,1,'#f3e6d0'],[250,0,535,400,2,'#dcefe9'],[785,0,630,400,3,'#d5e7f0'],[1135,400,280,400-cut,3,'#d5e7f0'],[1135,800-cut,280,rightWidth+cut,4,'#dcefe9'],[1135,hairStart,280,hairOuter,5,'#f3e6d0']]){
  const empty=!ends&&(n===1||n===5)
  s+=rect(x,y,w,h,empty?'url(#h)':color,'#839fa9')
  const cx=x+w/2,cy=y+h/2
  s+=label(cx,cy-34,empty?'预留':['','①','② 左柜',y?'③ 右门':'③ 转角柜','④ 右柜','⑤'][n],52)
  s+=label(cx,cy+40,n===3&&!y?'350 + 280':n>3||y?h:w,48)
 }
 s+=dim(0,-76,1415)+dim(1485,0,1375,true)+dim(-415,0,400,true)+dim(1135,1680,280)
 for(const b of bars.filter(b=>b.id.includes('P')))s+=poly(corners(b,0),isSupport(b)?'#e85c20':ink)
 for(const b of boards.filter(b=>b.vertical&&b.z===30))s+=poly(corners(b,0),'#68848b')
 for(const b of panels().filter(p=>!p.door))s+=poly(corners(b,0),palette[b.tone])
 for(const side of [1,2]){
 const c=finish.mode==='bare'?(side===1?green:orange):palette[colorKey(side)],p=side===1?[816,406]:[1129,769-cut],end=side===1?[1133,400]:[1135,402]
 const pts=Array.from({length:181},(_,i)=>move(...end,side,i+(side-1)*180))
 s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-dasharray="16 12" stroke-width="5"/>`
 s+=poly(corners(side===1?{x:817,y:380,w:316,d:20,door:1}:{x:1135,y:402,w:20,d:366-cut,door:2},t),c,c,6)+`<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="${c}" stroke="white" stroke-width="5"/>`
 }
 for(const d of leaves){
  const tip=d.pt(d.width+1,-6)
  const path=Array.from({length:91},(_,i)=>{
   const a=d.sign*i*Math.PI/180,c=Math.cos(a),v=Math.sin(a)
   return [d.x+(tip[0]-d.x)*c-(tip[1]-d.y)*v,d.y+(tip[0]-d.y)*c+(tip[1]-d.y)*v]
  })
  s+='<polyline points="'+path.join(' ')+'" fill="none" stroke="#477aad" stroke-width="5" stroke-dasharray="10 10"/>'
  s+=poly([[1,-6],[1,-26],[d.width+1,-26],[d.width+1,-6]].map(p=>move(...d.pt(...p),d.id,t)),finish.mode==='bare'?'#4179af':palette[colorKey(d.id)],'#45616b',3)
  s+='<circle cx="'+d.x+'" cy="'+d.y+'" r="16" fill="#173e69"/>'
 }
 for(const b of bars.filter(isSupport)){
  const x=b.x+15,y=b.y+15
  s+=label(x+(b.id==='3P6'?0:-68),y+(b.id==='3P6'?59:0),b.id,38,'#ad3a0b')
 }
 return svg('-510 -180 2100 1920',s)
}
function perspective(t,c,s,u,v,r,dx,dy,w,h){
 const faces=[]
 const target=rack.view==="hook"?focus():null
 const project=([x,y,z])=>[w/2+dx+r*((x-(target?.x??(storage.solo?storage.center[0]:707.5)))*c+(y-(target?.y??(storage.solo?storage.center[1]:687.5)))*s),h/2+dy+r*(((y-(target?.y??(storage.solo?storage.center[1]:687.5)))*c-(x-(target?.x??(storage.solo?storage.center[0]:707.5)))*s)*v-(z-(target?rack.level-12:1175))*u)]
 for(const b of target?[target.b,...detailBoards()]:[...bars.filter(b=>!rack.view||!b.door),...[...boards,...shelves()].flatMap(boardPieces),...(rack.view?[]:panels())]){
 if(storage.solo&&b.i!==storage.solo&&b.id!==storage.door)continue
 const a=corners(b,t),pts=[...a.map(p=>[...p,b.z]),...a.map(p=>[...p,b.z+b.h])]
 const colors=b.adjustable?(b.i===rack.zone&&b.z===rack.level&&rack.view?['#ce8535','#da913e','#f8ae52']:['#ac865d','#bb9564','#dcbb92']):finish.highlight&&isSupport(b)?['#ae431a','#e85c20','#ff9159']:b.tone?Array(3).fill(palette[b.tone]):finish.mode!=='bare'?['#a0a3a3','#c4c7c6','#eeeeea']:b.door>2?['#225d84','#437da7','#699ec3']:b.door===1?['#0c7166','#279789','#65b7ad']:b.door?['#ad5225','#d47b41','#f4b581']:['#82969d','#abbfc4','#d7e3e5']
 ;[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]].forEach((ids,i)=>{
 const ps=ids.map(j=>pts[j]),depth=ps.reduce((sum,[x,y,z])=>sum+(y*c-x*s)*u+z*v,0)/4
 faces.push([depth,poly(ps.map(project),colors[i===4?2:i%2],b.door?'#455958':'#657e85',.6)])
 })
 }
 const fitting=(ps,rgb,k)=>{
  const depth=ps.reduce((sum,[x,y,z])=>sum+(y*c-x*s)*u+z*v,0)/4
  faces.push([depth,poly(ps.map(project),'rgb('+rgb.map(a=>Math.round(a*k)).join(',')+')','none',0)])
 }
 hardware(fitting)
 if(!target&&!storage.solo)contents(fitting)
 if(!target)hanging(fitting)
 if(!target)coverFaces(ps=>{
  if((ps[0][2]>2335)!==(v>0))return
  const depth=ps.reduce((sum,[x,y,z])=>sum+(y*c-x*s)*u+z*v,0)/4
  faces.push([depth,poly(ps.map(project),'rgba(159,210,232,.32)','none',0)])
 },storage.solo)
 return svg('0 0 '+w+' '+h,faces.sort((a,b)=>a[0]-b[0]).map(f=>f[1]).join(''))
}
const renderOrbit=orbit($('orbit'),perspective)
function draw(){
 if(iso)renderOrbit(t)
 else $('plot').innerHTML=plan()
 $('angles').textContent='左 '+Math.min(t,180)+'° · 右 '+Math.max(0,t-180)+'°'
 $('angle').value=t
 $('hatDoor').textContent=(leaves.find(d=>d.id===storage.door).angle?'关上':'打开')+(storage.solo===5?'黑门':'红门')
 for(const d of leaves){
  const btn=$('door'+d.id)
  btn.classList.toggle('on',d.angle>0)
  btn.textContent=d.angle?d.angle+'° · 关':'开门'
 }
 document.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',+b.dataset.v===t))
}
let timer
function stop(){clearInterval(timer)}
function animate(goal,targets={}){
 if(rack.view)$('iso').click()
 stop()
 const step=(a,b,n)=>a+Math.sign(b-a)*Math.min(n,Math.abs(b-a))
 timer=setInterval(()=>{
  const conflict=leaves.filter(d=>[3,5].includes(d.id)&&d.angle>0)
  if(goal>0&&conflict.length)for(const d of conflict)turn(d.id,step(d.angle,0,5))
  else if(t!==goal)t=step(t,goal,6)
  else{
   let done=true
   for(const d of leaves)if(d.id in targets&&d.angle!==targets[d.id]){
    turn(d.id,step(d.angle,targets[d.id],5));done=false
   }
   if(done)stop()
  }
  draw()
 },16)
}
$('angle').oninput=e=>{
 if(rack.view)$('iso').click()
 stop()
 for(const d of leaves)if([3,5].includes(d.id))turn(d.id,0)
 t=+e.target.value;draw()
}
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>animate(+b.dataset.v))
$('resetDoors').onclick=()=>animate(0,{3:0,4:0,5:0,6:0})
function setupDoors(){
 $('single').innerHTML=[4,3,5,6].map(id=>'<div class="row"><button class="look" title="查看正面" id="view'+id+'"><i class="dot" style="background:'+palette[colorKey(id)]+'"></i>'+names[leaves.find(d=>d.id===id).i]+'</button><span>'+([3,6].includes(id)?'左 → 右':'右 → 左')+'</span><button id="door'+id+'">开门</button></div>').join('')
 for(const d of leaves){
  $('door'+d.id).onclick=()=>animate([3,5].includes(d.id)?0:t,{[d.id]:d.angle?0:90})
  $('view'+d.id).onclick=()=>{$('iso').click();renderOrbit.view([.17,1.82,1.38,-.22][d.id-3])}
 }
 $('extra').textContent=leaves.map(d=>d.title+'门宽 '+d.width+'，90° 净开口 '+(d.width-23)+'，向外最大伸出约 '+(6+Math.hypot(d.width+1,26)).toFixed(1)).join('。')+'。'
}

const names=['','① 左端','② 左柜','③ 转角','④ 右柜','⑤ 右端']
function rackInfo(){
 const all=rails(),active=[1,2,3,4,5]
 const rows=[['柜位','立柱编号','槽口朝向','下段 / 上段 mm','托片侧偏 mm','托钩数','板底标高 mm']]
 let hooks=0
 for(const {b,nx,ny,offset} of all){
  hooks+=heights(b).length
  rows.push([names[b.i],b.id,nx?nx>0?'向右':'向左':ny>0?'向下（俯视）':'向上（俯视）','1050 / 1075',Math.abs(offset),heights(b).length,heights(b).join('、')])
 }
 const panels=shelves()
 $('rackSizes').textContent='活动板外廓（沿墙宽 × 深，mm） · '+[2,3,4,5].filter(k=>panels.some(p=>p.key===k)).map(k=>{
  const b=panels.find(p=>p.key===k)
  return (k===3?"③ 转角小板":names[k])+' '+(k>3?[b.d,b.w]:[b.w,b.d]).join(' × ')
 }).join('，')+'。'
 $('rackCount').textContent=all.length*2+' 段调节条 · '+hooks+' 个托钩'
 $('rackTable').innerHTML=rows.map((row,i)=>'<tr>'+row.map(v=>i?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')
 $('partsCSV').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}))
  a.download='层板调节配件.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 const i=rack.zone,z=rack.level,levels=rack.levels[activeKey()],both=combined(i)
 $('blueUI').hidden=i!==2
 if(i===2){
  const count=shoeBays().filter(b=>b.clear>=135).length
  const free=Math.min(levels[0]-21,1151)-48
  $('blueInfo').textContent='底格扣除托钩后净高 '+free+' mm，开门净宽约 448 mm。四合一叠凳 Ø380 × 545 mm，脚轮外廓待实测。上方 '+count+' 格各放 1 双，鞋头朝里。'
 }
 $('zonesSelect').innerHTML=active.map(j=>'<button data-zone="'+j+'" aria-label="'+names[j]+'" class="'+(j===i?'on':'')+'">'+(j===3?'小层板':names[j].slice(2))+'</button>').join('')
 $('levelLabel').textContent=names[i]+' · 共 '+levels.length+' 块活动板'
 $('levelSelect').innerHTML=levels.map((h,j)=>'<option value="'+h+'" '+(h===z?'selected':'')+'>第 '+(j+1)+' 层　'+(h<1151?'下区':'上区')+' · '+h+' mm</option>').join('')
 const end=i===1||i===3||i===5
 $('more').textContent=i===3?'＋ 添加小层板':i===2||i===4?'＋ 添加贯通板':'＋ 添加一层'
 $('convertBoard').hidden=!(i===2||i===3)||!levels.length
 $('convertBoard').textContent=i===2?'改为转角小层板':z<chairMin?'叠凳区仅可放小层板':'改为左侧贯通板'
 $('convertBoard').disabled=i===2?levels.length<=1:z<chairMin
 $('convertBoard').onclick=()=>{
  const to=i===2?3:2
  levels.splice(levels.indexOf(z),1)
  rack.levels[to].push(z);rack.levels[to].sort((a,b)=>a-b)
  rack.zone=to;refreshRack(true)
 }
 if(i===3){
  $('levelLabel').textContent='叠凳旁 · '+levels.length+' 块转角小层板'
  $('restore').textContent='恢复小层板'
 }
 const hangingMode=i===1||i===5
 $('modeSwitch').hidden=!hangingMode
 $('more').hidden=hangingMode
 const empty=hangingMode||!levels.length
 $('levelControls').hidden=$('levelSelect').hidden=$('less').hidden=$('restore').hidden=empty
 if(i===3)$('restore').hidden=false
 $('hook').disabled=empty
 $('less').disabled=empty||(!end&&levels.length===1)
 $('more').disabled=!choices(i).length
 if(hangingMode){
  $('levelLabel').textContent=i===5?'右端 · 发饰收纳':'左端 · 帽巾收纳'
  $('rackNote').textContent='通高挂放区，点击「调整光轴」可增减横杆、调整高度。'
  return
 }
 if(empty){
  $('levelLabel').textContent=names[i]+' · 无活动层板'
  $('rackNote').textContent=i===3?'可在转角左翼加小板，不占用叠凳空间。':'保留固定中层板和底板。下格净高 1103 mm，上格净高 1121 mm。'
  return
 }
 const low=z<1151
 const local=i===3?[...levels,...rack.levels[2]]:levels
 const below=Math.max(low?48:1199,...local.filter(h=>h<z).map(h=>h+18))
 const above=Math.min(low?1151:2320,...local.filter(h=>h>z))
 $('clearance').innerHTML='<div>板下净高<strong>'+(z-below)+'</strong>mm</div><div>板上净高<strong>'+(above-z-18)+'</strong>mm</div>'
 $('rackNote').textContent=rack.view==='hook'?focus().b.id+' · 托钩局部，孔距暂按 25 mm。':finish.highlight?'橙色立柱为 3P6、3P7。':'橙色为选中层板。净高未扣托钩，固定中梁不可移动。'
 if(i===2||i===4){
  const down=z-Math.max(low?48:1199,...both.filter(h=>h<z).map(h=>h+18))
  const up=Math.min(low?1151:2320,...both.filter(h=>h>z))-z-18
  $('restore').textContent='恢复两侧默认'
  $('levelLabel').textContent=(i===2?'左柜至转角':'右柜至转角')+' · '+levels.length+' 块贯通板'
  if(rack.view==='rack')$('rackNote').textContent='橙色为选中的整板，沿墙一直延伸至墙角。交叠区板下 '+down+' mm，板上 '+up+' mm，未扣托钩。'
 }else if(i===3){
  const down=z-Math.max(low?48:1199,...both.filter(h=>h<z).map(h=>h+18))
  const up=Math.min(low?1151:2320,...both.filter(h=>h>z))-z-18
  if(rack.view==='rack')$('rackNote').textContent='小板 568 × 344 mm，仅占转角左翼。墙角与右板错层，交叠处板下 '+down+' mm，板上 '+up+' mm，未扣托钩。'
 }else $('restore').textContent='恢复本柜默认'
 const j=both.indexOf(z)
 const opts=choices(i,z).filter(h=>(h<1151)===low&&h>(both[j-1]||0)&&h<(both[j+1]||2350))
 const min=opts[0],max=opts.at(-1)
 for(const input of [$('heightRange'),$('heightInput')]){
  input.min=min;input.max=max;input.step=25;input.value=z
 }
 $('limits').textContent=min+'–'+max+' mm'
 $('lower').disabled=z===min;$('higher').disabled=z===max
 $('lower').onclick=()=>shiftTo(z-25)
 $('higher').onclick=()=>shiftTo(z+25)
 $('heightRange').oninput=e=>shiftTo(+e.target.value)
 $('heightInput').onchange=e=>{
  const n=e.target.valueAsNumber
  const val=Number.isFinite(n)?Math.max(min,Math.min(max,Math.round(n/25)*25)):z
  shiftTo(val)
  if(n!==val)$('rackNote').textContent='已按本层可用档位调整至 '+val+' mm。'
 }
}
$('blueToggle').onclick=()=>{
 blue.show=!blue.show
 $('blueToggle').textContent=blue.show?'隐藏收纳示例':'显示收纳示例'
 rack.revision++;draw()
}
function addShortBoards(targets){
 rack.levels[3]=[]
 for(const t of targets){
  const options=choices(3).filter(h=>(h<1151)===(t<1151)&&h>(rack.levels[3].at(-1)||0))
  const z=options.sort((a,b)=>Math.abs(a-t)-Math.abs(b-t))[0]
  if(z!==undefined)rack.levels[3].push(z)
 }
}
const storageKey='shoe-1415-mixed-v7'
try{
 const mixed=localStorage.getItem(storageKey)
 const saved=JSON.parse(mixed??localStorage.getItem('shoe-1415-full-run-v6')??localStorage.getItem('shoe-1415-chair-v5'))
 const valid=(a,k)=>Array.isArray(a)&&(a.length||k===5||k===3)&&a.every((z,j)=>slots.includes(z)&&(!j||z-a[j-1]>=100)&&(k!==2||z>=chairMin))

 if(valid(saved?.[2],2)&&valid(saved?.[4],4)){
  // Preserve the occupied shoe side. Find the nearest staggered positions
  // for the opposite run without losing rows where possible.
  rack.levels[2]=saved[2]
  rack.levels[3]=[]
  const right=saved[4].join(',')==='275,450,625,800,975,1375,1550,1725,1900,2075'?defaults(4):saved[4]
  rack.levels[4]=[]
  for(const old of right){
   const possible=choices(4).filter(h=>(h<1151)===(old<1151)&&h>(rack.levels[4].at(-1)??0))
   const z=possible.sort((a,b)=>Math.abs(a-old)-Math.abs(b-old))[0]
   if(z!==undefined)rack.levels[4].push(z)
  }
  if(!rack.levels[4].length){rack.levels[2]=defaults(2);rack.levels[4]=defaults(4)}
  addShortBoards(mixed&&valid(saved[3],3)?saved[3]:defaults(3))
  rack.level=rack.levels[2][0]
 }
 $('saveState').textContent='层板设置自动保存在本浏览器。'
}catch{$('saveState').textContent='设置仅在本次预览中有效。'}
$('heightInput').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
$('restore').onclick=()=>{
 if(rack.zone===3)addShortBoards(defaults(3))
 else if([2,4].includes(rack.zone)){
  rack.levels[2]=defaults(2);rack.levels[4]=defaults(4);addShortBoards(rack.levels[3])
 }else rack.levels[rack.zone]=defaults(rack.zone)
 rack.level=rack.levels[activeKey()][0];refreshRack()
}
function refreshRack(reframe=false){
 try{localStorage.setItem(storageKey,JSON.stringify(rack.levels))}catch{$('saveState').textContent='设置仅在本次预览中有效。'}
 rack.revision++
 if((rack.zone===1||!rack.levels[activeKey()].length)&&rack.view==='hook')return $('rack').click()
 rackInfo()
 if(reframe&&rack.view==='hook'){
  const {nx,ny}=focus()
  renderOrbit.view(Math.atan2(-nx,ny)+.75,-.17)
 }
 draw()
}
function shiftTo(z){
 const levels=rack.levels[activeKey()]
 levels[levels.indexOf(rack.level)]=z
 levels.sort((a,b)=>a-b);rack.level=z;refreshRack()
}
$('zonesSelect').onclick=e=>{
 if(!e.target.dataset.zone)return
 rack.zone=+e.target.dataset.zone;rack.level=rack.levels[activeKey()][0];refreshRack(true)
}
$('levelSelect').onchange=e=>{rack.level=+e.target.value;refreshRack()}
$('more').onclick=()=>{
 const i=rack.zone,levels=rack.levels[activeKey()]
 const gap=z=>Math.min(...[48,1151,1199,2320,...combined(i)].map(h=>Math.abs(z-h)))
 rack.level=choices(i).sort((a,b)=>gap(b)-gap(a))[0]
 levels.push(rack.level);levels.sort((a,b)=>a-b);refreshRack()
}
$('less').onclick=()=>{
 const levels=rack.levels[activeKey()]
 levels.splice(levels.indexOf(rack.level),1);rack.level=levels[0];refreshRack()
}

const switchRods=shaftControls($,()=>{rack.revision++;draw()})
$('modeSwitch').onclick=()=>$(rack.zone===5?'hair':'hats').click()
$('hatDoor').onclick=()=> $('door'+storage.door).click()
$('hatBack').onclick=()=> $('iso').click()
$('decalToggle').onclick=()=>{
 finish.decals=finish.decals===false
 $('decalToggle').textContent=finish.decals?'隐藏门贴':'显示门贴'
 $('decalToggle').setAttribute('aria-pressed',String(finish.decals))
 style(finish.mode,true);draw()
}
let current='iso'
const views=['hair','hats','dust','flush','rack','hook','topview','iso','liftView','supports']
$('home').onclick=()=>$(current).click()
$('preview').onclick=()=>$('iso').click()
$('shelfView').onclick=()=>$('rack').click()
for(const id of views)$(id).onclick=()=>{
 if(id==='hook'&&(rack.zone===1||!rack.levels[activeKey()].length))return $('rack').click()
 current=id
 storage.solo=id==='hair'?5:id==='hats'?1:0
 if(storage.solo)switchRods(storage.solo)
 $('hatUI').hidden=!storage.solo
  const inside=['rack','hook','supports'].includes(id)
 const outside=['dust','iso','liftView','flush'].includes(id)
 rack.view=id==='rack'||id==='hook'?id:''
 finish.highlight=id==='supports'
 if(!outside){stop();t=0;for(const d of leaves)turn(d.id,0)}
 if(storage.solo){turn(storage.door,90)}
 style('yellowCorner',true)
 iso=id!=='topview'
 $('rackUI').hidden=$('inside').hidden=!inside
 $('doorUI').hidden=$('outside').hidden=!outside
 $('planUI').hidden=iso
 $('orbit').hidden=$('tools').hidden=!iso
 $('plot').hidden=iso
 for(const key of [...views,'preview','shelfView']){
  const on=key==='rack'?inside:key==='preview'?outside:key==='shelfView'?id==='rack':key===id
  $(key).classList.toggle('on',on);$(key).setAttribute('aria-pressed',String(on))
 }
 rackInfo()
 if(id==='hook'){
  const {nx,ny}=focus()
  renderOrbit.view(Math.atan2(-nx,ny)+.75,-.17)
 }else if(finish.highlight)renderOrbit.view(Math.PI+.77,.23)
 else if(storage.solo)renderOrbit.view(storage.solo===5?.24:1.29,.05)
 else if(id==='dust')renderOrbit.view(.39,1.43)
 else if(id==='flush')renderOrbit.view(.81,.98)
 else if(iso)renderOrbit.view(id==='liftView'?Math.PI/2:.77,id==='liftView'?-.102:id==='rack'?.32:.15)
 draw()
}
function updateMaterials(){
 const list=panels()
 $('sheets').innerHTML=('<table><thead><tr><th>位置</th><th>颜色</th><th>可见宽 × 高</th><th>安装方式</th></tr></thead><tbody>'+list.map(p=>'<tr><td>'+p.name+'</td><td><i style="display:inline-block;width:11px;height:11px;background:'+palette[p.tone]+';margin-right:6px"></i>'+p.tone+'</td><td>'+Math.max(p.w,p.d)+' × '+p.h+'</td><td>'+(p.door?'随门转动':'固定封板')+'</td></tr>').join('')+'</tbody></table>')
 $('faces').textContent='6 扇活动门，左端中柱两侧共 2 块红色固定封板，右端 2 块黑色固定封板。'
 $('covers').innerHTML=dustCovers.map(({name,rects})=>'<tr><td>'+name+'</td><td>'+rects.map(([, ,w,d])=>w+' × '+d).join(' ＋ ')+'</td><td>'+(rects.length>1?'一体 L 形':'矩形')+'</td></tr>').join('')
 draw()
}
function refresh(){
 setupDoors();rackInfo()
 $('envelope').textContent='固定框架 1415 × 1375 × 2350。主架 30 × 30，门框 20 × 20。'
 const cells=[
 ['① 左窄柜','250 × 400','190 × 340','无',340],
 ['② 左柜','535 × 400','475 × 316','473 × 374',475],
 ['③ 左翼','630 × 400','570 × 316','568 × 344',320],
 ['③ 右翼',(400-cut)+' × 280',(370-cut)+' × 196',(394-cut)+' × 224',370-cut],
 ['④ 右柜',(rightWidth+cut)+' × 280',(rightWidth-60+cut)+' × 196',(rightWidth-62+cut)+' × 254',rightWidth-60+cut],
 ['⑤ 右窄柜',hairOuter+' × 280',(hairOuter-60)+' × 220','无',220]]
 $('dims').innerHTML=(ends?cells:cells.slice(1,-1)).map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')
 $('leaf').textContent=366-cut
 const radius=Math.hypot(367-cut,26)
 $('sweep').textContent='开启途中左、右最大扫掠半径约 318.1、'+radius.toFixed(1)+'，向前最大伸出约 324.1、'+(radius+6).toFixed(1)+'，距墙最远约 724.1、'+(radius+286).toFixed(1)+'。'
 updateMaterials()
const rows=[['编号','安装位置','截面 mm','几何长 mm','数量','X','Y','Z','方向']],groups={}
for(const {id,name,size,len,x,y,z,w,d} of bars){
 const sec=size+'×'+size,key=sec+' / '+len
 groups[key]=(groups[key]||0)+1
 rows.push([id,name,sec,len,1,x,y,z,len===w?'X':len===d?'Y':'Z'])
}
let contents='',line=0
for(const i of ends?[1,2,3,4,5]:[2,3,4]){
 const base=bars.filter(b=>b.i===i&&!b.door)
 const x0=Math.min(...base.map(b=>b.x)),y0=Math.min(...base.map(b=>b.y))
 const w=Math.max(...base.map(b=>b.x+b.w))-x0,h=Math.max(...base.map(b=>b.y+b.d))-y0
 for(const [j,code] of ['P','B','M','T'].entries()){
  const x=260+j*520,y=290+line*590,f=Math.min(380/w,430/h)
  contents+=label(x,y-255,i+'柜 · '+['立柱','底梁','中梁','顶梁'][j],35)
  if((i===1||i===5)&&code==='M')contents+=label(x,y,'无中梁',32)
  for(const b of base.filter(b=>b.id[1]===code)){
   const u=x+(b.x-x0-w/2)*f,v=y+(b.y-y0-h/2)*f,l=b.w*f,r=b.d*f
   contents+=rect(u,v,l,r,isSupport(b)?'#e85c20':'#8dbbb7','#477b7a')
   const vert=r>l
   const tx=u+l/2+(code==='P'&&!['1P5','1P6','5P5','5P6'].includes(b.id)?(u<x?-55:55):0)
   const ty=v+r/2
   contents+='<g stroke="white" stroke-width="6" paint-order="stroke">'+label(tx,ty,b.id,23,ink,vert?-90:0)+'</g>'
  }
 }
 line++
}
for(const side of [1,2]){
 const x=side===1?560:1520,y=line*590+90
 contents+=label(x,y-38,side===1?'③ 左门':'③ 右门',36)
 for(const b of bars.filter(b=>b.door===side)){
  const u=side===1?b.x-817:768-cut-b.y-b.d,l=side===1?b.w:b.d
  contents+=rect(x-198+u,y+(2317-b.z-b.h)*.34,l,b.h*.34,green)
  contents+=label(x-198+u+l/2+(l===20?(u?70:-70):0),y+(2317-b.z-b.h/2)*.34+(l===20?0:b.z<100?36:-36),b.id,32)
 }
}
for(const [j,d] of leaves.entries()){
 const x=520+1040*(j%2),y=line*590+1040+Math.floor(j/2)*940
 contents+=label(x,y-42,d.title+' · '+(d.sign<0?'右铰':'左铰'),35)
 for(const b of bars.filter(b=>b.door===d.id)){
  const u=d.sign<0?d.width-b.u-b.l:b.u
  const a=x-d.width/2+u,v=y+(2317-b.z-b.h)*.34
  contents+=rect(a,v,b.l,b.h*.34,'#4179af')
  contents+=label(a+b.l/2+(b.l===20?(u?74:-74):0),v+b.h*.17+(b.l===20?0:b.z<100?36:-36),b.id,32)
 }
}
const map=svg('0 0 2080 '+(line*590+950+940*Math.ceil(leaves.length/2)),contents)
$('map').innerHTML=map
$('count').textContent=bars.length+' 根'
$('groups').textContent='截面 / 几何长 × 数量　'+Object.entries(groups).map(([k,n])=>k+' × '+n).join('　')
$('list').innerHTML=rows.map((r,i)=>'<tr>'+r.map(c=>i?'<td>'+c+'</td>':'<th>'+c+'</th>').join('')+'</tr>').join('')
function save(name,data){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:name.endsWith('svg')?'image/svg+xml':'text/csv'}));a.download="齐平内嵌-1415x1375-"+name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('planfile').onclick=()=>save('转角俯视.svg',plan())
$('mapfile').onclick=()=>save('型材编号.svg',map)
$('csv').onclick=()=>save('转角型材.csv','\ufeff'+rows.map(r=>r.join(',')).join('\r\n'))
}
refresh()
if(parent!==window)new ResizeObserver(()=>parent.postMessage({type:'zhuji-design-size',height:document.body.offsetHeight+10},location.origin)).observe(document.body)

const initialView=location.hash.slice(1)
if(initialView==='garden'){
 $('iso').click();renderOrbit.view(1.25,.04)
}else if(initialView==='shafts'){
 storage.loaded=false
 $('filled').textContent='查看挂放效果'
 $('hats').click()
 renderOrbit.view(.99,.28)
}else if(initialView==='chair'){
 rack.zone=2;rack.level=rack.levels[2][0]
 $('iso').click();turn(3,90);renderOrbit.view(.22,.09);draw()
}else if(initialView==='mixed'){
 rack.zone=3;rack.level=rack.levels[3][1]??rack.levels[3][0]
 $('rack').click()
 renderOrbit.view(.33,.13)
}else if(initialView==='through'){
 rack.zone=2
 rack.level=rack.levels[2].find(h=>h>=1500)??rack.levels[2][0]
 $('rack').click()
 renderOrbit.view(.77,.59)
}else if(initialView==='daily'){
 rack.zone=2
 rack.level=rack.levels[2][0]
 $('rack').click()
}else $(views.includes(initialView)?initialView:'flush').click()
