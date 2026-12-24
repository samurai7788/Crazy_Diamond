// Original grid puzzles, built for this game.
export const stages = [
 {name:"Врата мха", map:[
 "###############",
 "#P..g..#.....E#",
 "#.##...#..##..#",
 "#..d.g.#...g..#",
 "#..r.d...###..#",
 "#..d.###......#",
 "#g...#..d..##.#",
 "###..#..r.....#",
 "#....#..d..g..#",
 "#..#....b.##..#",
 "#..#..##......#",
 "#g.......k....#",
 "###############"
 ],hint:"Расчищай заросли. Валуны падают через 0,5 с после потери опоры."},
 {name:"Змеиный склеп", map:[
 "###############",
 "#P..#..g...#E.#",
 "#...#..###.#..#",
 "#.g.#.....g#..#",
 "#...x.r.d..#..#",
 "###.#.d..#.#..#",
 "#g..#....#...k#",
 "#...####.###..#",
 "#..r..d.....b.#",
 "#..d....#..g..#",
 "#.....###.....#",
 "#g...^...g....#",
 "###############"
 ],hint:"Повернись к треснувшей стене и нажми «Удар». Берегись змеи."},
 {name:"Лунный колодец", map:[
 "###############",
 "#P.g.#...g...E#",
 "#.##.#.###.##.#",
 "#..d...#....#.#",
 "##.r.d.#.g..#.#",
 "#..d.###..b...#",
 "#g.....#..##..#",
 "#.###..x...k..#",
 "#...#..###....#",
 "#.g.#......^..#",
 "#...##.r..###.#",
 "#g.....d..g.b.#",
 "###############"
 ],hint:"Треснувшая стена, валуны и опасные твари преграждают путь."},
 {
  "name": "Каменный мост",
  "map": [
    "###############",
    "#P..g.#...g...#",
    "#.###.#.###.#.#",
    "#..d..#..b..#g#",
    "#.r.d.x.##..#.#",
    "#g.d..#...g.#.#",
    "###.###.###...#",
    "#...g...#..r..#",
    "#.##.##.#..d.k#",
    "#.g..#..x..#..#",
    "#....#..##.#b.#",
    "#g...^....g..E#",
    "###############"
  ],
  "hint": "Заранее освобождай путь для валунов и ищи трещины в стенах.",
  "enemyKinds": [
    "green",
    "red"
  ]
},
 {
  "name": "Затерянный алтарь",
  "map": [
    "###############",
    "#P..#g..#...g.#",
    "#.d.#...x.###.#",
    "#r..#.#.#..b..#",
    "#d.gx.#.###.#.#",
    "###.#g#.....#.#",
    "#g..#.#.r.d...#",
    "#.##x.#.d.###.#",
    "#.b...#...#..g#",
    "#.###.###.x.#.#",
    "#g...g..#...k.#",
    "#..^....x.g..E#",
    "###############"
  ],
  "hint": "Разбивай потрескавшиеся стены, чтобы найти короткий путь.",
  "enemyKinds": [
    "red",
    "crawler"
  ]
},
 {
  "name": "Лабиринт корней",
  "map": [
    "###############",
    "#P.g..#..g....#",
    "#.###.#.###.#.#",
    "#...#...#...#g#",
    "#.r.x.###.b.#.#",
    "#.d.#..g..#...#",
    "#g..###x###.#.#",
    "###...#...#.#g#",
    "#...^.x.g...#.#",
    "#.###.#.##x##.#",
    "#g...b#..r.d.k#",
    "#.....x..d.g.E#",
    "###############"
  ],
  "hint": "Не торопись: в узких коридорах легко попасть в ловушку.",
  "enemyKinds": [
    "crawler",
    "green"
  ]
},
 {
  "name": "Змеиные тропы",
  "map": [
    "###############",
    "#P..g...#g...E#",
    "#.###.#.#.###.#",
    "#g..#.#.x..b..#",
    "#.r.d.#.###.#g#",
    "#.d.###..g..#.#",
    "#.#...x.##..#.#",
    "#g#.#.###.r.d.#",
    "#..b#...g.d.#.#",
    "#.###.#.###.#.#",
    "#g....#..b..#k#",
    "#...^.x..g...g#",
    "###############"
  ],
  "hint": "Наблюдай за змеями и выбирай момент для прохода.",
  "enemyKinds": [
    "green",
    "red",
    "blue"
  ]
},
 {
  "name": "Сокровищница",
  "map": [
    "###############",
    "#P.g.#g...#..E#",
    "#.##.#.##.#.#.#",
    "#...x..r..x.g.#",
    "#.r.#..d..###.#",
    "#.d.#g...#..bg#",
    "#g..###x##.#..#",
    "###.b...g..#.k#",
    "#...###.##.#..#",
    "#.g..#..d..x.g#",
    "#.##.#.r.##...#",
    "#g..g..d.^b.g.#",
    "###############"
  ],
  "hint": "Распланируй путь: здесь много кристаллов, камней и ловушек.",
  "enemyKinds": [
    "red",
    "blue",
    "crawler"
  ]
},
 {
  "name": "Зал испытаний",
  "map": [
    "###############",
    "#P.g..#g...#gE#",
    "#.###.#.##.#..#",
    "#...d.x..b.#.g#",
    "#.r.#.#.##.x..#",
    "#.d.g.#g...##.#",
    "###.###.r.d...#",
    "#g..b.#.d.###.#",
    "#.###.x...#g..#",
    "#...#...g.x.#.#",
    "#g..#b.^###.#k#",
    "#..g....b...g.#",
    "###############"
  ],
  "hint": "Патрули, валуны и трещины — используй всё, чему научился.",
  "enemyKinds": [
    "blue",
    "red",
    "green",
    "crawler"
  ]
},
 {
  "name": "Сердце святилища",
  "map": [
    "###############",
    "#P.g.#g..b.#gE#",
    "#.##.#.###.#..#",
    "#...x..g.#.x.g#",
    "#.r.#.##.x.#..#",
    "#.d.#g...#...g#",
    "#g..###.##.r.d#",
    "#.##b...g..d..#",
    "#...#.###x##.k#",
    "#.g.x..r.#g...#",
    "#.##.#.d.#.##.#",
    "#g..b..g..^b.g#",
    "###############"
  ],
  "hint": "Последнее испытание: собери все кристаллы и найди тайный выход.",
  "enemyKinds": [
    "crawler",
    "green",
    "red",
    "blue"
  ]
}
];
export const ROCK_DELAY_MS=500, ROCK_FALL_MS=100, ENEMY_STEP_MS=400;
export const DIR={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const passable = new Set([".","d","g","k","^","E"]);
export function createState(index=0){
 const map=stages[index].map.map(row=>[...row]), enemies=[];let player, total=0;
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
  const t=map[y][x];if(t==="P"){player={x,y};map[y][x]="."}if(t==="g")total++;
  if(t==="b"){enemies.push({x,y,dx:1,kind:stages[index].enemyKinds?.[enemies.length]??(index===0?"green":index===1?"red":enemies.length===0?"crawler":"blue")});map[y][x]="."}
 }
 const state={index,map,enemies,player:{...player},spawn:{...player},facing:"down",gems:0,total,key:false,lives:3,moves:0,time:0,nextEnemyAt:ENEMY_STEP_MS,rockTimers:{},phase:"playing",message:stages[index].hint,event:""};
 refreshRocks(state);return state;
}
const get=(s,x,y)=>s.map[y]?.[x]??"#";
const set=(s,x,y,t)=>s.map[y][x]=t;
function hurt(s,message){
 s.lives--;s.event="hurt";s.message=message;
 if(!s.lives){s.phase="lost";return}
 s.player={...s.spawn};s.facing="down";
}
// Rocks acquire a deadline only once they lose their support. A grounded
// rock has no deadline; a rock already falling descends more quickly.
function refreshRocks(s){
 const pending={};
 for(let y=s.map.length-2;y>=1;y--)for(let x=1;x<s.map[0].length-1;x++){
  if(get(s,x,y)!=="r"||get(s,x,y+1)!==".")continue;
  const id=x+","+y;
  pending[id]=s.rockTimers[id]??s.time+ROCK_DELAY_MS;
 }
 s.rockTimers=pending;
}
function fallDueRocks(s){
 const due=Object.entries(s.rockTimers).filter(([,at])=>at<=s.time)
  .map(([id])=>id.split(",").map(Number)).sort((a,b)=>b[1]-a[1]);
 for(const [x,y] of due){
  const id=x+","+y;delete s.rockTimers[id];
  if(get(s,x,y)!=="r"||get(s,x,y+1)!==".")continue;
  if(s.player.x===x&&s.player.y===y+1){
   hurt(s,"На тебя упал валун! Следи за потолком.");
   if(s.phase==="lost")return;
  }
  const i=s.enemies.findIndex(e=>e.x===x&&e.y===y+1);if(i!==-1)s.enemies.splice(i,1);
  set(s,x,y,".");set(s,x,y+1,"r");
  // Once in motion, keep falling until supported.
  if(get(s,x,y+2)===".")s.rockTimers[x+","+(y+1)]=s.time+ROCK_FALL_MS;
 }
 refreshRocks(s);
}
function enemyTurn(s){
 for(const e of s.enemies){
  let nx=e.x+e.dx;
  if(get(s,nx,e.y)!=="."||s.enemies.some(b=>b!==e&&b.x===nx&&b.y===e.y)){e.dx*=-1;nx=e.x+e.dx}
  if(get(s,nx,e.y)==="."&&!s.enemies.some(b=>b!==e&&b.x===nx&&b.y===e.y))e.x=nx;
  if(e.x===s.player.x&&e.y===s.player.y){hurt(s,"Враг поймал тебя! Выбери момент для прохода.");return}
 }
}
// Advance the simulation clock independently of input, in chronological
// order, so timing stays consistent even when a render frame is delayed.
export function advanceTime(s,ms){
 if(s.phase!=="playing"||!Number.isFinite(ms)||ms<=0)return false;
 const target=s.time+ms;let changed=false;s.event="";
 while(s.phase==="playing"){
  const nextRock=Math.min(Infinity,...Object.values(s.rockTimers));
  const next=Math.min(nextRock,s.nextEnemyAt);
  if(next>target)break;
  s.time=next;
  if(nextRock<=s.time){fallDueRocks(s);changed=true}
  if(s.phase==="playing"&&s.nextEnemyAt<=s.time){
   s.nextEnemyAt+=ENEMY_STEP_MS;enemyTurn(s);changed=true;
  }
 }
 if(s.phase==="playing")s.time=target;
 return changed;
}
function tick(s){
 s.moves++;refreshRocks(s);
}
export function move(s,dir){
 if(s.phase!=="playing"||!DIR[dir])return false;
 s.event="";s.facing=dir;
 const [dx,dy]=DIR[dir],x=s.player.x+dx,y=s.player.y+dy,t=get(s,x,y);
 if(t==="#"||t==="x"){s.message=t==="x"?"Треснувшая стена: повернись к ней и нажми «Удар».":"Каменная стена. Найди другой проход.";return false}
 if(t==="r"){
  if(dy||get(s,x+dx,y)!=="."||s.enemies.some(e=>e.x===x+dx&&e.y===y)){s.message="Толкай валун вбок на свободную клетку.";return false}
  delete s.rockTimers[x+","+y];set(s,x+dx,y,"r");set(s,x,y,".");s.event="push";s.message="Валун сдвинут. Берегись падающих камней!";
 }else if(!passable.has(t))return false;
 if(t==="E"){
  if(s.gems!==s.total||!s.key){s.message=s.gems!==s.total?`Сначала собери все кристаллы (${s.gems}/${s.total}).`:"Открой сундук, чтобы получить ключ.";return false}
  s.player={x,y};s.moves++;s.phase="won";s.event="win";s.message="Уровень пройден!";return true;
 }
 s.player={x,y};
 if(t==="g"){s.gems++;set(s,x,y,".");s.event="gem";s.message=s.gems===s.total?"Все кристаллы собраны! Открой сундук и найди выход.":`Кристалл найден! Осталось: ${s.total-s.gems}.`}
 if(t==="k"){s.key=true;set(s,x,y,".");s.event="key";s.message="Сундук открыт. Ключ получен!"}
 if(t==="d"){set(s,x,y,".");s.event="dig";s.message="Заросли расчищены."}
 if(t==="^"){hurt(s,"Ты попал в ловушку! Найди другой путь.");if(s.phase==="lost")return true}
 if(s.enemies.some(e=>e.x===x&&e.y===y)){hurt(s,"Враг преградил тебе путь!");if(s.phase==="lost")return true}
 tick(s);return true;
}
export function breakStone(s){
 if(s.phase!=="playing")return false;
 s.event="";const [dx,dy]=DIR[s.facing],x=s.player.x+dx,y=s.player.y+dy;
 if(get(s,x,y)!=="x"){s.message="Повернись к треснувшей стене и нажми «Удар».";return false}
 set(s,x,y,".");s.event="break";s.message="Треснувшая стена разрушена!";tick(s);return true;
}
