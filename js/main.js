'use strict';
let mini=null;
const TAU=Math.PI*2;
const ACH=[
 {id:'win1',t:'첫 승리',d:'전투에서 처음 승리한다',ok:g=>g.st.kills>=1},
 {id:'k50',t:'사냥꾼',d:'몬스터 50마리 처치',ok:g=>g.st.kills>=50},
 {id:'k200',t:'시간의 청소부',d:'몬스터 200마리 처치',ok:g=>g.st.kills>=200},
 {id:'b1',t:'안건 거신 격파',d:'시계탑의 안건을 처리한다',ok:g=>!!g.flags.boss1},
 {id:'b2',t:'팀장 격파',d:'연장 공방의 팀장을 쓰러뜨린다',ok:g=>!!g.flags.boss2},
 {id:'b3',t:'끝나지 않는 회의 격파',d:'숨겨진 보스를 쓰러뜨린다',ok:g=>!!g.flags.eternal},
 {id:'dex',t:'도감 수집가',d:'모든 몬스터를 만난다',ok:g=>Object.keys(ED).every(k=>g.dex[k])},
 {id:'reso',t:'시공 공명',d:'전투에서 공명을 사용한다',ok:g=>!!g.st.reso},
 {id:'auto',t:'게으른 영웅',d:'자동 전투로 승리한다',ok:g=>!!g.st.auto},
 {id:'mini',t:'완벽한 타이밍',d:'시계 맞추기에서 만점을 받는다',ok:g=>(g.st.mini||0)>=15},
 {id:'rich',t:'부자',d:'1000G 이상 보유한다',ok:g=>g.gold>=1000},
 {id:'clear',t:'회의가 500년째',d:'엔딩에 도달한다',ok:g=>!!g.cleared},
 {id:'btn',t:'호기심 천국',d:'절대 누르지 말라는 버튼을 5번 누른다',ok:g=>(g.st.btn||0)>=5},
 {id:'ad',t:'부록까지 들은 사람',d:'쪽지를 보고 부활한다',ok:g=>(g.st.ads||0)>=1},
 {id:'die',t:'회의 연장',d:'전멸한다',ok:g=>(g.st.deaths||0)>=1},
 {id:'ngp',t:'다시, 한 번 더',d:'뉴게임+를 시작한다',ok:g=>(g.ng||0)>=1}
];
const itIc=k=>{const t=IT[k].k;return t==='weapon'?'sword':t==='armor'?'shield':t==='acc'?'ring':t==='key'?'key':'drop'};
let saveFlash=0;
let stickDir=null,stickT=0,stickPid=null;
const buf2=document.createElement('canvas'),g2=buf2.getContext('2d');
addEventListener('keydown',e=>{
 auInit();const k=e.code;
 if(k==='ShiftLeft'||k==='ShiftRight')held.run=true;
 if(KM[k]){held[KM[k]]=true;aq.push(KM[k]);e.preventDefault();return}
 if(k==='Enter'||k==='Space'||k==='KeyZ'){if(!e.repeat)aq.push('ok');e.preventDefault()}
 else if(k==='Escape'||k==='KeyX'||k==='Backspace'){if(!e.repeat)aq.push('cancel');e.preventDefault()}
 else if(k==='KeyM'||k==='KeyC'){if(!e.repeat)aq.push('menu')}
});
addEventListener('contextmenu',e=>{e.preventDefault();aq.push(mode==='field'&&!menu&&!dlg&&!shop?'menu':'cancel')});
addEventListener('keyup',e=>{if(e.code==='ShiftLeft'||e.code==='ShiftRight')held.run=false;const d=KM[e.code];if(d)held[d]=false});
const stick=document.getElementById('stick'),knob=document.getElementById('knob');
stick.addEventListener('pointerdown',e=>{auInit();stickPid=e.pointerId;stick.setPointerCapture(e.pointerId);stickMove(e);e.preventDefault()});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickPid)stickMove(e)});
const stickEnd=e=>{if(e.pointerId!==stickPid)return;stickPid=null;knob.style.transform='';setStick(null)};
stick.addEventListener('pointerup',stickEnd);
stick.addEventListener('pointercancel',stickEnd);
bindBtn('bA','ok');
bindBtn('bB','cancel');
let pd=null;
const cvTap=e=>{const r=cv.getBoundingClientRect();tapAt((e.clientX-r.left)/SC-OX,(e.clientY-r.top)/SC-OY)};
cv.addEventListener('pointerdown',e=>{
 auInit();e.preventDefault();
 if(!scrollable){cvTap(e);pd=null;return}
 pd={id:e.pointerId,x:e.clientX,y:e.clientY,ay:e.clientY,moved:false};try{cv.setPointerCapture(e.pointerId)}catch(x){}
});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointermove',e=>{
 if(!pd||e.pointerId!==pd.id)return;
 if(!pd.moved&&Math.abs(e.clientY-pd.y)>18)pd.moved=true;
 if(pd.moved&&scrollable){const dy=e.clientY-pd.ay;if(Math.abs(dy)>=24){aq.push(dy>0?'up':'down');pd.ay+=dy>0?24:-24}}
});
cv.addEventListener('pointerup',e=>{
 if(!pd||e.pointerId!==pd.id)return;
 const p=pd;pd=null;
 if(!p.moved)cvTap(e);
});
cv.addEventListener('pointercancel',()=>{pd=null});
cv.addEventListener('wheel',e=>{if(scrollable)aq.push(e.deltaY>0?'down':'up');e.preventDefault()},{passive:false});
bindBtn('bM','x');
document.getElementById('bR').addEventListener('pointerdown',e=>{auInit();OPT.run=1-OPT.run;saveOpt();applyOpt();e.preventDefault()});
addEventListener('touchstart',()=>{if(!touchSeen){touchSeen=true;syncPad()}},{passive:true});
touchSeen=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
addEventListener('resize',resize);
buildMaps();
refreshSlots();
applyOpt();
resize();
bgm('title');
let last=performance.now();
requestAnimationFrame(loop);
