import assert from 'node:assert/strict';
import {stages,createState,move,breakStone,advanceTime,DIR,ROCK_DELAY_MS,ROCK_FALL_MS,ENEMY_STEP_MS} from '../dist/engine.js';
assert.equal(stages.length,10);
assert.equal(new Set(stages.map(stage=>stage.map.join(''))).size,10);
for(const stage of stages){for(const marker of ['P','k','E'])assert.equal(stage.map.join('').split(marker).length-1,1);assert(/^[#P.gdkxrb^E]+$/.test(stage.map.join('')))}
const cmds=[...Object.keys(DIR),'break','wait'];
const clone=s=>structuredClone(s);
const perform=(s,c)=>{if(c==='break')breakStone(s);else if(c!=='wait')move(s,c);advanceTime(s,200)};
const hash=s=>[s.player.x,s.player.y,s.facing,s.nextEnemyAt-s.time,Object.entries(s.rockTimers).sort().map(([id,t])=>id+':'+(t-s.time)).join(';'),s.key,s.gems,s.enemies.map(e=>e.x+','+e.y+','+e.dx).join(';'),s.map.map(row=>row.join('')).join('')].join('|');
function search(start,predicate,limit=170000){
 const nodes=[{s:clone(start),path:[]}],seen=new Set([hash(start)]);
 let head=0;
 while(head<nodes.length && nodes.length<limit){
  const n=nodes[head++]; if(predicate(n.s))return n;
  for(const c of cmds){
   const t=clone(n.s);perform(t,c);
   if(t.phase==='lost'||t.lives<start.lives)continue;
   const h=hash(t);if(seen.has(h))continue;seen.add(h);nodes.push({s:t,path:[...n.path,c]});
  }
 }
 return null;
}
for(let i=0;i<stages.length;i++){
 assert(stages[i].map.every(r=>r.length===15));
 assert.equal(stages[i].map.length,13);
 let s=createState(i),solution=[];
 while(s.gems<s.total||!s.key){
  const next=search(s,t=>t.gems>s.gems||(!s.key&&t.key));
  assert(next,`Stage ${i+1}: no safe route to remaining collectible after ${s.gems} gems`);
  solution.push(...next.path);s=next.s;
 }
 const next=search(s,t=>t.phase==='won');
 assert(next,`Stage ${i+1}: exit unreachable`);
 solution.push(...next.path);
 const replay=createState(i);
 for(const cmd of solution)perform(replay,cmd);
 assert.equal(replay.phase,'won');assert.equal(replay.gems,replay.total);assert.equal(replay.lives,3);
 console.log(`PASS: ${stages[i].name} — ${replay.gems} crystals, ${replay.moves} moves, all lives intact.`);
}
const s=createState(0);assert.equal(move(s,'up'),false);assert.equal(s.moves,0);assert.equal(move(s,'right'),true);assert.equal(s.moves,1);console.log('PASS: movement and collision.');

// Enemies must patrol and damage an idle player without incrementing moves.
const patrol=createState(0),startX=patrol.enemies[0].x;
advanceTime(patrol,ENEMY_STEP_MS-1);assert.equal(patrol.enemies[0].x,startX);
advanceTime(patrol,1);assert.notEqual(patrol.enemies[0].x,startX);assert.equal(patrol.moves,0);
const idle=createState(0);idle.player={x:9,y:9};advanceTime(idle,ENEMY_STEP_MS);assert.equal(idle.lives,2);assert.equal(idle.moves,0);
console.log('PASS: enemies patrol and hit idle players on their independent clock.');
// Remove the earth beneath the boulder while standing next to it.
const gravity=createState(0);gravity.player={x:2,y:5};assert.equal(gravity.map[4][3],'r');assert.equal(gravity.map[5][3],'d');
assert(move(gravity,'right'));assert.equal(gravity.rockTimers['3,4'],ROCK_DELAY_MS);
advanceTime(gravity,ROCK_DELAY_MS-1);assert.equal(gravity.map[4][3],'r');assert.equal(gravity.lives,3);
assert(move(gravity,'left'));advanceTime(gravity,1);assert.equal(gravity.map[4][3],'.');assert.equal(gravity.map[5][3],'r');assert.equal(gravity.lives,3);
advanceTime(gravity,ROCK_FALL_MS-1);assert.equal(gravity.map[5][3],'r');
advanceTime(gravity,1);assert.equal(gravity.map[6][3],'r');
console.log('PASS: rock waits exactly 500ms after support removal, then continues falling without input.');
const crush=createState(0);crush.player={x:2,y:5};move(crush,'right');advanceTime(crush,499);assert.equal(crush.lives,3);advanceTime(crush,1);assert.equal(crush.lives,2);
assert.equal(crush.map[5][3],'r');console.log('PASS: standing beneath a rock past its grace period costs a life.');
