'use strict';
const W=20,H=22;
const colors={s:'#858585',m:'#2468df',c:'#e8c82c',a:'#080808',p:'#299c67'};
const cells=b=>Array.from({length:b.n*b.n},(_,i)=>(b.y+Math.floor(i/b.n))*W+b.x+i%b.n);
function analyze(blocks){
 const map=new Map(); blocks.forEach(b=>cells(b).forEach(i=>map.set(i,b)));
 const adjacent=(a,b)=>a===b||a.t==='s'||b.t==='s'||(a.t==='p'&&b.t==='a')||(a.t==='a'&&b.t==='p')||a.t===b.t&&['a','m','c'].includes(a.t);
 const neighbors=i=>[i%W?i-1:-1,i%W<W-1?i+1:-1,i-W,i+W];
 const pilot=blocks.find(b=>b.t==='p'&&!b.disabled), linked=new Set(), queue=pilot?[pilot]:[];
 if(pilot)linked.add(pilot);
 while(queue.length){const a=queue.shift();for(const i of cells(a))for(const j of neighbors(i)){const b=map.get(j);if(b&&!linked.has(b)&&adjacent(a,b)){linked.add(b);queue.push(b)}}}
 if(pilot&&linked.size===1){const b=map.get((pilot.y+1)*W+pilot.x);if(b&&b.n===1&&['m','c'].includes(b.t))linked.add(b)}
 const load=[...linked].reduce((s,b)=>s+b.n*b.n,0),active=new Set();
 for(const b of linked){if(b.t!=='m')continue;let y=b.y+1;while(y<H){const q=map.get(y*W+b.x);if(!q||q.t!=='m'||!linked.has(q))break;y++}
 let clear=true;for(;y<H;y++)if(map.has(y*W+b.x)){clear=false;break}if(clear)active.add(b)}
 const power=active.size*9, solo=pilot&&linked.size===1, pair=pilot&&linked.size===2&&[...linked].every(b=>b.t==='p'||b.t==='m'||b.t==='c'||b.t==='a');
 const speed=solo?1:pair&&power===0&&[...linked].some(b=>b.t==='c'||b.t==='a')?1:load&&power>=load?power/load:0;
 return {linked,active,load,power,speed};
}
const ISO_X=600/(W+H+2),ISO_Y=ISO_X/2,ISO_Z=9;
let viewTurn=0;
function rotateView(x,y,turn=viewTurn){switch((turn%4+4)%4){case 1:return {x:-y,y:x};case 2:return {x:-x,y:-y};case 3:return {x:y,y:-x};default:return {x,y}}}
const project=(x,y,z=0)=>{const q=rotateView(x-W/2,y-H/2);return {x:300+(q.x-q.y)*ISO_X,y:330+(q.x+q.y)*ISO_Y-z}};
const unproject=(x,y,z=0)=>{const u=(x-300)/ISO_X,v=(y-330+z)/ISO_Y,q=rotateView((u+v)/2,(v-u)/2,-viewTurn);return {x:q.x+W/2,y:q.y+H/2}};
function faces(b){const {x,y,n}=b;const corners=[[x,y],[x+n,y],[x+n,y+n],[x,y+n]];const ordered=Array.from({length:4},(_,i)=>corners[(i-viewTurn+4)%4]);const top=ordered.map(([a,c])=>project(a,c,ISO_Z)),bottom=ordered.map(([a,c])=>project(a,c));return [[top[1],top[2],bottom[2],bottom[1]],[top[3],top[2],bottom[2],bottom[3]],top]}
function viewBounds(b){const p=rotateView(b.x+b.n/2-W/2,b.y+b.n/2-H/2),k=b.n/2;return {l:p.x-k,r:p.x+k,t:p.y-k,b:p.y+k}}
function behind(a,b){const p=viewBounds(a),q=viewBounds(b);return p.r<=q.l+1e-8||p.b<=q.t+1e-8}
function drawOrder(blocks){const pending=[...blocks],out=[];while(pending.length){let i=pending.findIndex(a=>!pending.some(b=>a!==b&&behind(b,a)&&!behind(a,b)));if(i<0)i=0;out.push(pending.splice(i,1)[0])}return out}
function inside(p,poly){let sign=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],c=(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);if(Math.abs(c)<1e-8)continue;if(sign&&Math.sign(c)!==sign)return false;sign=Math.sign(c)}return true}
function pick(blocks,p){for(const b of drawOrder(blocks).reverse()){const fs=faces(b);if(fs.some(f=>inside(p,f))){const q=unproject(p.x,p.y,ISO_Z);return {x:Math.max(b.x,Math.min(b.x+b.n-1,Math.floor(q.x))),y:Math.max(b.y,Math.min(b.y+b.n-1,Math.floor(q.y)))}}}const q=unproject(p.x,p.y);return {x:Math.floor(q.x),y:Math.floor(q.y)}}
if(typeof module!=='undefined')module.exports={analyze,cells,W,H,project,unproject,faces,pick};
if(typeof document!=='undefined'){
let blocks=[],history=[],tool='s',n=1,selected=null;
const el=id=>document.getElementById(id),canvas=el('board'),ctx=canvas.getContext('2d');
const save=()=>{history.push(JSON.stringify(blocks));if(history.length>80)history.shift()};
let zoom=1,panX=0,panY=0;
const pointers=new Map();let gesture=null,dragged=false,down=null;
function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*660/r.height}}
function zoomAt(z,p){z=Math.max(1,Math.min(5,z));panX=p.x-(p.x-panX)*z/zoom;panY=p.y-(p.y-panY)*z/zoom;zoom=z;render();el('zoomLevel').textContent=Math.round(zoom*100)+'%'}
function pair(){const [a,b]=[...pointers.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}}
function turnCamera(delta){const anchor=unproject((300-panX)/zoom,(330-panY)/zoom);viewTurn=(viewTurn+delta+4)%4;const p=project(anchor.x,anchor.y);panX=300-p.x*zoom;panY=330-p.y*zoom;el('viewAngle').textContent=(viewTurn*90)+'°';render()}
el('turnLeft').onclick=()=>turnCamera(-1);
el('turnRight').onclick=()=>turnCamera(1);
el('zoomIn').onclick=()=>zoomAt(zoom*1.35,{x:300,y:330});
el('zoomOut').onclick=()=>zoomAt(zoom/1.35,{x:300,y:330});
el('zoomReset').onclick=()=>{zoom=1;panX=panY=0;render();el('zoomLevel').textContent='100%'};
canvas.addEventListener('wheel',e=>{e.preventDefault();zoomAt(zoom*Math.exp(-e.deltaY*.002),point(e))},{passive:false});
canvas.addEventListener('pointerdown',e=>{e.preventDefault();canvas.setPointerCapture(e.pointerId);const p=point(e);pointers.set(e.pointerId,p);if(pointers.size===1){down=p;dragged=false;gesture=null}else{dragged=true;gesture=pair()}});
canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId),p=point(e);pointers.set(e.pointerId,p);if(pointers.size>=2){const g=pair();if(gesture&&gesture.d>0){panX+=g.x-gesture.x;panY+=g.y-gesture.y;zoomAt(zoom*g.d/gesture.d,g)}gesture=g;dragged=true}else if(down){if(Math.hypot(p.x-down.x,p.y-down.y)>7)dragged=true;if(dragged){panX+=p.x-old.x;panY+=p.y-old.y;render()}}});
canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);dragged=true;gesture=null;down=null});
function polygon(points,fill,stroke,width=1){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width/zoom;ctx.lineJoin='round';ctx.stroke()}}
function render(){const a=analyze(blocks);ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0c1015';ctx.fillRect(0,0,600,660);ctx.setTransform(zoom,0,0,zoom,panX,panY);ctx.strokeStyle='#28313c';ctx.lineWidth=1/zoom;
for(let x=0;x<=W;x++){const p=project(x,0),q=project(x,H);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}
for(let y=0;y<=H;y++){const p=project(0,y),q=project(W,y);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}
for(const b of drawOrder(blocks)){const fs=faces(b),stroke=b===selected?'#80e5ff':a.linked.has(b)?'#89939e':'#ff9b55';for(let i=0;i<3;i++){polygon(fs[i],colors[b.t],stroke,i===2&&!a.linked.has(b)?2:1);if(i<2)polygon(fs[i],i===0?'#0005':'#0008',null)}const p=project(b.x+b.n/2,b.y+b.n/2,ISO_Z);ctx.fillStyle=b.t==='c'?'#222':'white';ctx.font='11px system-ui';ctx.textAlign='center';ctx.fillText(b.disabled?'X':b.t==='m'?(a.active.has(b)?'9':'0'):b.t==='c'?b.n+'×'+b.n:b.t==='p'?'▲':'',p.x,p.y+3)}
 el('stats').textContent='Carico: '+a.load+' | Potenza: '+a.power+' | Velocità: '+Math.round(a.speed*100)+'% | Componenti scollegati: '+(blocks.length-a.linked.size);el('undo').disabled=!history.length;
}
function act(x,y){const b=blocks.find(b=>x>=b.x&&x<b.x+b.n&&y>=b.y&&y<b.y+b.n);
 if(tool==='hit'||tool==='erase'||tool==='detach'){if(!b)return;save();if(tool==='hit'&&b.t==='p')b.disabled=true;else if(tool==='detach'){selected=b;el('notice').textContent='Componente selezionato: tocca una posizione libera per spostarlo';history.pop();render();return}else blocks=blocks.filter(q=>q!==b);render();return}
 const size=tool==='c'?n:1;if(b||x+size>W||y+size>H||tool==='p'&&blocks.some(q=>q.t==='p'))return;const q={t:tool,x,y,n:size};if(blocks.some(b=>cells(b).some(i=>cells(q).includes(i))))return;save();blocks.push(q);render();
}
canvas.addEventListener('pointerup',e=>{if(!pointers.has(e.pointerId))return;const raw=point(e);pointers.delete(e.pointerId);gesture=null;if(dragged||pointers.size){down=null;return}down=null;const p={x:(raw.x-panX)/zoom,y:(raw.y-panY)/zoom},{x,y}=selected?(()=>{const q=unproject(p.x,p.y);return {x:Math.floor(q.x),y:Math.floor(q.y)}})():pick(blocks,p);if(x<0||y<0||x>=W||y>=H)return;if(selected){const q={...selected,x,y};if(x+q.n>W||y+q.n>H||blocks.some(b=>b!==selected&&cells(b).some(i=>cells(q).includes(i))))return;save();Object.assign(selected,{x,y});selected=null;el('notice').textContent='';render();return}act(x,y)});
for(const b of document.querySelectorAll('[data-tool]'))b.onclick=()=>{tool=b.dataset.tool;selected=null;el('notice').textContent='';document.querySelectorAll('[data-tool]').forEach(q=>q.classList.toggle('active',q===b))};
el('size').onchange=e=>n=Number(e.target.value);el('undo').onclick=()=>{if(history.length)blocks=JSON.parse(history.pop());selected=null;render()};el('clear').onclick=()=>{save();blocks=[];selected=null;render()};
el('example').onclick=()=>{save();blocks=[];selected=null;const put=(t,x,y,n=1)=>blocks.push({t,x,y,n});put('p',10,5);for(let y=6;y<=10;y++)put('s',10,y);put('c',7,7,3);put('c',11,7,3);for(let x=9;x<=11;x++){put('s',x,11);for(let y=12;y<=14;y++)put('m',x,y)}render()};render();
}
