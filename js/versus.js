const MEETING=[['jelly','bat'],['gearrat','gearrat'],['bat','jelly','bat'],['ironbug','wisp'],['golem'],['ghost','wisp'],['ironbug','ghost'],['morphe'],['ghost','ghost'],['eternal']];
let meetDamage=0,meetIdx=0;
const baseMeetUpd=btUpd,baseMeetHurt=hurt,baseMeetWin=victory,baseMeetEnd=endBattle;
const openMeeting=()=>{
 const ids=MEETING[meetIdx%MEETING.length],boss=ids.length===1;
 startBattle(ids,{bg:boss?'tower':'work',boss});
};
const refill=rate=>G.party.forEach(id=>{const c=G.ch[id],s=stats(id,c);c.hp=Math.min(s.mhp,Math.max(1,c.hp)+Math.round(s.mhp*rate));c.mp=Math.min(s.mmp,c.mp+Math.round(s.mmp*rate))});
btUpd=(dt,acts)=>{
 if(Match.frozen)return;
 if(Match.playing&&B){
  B.auto=false;
  if(acts.includes('menu')||(acts.includes('cancel')&&!B.ui))Match.askQuit();
 }
 baseMeetUpd(dt,acts);
 if(Match.playing&&B&&B.state==='lose'){refill(1);openMeeting();MP.toast('전원 회의실로 복귀했습니다')}
};
hurt=(t,r)=>{
 const before=t.c.hp;
 baseMeetHurt(t,r);
 if(Match.live&&t.side==='e')meetDamage+=before-t.c.hp;
};
victory=()=>{
 if(!Match.playing){baseMeetWin();return}
 meetIdx++;refill(.35);sfx('win');openMeeting();
};
endBattle=win=>{
 if(!Match.playing){baseMeetEnd(win);return}
 openMeeting();
};
const MP=Match.setup({
 game:'Mini_MondayBreaker',title:'회의 먼저 끝내기',desc:'같은 순서로 나오는 안건을 100초 동안 처리합니다. 준 피해가 많은 쪽이 이깁니다. 400점마다 상대 파티를 졸리게 합니다.',
 rule:'score',time:100,aiScore:[700,1300,2100],aiStep:7,attackEvery:400,attackText:'상대가 안건을 추가했습니다',
 theme:{accent:'#ff7a3d',accentInk:'#fff',bg:'#fff7dc',ink:'#173b3a',line:'#1d1630',font:'"Noto Sans KR",system-ui,sans-serif'},hudTop:100,hudLand:'top:6px'
},{
 prepare(){
  meetDamage=0;meetIdx=0;OPT.bs=0;OPT.atb=0;OPT.diff=1;
  G=newG();joinParty('mina',1);joinParty('bor',1);
  G.party.forEach(id=>{G.ch[id]=mkCh(id,7)});
  G.items={potion:5};G.flags.tutB=1;G.st.kills=1;
  trans=null;dlg=null;menu=null;shop=null;mini=null;endCard=null;script=null;
  mode='battle';openMeeting();
 },
 score:()=>meetDamage,
 attacked(){
  if(!B)return;
  B.party.forEach(p=>{if(!p.dead){p.buffs.slow=5;if(!p.rdy)p.gauge*=.4;pop(p,'졸림','#9ff',-10)}});
  shk=.4;
 }
});
