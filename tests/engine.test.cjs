const test=require('node:test');const assert=require('node:assert/strict');const e=require('../engine.js');
test('four difficulty levels',()=>assert.equal(Object.keys(e.levels).length,4));
test('random target inclusive bounds',()=>{assert.equal(e.randomTarget(100,()=>0),1);assert.equal(e.randomTarget(100,()=>0.999999),100);});
test('correct, lower and higher hints',()=>{assert.equal(e.classify(5,5),'Correct');assert.equal(e.classify(4,5),'Too low ↑');assert.equal(e.classify(6,5),'Too high ↓');});
test('reject duplicate, decimal and out of range',()=>{const seen=new Set([4]);for(const n of [4,2.5,0,11,NaN])assert.equal(e.validGuess(n,1,10,seen),false);assert.equal(e.validGuess(5,1,10,seen),true);});
test('score rewards unused attempts',()=>{assert.equal(e.score(0),100);assert.equal(e.score(6),700);});

test('daily target is deterministic and within bounds',()=>{for(let i=1;i<=31;i++){const day='2026-12-'+String(i).padStart(2,'0');const n=e.dailyTarget(day);assert.equal(n,e.dailyTarget(day));assert.ok(Number.isInteger(n)&&n>=1&&n<=100);}});
