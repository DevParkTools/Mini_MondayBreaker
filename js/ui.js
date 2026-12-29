'use strict';
function btnTalk(){
 return['빨간 버튼이다. "절대 누르지 마세요"라고 적혀 있다.','미나|…누르지 말래. 하루, 누르지 마.','하루|…',{ch:['누른다','참는다'],on:i=>i===0?[()=>chaos()]:['하루|…참았다. 대단한 인내심이다.','미나|근데 지금 눌러 보고 싶은 눈빛인데?']}];
}
function workshop1(){
 return['모르페|왔군. 5분 지각이야. 처음부터 다시 설명하지.','모르페|회의가 끝나면 다들 집에 가 버린다. 그러면 나는 혼자 남는다.','보르|그래서 500년을 붙잡았나! 도시락이 다 식었다!','미나|끝나야 다음에 또 만나죠!','하루|회의 끝났습니다. 비켜요, 모르페!',{battle:{ids:['morphe'],bg:'work'}},'모르페|하나만… 더…','모르페|아니… 이상입니다…',()=>{FL().boss2=1;sfx('time')},'보르|종이 울린다. 회의 종료 종소리다!','미나|균열이 닫히기 전에 돌아가자, 하루!',
  ()=>{bgm('');fade(()=>{enterMap('solla',13,12,0);bgm('ending')},nextStep,'#fff',.9);return'wait'},
  '(시계탑의 종소리가 솔라 마을에 울려 퍼진다. 오후 6시 정각. 회의가 끝났다.)','오르딘|끝났다… 정말 끝났어. 하루, 미나, 도시락 기사님. 고맙다.','미나|회의록 마지막 줄 적을게. “이상 없음, 회의 종료.”','보르|500년 만에 배달 완료다.','하루|그럼 다음 회의는… 잡지 말죠.',()=>{G.cleared=1;endCard={t:0};return'wait'}];
}
function toastMsg(s){toast={s,t:1.8}}
function showSay(s){const i=s.indexOf('|'),name=i>0?s.slice(0,i):'',text=i>0?s.slice(i+1):s;dlg={name,text,lines:wrapText(text,portrait?150:288),n:0,choice:null}}
function openRoot(b){
 const root={k:'root',cur:0,who:b,prev:null};
 const sub=(items)=>{B.ui={k:'sub',cur:0,who:b,prev:root,items}};
 const sks=Object.keys(SK).filter(k=>SK[k].who===b.id&&SK[k].lv<=b.c.lv);
 const cbs=availCombos(b);
 const its=Object.keys(G.items).filter(k=>IT[k].k==='use'&&!IT[k].boost);
 root.items=[
  {t:'공격',go:()=>startTgt(root,'e',t=>qAct({type:'atk',actor:b,targets:[t]}))},
  {t:'기술',dis:!sks.length,go:()=>sub(sks.map(k=>{const s=SK[k];return{t:s.n,r:'MP'+s.mp,dis:b.c.mp<s.mp,go:()=>{
    const cur=B.ui,go=t=>{b.c.mp-=s.mp;qAct({type:'skill',actor:b,sk:s,targets:Array.isArray(t)?t:[t]})};
    if(s.tg==='one')startTgt(cur,'e',go);else if(s.tg==='all')go(aliveE());else if(s.tg==='ally')startTgt(cur,'a',go);else go(aliveP())}}}))},
  {t:'콤보',dis:!cbs.length,go:()=>sub(cbs.map(k=>{const cb=CB[k];return{t:cb.n,r:'MP'+cb.mp,go:()=>{
    const cur=B.ui,ps=cb.who.map(id=>B.party.find(x=>x.id===id)),go=t=>{ps.forEach(p=>p.c.mp-=cb.mp);qAct({type:'combo',actor:b,actors:ps,cb,targets:Array.isArray(t)?t:[t]})};
    if(cb.tg==='one')startTgt(cur,'e',go);else go(aliveE())}}}))},
  {t:'아이템',dis:!its.length,go:()=>sub(its.map(k=>{const it=IT[k];return{t:it.n,r:'×'+G.items[k],go:()=>{startTgt(B.ui,it.rev?'d':'a',t=>{if(!have(k))return;take(k);qAct({type:'item',actor:b,item:it,targets:[t]})})}}}))},
  {t:'자동',go:()=>{B.auto=true;B.bnr={s:'자동 전투 (B: 해제)',t:1.5};autoAct(b)}},
  {t:'공명',dis:B.reso<100,go:()=>qAct({type:'reso',actor:b,targets:[]})},
  {t:'도망',dis:B.boss,go:()=>qAct({type:'flee',actor:b,targets:[]})}
 ];
 B.ui=root;
}
function goTitle(){fade(()=>{mode='title';G=null;script=null;dlg=null;menu=null;shop=null;B=null;endCard=null;refreshSlots();tgo('main');bgm('title')},null)}
function titleMain(){return[{t:'시작하기',go:()=>{sfx('ok');refreshSlots();tm.sc=clamp(curSlot,0,SLOTS-1);tgo('slots')}},{t:'온라인 대전',go:()=>{sfx('ok');Match.open()}},{t:'설정',go:()=>{sfx('ok');tm.oc=0;tgo('opt')}},...(DPRotate.can?[{t:'화면 회전',go:()=>{sfx('ok');DPRotate.toggle()}}]:[])]}
function titleList(){
 if(tm.s==='main')return titleMain();
 if(tm.s==='act')return slotActions(tm.sc);
 if(tm.s==='conf')return[{t:'예',go:()=>tm.cf.fn()},{t:'아니오',go:()=>{sfx('cancel');tgo(tm.cf.back)}}];
 return[];
}
function titleUpd(acts){
 for(const a of acts){
  if(tm.s==='opt'){
   if(a==='cancel'){sfx('cancel');tgo('main')}
   else{const n=optItems().length;if(a==='up'||a==='down'){tm.oc=(tm.oc+(a==='up'?n-1:1))%n;sfx('sel')}else if(optChange(tm.oc,a)){sfx('cancel');tgo('main')}}
   continue;
  }
  if(tm.s==='slots'){
   if(a==='up'||a==='down'){tm.sc=(tm.sc+(a==='up'?SLOTS-1:1))%SLOTS;sfx('sel')}
   else if(a==='cancel'){sfx('cancel');tgo('main')}
   else if(a==='ok')pickSlot(tm.sc);
   continue;
  }
  const L=titleList();
  if(a==='up'||a==='down'){tm.cur=(tm.cur+(a==='up'?L.length-1:1))%L.length;sfx('sel')}
  else if(a==='ok')L[tm.cur].go();
  else if(a==='cancel'&&tm.s!=='main'){sfx('cancel');tgo(tm.s==='conf'?tm.cf.back:'slots')}
 }
}
function openMenu(){if(dlg||trans||P.mv||script||menu)return;sfx('ok');refreshSlots();menu=[{k:'root',cur:0}]}
function menuUpd(acts){
 for(const a of acts){
  const u=mtop();if(!u)return;
  if(a==='cancel'&&u.k!=='pick'&&u.k!=='confirm'){if(u.k==='equip'&&u.mode===1){u.mode=0;sfx('cancel')}else mpop();continue}
  if(a==='cancel'){mpop();continue}
  switch(u.k){
  case'root':{
   nav(u,a,ROOT.length);if(portrait){if(a==='left')u.cur=Math.max(0,u.cur-6);if(a==='right')u.cur=Math.min(ROOT.length-1,u.cur+6)}
   if(a==='ok')rootGo(ROOT[u.cur][0]);break}
  case'items':{
   const L=invList();if(!L.length)break;nav(u,a,L.length);
   if(a==='ok'){const k=L[u.cur];if(IT[k].k==='use')mpush({k:'pick',fn:id=>{useItem(k,id);if(!have(k)){mpop()}}});else sfx('buzz')}break}
  case'skills':{
   cyc(u,a,'ci',G.party.length)&&(u.cur=0);const id=G.party[u.ci],L=skillsOf(id);if(L.length)nav(u,a,L.length);
   if(a==='ok'&&L.length){const s=SK[L[clamp(u.cur,0,L.length-1)]];if(s.heal)mpush({k:'pick',fn:t=>{const c=G.ch[id];if(c.mp<s.mp){sfx('buzz');return}const tc=G.ch[t],ts=stats(t,tc);if(tc.hp<=0||tc.hp>=ts.mhp){sfx('buzz');return}c.mp-=s.mp;tc.hp=Math.min(ts.mhp,tc.hp+Math.round(s.heal[0]+stats(id,c).mag*s.heal[1]));sfx('heal')}});else sfx('buzz')}break}
  case'equip':{
   const id=G.party[u.ci];
   if(u.mode===0){if(cyc(u,a,'ci',G.party.length))u.cur=0;if(a==='up'||a==='down'){u.slot=(u.slot+(a==='down'?1:2))%3;sfx('sel')}if(a==='ok'){u.mode=1;u.cur=0;sfx('ok')}}
   else{const L=equipCands(id,u.slot),n=L.length+(u.slot>0?1:0);
    if(n)nav(u,a,n);
    if(a==='ok'&&n){const c=G.ch[id],f=['w','a','x'][u.slot],k=L[u.cur];
     if(k===undefined){if(u.slot===1){if(c.a!=='cloth'){give(c.a);c.a='cloth'}}else if(c.x){give(c.x);c.x=null}}
     else{take(k);if(c[f])give(c[f]);c[f]=k}
     const s=stats(id,c);c.hp=Math.min(c.hp,s.mhp);c.mp=Math.min(c.mp,s.mmp);sfx('ok');u.mode=0}}break}
  case'dex':{const n=Object.keys(ED).length;nav(u,a,n);break}
  case'status':cyc(u,a,'ci',G.party.length);break;
  case'quest':{const L=QUESTS.filter(q=>q.st(G.flags)>0);if(L.length)nav(u,a,L.length);break}
  case'opt':{
   const n=optItems().length;
   if(a==='up'||a==='down')nav(u,a,n);
   else if(optChange(u.cur,a)){mpop();break}
   break}
  case'ach':nav(u,a,ACH.length);break;
  case'slots':{
   nav(u,a,SLOTS);
   if(a==='ok'){const i=u.cur;
    if(u.mode==='save'){
     if(slotInfo[i]&&i!==curSlot)mpush({k:'confirm',cur:1,msg:'슬롯 '+(i+1)+'의 데이터를 덮어쓸까요?',fn:()=>{doSave(i);menu=[{k:'root',cur:0}]}});
     else doSave(i)}
    else{if(!slotInfo[i])sfx('buzz');else mpush({k:'confirm',cur:1,msg:'슬롯 '+(i+1)+'을 불러올까요?',fn:()=>loadGame(i)})}}
   break}
  case'pick':{const n=G.party.length;nav(u,a,n);if(a==='ok')u.fn(G.party[u.cur||0]);break}
  case'confirm':if(a==='up'||a==='down'||a==='left'||a==='right'){u.cur=1-u.cur;sfx('sel')}else if(a==='ok'){if(u.cur===0){menu=null;sfx('ok');u.fn()}else mpop()}break;
  }
 }
}
function fullBox(t){box(4,4,W-8,H-8);tx(t,W/2,9,{a:'center',c:'#ffd54f',s:9})}
function drawMenu(){
 const u=mtop();
 if(u.k==='root'){
  const items=ROOT.map(r=>({t:r[1],ic:ROOT_IC[r[0]],dis:r[0]==='load'&&!hasSave()}));
  if(portrait){
   box(4,4,172,126);G.party.forEach((id,i)=>memRow(id,12,10+i*40,156));
   box(4,134,172,82);items.forEach((it,i)=>{const col=i>=6?1:0,r=i%6,x=12+col*84,y=140+r*12;
    if(i===u.cur){ctx.fillStyle='rgba(115,230,223,.45)';ctx.fillRect(x-2,y-1,80,12);tx('▶',x,y+1,{s:7,c:'#ffd54f'})}
    ico(it.ic,x+8,y+1.5,9,it.dis?'#819190':'#cfe3ff');tx(it.t,x+20,y+1,{c:it.dis?'#819190':'#fff'});R(x-2,y-1,80,12,()=>{u.cur=i;rootGo(ROOT[i][0])})});
   box(4,220,172,40);tx(MAPS[G.map].name,12,226,{s:8});tx(G.gold+' G',168,226,{a:'right',c:'#ffd54f'});tx('플레이 '+fmtTime(G.time),12,240,{s:7,c:'#d6f8f6'});
  }else{
   box(4,4,84,126);slist(items,12,8,68,u.cur,11,{rh:11,tap:i=>{u.cur=i;rootGo(ROOT[i][0])}});
   box(92,4,224,126);G.party.forEach((id,i)=>memRow(id,102,10+i*40,206));
   box(4,134,312,42);tx(MAPS[G.map].name+(MAPS[G.map].era==='past'?' (과거)':''),12,140,{s:8});tx(G.gold+' G',308,140,{a:'right',c:'#ffd54f'});
   tx('플레이 '+fmtTime(G.time),12,153,{s:7,c:'#d6f8f6'});
   const q=QUESTS.find(q=>q.st(G.flags)===1&&(q.t==='시계탑 폐허 조사'||q.t==='첫 회의장으로'));if(q)tx('목표: '+q.d(G.flags),12,164,{s:7,c:'#9fe8b0'});
  }
 }else if(u.k==='items'){
  fullBox('아이템');const L=invList();
  if(!L.length)tx('가진 아이템이 없다.',W/2,60,{a:'center'});
  else{const rows=portrait?14:9;slist(L.map(k=>({t:IT[k].n,ic:itIc(k),r:'×'+G.items[k],c:IT[k].k==='key'?'#ffd98a':'#fff'})),12,24,W-32,u.cur,rows,{tap:i=>{u.cur=i;aq.push('ok')}});
   const k=L[clamp(u.cur,0,L.length-1)];tx(IT[k].d||'',12,H-22,{s:8,c:'#d6f8f6'})}
  tx(G.gold+' G',W-12,9,{a:'right',c:'#ffd54f'});
 }else if(u.k==='skills'){
  const id=G.party[u.ci];fullBox('기술 — '+CH[id].n+'  ◀ ▶');
  R(4,4,W/2,16,()=>{aq.push('left')});R(W/2,4,W/2,16,()=>{aq.push('right')});
  const L=skillsOf(id);
  slist(L.map(k=>({t:SK[k].n,r:'MP'+SK[k].mp,c:SK[k].heal?'#9fe8b0':'#fff'})),12,26,W-32,clamp(u.cur,0,L.length-1),8,{tap:i=>{u.cur=i;aq.push('ok')}});
  if(L.length)tx(SK[L[clamp(u.cur,0,L.length-1)]].d,12,H-34,{s:8,c:'#d6f8f6'});
  let y=H-22;Object.keys(CB).filter(k=>CB[k].who.includes(id)&&G.ch[id].lv>=CB[k].lv).forEach(k=>{tx('콤보: '+CB[k].n+' ('+CB[k].who.map(w=>CH[w].n).join('+')+')',12,y,{s:7,c:'#ffb870'});y-=0});
 }else if(u.k==='equip'){
  const id=G.party[u.ci],c=G.ch[id],s=stats(id,c);fullBox('장비 — '+CH[id].n+'  ◀ ▶');
  R(4,4,W/2,16,()=>{aq.push('left')});R(W/2,4,W/2,16,()=>{aq.push('right')});
  tx('공격 '+s.atk+'  마력 '+s.mag+'  방어 '+s.def+'  속도 '+s.spd,12,24,{s:8,c:'#d6f8f6'});
  const sl=[{t:'무기',ic:'sword',r:IT[c.w].n},{t:'방어구',ic:'shield',r:IT[c.a].n},{t:'장신구',ic:'ring',r:c.x?IT[c.x].n:'없음'}];
  slist(sl,12,40,W-32,u.mode===0?u.slot:-1,3,{tap:i=>{u.slot=i;u.mode=0;aq.push('ok')}});
  if(u.mode===1){
   const L=equipCands(id,u.slot),items=L.map(k=>({t:IT[k].n,ic:itIc(k),r:IT[k].d}));if(u.slot>0)items.push({t:'(벗기)'});
   box(8,84,W-16,H-92);
   if(!items.length)tx('착용 가능한 장비가 없다.',W/2,90,{a:'center'});
   else slist(items,16,92,W-36,u.cur,portrait?14:6,{tap:i=>{u.cur=i;aq.push('ok')}});
  }
 }else if(u.k==='status'){
  const id=G.party[u.ci],c=G.ch[id],s=stats(id,c);fullBox('상태  ◀ ▶');
  R(4,4,W/2,16,()=>{aq.push('left')});R(W/2,4,W/2,16,()=>{aq.push('right')});
  memRow(id,12,24,W-32);
  let y=56;for(const l of['레벨 '+c.lv+(c.lv<MAXLV?'   다음까지 EXP '+(xpNeed(c.lv)-c.xp):'  (MAX)'),'공격 '+s.atk+'   마력 '+s.mag,'방어 '+s.def+'   속도 '+s.spd,'무기: '+IT[c.w].n,'방어구: '+IT[c.a].n,'장신구: '+(c.x?IT[c.x].n:'없음')]){tx(l,12,y,{s:8});y+=12}
  y+=4;tx('습득 기술',12,y,{c:'#ffd54f'});y+=12;skillsOf(id).forEach(k=>{tx(SK[k].n+'  MP'+SK[k].mp,16,y,{s:7});y+=10});
 }else if(u.k==='dex'){
  fullBox('몬스터 도감');const L=Object.keys(ED),cc=clamp(u.cur,0,L.length-1),seen=L.filter(k=>(G.dex||{})[k]).length;
  tx(seen+' / '+L.length,W-12,9,{a:'right',s:8,c:'#9fe8b0'});
  slist(L.map(k=>{const n=(G.dex||{})[k]||0;return{t:n?ED[k].n:'???',r:n?'×'+n:'',c:n?'#fff':'#819190'}}),12,24,W-32,cc,portrait?12:7,{tap:i=>{u.cur=i}});
  const k=L[cc],n=(G.dex||{})[k]||0;box(8,H-46,W-16,38);
  if(n)tx('HP '+ED[k].hp+'   공격 '+ED[k].atk+'   방어 '+ED[k].def+'   약점: '+(ED[k].w||'없음'),14,H-40,{s:8,c:'#cfe3ff'});else tx('아직 만나지 못했다.',14,H-40,{s:8,c:'#819190'});
 }else if(u.k==='quest'){
  fullBox('퀘스트');const L=QUESTS.filter(q=>q.st(G.flags)>0);
  if(!L.length)tx('진행 중인 퀘스트가 없다.',W/2,60,{a:'center'});
  else{slist(L.map(q=>({t:q.t,r:q.st(G.flags)===2?'완료':'진행',c:q.st(G.flags)===2?'#819190':'#fff'})),12,24,W-32,clamp(u.cur,0,L.length-1),6,{tap:i=>{u.cur=i}});
   const q=L[clamp(u.cur,0,L.length-1)];box(8,H-62,W-16,54);wrapText(q.d(G.flags),W-36,8).forEach((l,i)=>tx(l,14,H-56+i*11,{s:8,c:'#cfe3ff'}))}
 }else if(u.k==='opt'){
  drawOpt(u.cur,i=>{u.cur=i;aq.push('ok')});
 }else if(u.k==='slots'){
  drawSlotsUI(u.cur,u.mode==='save'?'저장할 슬롯 선택':'불러올 슬롯 선택',i=>{u.cur=i;aq.push('ok')});
 }else if(u.k==='ach'){
  fullBox('업적');const n=ACH.filter(a=>G.ach[a.id]).length;tx(n+' / '+ACH.length,W-12,9,{a:'right',s:8,c:'#9fe8b0'});
  const cc=clamp(u.cur,0,ACH.length-1);
  slist(ACH.map(a=>({t:G.ach[a.id]?'★ '+a.t:'☆ '+a.t,r:G.ach[a.id]?'달성':'',c:G.ach[a.id]?'#ffd54f':'#adb8b8'})),12,24,W-32,cc,portrait?13:7,{tap:i=>{u.cur=i}});
  box(8,H-34,W-16,26);tx(ACH[cc].d,14,H-28,{s:8,c:'#cfe3ff'});
 }else if(u.k==='pick'){
  const w=portrait?160:200,h=G.party.length*30+10,x=(W-w)/2,y=(H-h)/2;box(x,y,w,h);
  G.party.forEach((id,i)=>{if(i===(u.cur||0)){ctx.fillStyle='rgba(115,230,223,.4)';ctx.fillRect(x+3,y+4+i*30,w-6,28)}memRow(id,x+10,y+6+i*30,w-20);R(x,y+4+i*30,w,28,()=>{u.cur=i;aq.push('ok')})});
 }else if(u.k==='confirm'){
  const w=portrait?160:220,x=(W-w)/2,y=H/2-30;box(x,y,w,64);
  wrapText(u.msg,w-20,8).forEach((l,i)=>tx(l,x+10,y+7+i*11,{s:8}));
  slist([{t:'예'},{t:'아니오'}],x+10,y+38,w-20,u.cur,2,{tap:i=>{u.cur=i;aq.push('ok')}});
 }
}
function openShop(id){shop={ids:SHOPS[id],cur:0,sell:false}}
function shopUpd(acts){
 for(const a of acts){
  const L=shopList();
  if(a==='left'||a==='right'){shop.sell=!shop.sell;shop.cur=0;sfx('sel')}
  else if(a==='up'||a==='down'){if(L.length)nav(shop,a,L.length)}
  else if(a==='ok'){const k=L[shop.cur];if(!k){sfx('buzz');continue}const it=IT[k];
   if(shop.sell){G.gold+=Math.floor(it.p/2);take(k);sfx('buy');shop.cur=clamp(shop.cur,0,Math.max(0,shopList().length-1))}
   else if(G.gold>=it.p){G.gold-=it.p;give(k);sfx('buy')}else sfx('buzz')}
  else if(a==='cancel'){sfx('cancel');shop=null;nextStep()}
 }
}
function drawShop(){
 fullBox(shop.sell?'상점 — 판매  ◀ ▶':'상점 — 구매  ◀ ▶');tx(G.gold+' G',W-12,9,{a:'right',c:'#ffd54f'});
 R(4,4,W/2,16,()=>{shop.sell=false;shop.cur=0;sfx('sel')});R(W/2,4,W/2,16,()=>{shop.sell=true;shop.cur=0;sfx('sel')});
 const L=shopList();
 if(!L.length){tx('팔 수 있는 물건이 없다.',W/2,60,{a:'center'});tx('(B: 나가기)',W-12,H-14,{s:7,a:'right',c:'#adf1ec'});return}
 slist(L.map(k=>shop.sell?{t:IT[k].n,ic:itIc(k),r:Math.floor(IT[k].p/2)+'G  ×'+G.items[k]}:{t:IT[k].n,ic:itIc(k),r:IT[k].p+'G',dis:G.gold<IT[k].p}),12,24,W-32,shop.cur,portrait?12:8,{tap:i=>{shop.cur=i;aq.push('ok')}});
 const k=L[clamp(shop.cur,0,L.length-1)],it=IT[k];
 let d=it.d||'';if(it.who)d+='  ('+CH[it.who].n+' 전용)';
 wrapText(d,W-24,8).forEach((l,i)=>tx(l,12,H-34+i*11,{s:8,c:'#d6f8f6'}));
 tx('보유 '+(G.items[k]||0)+'   (B: 나가기)',W-12,H-14,{s:7,a:'right',c:'#adf1ec'});
}
function drawTitleBg(){
 if(tm.s!=="main"){g.fillStyle="#1a4a47";g.fillRect(0,0,W,H);return}
 g.fillStyle="#24605c";g.fillRect(0,0,W,H);return;
 const hz=Math.floor(H*.74);
 const A=[18,10,46],Bc=[74,30,104],C=[255,122,90],Dd=[255,196,120];
 for(let y=0;y<hz;y+=2){const t=y/hz;let c;if(t<.55){const u=t/.55;c=A.map((v,k)=>v+(Bc[k]-v)*u)}else if(t<.88){const u=(t-.55)/.33;c=Bc.map((v,k)=>v+(C[k]-v)*u)}else{const u=(t-.88)/.12;c=C.map((v,k)=>v+(Dd[k]-v)*u)}g.fillStyle='rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';g.fillRect(0,y,W,2)}
 for(let i=0;i<60;i++){const sy=(i*131)%Math.floor(hz*.55);rect(g,(i*73)%W,sy,1,1,Math.sin(tt*2+i)>0?'#fff':'#a0bab9')}
 const cx=Math.floor(OX+UW/2),cy=Math.floor(hz-(portrait?58:34)),s=portrait?.95:1.05;
 g.globalAlpha=.25;disc(g,cx,cy,Math.round(78*s),'#ff9a7a');g.globalAlpha=1;
 g.drawImage(OS.clock,Math.round(cx-64*s),Math.round(cy-64*s),Math.round(128*s),Math.round(128*s));
 const a1=tt*.5,a2=tt*.05-1.57;
 line(g,cx,cy,cx+Math.cos(a1)*40*s,cy+Math.sin(a1)*40*s,'#38625f');line(g,cx,cy,cx+Math.cos(a2)*28*s,cy+Math.sin(a2)*28*s,'#c9453b');disc(g,cx,cy,2,'#1d3f3d');
 const ck=[[-30,-46,-8,-22],[-8,-22,-18,-4],[-18,-4,6,14],[6,14,-2,40],[20,-50,12,-26],[12,-26,30,-10]];
 for(const k of ck)line(g,Math.round(cx+k[0]*s),Math.round(cy+k[1]*s),Math.round(cx+k[2]*s),Math.round(cy+k[3]*s),'#112a29');
 for(let L=0;L<2;L++){let x=-6,sd=L?7:3;while(x<W){sd=(sd*1103515245+12345)&0x7fffffff;const bw=10+sd%14,bh=(L?14:26)+(sd>>4)%(L?26:44),by=hz-bh+(L?6:0);rect(g,x,by,bw,H-by,L?'#0e2220':'#1d413e');
  if(L)for(let wy=by+4;wy<hz+4;wy+=5)for(let wx=x+2;wx<x+bw-2;wx+=4){const on=((wx*7+wy*13+(sd>>8))%5===0)&&Math.sin(tt*.7+wx*3+wy)>-.7;if(on)rect(g,wx,wy,2,2,'#ffd98a')}
  x+=bw+1+(sd>>6)%3}}
 rect(g,0,hz+5,W,H-hz-5,'#091514');
 for(let i=0;i<9;i++){const fx=((i*61+Math.sin(tt*.8+i*2)*14)%W+W)%W,fy=((tt*14+i*53)%(hz+10))-6;rect(g,Math.round(fx),Math.round(fy),7,8,'#f2fdfc');rect(g,Math.round(fx),Math.round(fy),7,3,'#e0403a');rect(g,Math.round(fx)+2,Math.round(fy)+5,3,1,'#64908d')}
 for(let i=0;i<14;i++)rect(g,Math.floor((i*53+Math.sin(tt+i)*6+W)%W),Math.floor(hz-((tt*10+i*37)%hz)),1,1,i%3?'#ffd98a':'#fff2c0');
 vignette();
}
function drawLogo(cx,y,sz){
 ctx.save();ctx.textAlign='center';ctx.textBaseline='top';
 const f=n=>'900 '+n+'px '+FONT;
 const lay=[['회의가',sz,['#fff3b0','#ffb92e'],0],['500년째',sz*1.18,['#ffb0a0','#ff3a2a'],1]];
 let yy=y;
 for(const L of lay){
  ctx.font=f(L[1]);const ch=[...L[0]],cw=L[1]*.98,x0=cx-cw*(ch.length-1)/2;
  ch.forEach((c,i)=>{const bx=x0+i*cw+(L[3]?(Math.sin(tt*30+i*5)*(Math.sin(tt*1.3)>.92?1.5:.25)):0),by=yy+Math.sin(tt*3+i*1.1+L[3]*2)*1.6;
   ctx.font=f(L[1]);ctx.lineJoin='round';
   ctx.lineWidth=L[1]*.28;ctx.strokeStyle='#123532';ctx.strokeText(c,bx,by+2);
   ctx.lineWidth=L[1]*.2;ctx.strokeStyle='#fff';ctx.strokeText(c,bx,by);
   const gr=ctx.createLinearGradient(0,by,0,by+L[1]);gr.addColorStop(0,L[2][0]);gr.addColorStop(1,L[2][1]);ctx.fillStyle=gr;ctx.fillText(c,bx,by)});
  if(L[3]){ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.beginPath();const w=cw*ch.length*.5;ctx.moveTo(cx-w*.5,yy+L[1]*.15);ctx.lineTo(cx-w*.2,yy+L[1]*.5);ctx.lineTo(cx-w*.32,yy+L[1]*.62);ctx.lineTo(cx+w*.1,yy+L[1]*.98);ctx.stroke()}
  yy+=L[1]*1.12}
 ctx.font=f(sz*.36);ctx.fillStyle='#c6f5f2';const t='M O N D A Y   B R E A K E R';ctx.lineWidth=3;ctx.strokeStyle='#123532';ctx.strokeText(t,cx,yy+1);ctx.fillText(t,cx,yy+1);
 const tw2=ctx.measureText(t).width;ctx.fillStyle='rgba(198,245,242,.5)';ctx.fillRect(cx-tw2/2-26,yy+sz*.18,20,1);ctx.fillRect(cx+tw2/2+6,yy+sz*.18,20,1);
 ctx.restore();return yy+sz*.36+11;
}
function drawTitleChars(cx,y){
 ctx.imageSmoothingEnabled=true;
 const L=portrait?[['haru',-46,0],['mina',0,-4],['bor',46,0]]:[['haru',-118,0],['mina',86,-2],['bor',122,0]];
 for(const[id,dx,dy]of L){const im=getPerson(CH[id].sty,2,0),b=Math.abs(Math.sin(tt*2.2+dx))*2;
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(cx+dx,y+42,18,4,0,0,7);ctx.fill();
  ctx.drawImage(im,cx+dx-24,y+dy-b,48,48)}
 ctx.imageSmoothingEnabled=true;
}
function drawPopup(L,cur,msg,tap){
 const w=portrait?160:210,lines=msg?wrapText(msg,w-16,8):[],h=lines.length*11+L.length*14+14,x=(W-w)/2,y=(H-h)/2;
 R(0,0,W,H,()=>aq.push('cancel'));
 box(x,y,w,h,.99);
 lines.forEach((l,i)=>tx(l,x+8,y+6+i*11,{s:8,c:'#ffd54f'}));
 slist(L.map(i=>({t:i.t})),x+10,y+8+lines.length*11,w-20,cur,L.length,{rh:14,s:9,tap});
}
function drawTitleUI(){
 const s=tm.s;
 if(s==='main'){
  const land=FW>FH*1.1,L=titleMain(),bh=land?24:25,bw=land?132:142,bcx=land?-OX+FW*.74:W/2,y0=-OY+FH-L.length*(bh+5)-(land?10:18);
  ctx.save();ctx.translate(-OX,-OY);KV.draw(ctx,FW,FH,tt,y0+OY-4,2);ctx.restore();
  L.forEach((it,k)=>{const sel=k===tm.cur,bx=bcx-bw/2,by=y0+k*(bh+5),pu=sel?Math.sin(tt*5)*.8:0;
   ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=5;ctx.shadowOffsetY=2;
   const gr=ctx.createLinearGradient(0,by,0,by+bh);if(!k){gr.addColorStop(0,'#ff935f');gr.addColorStop(1,'#f0602a')}else{gr.addColorStop(0,'#fff7dc');gr.addColorStop(1,'#e8dcb4')}
   ctx.fillStyle=gr;rr(bx-pu,by-pu,bw+pu*2,bh+pu*2,bh/2);ctx.fill();ctx.restore();
   ctx.strokeStyle='#1d1630';ctx.lineWidth=2;rr(bx-pu+.5,by-pu+.5,bw+pu*2-1,bh+pu*2-1,bh/2);ctx.stroke();
   ico(['play','sword','gear'][k],bx+12,by+bh/2-5,10,k?'#173b3a':'#fff');
   tx(it.t,bx+bw/2+6,by+bh/2-6,{s:11,a:'center',c:k?'#173b3a':'#fff',sh:!k});
   R(bx,by,bw,bh,()=>{tm.cur=k;it.go()});regs[regs.length-1].o=1});
  }else if(s==='opt')drawOpt(tm.oc,i=>{tm.oc=i;aq.push('ok')});
 else{
  drawSlotsUI(tm.sc,'슬롯 선택  (X: 뒤로)',i=>{if(tm.s==='slots')pickSlot(i)});
  if(s==='act')drawPopup(titleList(),tm.cur,'슬롯 '+(tm.sc+1),i=>{tm.cur=i;aq.push('ok')});
  else if(s==='conf')drawPopup(titleList(),tm.cur,tm.cf.msg,i=>{tm.cur=i;aq.push('ok')});
 }
}
function drawHud(){
 const s=goalText(),w=tw(s,8)+26;
 box(6,6,w,16,.82);ico('flag',11,9,10,'#ffd54f');tx(s,25,10,{s:8});
 if(saveFlash>0){ctx.globalAlpha=Math.min(1,saveFlash);ico('disk',W-18,8,11,'#9fe8b0');ctx.globalAlpha=1}
 if(G.time<50&&!script){
  const tc=document.body.classList.contains('touch'),a=G.time>40?(50-G.time)/10:1;
  const parts=tc?[['joy','이동: 왼쪽 스틱'],['play','확인: A'],['bag','메뉴: ☰']]:[['joy','이동: 방향키/WASD'],['play','확인: Z'],['bag','메뉴: X']];
  const ws=parts.map(p=>tw(p[1],7)+14),tot=ws.reduce((x,y)=>x+y,0)+8,bx=(W-tot)/2,by=H-26;
  ctx.globalAlpha=a;box(bx,by,tot,15,.85);let xx=bx+6;
  parts.forEach((p,i)=>{ico(p[0],xx,by+3,8,'#adf1ec');tx(p[1],xx+10,by+4,{s:7,c:'#ebfcfa'});xx+=ws[i]});
  ctx.globalAlpha=1;
 }
}
