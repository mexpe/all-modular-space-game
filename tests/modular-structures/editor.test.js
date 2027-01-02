const test=require('node:test'),assert=require('node:assert/strict');
const {createModel,line,W,H}=require('../../frontend/prototypes/modular-structures/editor.js');
test('empty grid',()=>{const m=createModel();assert.equal(m.grid.length,W*H);assert.deepEqual(m.counts(),[0,0,0,0])});
test('place replace erase',()=>{const m=createModel();m.place(0,0);m.place(0,2);assert.deepEqual(m.counts(),[0,0,1,0]);m.place(0,-1);assert.equal(m.grid[0],-1)});
test('undo gesture and clear',()=>{const m=createModel();m.save();m.place(0,1);m.place(1,3);m.save();m.clear();m.undo();assert.deepEqual(m.counts(),[0,1,0,1]);m.undo();assert.deepEqual(m.counts(),[0,0,0,0])});
test('invalid inputs ignored',()=>{const m=createModel();m.place(-1,0);m.place(W*H,1);m.place(0,9);m.place(0.5,2);assert.deepEqual(m.counts(),[0,0,0,0])});
test('drag interpolation',()=>{assert.deepEqual(line(0,3),[0,1,2,3]);assert.deepEqual(line(0,42),[0,21,42]);assert.deepEqual(line(5,5),[5])});
