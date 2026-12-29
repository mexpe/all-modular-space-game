const test=require('node:test'),assert=require('node:assert/strict');
const {project,unproject,pick,analyze,W,H}=require('../../frontend/prototypes/modular-structures/editor-v02.js');
test('projection round trip for every cell',()=>{for(let x=0;x<W;x++)for(let y=0;y<H;y++){const p=project(x+.5,y+.5);const q=unproject(p.x,p.y);assert.ok(Math.abs(q.x-x-.5)<1e-8);assert.ok(Math.abs(q.y-y-.5)<1e-8);assert.deepEqual(pick([],p),{x,y})}});
test('multicell cargo top face picking',()=>{const b={x:5,y:7,n:3,t:'c'};for(let x=5;x<8;x++)for(let y=7;y<10;y++)assert.deepEqual(pick([b],project(x+.5,y+.5,9)),{x,y})});
test('existing propulsion model',()=>{const p={x:5,y:5,n:1,t:'p'},m={x:5,y:6,n:1,t:'m'};const a=analyze([p,m]);assert.equal(a.power,9);assert.equal(a.load,2);assert.equal(a.speed,4.5)});
