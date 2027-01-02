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
if(typeof module!=='undefined')module.exports={analyze,cells,W,H};
if(typeof document!=='undefined'){
let blocks=[],history=[],tool='s',n=1,selected=null;
const el=id=>document.getElementById(id),canvas=el('board'),ctx=canvas.getContext('2d');
const save=()=>{history.push(JSON.stringify(blocks));if(history.length>80)history.shift()};
function render(){const a=analyze(blocks);ctx.fillStyle='#0c1015';ctx.fillRect(0,0,600,660);ctx.strokeStyle='#28313c';for(let x=0;x<=W;x++){ctx.beginPath();ctx.moveTo(x*30,0);ctx.lineTo(x*30,660);ctx.stroke()}for(let y=0;y<=H;y++){ctx.beginPath();ctx.moveTo(0,y*30);ctx.lineTo(600,y*30);ctx.stroke()}
 for(const b of blocks){ctx.fillStyle=colors[b.t];ctx.fillRect(b.x*30+1,b.y*30+1,b.n*30-2,b.n*30-2);ctx.strokeStyle=a.linked.has(b)?'#89939e':'#ff9b55';ctx.lineWidth=a.linked.has(b)?1:3;ctx.strokeRect(b.x*30+2,b.y*30+2,b.n*30-4,b.n*30-4);ctx.fillStyle=b.t==='c'?'#222':'white';ctx.font='13px system-ui';ctx.textAlign='center';ctx.fillText(b.disabled?'X':b.t==='m'?(a.active.has(b)?'9':'0'):b.t==='c'?b.n+'×'+b.n:b.t==='p'?'▲':'',b.x*30+b.n*15,b.y*30+b.n*15+4)}
 el('stats').textContent='Carico: '+a.load+' | Potenza: '+a.power+' | Velocità: '+Math.round(a.speed*100)+'% | Componenti scollegati: '+(blocks.length-a.linked.size);el('undo').disabled=!history.length;
}
function act(x,y){const b=blocks.find(b=>x>=b.x&&x<b.x+b.n&&y>=b.y&&y<b.y+b.n);
 if(tool==='hit'||tool==='erase'||tool==='detach'){if(!b)return;save();if(tool==='hit'&&b.t==='p')b.disabled=true;else if(tool==='detach'){selected=b;el('notice').textContent='Componente selezionato: tocca una posizione libera per spostarlo';history.pop();return}else blocks=blocks.filter(q=>q!==b);render();return}
 const size=tool==='c'?n:1;if(b||x+size>W||y+size>H||tool==='p'&&blocks.some(q=>q.t==='p'))return;const q={t:tool,x,y,n:size};if(blocks.some(b=>cells(b).some(i=>cells(q).includes(i))))return;save();blocks.push(q);render();
}
canvas.addEventListener('pointerdown',e=>{e.preventDefault();const r=canvas.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*W),y=Math.floor((e.clientY-r.top)/r.height*H);if(x<0||y<0||x>=W||y>=H)return;if(selected){const q={...selected,x,y};if(x+q.n>W||y+q.n>H||blocks.some(b=>b!==selected&&cells(b).some(i=>cells(q).includes(i))))return;save();Object.assign(selected,{x,y});selected=null;el('notice').textContent='';render();return}act(x,y)});
for(const b of document.querySelectorAll('[data-tool]'))b.onclick=()=>{tool=b.dataset.tool;selected=null;el('notice').textContent='';document.querySelectorAll('[data-tool]').forEach(q=>q.classList.toggle('active',q===b))};
el('size').onchange=e=>n=Number(e.target.value);el('undo').onclick=()=>{if(history.length)blocks=JSON.parse(history.pop());selected=null;render()};el('clear').onclick=()=>{save();blocks=[];selected=null;render()};
el('example').onclick=()=>{save();blocks=[];selected=null;const put=(t,x,y,n=1)=>blocks.push({t,x,y,n});put('p',10,5);for(let y=6;y<=10;y++)put('s',10,y);put('c',7,7,3);put('c',11,7,3);for(let x=9;x<=11;x++){put('s',x,11);for(let y=12;y<=14;y++)put('m',x,y)}render()};render();
}
