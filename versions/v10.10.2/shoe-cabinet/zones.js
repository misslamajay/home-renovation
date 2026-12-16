import {orbit} from './zones-orbit.js'
import {bars,corners,move,layout,cut,boards,ends,leaves,turn,panels,finish,style,palette,colorKey,order} from './zones-model.js'
const $=id=>document.getElementById(id),ink='#284b54',green='#08796e',orange='#c0672e'
const svg=(box,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" font-family="system-ui,sans-serif" text-anchor="middle" fill="${ink}">${s}</svg>`
const label=(x,y,s,n=44,color=ink,rot=0)=>`<text transform="translate(${x} ${y}) rotate(${rot})" font-size="${n}" fill="${color}" dy=".34em">${s}</text>`
const poly=(p,c,b=ink,w=3)=>`<polygon points="${p.join(' ')}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`
const rect=(x,y,w,d,c,b='none')=>poly(corners({x,y,w,d},0),c,b)
const dim=(x,y,l,v=false)=>`<g transform="translate(${x} ${y}) rotate(${v?90:0})"><path d="M0 -20v40M0 0h${l}M${l} -20v40" stroke="#62828c" stroke-width="3"/>${label(l/2,-46,l,52)}</g>`
let t=0,iso=true
function plan(){
 let s='<defs><pattern id="h" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32L32 0" stroke="#c9d3d1" stroke-width="5"/></pattern></defs>'
 for(const [x,y,w,h,n,color] of [[0,0,200,400,1,'#f3e6d0'],[200,0,535,400,2,'#dcefe9'],[735,0,680,400,3,'#d5e7f0'],[1135,400,280,400-cut,3,'#d5e7f0'],[1135,800-cut,280,375+cut,4,'#dcefe9'],[1135,1175,280,200,5,'#f3e6d0']]){
  const empty=!ends&&(n===1||n===5)
  s+=rect(x,y,w,h,empty?'url(#h)':color,'#839fa9')
  const cx=x+w/2,cy=y+h/2
  s+=label(cx,cy-34,empty?'预留':['','①','② 左柜',y?'③ 右门':'③ 转角柜','④ 右柜','⑤'][n],52)
  s+=label(cx,cy+40,n===3&&!y?'400 + 280':n>3||y?h:w,48)
 }
 s+=dim(0,-76,1415)+dim(1485,0,1375,true)+dim(-415,0,400,true)+dim(1135,1680,280)
 for(const b of bars.filter(b=>b.id.includes('P')))s+=poly(corners(b,0),ink)
 for(const b of boards.filter(b=>b.vertical&&b.z===30))s+=poly(corners(b,0),'#68848b')
 for(const b of panels().filter(p=>!p.door))s+=poly(corners(b,0),palette[b.tone])
 for(const side of [1,2]){
 const c=finish.mode==='bare'?(side===1?green:orange):palette[colorKey(side)],p=side===1?[736,406]:[1129,799-cut],end=side===1?[1133,400]:[1135,402]
 const pts=Array.from({length:181},(_,i)=>move(...end,side,i+(side-1)*180))
 s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-dasharray="16 12" stroke-width="5"/>`
 s+=poly(corners(side===1?{x:737,y:380,w:396,d:20,door:1}:{x:1135,y:402,w:20,d:396-cut,door:2},t),c,c,6)+`<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="${c}" stroke="white" stroke-width="5"/>`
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
 return svg('-510 -180 2100 1920',s)
}
function perspective(t,c,s,u,v,r,dx,dy,w,h){
 const faces=[]
 const project=([x,y,z])=>[w/2+dx+r*((x-707.5)*c+(y-687.5)*s),h/2+dy+r*(((y-687.5)*c-(x-707.5)*s)*v-(z-1175)*u)]
 for(const b of [...bars,...boards,...panels()]){
 const a=corners(b,t),pts=[...a.map(p=>[...p,b.z]),...a.map(p=>[...p,b.z+b.h])]
 const colors=b.tone?Array(3).fill(palette[b.tone]):finish.mode!=='bare'?['#a0a3a3','#c4c7c6','#eeeeea']:b.door>2?['#225d84','#437da7','#699ec3']:b.door===1?['#0c7166','#279789','#65b7ad']:b.door?['#ad5225','#d47b41','#f4b581']:['#82969d','#abbfc4','#d7e3e5']
 ;[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]].forEach((ids,i)=>{
 const ps=ids.map(j=>pts[j]),depth=ps.reduce((sum,[x,y,z])=>sum+(y*c-x*s)*u+z*v,0)/4
 faces.push([depth,poly(ps.map(project),colors[i===4?2:i%2],b.door?'#455958':'#657e85',.6)])
 })
 }
 return svg('0 0 '+w+' '+h,faces.sort((a,b)=>a[0]-b[0]).map(f=>f[1]).join(''))
}
const renderOrbit=orbit($('orbit'),perspective)
function draw(){
 if(iso)renderOrbit(t)
 else $('plot').innerHTML=plan()
 $('angles').textContent='左 '+Math.min(t,180)+'° · 右 '+Math.max(0,t-180)+'°'
 $('angle').value=t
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
 stop()
 for(const d of leaves)if([3,5].includes(d.id))turn(d.id,0)
 t=+e.target.value;draw()
}
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>animate(+b.dataset.v))
$('resetDoors').onclick=()=>animate(0,{3:0,4:0,5:0,6:0})
function setupDoors(){
 $('single').innerHTML=leaves.map(d=>'<div class="row"><button class="look" id="view'+d.id+'">图 '+(d.id-2)+' · '+d.title+'</button><span>'+ (d.id===3||d.id===6?'左 → 右':'右 → 左')+'</span><button id="door'+d.id+'">开门</button></div>').join('')
 for(const d of leaves){
  $('door'+d.id).onclick=()=>animate([3,5].includes(d.id)?0:t,{[d.id]:d.angle?0:90})
  $('view'+d.id).onclick=()=>{$('iso').click();renderOrbit.view([.17,1.82,1.38,-.22][d.id-3])}
 }
 $('extra').textContent=leaves.map(d=>d.title+'门宽 '+d.width+'，90° 净开口 '+(d.width-23)+'，向外最大伸出约 '+(6+Math.hypot(d.width+1,26)).toFixed(1)).join('。')+'。'
}
$('home').onclick=()=>$('liftView').click()
for(const id of ['topview','iso','liftView'])$(id).onclick=()=>{
 iso=id!=='topview'
 for(const key of ['topview','iso','liftView'])$(key).classList.toggle('on',key===id)
 if(iso)renderOrbit.view(id==='liftView'?Math.PI/2:.77,id==='liftView'?-.102:.15)
 $('orbit').hidden=$('tools').hidden=!iso
 $('plot').hidden=iso
 $('hint').textContent=iso?'拖动旋转 · 滚轮缩放 · Shift 拖动平移':'斜纹为预留空位 · 虚线为门端轨迹 · 单位 mm';draw()
}
function updateMaterials(){
 const bare=finish.mode==='bare'
 document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===finish.mode))
 $('art').disabled=bare
 const list=panels()
 $('swatches').innerHTML=list.filter(p=>p.door).map(p=>'<span style="background:'+palette[p.tone]+';color:'+(p.tone==='黄'?'#382b06':'white')+'">'+['','③左','③右','②','①','④','⑤'][p.id]+'</span>').join('')
 const visible=(ends?[4,2,5,6]:[2,5]).map(colorKey)
 $('paletteNote').textContent=bare?'隐藏全部亚克力，查看门框和层板。':'电梯视角 · '+visible.join(' → ')+(finish.mode==='yellowCorner'?'。③ 转角双门和④右柜均为黄色。':ends&&finish.mode!=='photo'?'。黑色只用在最右侧窄柜。':'。')
 $('sheets').innerHTML=bare?'当前仅显示框架。':('<table><thead><tr><th>位置</th><th>颜色</th><th>可见宽 × 高</th><th>安装方式</th></tr></thead><tbody>'+list.map(p=>'<tr><td>'+p.name+'</td><td><i style="display:inline-block;width:11px;height:11px;background:'+palette[p.tone]+';margin-right:6px"></i>'+p.tone+'</td><td>'+Math.max(p.w,p.d)+' × '+p.h+'</td><td>'+(p.door?'随门转动':'固定封板')+'</td></tr>').join('')+'</tbody></table>')
 $('faces').textContent=bare?'':ends?'6 块活动门板，另有 4 块固定封板。①⑤ 从外端开门，朝过道的窄面用同色板分上下两段封闭，板面与框架齐平。':'两端留空时保留 4 块活动门板。'
 draw()
}
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{style(b.dataset.mode,$('art').checked);updateMaterials()}
$('art').onchange=()=>{style(finish.mode,$('art').checked);updateMaterials()}
function refresh(delta,full=ends){
 stop();layout(delta,full);setupDoors()
 $('five').classList.toggle('on',ends)
 $('three').classList.toggle('on',!ends)
 $('zones').textContent=ends?'①⑤ 各 200 宽，② 左柜 535，④ 右柜 '+(375+cut)+'。② 左柜、③ L 形转角柜、④ 右柜各自成框。':'①⑤ 各空出 200。②③④ 各自成框，③ 内角连通。'
 $('envelope').textContent='沿墙 1415 × 1375，固定框架总外廓 '+(ends?'1415 × 1375':'1215 × 1175')+' × 2350。各柜均有独立顶底框、中梁、底板和一块中层板，柜间用竖板分隔。'
 const cells=[
 ['① 左窄柜','200 × 400','116 × 340','138 × 394',340],
 ['② 左柜','535 × 400','475 × 316','473 × 374',475],
 ['③ 左翼','680 × 400','620 × 310','618 × 338',370],
 ['③ 右翼',(400-cut)+' × 280',(370-cut)+' × 190',(400-cut)+' × 218',370-cut],
 ['④ 右柜',(375+cut)+' × 280',(315+cut)+' × 196',(313+cut)+' × 254',315+cut],
 ['⑤ 右窄柜','200 × 280','116 × 220','138 × 274',220]]
 $('dims').innerHTML=(ends?cells:cells.slice(1,-1)).map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')
 $('equal').classList.toggle('on',!cut)
 $('short').classList.toggle('on',!!cut)
 $('split').textContent=(375+cut)+' ＋ '+(400-cut)
 $('cost').textContent=cut?'右门缩窄 25，翻平后距④末端余 29，转角开口减小 25。':'翻平后右门沿墙越过④末端 21，位于'+(ends?'⑤柜':'预留区')+'前方。'
 $('leaf').textContent=396-cut
 const radius=Math.hypot(397-cut,26)
 $('sweep').textContent='开启途中左、右最大扫掠半径约 397.9、'+radius.toFixed(1)+'，向前最大伸出约 403.9、'+(radius+6).toFixed(1)+'，距墙最远约 803.9、'+(radius+286).toFixed(1)+'。'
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
  for(const b of base.filter(b=>b.id[1]===code)){
   const u=x+(b.x-x0-w/2)*f,v=y+(b.y-y0-h/2)*f,l=b.w*f,r=b.d*f
   contents+=rect(u,v,l,r,'#8dbbb7','#477b7a')
   const vert=r>l
   const tx=u+l/2+(code==='P'?(u<x?-55:55):0)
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
  const u=side===1?b.x-737:798-cut-b.y-b.d,l=side===1?b.w:b.d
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
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:name.endsWith('svg')?'image/svg+xml':'text/csv'}));a.download=(ends?"五柜-":"三柜-")+(cut?"右门371-":"右门396-")+name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('planfile').onclick=()=>save('转角俯视.svg',plan())
$('mapfile').onclick=()=>save('型材编号.svg',map)
$('csv').onclick=()=>save('转角型材.csv','\ufeff'+rows.map(r=>r.join(',')).join('\r\n'))
}
$('equal').onclick=()=>refresh(0)
$('short').onclick=()=>refresh(25)
$('five').onclick=()=>refresh(cut,true)
$('three').onclick=()=>refresh(cut,false)
refresh(0)
if(parent!==window)new ResizeObserver(()=>parent.postMessage({type:'zhuji-design-size',height:document.body.offsetHeight+10},location.origin)).observe(document.body)
