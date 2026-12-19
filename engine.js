(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.GuessEngine=factory();})(globalThis,function(){
'use strict';
const levels=Object.freeze({easy:Object.freeze([50,10]),medium:Object.freeze([100,7]),hard:Object.freeze([500,9]),expert:Object.freeze([1000,10])});
function randomTarget(max,rng=Math.random){return 1+Math.floor(rng()*max);}
function classify(n,target){return n===target?'Correct':n<target?'Too low ↑':'Too high ↓';}
function validGuess(n,low,high,seen){return Number.isInteger(n)&&n>=low&&n<=high&&!seen.has(n);}
function score(left){return left*100+100;}
return Object.freeze({levels,randomTarget,classify,validGuess,score});
});
