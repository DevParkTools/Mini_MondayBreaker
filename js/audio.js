'use strict';
function tone(f,t,d,type,v,dest,slide){
 const c=AU.c,o=c.createOscillator(),gg=c.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+d);
 gg.gain.setValueAtTime(0.0001,t);gg.gain.linearRampToValueAtTime(v,t+0.01);gg.gain.exponentialRampToValueAtTime(0.0001,t+d);
 o.connect(gg);gg.connect(dest);o.start(t);o.stop(t+d+0.03);
}
function auVol(){if(!AU.c)return;AU.m.gain.value=OPT.vol/10;AU.mg.gain.value=OPT.bgm?0.5*OPT.bgv/10:0;AU.sg.gain.value=OPT.sfx?0.9*OPT.sgv/10:0}
function auInit(){
 if(AU.c){if(AU.c.state==='suspended')AU.c.resume();return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 AU.c=new C();AU.m=AU.c.createGain();AU.m.connect(AU.c.destination);
 AU.mg=AU.c.createGain();AU.mg.connect(AU.m);AU.sg=AU.c.createGain();AU.sg.connect(AU.m);
 const n=AU.c.sampleRate>>1,b=AU.c.createBuffer(1,n,AU.c.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 AU.nb=b;auVol();setInterval(auTick,30);
 if(AU.want){const w=AU.want;AU.cur=null;bgm(w)}
}
function bgm(name){
 AU.want=name;if(!AU.c)return;
 if(AU.cur===name)return;
 AU.cur=name;AU.tr=TR[name]?prepTrack(TR[name]):null;AU.step=0;AU.nt=AU.c.currentTime+0.08;
}
function auTick(){
 if(!AU.c||AU.c.state!=='running'||!AU.tr)return;
 const tr=AU.tr,sd=60/tr.bpm/2;
 while(AU.nt<AU.c.currentTime+0.2){
  const i=AU.step%tr.len,t=AU.nt,e=tr.l[i],b=tr.b[i],p=tr.p[i];
  if(e)tone(e.f,t,sd*e.d*0.92,tr.lw,0.11,AU.mg);
  if(b)tone(b.f,t,sd*b.d*0.95,tr.bw,0.17,AU.mg);
  if(p==='k')tone(120,t,0.12,'sine',0.3,AU.mg,40);
  else if(p==='s')nz(t,0.1,0.14,AU.mg);
  else if(p==='h')nz(t,0.03,0.05,AU.mg);
  AU.step++;AU.nt+=sd;
 }
}
function sfx(n){if(VIB[n]&&navigator.vibrate&&OPT.sfx)try{navigator.vibrate(VIB[n])}catch(e){}

 const c=AU.c;if(!c||c.state!=='running'||!OPT.sfx)return;
 const t=c.currentTime,d=AU.sg;
 switch(n){
 case'sel':tone(700,t,.05,'square',.07,d);break;
 case'ok':tone(880,t,.06,'square',.09,d);tone(1320,t+.05,.08,'square',.09,d);break;
 case'cancel':tone(500,t,.09,'square',.08,d,300);break;
 case'buzz':tone(160,t,.15,'sawtooth',.1,d);break;
 case'hit':nz(t,.14,.3,d);tone(180,t,.14,'sawtooth',.14,d,60);break;
 case'crit':nz(t,.2,.35,d);tone(260,t,.2,'sawtooth',.18,d,50);break;
 case'slash':nz(t,.1,.2,d);tone(1000,t,.12,'sawtooth',.07,d,200);break;
 case'fire':nz(t,.4,.22,d);tone(320,t,.4,'sawtooth',.09,d,90);break;
 case'ice':[1400,1800,2200,2600].forEach((f,i)=>tone(f,t+i*.05,.18,'triangle',.08,d));break;
 case'bolt':nz(t,.35,.32,d);tone(1400,t,.3,'square',.09,d,90);break;
 case'heal':[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.07,.22,'triangle',.12,d));break;
 case'buff':[392,523,659].forEach((f,i)=>tone(f,t+i*.06,.2,'square',.07,d));break;
 case'hurt':nz(t,.15,.28,d);tone(140,t,.2,'square',.12,d,70);break;
 case'die':tone(400,t,.4,'sawtooth',.12,d,50);break;
 case'time':tone(200,t,.7,'sine',.2,d,1600);tone(1600,t+.3,.5,'sine',.1,d,200);break;
 case'lvup':[523,659,784,1047,1319].forEach((f,i)=>tone(f,t+i*.09,.25,'square',.1,d));break;
 case'win':[523,523,523,659,784,659,784,1047].forEach((f,i)=>tone(f,t+i*.12,.2,'square',.1,d));break;
 case'warp':tone(220,t,.5,'sine',.15,d,1760);break;
 case'enc':tone(1200,t,.4,'sawtooth',.1,d,150);nz(t,.2,.2,d);break;
 case'chest':[659,784,988,1319].forEach((f,i)=>tone(f,t+i*.07,.15,'square',.09,d));break;
 case'save':[784,988,1175].forEach((f,i)=>tone(f,t+i*.08,.18,'triangle',.12,d));break;
 case'buy':tone(1047,t,.05,'square',.08,d);tone(1568,t+.05,.1,'square',.08,d);break;
 }
}
function autoAct(b){
 const foes=aliveE(),al=aliveP();
 if(!foes.length)return;
 const low=al.filter(x=>x.c.hp<x.mhp*.35).sort((x,y)=>x.c.hp/x.mhp-y.c.hp/y.mhp)[0];
 if(low&&have('potion')){take('potion');qAct({type:'item',actor:b,item:IT.potion,targets:[low]});return}
 const cbs=availCombos(b);
 if(cbs.length&&Math.random()<.5){const cb=CB[pick(cbs)],ps=cb.who.map(id=>B.party.find(x=>x.id===id));ps.forEach(p=>{p.c.mp-=cb.mp});qAct({type:'combo',actor:b,actors:ps,cb,targets:cb.tg==='one'?[pick(foes)]:foes});return}
 const sks=Object.keys(SK).filter(k=>{const s=SK[k];return s.who===b.id&&s.lv<=b.c.lv&&s.mp<=b.c.mp&&!s.heal&&(s.tg==='one'||s.tg==='all')});
 if(sks.length&&Math.random()<.6){const s=SK[pick(sks)];b.c.mp-=s.mp;qAct({type:'skill',actor:b,sk:s,targets:s.tg==='all'?foes:[pick(foes)]});return}
 qAct({type:'atk',actor:b,targets:[pick(foes)]});
}
function autoSave(){if(G&&doSave(curSlot,true))saveFlash=1.6}
