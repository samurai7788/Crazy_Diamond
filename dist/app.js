import {stages,createState,move,breakStone,advanceTime,DIR,ROCK_DELAY_MS} from './engine.js';
const $=id=>document.getElementById(id);
const canvas=$('board'),ctx=canvas.getContext('2d',{alpha:false});
ctx.imageSmoothingEnabled=false;
const T=24;
canvas.width=720;canvas.height=624;ctx.scale(2,2);ctx.imageSmoothingEnabled=false;
let s=createState(0), lastStep=0, overlay=null, held=null, repeat=null, pointer=null;
let progress={unlocked:0,best:{}};
try{progress={...progress,...JSON.parse(localStorage.getItem('gemtrail-progress-v1')||'{}')}}catch{}
if(!progress.best||typeof progress.best!=='object')progress.best={};
const lastCleared=Math.max(-1,...Object.keys(progress.best).filter(k=>progress.best[k]!=null&&/^\d+$/.test(k)).map(Number));
progress.unlocked=Math.max(0,Math.min(stages.length-1,Math.max(Number(progress.unlocked)||0,lastCleared+1)));
let particles=[];
let clockAnchor=performance.now();
function save(){try{localStorage.setItem('gemtrail-progress-v1',JSON.stringify(progress))}catch{}}
let tg;
function initTelegram(){tg=window.Telegram?.WebApp;if(tg){try{tg.ready();tg.expand();tg.setHeaderColor('#101913');tg.setBackgroundColor('#101913');tg.disableVerticalSwipes?.();if(tg.initData)$('connection').textContent='ИГРА В TELEGRAM'}catch{}}}
initTelegram();window.addEventListener('load',initTelegram,{once:true});
function buzz(kind){try{if(kind==='hurt')tg?.HapticFeedback?.notificationOccurred('error');else if(kind==='gem'||kind==='key')tg?.HapticFeedback?.impactOccurred('light');else if(kind==='win')tg?.HapticFeedback?.notificationOccurred('success')}catch{}}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)}
function poly(points,c){ctx.fillStyle=c;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(Math.floor(x),Math.floor(y)):ctx.moveTo(Math.floor(x),Math.floor(y)));ctx.closePath();ctx.fill()}
// Crop files are exact, user-supplied sprite regions. These are rendered as
// texture tiles on our original puzzle maps, not as the supplied level maps.
const files=['floor','wall','wall2','dirt','gem','rock','chest','exit','trap','jerry-portrait'];
for(const direction of ['down','left','up'])for(let i=0;i<4;i++)files.push('jerry-'+direction+'-'+i);
for(const color of ['green','red','blue'])for(let i=0;i<4;i++)files.push('snake-'+color+'-'+i);
for(let i=0;i<5;i++)files.push('crawler-'+i);
const assets=Object.fromEntries(files.map(name=>{const im=new Image();im.src='assets/'+name+'.png';return [name,im]}));
function sprite(name,x,y,w=T,h=T,flip=false){
 const im=assets[name];if(!im?.complete||!im.naturalWidth)return false;
 ctx.save();ctx.imageSmoothingEnabled=false;
 if(flip){ctx.translate(x+w,y);ctx.scale(-1,1);ctx.drawImage(im,0,0,w,h)}
 else ctx.drawImage(im,x,y,w,h);
 ctx.restore();return true;
}
function floor(x,y,i,j){if(!sprite('floor',x,y))rect(x,y,T,T,'#0e442d')}
function wall(x,y,i,j){if(!sprite((i+j)%3===0?'wall2':'wall',x,y))rect(x,y,T,T,'#a5a16b')}
function dirt(x,y){if(!sprite('dirt',x,y))rect(x,y,T,T,'#4e852f')}
function rock(x,y,i,j){
 const due=s.rockTimers[i+','+j];
 // A short tremble makes the half-second grace period visible.
 const warning=due!==undefined&&due-s.time<=ROCK_DELAY_MS;
 const shake=warning?Math.sin(s.time/24)*.7:0;
 if(!sprite('rock',x+shake,y))rect(x+3+shake,y+3,18,18,'#b7a676');
}
function gem(x,y,t){
 if(!sprite('gem',x,y)){poly([[x+12,y+1],[x+23,y+11],[x+12,y+23],[x+1,y+11]],'#be2ded')}
 if(Math.sin(t/430+x+y)>.88){rect(x+18,y+3,1,5,'#fff4c4');rect(x+16,y+5,5,1,'#fff4c4')}
}
function key(x,y){sprite('chest',x,y)}
function gate(x,y,t,open){
 sprite('exit',x,y);
 rect(x+1,y+7,22,10,'#683b21');
 ctx.save();ctx.fillStyle='#ffedb2';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 6px monospace';ctx.fillText('ВЫХОД',x+12,y+12.5);ctx.restore();
 if(open){ctx.strokeStyle=Math.floor(t/350)%2?'#fdfbb0':'#b0e98f';ctx.lineWidth=1.5;ctx.strokeRect(x+1,y+1,T-2,T-2)}
 else {rect(x,y,T,T,'#0b150c55');rect(x+16,y+15,7,6,'#2f2618');rect(x+17,y+12,5,3,'#e1c66c');rect(x+18,y+13,3,2,'#64583a');rect(x+16,y+16,7,5,'#dbbb63')}
}
function spikes(x,y){if(!sprite('trap',x,y))rect(x+2,y+2,20,20,'#1c8193')}
function crack(x,y,i,j){wall(x,y,i,j);poly([[x+11,y+1],[x+14,y+5],[x+10,y+10],[x+15,y+14],[x+12,y+18],[x+14,y+24],[x+11,y+24],[x+10,y+18],[x+12,y+14],[x+7,y+10],[x+10,y+5],[x+8,y+1]],'#33271f');rect(x+14,y+9,4,2,'#33271f');rect(x+18,y+7,2,2,'#33271f')}
function enemy(x,y,t,e){
 const tick=Math.floor(t/140);
 if(e.kind==='crawler'){sprite('crawler-'+(tick%5),x+2,y-1,20,25,e.dx<0)}
 else {const color=e.kind||'green';sprite('snake-'+color+'-'+(tick%4),x-1,y+3,26,18,e.dx>0)}
}
function player(x,y,dir,t){
 const walking=performance.now()-lastStep<180;
 const frame=walking?Math.floor(t/75)%4:0, facing=dir==='right'?'left':dir;
 rect(x+5,y+21,14,2,'#0a261a88');
 if(!sprite('jerry-'+facing+'-'+frame,x+3.5,y-6,17,28,dir==='right'))rect(x+6,y+3,12,19,'#edd3ad');
}
function updateWorld(now){
 const elapsed=Math.max(0,now-clockAnchor);
 clockAnchor=Math.max(now,clockAnchor);
 if(overlay||document.hidden||s.phase!=='playing')return;
 if(advanceTime(s,elapsed))afterTurn(false,true);
}
function draw(t){
 updateWorld(t);
 for(let j=0;j<s.map.length;j++)for(let i=0;i<s.map[j].length;i++){
  const x=i*T,y=j*T,tile=s.map[j][i];floor(x,y,i,j);
  if(tile==='#')wall(x,y,i,j);else if(tile==='x')crack(x,y,i,j);else if(tile==='d')dirt(x,y,i,j);else if(tile==='r')rock(x,y,i,j);else if(tile==='g')gem(x,y,t);else if(tile==='k')key(x,y,t);else if(tile==='E')gate(x,y,t,s.key&&s.gems===s.total);else if(tile==='^')spikes(x,y);
 }
 for(const e of s.enemies)enemy(e.x*T,e.y*T,t,e);
 player(s.player.x*T,s.player.y*T,s.facing,t);
 for(const p of particles){const age=(t-p.time)/500;if(age<1)rect(p.x+p.dx*age,p.y+p.dy*age,2,2,p.color)}
 particles=particles.filter(p=>t-p.time<500);
 requestAnimationFrame(draw);
}
function spark(kind){
 const color=kind==='gem'?'#f4b4ff':kind==='key'||kind==='win'?'#ffde8a':kind==='hurt'?'#ff7765':'#bb9965';
 for(let i=0;i<12;i++){const a=i*Math.PI/6;particles.push({x:s.player.x*T+12,y:s.player.y*T+10,dx:Math.cos(a)*21,dy:Math.sin(a)*21,color,time:performance.now()})}
}
function update(){
 $('stage-number').textContent=String(s.index+1).padStart(2,'0')+'/'+stages.length;$('stage-title').textContent=stages[s.index].name;
 $('stage-dots').innerHTML=stages.map((_,i)=>'<span class="dot '+(i===s.index?'active':progress.best[i]!=null?'done':'')+'"></span>').join('');
 $('hearts').innerHTML=Array.from({length:3},(_,i)=>'<span class="heart '+(i>=s.lives?'empty':'')+'"></span>').join('');$('hearts').setAttribute('aria-label','Осталось жизней: '+s.lives);
 $('gem-count').textContent=s.gems+'/'+s.total;$('key-state').textContent=s.key?'⚿':'—';$('key-state').classList.toggle('active',s.key);$('moves').textContent=s.moves;$('message').textContent=s.message;
}
function afterTurn(moved,world=false){
 if(moved)lastStep=performance.now();
 if(moved||(world&&s.event==='hurt')){const evt=s.event||'step';if(evt!=='step')spark(evt);buzz(evt)}
 update();
 if(s.phase==='won'){
  const previous=progress.best[s.index];if(previous==null||s.moves<previous)progress.best[s.index]=s.moves;
  progress.unlocked=Math.max(progress.unlocked,Math.min(s.index+1,stages.length-1));save();
  show('won');
 }else if(s.phase==='lost')show('lost');
}
function step(dir){if(overlay)return;updateWorld(performance.now());if(!overlay)afterTurn(move(s,dir))}
function action(){if(overlay)return;updateWorld(performance.now());if(!overlay)afterTurn(breakStone(s))}
function stopHold(){if(held){held.classList.remove('active');held=null}if(repeat){clearTimeout(repeat);clearInterval(repeat);repeat=null}}
function start(index){stopHold();s=createState(index);particles=[];close();update()}
function close(){clockAnchor=performance.now();overlay=null;$('overlay').classList.add('hidden')}
function show(which){
 stopHold();clockAnchor=performance.now();overlay=which;$('overlay').classList.remove('hidden');
 const box=$('panel');box.classList.remove('level-panel');box.scrollTop=0;
 const button=(label,fn,secondary=false)=>{const b=document.createElement('button');b.textContent=label;b.className=secondary?'secondary':'';b.onclick=fn;box.append(b);return b};
 function title(t,p){box.innerHTML='<h2 id="overlay-title">'+t+'</h2>'+(p?'<p>'+p+'</p>':'')}
 if(which==='pause'){title('Пауза','Отдохни. Руины никуда не денутся.');button('Продолжить',close);button('Начать заново',()=>start(s.index),true);button('Выбрать уровень',()=>show('levels'),true)}
 if(which==='restart'){title('Начать уровень заново?','Текущий прогресс уровня будет сброшен.');button('Начать заново',()=>start(s.index));button('Отмена',close,true)}
 if(which==='help'){
 title('Как играть','Используй экранные кнопки, свайпы, стрелки или WASD.');
 box.insertAdjacentHTML('beforeend','<div class="legend"><b style="color:#d58cff">◆</b><span>Собери кристаллы и открой сундук, чтобы получить ключ.</span><b>●</b><span>Толкай валуны вбок. Они падают через 0,5 с после потери опоры.</span><b>⛏</b><span>Повернись к треснувшей стене и нажми «Удар» или пробел.</span><b>△</b><span>Обходи синие ловушки и врагов, которые двигаются даже без твоих ходов.</span><b>▣</b><span>Доберись до выхода, когда он загорится.</span></div>');button('Вернуться в игру',close)
 }
 if(which==='levels'){
 title('Выбери уровень','Пройди уровень, чтобы открыть следующий.');
 box.classList.add('level-panel');
 if(s.phase==='playing')button('Вернуться в игру',close,true);
 stages.forEach((stage,i)=>{const b=button('',()=>start(i),i!==s.index);b.classList.add('stage-choice');b.innerHTML='<span>'+String(i+1).padStart(2,'0')+' · '+stage.name+'</span><small>'+(i>progress.unlocked?'ЗАКРЫТ':progress.best[i]!=null?'Ходов: '+progress.best[i]:i===s.index?'ТЕКУЩИЙ':'ИГРАТЬ')+'</small>';b.disabled=i>progress.unlocked});
 }
 if(which==='won'){title(s.index===stages.length-1?'Приключение завершено!':'Уровень пройден!','Кристаллы: '+s.gems+'/'+s.total+' · Ходы: '+s.moves+' · Жизни: '+s.lives);if(s.index+1<stages.length)button('Следующий уровень',()=>start(s.index+1));button('Сыграть снова',()=>start(s.index),true);button('Выбрать уровень',()=>show('levels'),true)}
 if(which==='lost'){title('Жизни закончились','Попробуй снова пройти святилище.');button('Повторить уровень',()=>start(s.index));button('Выбрать уровень',()=>show('levels'),true)}
 setTimeout(()=>box.querySelector('button:not(:disabled)')?.focus({preventScroll:true}),10);
}
for(const b of document.querySelectorAll('[data-dir]')){
 b.addEventListener('pointerdown',e=>{e.preventDefault();if(overlay)return;stopHold();held=b;b.classList.add('active');b.setPointerCapture?.(e.pointerId);step(b.dataset.dir);if(overlay)return;repeat=setTimeout(()=>{repeat=setInterval(()=>step(b.dataset.dir),135)},240)});
 b.addEventListener('pointerup',stopHold);b.addEventListener('pointercancel',stopHold);b.addEventListener('lostpointercapture',stopHold);
 b.addEventListener('click',e=>{if(e.detail===0)step(b.dataset.dir)})
}
$('action').onclick=action;$('pause').onclick=()=>{if(s.phase==='playing'){if(overlay==='pause')close();else show('pause')}};$('restart').onclick=()=>show('restart');$('levels').onclick=()=>show('levels');$('help').onclick=()=>{if(s.phase==='playing')show('help')};
canvas.addEventListener('pointerdown',e=>{pointer={x:e.clientX,y:e.clientY};canvas.setPointerCapture?.(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!pointer||overlay)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;if(Math.max(Math.abs(dx),Math.abs(dy))>=23){step(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));pointer={x:e.clientX,y:e.clientY}}});
canvas.addEventListener('pointerup',()=>pointer=null);canvas.addEventListener('pointercancel',()=>pointer=null);
const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',w:'up',s:'down',a:'left',d:'right'};
document.addEventListener('keydown',e=>{const key=keys[e.code]||keys[e.key]||keys[e.key.toLowerCase()];if(key){e.preventDefault();step(key)}else if(e.key===' '&&!overlay){e.preventDefault();if(!e.repeat)action()}else if(e.key==='Escape'){e.preventDefault();if(s.phase==='playing'){if(overlay)close();else show('pause')}}else if((e.code==='KeyR'||e.key==='r')&&!overlay)show('restart')});
window.addEventListener('blur',stopHold);document.addEventListener('visibilitychange',()=>{if(document.hidden){stopHold();if(s.phase==='playing'&&!overlay)show('pause')}});
update();requestAnimationFrame(draw);
