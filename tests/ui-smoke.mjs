import assert from 'node:assert/strict';
const frames=[];
let exitLabel;
const ctx=new Proxy({}, {get(target,key){if(key==='fillText')return text=>{exitLabel=text};return target[key]??(()=>{})},set(target,key,value){target[key]=value;return true}});
class FakeNode{
 constructor(){this.children=[];this.textContent='';this._html='';this.disabled=false;this.classList={add(){},remove(){},toggle(){}}}
 set innerHTML(v){this._html=v;this.children=[]}
 get innerHTML(){return this._html}
 append(node){this.children.push(node)}
 setAttribute(){}
 addEventListener(){}
 insertAdjacentHTML(){}
 querySelector(){return this.children.find(n=>!n.disabled)}
 focus(){}
 getContext(){return ctx}
}
const nodes=new Map();
globalThis.document={getElementById(id){if(!nodes.has(id))nodes.set(id,new FakeNode());return nodes.get(id)},querySelectorAll(){return[]},createElement(){return new FakeNode()},addEventListener(){},hidden:false};
globalThis.window={addEventListener(){}};
globalThis.Image=class{complete=true;naturalWidth=24;src=''};
globalThis.localStorage={getItem(){return JSON.stringify({unlocked:2,best:{0:50,1:60,2:70}})},setItem(){}};
globalThis.requestAnimationFrame=fn=>frames.push(fn);
await import('../dist/app.js');
const $=id=>document.getElementById(id);
assert.equal($('stage-number').textContent,'01/10');
assert.equal($('stage-title').textContent,'Врата мха');
assert.equal(($('stage-dots').innerHTML.match(/class="dot/g)||[]).length,10);
frames.shift()(performance.now());
assert.equal(exitLabel,'ВЫХОД');
$('levels').onclick();
assert.equal($('panel').children.length,11);
const options=$('panel').children.slice(1);
assert.equal(options.length,10);
assert.equal(options[3].disabled,false,'Previously completed stage 3 must unlock stage 4');
assert.equal(options[4].disabled,true);
assert.match(options[3].innerHTML,/Каменный мост/);
options[3].onclick();
assert.equal($('stage-number').textContent,'04/10');assert.equal($('stage-title').textContent,'Каменный мост');
$('help').onclick();assert.match($('panel').innerHTML,/Как играть/);
console.log('PASS: Russian UI, ten level choices, previous progress migration, stage selection, exit sign and help.');
