'use strict';
function addMap(id,o){MAPS[id]=Object.assign({id,npcs:[],objs:[],warps:[],trig:[],enc:null,era:'now'},o)}
function buildMaps(){
 {const w=28,h=20,t=mk(w,h,'.'),r=mulberry(5);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(r()<.07)t[y][x]=',';
  border(t,'#');rc(t,13,5,2,15,'=');rc(t,3,10,22,2,'=');
  house(t,11,1,5);rc(t,13,4,2,1,'=');house(t,3,3,5,'r');rc(t,5,6,1,4,'=');house(t,19,3,5);rc(t,21,6,1,4,'=');house(t,3,13,4);rc(t,19,13,5,4,'~');
  addMap('solla',{name:'솔라 마을',w,h,t,bgm:'town',
   npcs:[{id:'mina0',x:14,y:12,sty:'mina',d:2,vis:()=>!G.party.includes('mina'),talk:()=>[]},
    {id:'elder',x:12,y:4,sty:'elder',d:3,talk:elderTalk},{id:'lina',x:6,y:7,sty:'lina',d:2,talk:linaTalk},
    {id:'marco',x:17,y:9,sty:'merchant',d:2,talk:()=>FL().boss2?['마르코|회의 종료 기념 세일! 싸게 드릴게!',{shop:'now'}]:['마르코|어서 와! 회의 중에 몰래 먹기 좋은 간식 있어!',{shop:'now'}]},
    {id:'hana',x:21,y:6,sty:'inn',d:0,talk:innTalk},{id:'tobi',x:10,y:14,sty:'kid',d:3,wander:1,talk:tobiTalk},{id:'fest',x:9,y:7,sty:'fest',d:0,talk:festTalk},{id:'bnk2',x:18,y:6,sty:'banker',d:2,talk:bankNow}],
   objs:[{type:'chest',id:'a',x:25,y:3,it:[['potion',2]],gold:30},{type:'chest',id:'b',x:15,y:14,it:[['hipotion',2]],gold:120},{type:'chest',id:'c',x:11,y:15,it:[['revive',1],['ether',1]],gold:80},{type:'herb',id:1,x:2,y:8,vis:()=>!G.flags.h_1,auto:herbPick},{type:'herb',id:2,x:25,y:8,vis:()=>!G.flags.h_2,auto:herbPick},{type:'herb',id:3,x:22,y:17,vis:()=>!G.flags.h_3,auto:herbPick},
    {type:'crystal',x:15,y:12,talk:crystalTalk},{type:'btn',x:5,y:17,talk:btnTalk},{type:'sign',x:12,y:17,talk:()=>['솔라 마을 — 인구 80명, 전원 회의 중. (↘ 절대 누르지 마세요)']},{type:'stump',x:9,y:14,talk:stumpTalk},{type:'gate',x:24,y:12,vis:()=>G.flags.boss1,talk:gateTalk,dests:[{n:'과거로 간다',to:'arca',x:24,y:9,d:2},{n:'시간의 정거장으로',to:'hub',x:6,y:6,d:3}]}],
   warps:[{x:13,y:19,to:'world_now',tx:8,ty:16,d:0},{x:14,y:19,to:'world_now',tx:8,ty:16,d:0}]});}
 {const w=30,h=22,t=mk(w,h,'.'),r=mulberry(9);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=r();if(v<.2)t[y][x]='#';else if(v<.26)t[y][x]=','}
  rc(t,16,2,8,3,'^');rc(t,26,8,3,5,'^');rc(t,3,3,4,3,'^');rc(t,2,17,5,3,'~');
  rc(t,0,0,w,2,'~');rc(t,0,h-2,w,2,'~');rc(t,0,0,2,h,'~');rc(t,w-2,0,2,h,'~');
  rc(t,7,14,3,3,'.');rc(t,21,4,3,3,'.');carve(t,[[8,16],[8,12],[14,12],[14,8],[22,8],[22,6]]);pt(t,8,15,'v');pt(t,22,5,'d');
  addMap('world_now',{name:'월드맵',w,h,t,bgm:'world',enc:{r:[12,22],bg:'grass',groups:[['jelly'],['jelly','jelly'],['bat'],['jelly','bat'],['gearrat']]},
   warps:[{x:8,y:15,to:'solla',tx:13,ty:18,d:1},{x:22,y:5,to:'tower_now',tx:10,ty:23,d:1,cond:()=>G.flags.elder,deny:()=>['미나|먼저 장로님께 말씀드리고 가자.']}]});}
 {const t=mk(20,26,'W');
  rc(t,6,19,8,5,'f');rc(t,9,24,2,1,'f');rc(t,9,14,2,5,'f');rc(t,4,9,12,5,'f');rc(t,1,10,3,3,'f');rc(t,16,10,3,3,'f');rc(t,9,5,2,4,'f');rc(t,5,1,10,4,'f');
  for(const[x,y]of[[6,10],[13,10],[6,12],[13,12]])pt(t,x,y,'p');for(const[x,y]of[[5,8],[14,8],[4,0],[15,0]])pt(t,x,y,'L');sprinkle(t,3,.25);
  addMap('tower_now',{name:'시계탑 폐허',w:20,h:26,t,bgm:'dungeon',enc:{r:[12,22],bg:'tower',groups:[['bat','bat'],['gearrat','jelly'],['gearrat','bat'],['gearrat','gearrat'],['bat','bat','gearrat']]},
   objs:[{type:'chest',id:'a',x:1,y:10,it:[['ether',2]]},{type:'chest',id:'b',x:18,y:10,it:[['seed',1]]},{type:'chest',id:'c',x:7,y:20,it:[['potion',3]]},
    {type:'crystal',x:10,y:6,talk:crystalTalk},{type:'boss1',x:10,y:2,vis:()=>!G.flags.boss1,talk:tower1},{type:'rift',x:10,y:2,vis:()=>G.flags.boss1&&!G.flags.boss2,talk:riftTalk}],
   trig:[{x:9,y:4,when:()=>!G.flags.boss1,run:tower1},{x:10,y:4,when:()=>!G.flags.boss1,run:tower1}],
   warps:[{x:9,y:24,to:'world_now',tx:22,ty:6,d:0},{x:10,y:24,to:'world_now',tx:22,ty:6,d:0}]});}
 {const w=28,h=20,t=mk(w,h,'.'),r=mulberry(12);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(r()<.06)t[y][x]=',';
  border(t,'#');rc(t,8,1,12,3,'W');rc(t,13,3,2,1,'D');rc(t,9,4,10,2,'q');rc(t,13,6,2,14,'q');rc(t,3,9,22,2,'q');
  house(t,3,3,5);rc(t,5,6,1,3,'q');house(t,21,3,5,'r');rc(t,23,6,1,3,'q');house(t,3,13,4);
  addMap('arca',{name:'아르카 왕국',era:'past',w,h,t,bgm:'past',
   onEnter:()=>{if(G.flags.arca)return null;G.flags.arca=1;return['하루|여기가 500년 전… 첫 회의가 열린 날이야.','미나|시계탑이 멀쩡해! 아직 쉬는 시간이 있던 시대야.','하루|일단 이 시대 사람들에게 이야기를 들어 보자.']},
   npcs:[{id:'queen',x:13,y:5,sty:'queen',d:0,talk:queenTalk},{id:'bor',x:20,y:10,sty:'bor',d:2,vis:()=>!G.flags.borJoin,talk:borTalk},
    {id:'smith',x:6,y:7,sty:'smith',d:0,talk:smithTalk},{id:'inn',x:23,y:7,sty:'inn',d:0,talk:innTalk},
    {id:'pm',x:8,y:12,sty:'merchant',d:0,talk:()=>['상인|여행자로군! 500년 전 가격이라 싸네. 아마도.',{shop:'past'}]},
    {id:'otto',x:19,y:15,sty:'gard',d:2,talk:ottoTalk},{id:'bnk',x:17,y:12,sty:'banker',d:2,talk:bankPast},{id:'kid',x:16,y:14,sty:'kid',d:0,wander:1,talk:()=>['아이|모르페 아저씨는 원래 회의를 5분 만에 끝내던 사람이에요.','아이|요즘엔 공방에서 안 나와요. 발표 자료를 만들고 있대요.']},
    {id:'g1',x:13,y:18,sty:'guard',d:1,vis:()=>!G.flags.permit,talk:()=>['경비병|참석자 명찰 없이는 성 밖으로 못 나갑니다. 규정입니다.']},
    {id:'g2',x:14,y:18,sty:'guard',d:1,vis:()=>!G.flags.permit,talk:()=>['경비병|저도 회의에 불려 갈 예정입니다. 명찰부터 가져오세요.']}],
   objs:[{type:'bed',x:20,y:15,vis:()=>true},{type:'crystal',x:11,y:13,talk:crystalTalk},{type:'gate',x:25,y:9,talk:gateTalk,dests:[{n:'현재로 돌아간다',to:'solla',x:23,y:12,d:2},{n:'시간의 정거장으로',to:'hub',x:13,y:6,d:2}]},{type:'chest',id:'a',x:2,y:17,it:[['hipotion',1]],gold:60}],
   warps:[{x:13,y:19,to:'world_past',tx:6,ty:7,d:0},{x:14,y:19,to:'world_past',tx:6,ty:7,d:0}]});}
 {const w=20,h=16,t=mk(w,h,'z');rc(t,5,3,10,9,'y');rc(t,9,2,2,1,'y');
  addMap('hub',{name:'시간의 정거장',w,h,t,bgm:'hub',tint:'rgba(55,125,120,.22)',
   onEnter:()=>{if(G.flags.hub)return null;G.flags.hub=1;return['미나|여긴… 하늘도 땅도 없네. 배경이 너무 예쁜데?','하루|시간의 틈새 한가운데야. 여기는 회의가 없네.']},
   npcs:[{id:'orel',x:10,y:5,sty:'orel',d:0,talk:orelTalk},{id:'smerch',x:7,y:9,sty:'merchant',d:3,talk:()=>['별 상인|시간 밖이라 영업시간이 없다네! 24시간 영업! (직원은 나 혼자)',{shop:'hub'}]},{id:'fest2',x:13,y:9,sty:'fest',d:2,talk:festTalk}],
   objs:[{type:'crystal',x:10,y:7,talk:crystalTalk},
    {type:'gate',x:5,y:6,talk:gateTalk,dests:[{n:'솔라 마을 (현재)',to:'solla',x:23,y:12,d:2}]},
    {type:'gate',x:14,y:6,talk:gateTalk,dests:[{n:'아르카 왕국 (과거)',to:'arca',x:24,y:9,d:2}]},
    {type:'rift',x:10,y:11,vis:()=>G.flags.boss2&&!G.flags.eternal,talk:()=>['끝나지 않는 회의의 기운이 올라온다. 안건이 99개 넘게 쌓여 있다. 도전하겠나?',{ch:['도전한다','그만둔다'],on:i=>i===0?eternalScript():[]}]}]});}
 {const w=30,h=22,t=mk(w,h,'.'),r=mulberry(21);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=r();if(v<.18)t[y][x]='#';else if(v<.23)t[y][x]=','}
  rc(t,10,3,5,4,'~');rc(t,9,2,7,6,'s');rc(t,10,3,5,4,'~');rc(t,20,3,5,3,'^');rc(t,3,16,5,3,'^');
  rc(t,0,0,w,2,'~');rc(t,0,h-2,w,2,'~');rc(t,0,0,2,h,'~');rc(t,w-2,0,2,h,'~');
  rc(t,5,5,3,3,'.');rc(t,22,15,3,3,'.');carve(t,[[6,7],[6,12],[15,12],[15,16],[22,16]]);pt(t,6,6,'v');pt(t,23,16,'d');
  addMap('world_past',{name:'아르카 평원',era:'past',w,h,t,bgm:'world',enc:{r:[12,22],bg:'pgrass',groups:[['ironbug'],['ironbug','ironbug'],['wisp'],['wisp','ironbug'],['ghost']]},
   warps:[{x:6,y:6,to:'arca',tx:13,ty:18,d:1},{x:23,y:16,to:'workshop',tx:11,ty:26,d:1}]});}
 {const w=22,h=28,t=mk(w,h,'W');
  rc(t,6,22,10,5,'f');rc(t,10,27,2,1,'f');rc(t,10,17,2,5,'f');rc(t,3,12,16,5,'f');rc(t,1,13,2,3,'f');rc(t,19,13,2,3,'f');rc(t,10,8,2,4,'f');rc(t,4,1,14,7,'f');
  for(const[x,y]of[[5,13],[16,13],[5,15],[16,15],[6,3],[15,3],[6,6],[15,6]])pt(t,x,y,'p');for(const[x,y]of[[8,11],[13,11],[3,0],[18,0]])pt(t,x,y,'L');sprinkle(t,4,.35);
  addMap('workshop',{name:'연장 공방',era:'past',w,h,t,bgm:'dungeon',enc:{r:[12,22],bg:'work',groups:[['ironbug','wisp'],['wisp','wisp'],['ghost'],['ghost','ironbug'],['ironbug','ironbug','wisp']]},
   objs:[{type:'chest',id:'a',x:1,y:13,it:[['relic',1]]},{type:'chest',id:'b',x:20,y:13,it:[['tstaff',1]]},{type:'chest',id:'c',x:7,y:23,it:[['ether',2]]},{type:'chest',id:'d',x:14,y:24,it:[['hipotion',2]]},
    {type:'crystal',x:11,y:9,talk:crystalTalk},{type:'boss2',x:10,y:3,vis:()=>!G.flags.boss2,talk:workshop1}],
   trig:[{x:10,y:7,when:()=>!G.flags.boss2,run:workshop1},{x:11,y:7,when:()=>!G.flags.boss2,run:workshop1}],
   warps:[{x:10,y:27,to:'world_past',tx:22,ty:16,d:2},{x:11,y:27,to:'world_past',tx:22,ty:16,d:2}]});}
}
function mapOf(){return MAPS[G.map]}
function enterMap(id,x,y,d){
 const m=MAPS[id];G.map=id;P.x=x;P.y=y;P.d=d;P.mv=false;P.mt=0;G.x=x;G.y=y;G.d=d;trail=[0,1,2,3].map(()=>({x,y,d}));
 encLeft=m.enc?(G.st&&!G.st.kills?3:ri(m.enc.r[0],m.enc.r[1])):99;bgm(m.bgm);banner(m.name+(m.era==='past'?' (과거)':''));
}
