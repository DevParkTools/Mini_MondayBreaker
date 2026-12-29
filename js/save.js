'use strict';
function hiLoad(src,cb){const i=new Image();i.onload=()=>cb(i);i.src=src}
function slotMeta(d){
 if(!d||!d.G)return null;
 const g=d.G,m=MAPS[g.map],lead=g.ch&&g.ch[g.party[0]];
 return{map:m?m.name:'?',era:m&&m.era==='past'?'과거':'현재',time:g.time||0,lv:lead?lead.lv:1,gold:g.gold,party:g.party.map(id=>CH[id].n),ng:g.ng||0,clear:!!g.cleared}
}
function refreshSlots(){
 try{const old=localStorage.getItem('tr_save');if(old&&!localStorage.getItem(slotKey(0))){localStorage.setItem(slotKey(0),old);localStorage.removeItem('tr_save')}}catch(e){}
 for(let i=0;i<SLOTS;i++){let d=null;try{d=JSON.parse(localStorage.getItem(slotKey(i)))}catch(e){}slotInfo[i]=slotMeta(d)}
}
function doSave(i,quiet){
 if(i===undefined)i=curSlot;
 G.x=P.x;G.y=P.y;G.d=P.d;
 try{localStorage.setItem(slotKey(i),JSON.stringify({v:2,G}));curSlot=i;refreshSlots();if(!quiet)toastMsg('슬롯 '+(i+1)+'에 저장했습니다.');sfx('save');return true}catch(e){toastMsg('저장에 실패했습니다.');return false}
}
function readSlot(i){let d=null;try{d=JSON.parse(localStorage.getItem(slotKey(i)))}catch(e){}return d&&d.G?d.G:null}
function loadGame(i){
 const g=readSlot(i);
 if(!g)return false;
 curSlot=i;G=g;G.bank=G.bank||0;G.dex=G.dex||{};G.ach=G.ach||{};G.st=G.st||{kills:0};for(const k in G.ch)if(G.ch[k].x===undefined)G.ch[k].x=null;script=null;dlg=null;menu=null;shop=null;endCard=null;
 fade(()=>{mode='field';B=null;enterMap(G.map,G.x,G.y,G.d)},null);return true;
}
function deleteSlot(i){try{localStorage.removeItem(slotKey(i))}catch(e){}refreshSlots()}
function pickSlot(i){
 tm.sc=i;
 if(!slotInfo[i])startNew(i,null);else{sfx('ok');tgo('act')}
}
function slotActions(i){
 const m=slotInfo[i];if(!m)return[];
 const a=[{t:'이어하기',go:()=>{sfx('ok');loadGame(i)}},{t:'새로 시작',go:()=>askConf('슬롯 '+(i+1)+'의 기존 데이터는 새로 저장할 때 덮어씌워집니다. 새로 시작할까요?',()=>startNew(i,null),'act')}];
 if(m.clear)a.push({t:'뉴게임+ (능력치 계승)',go:()=>startNew(i,'ng')});
 a.push({t:'삭제',go:()=>askConf('슬롯 '+(i+1)+'을 삭제할까요?',()=>{deleteSlot(i);sfx('cancel');tgo('slots')},'act')});
 a.push({t:'취소',go:()=>{sfx('cancel');tgo('slots')}});
 return a;
}
function drawSlotsUI(cur,title,tap){
 fullBox(title);
 for(let i=0;i<SLOTS;i++){
  const y=26+i*48,m=slotInfo[i],sel=i===cur;
  box(10,y,W-20,44,sel?.98:.8);
  if(sel){ctx.fillStyle='rgba(115,230,223,.35)';ctx.fillRect(11,y+1,W-22,42)}
  tx('SLOT '+(i+1),18,y+5,{s:9,c:sel?'#ffd54f':'#d6f8f6'});
  if(m){
   tx(m.map+' ('+m.era+')',W-18,y+5,{s:8,a:'right'});
   tx('Lv '+m.lv+'   '+m.gold+'G   '+fmtTime(m.time),18,y+18,{s:8,c:'#d6f8f6'});
   tx(m.party.join(' · ')+(m.ng?'   NG+'+m.ng:'')+(m.clear?'   ★ 클리어':''),18,y+30,{s:7,c:'#9fe8b0'});
  }else tx('— 비어 있음 —',W/2,y+20,{s:8,a:'center',c:'#819190'});
  R(10,y,W-20,44,()=>tap(i));
 }
}
