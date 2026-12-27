'use strict';
const W=20,H=22,S=30;
const types=[['Scheletro / corridoio','#858585'],['Motore','#2468df'],['Cargo','#e8c82c'],['Scudo','#000000'],['Gomma',null]];
function createModel(){
 let grid=Array(W*H).fill(-1),history=[];
 return {get grid(){return grid.slice()},get canUndo(){return history.length>0},save(){history.push(grid.slice());if(history.length>80)history.shift()},place(i,t){if(Number.isInteger(i)&&i>=0&&i<grid.length&&Number.isInteger(t)&&t>=-1&&t<=3)grid[i]=t},clear(){grid.fill(-1)},undo(){if(history.length)grid=history.pop()},counts(){return [0,1,2,3].map(t=>grid.filter(v=>v===t).length)}};
}
function line(a,b){const ax=a%W,ay=Math.floor(a/W),bx=b%W,by=Math.floor(b/W),n=Math.max(Math.abs(bx-ax),Math.abs(by-ay));return Array.from({length:n+1},(_,s)=>Math.round(ay+(by-ay)*(n?s/n:0))*W+Math.round(ax+(bx-ax)*(n?s/n:0)));}
if(typeof module!=='undefined')module.exports={createModel,line,W,H};
if(typeof document!=='undefined'){
const model=createModel(),canvas=document.getElementById('board'),ctx=canvas.getContext('2d'),tools=document.getElementById('tools');
let selected=0,pointer=null,last=-1;
types.forEach(([name,color],i)=>{const b=document.createElement('button'),sw=document.createElement('span');sw.className='swatch';sw.style.background=color||'transparent';if(i===4)sw.textContent='×';b.append(sw,document.createTextNode(name));b.onclick=()=>{selected=i;select()};tools.append(b)});
function select(){[...tools.children].forEach((b,i)=>b.classList.toggle('active',i===selected));document.getElementById('selection').textContent='Selezionato: '+types[selected][0]}
function render(){ctx.fillStyle='#0c1015';ctx.fillRect(0,0,600,660);model.grid.forEach((t,i)=>{if(t<0)return;const x=i%W*S,y=Math.floor(i/W)*S;ctx.fillStyle=types[t][1];ctx.fillRect(x+1,y+1,S-2,S-2);if(t===3){ctx.strokeStyle='#858585';ctx.strokeRect(x+2,y+2,S-4,S-4)}});ctx.strokeStyle='#28313c';ctx.beginPath();for(let x=0;x<=W;x++){ctx.moveTo(x*S+.5,0);ctx.lineTo(x*S+.5,660)}for(let y=0;y<=H;y++){ctx.moveTo(0,y*S+.5);ctx.lineTo(600,y*S+.5)}ctx.stroke();const counts=model.counts();document.getElementById('stats').textContent=counts.map((n,i)=>types[i][0]+': '+n).join(' | ')+' | Totale: '+counts.reduce((a,b)=>a+b,0);document.getElementById('undo').disabled=!model.canUndo}
function cell(e){const r=canvas.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*W),y=Math.floor((e.clientY-r.top)/r.height*H);return x>=0&&x<W&&y>=0&&y<H?y*W+x:-1}
function place(i){model.place(i,selected===4?-1:selected)}
canvas.addEventListener('pointerdown',e=>{if(pointer!==null||e.button!==0)return;e.preventDefault();model.save();pointer=e.pointerId;canvas.setPointerCapture(pointer);last=cell(e);place(last);render()});
canvas.addEventListener('pointermove',e=>{if(pointer!==e.pointerId)return;const i=cell(e);if(i<0){last=-1;return}if(last>=0)line(last,i).forEach(place);else place(i);last=i;render()});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>canvas.addEventListener(ev,e=>{if(pointer===e.pointerId){pointer=null;last=-1}}));
document.getElementById('undo').onclick=()=>{model.undo();render()};
document.getElementById('clear').onclick=()=>{model.save();model.clear();render()};
document.getElementById('example').onclick=()=>{model.save();model.clear();const put=(x,y,t)=>model.place(y*W+x,t);for(let y=4;y<=16;y++){const half=y<7?y-3:y>13?3:5;for(let x=10-half;x<=10+half;x++)put(x,y,0)}for(let y=8;y<=12;y++)for(const x of [4,5,15,16])put(x,y,0);for(let y=9;y<=11;y++)for(const x of [6,7,8,12,13,14])put(x,y,2);for(const x of [7,8,12,13])for(let y=15;y<=17;y++)put(x,y,1);for(const x of [7,8,9,10,11,12,13])put(x,7,3);for(const x of [4,16])for(let y=9;y<=11;y++)put(x,y,3);render()};
select();render();
}