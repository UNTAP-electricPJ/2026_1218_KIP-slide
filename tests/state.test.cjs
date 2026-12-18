const assert=require('node:assert/strict');
const State=require('../_src/presentation-state.js');
(async()=>{
 let release;const s=new State([2,1,3],()=>new Promise(r=>release=r));
 let p=s.go(0);assert.equal(s.busy,true);assert.equal(s.next(),false);release();await p;
 p=s.next();assert.equal(s.step,1);assert.equal(s.previous(),false);release();await p;
 p=s.previous();assert.equal(s.step,0);release();await p;
 assert.equal(s.previous(),false);assert.equal(s.go(-1),false);assert.equal(s.go(3),false);assert.equal(s.go(NaN),false);
 p=s.go(1);release();await p;p=s.previous();assert.equal(s.index,0);assert.equal(s.step,2);release();await p;
 p=s.next();assert.equal(s.index,1);assert.equal(s.step,0);release();await p;
 p=s.go(2);const old=release;let q=s.go(0);old();await p;assert.equal(s.busy,true);release();await q;assert.equal(s.busy,false);
 p=s.replay();assert.equal(s.step,0);release();await p;
 const failing=new State([1],()=>{throw Error('render failed')});assert.throws(()=>failing.go(0));assert.equal(failing.busy,false);
 console.log('PASS navigation boundaries, reverse steps, input lock, jump cancellation, replay');
})().catch(e=>{console.error(e);process.exitCode=1});
