'use strict';
function mkc(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return c}
function mkCh(id,lv){const c={lv,xp:0,w:CH[id].w0,a:'cloth',x:null,bh:0,bm:0};const s=stats(id,c);c.hp=s.mhp;c.mp=s.mmp;return c}
function joinParty(id,lv){if(G.party.includes(id))return;G.ch[id]=G.carry&&G.carry[id]?G.carry[id]:mkCh(id,lv);G.party.push(id)}
function mk(w,h,f){const t=[];for(let y=0;y<h;y++)t.push(new Array(w).fill(f));return t}
function sprinkle(t,seed,p){const r=mulberry(seed);for(let y=0;y<t.length;y++)for(let x=0;x<t[0].length;x++)if(t[y][x]==='f'&&r()<p)t[y][x]='g'}
function ico(n,x,y,s,c){
 ctx.save();ctx.translate(x,y);ctx.scale(s/10,s/10);ctx.fillStyle=c||'#fff';ctx.strokeStyle=c||'#fff';ctx.lineWidth=1.5;ctx.lineCap='round';ctx.lineJoin='round';
 const P=(a)=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)ctx.lineTo(a[i],a[i+1]);ctx.closePath()};
 switch(n){
 case'bag':ctx.fillRect(1.5,4,7,5.5);ctx.beginPath();ctx.arc(5,4,2.4,Math.PI,0);ctx.stroke();break;
 case'star':P([5,.5,6.3,3.6,9.6,3.8,7,6,7.9,9.3,5,7.5,2.1,9.3,3,6,.4,3.8,3.7,3.6]);ctx.fill();break;
 case'sword':ctx.beginPath();ctx.moveTo(2,8);ctx.lineTo(8.5,1.5);ctx.stroke();ctx.beginPath();ctx.moveTo(2.2,5.2);ctx.lineTo(4.8,7.8);ctx.stroke();break;
 case'person':ctx.beginPath();ctx.arc(5,3,2.2,0,7);ctx.fill();ctx.beginPath();ctx.arc(5,10,4,Math.PI,0);ctx.fill();break;
 case'scroll':ctx.fillRect(4.2,1,1.8,5.2);ctx.beginPath();ctx.arc(5.1,8.4,1.1,0,7);ctx.fill();break;
 case'book':ctx.strokeRect(1.8,1.5,6.4,7);ctx.fillRect(3.5,3.5,3,1.2);ctx.fillRect(3.5,5.6,3,1.2);break;
 case'trophy':P([2,1.5,8,1.5,7,5,5,6.6,3,5]);ctx.fill();ctx.fillRect(4.4,6,1.2,2);ctx.fillRect(3,8,4,1.2);break;
 case'gear':ctx.beginPath();ctx.arc(5,5,2.4,0,7);ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1.5;for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(5+Math.cos(a)*3.4,5+Math.sin(a)*3.4);ctx.lineTo(5+Math.cos(a)*4.7,5+Math.sin(a)*4.7);ctx.stroke()}break;
 case'disk':ctx.strokeRect(1.5,1.5,7,7);ctx.fillRect(3,1.5,4,2.5);ctx.fillRect(3,6,4,2.5);break;
 case'folder':P([5,1,8.5,5,6,5,6,9,4,9,4,5,1.5,5]);ctx.fill();break;
 case'home':P([5,1,9.2,5,8,5,8,9,2,9,2,5,.8,5]);ctx.fill();break;
 case'x':ctx.beginPath();ctx.moveTo(2,2);ctx.lineTo(8,8);ctx.moveTo(8,2);ctx.lineTo(2,8);ctx.stroke();break;
 case'heart':ctx.beginPath();ctx.moveTo(5,9);ctx.bezierCurveTo(-1,5,1.5,0,5,3);ctx.bezierCurveTo(8.5,0,11,5,5,9);ctx.fill();break;
 case'drop':ctx.beginPath();ctx.moveTo(5,.8);ctx.quadraticCurveTo(9.4,6,5,9.4);ctx.quadraticCurveTo(.6,6,5,.8);ctx.fill();break;
 case'coin':ctx.beginPath();ctx.arc(5,5,4.2,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(4.4,2.6,1.3,4.8);break;
 case'play':P([2.5,1.5,8.5,5,2.5,8.5]);ctx.fill();break;
 case'flag':ctx.beginPath();ctx.moveTo(2.3,1);ctx.lineTo(2.3,9.5);ctx.stroke();P([2.8,1.2,8.6,3.6,2.8,6]);ctx.fill();break;
 case'shield':P([1.5,1.5,8.5,1.5,8.5,5,5,9.4,1.5,5]);ctx.fill();break;
 case'ring':ctx.beginPath();ctx.arc(5,6,3,0,7);ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(5,2.6,1.4,0,7);ctx.fill();break;
 case'key':ctx.beginPath();ctx.arc(3.2,3.2,2.2,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(4.8,4.8);ctx.lineTo(9,9);ctx.moveTo(7,7);ctx.lineTo(8.4,5.6);ctx.stroke();break;
 case'joy':ctx.beginPath();ctx.arc(5,5,4.2,0,7);ctx.stroke();ctx.beginPath();ctx.arc(5,5,1.8,0,7);ctx.fill();break;
 case'skip':P([1,1.5,5,5,1,8.5]);ctx.fill();P([5,1.5,9,5,5,8.5]);ctx.fill();break;
 }
 ctx.restore();
}
function startEncounter(m){
 sfx('enc');const grp=pick(m.enc.groups);
 fade(()=>{mode='battle';startBattle(grp,{bg:m.enc.bg})},null,'#fff',.25);
}
function startBattle(ids,o){
 const party=G.party.map((id,pi)=>{const c=G.ch[id],s=stats(id,c);c.hp=Math.min(c.hp,s.mhp);c.mp=Math.min(c.mp,s.mmp);
  return{side:'p',id,pi,c,name:CH[id].n,mhp:s.mhp,mmp:s.mmp,atk:s.atk,mag:s.mag,def:s.def,spd:s.spd,gauge:rnd(10,55),buffs:{},fl:0,dead:c.hp<=0,rdy:false,q:false}});
 const en=ids.map((id,i)=>{const d=ED[id],m=1+.4*(G.ng||0),e={side:'e',id,d,i,name:d.n,hp:Math.round(d.hp*m),mhp:Math.round(d.hp*m),atk:Math.round(d.atk*m),mag:Math.round((d.mag||d.atk*.8)*m),def:Math.round(d.def*(1+.2*(G.ng||0))),spd:d.spd,w:d.w,gauge:rnd(0,45),buffs:{},fl:0,fade:1,dead:false,turn:0,q:false};e.c=e;return e});
 B={party,en,all:party.concat(en),boss:!!o.boss,done:o.done,bg:o.bg||'grass',ready:[],Q:[],act:null,ui:null,pops:[],state:'intro',t:0,res:null,fled:false,bnr:null,reso:0,auto:false};
 {const ts=en.filter(e=>e.d.t);if(ts.length){const e=ts[Math.floor(Math.random()*ts.length)];B.bnr={s:e.name+': '+e.d.t[Math.floor(Math.random()*e.d.t.length)],t:2.4}}}
 bgm(o.boss?'boss':'battle');
}
function startTgt(prev,kind,fn){
 const list=kind==='e'?aliveE():kind==='a'?aliveP():B.party.filter(p=>p.dead);
 if(!list.length){sfx('buzz');return}
 B.ui={k:'tgt',prev,kind,list,cur:0,fn,who:prev.who};
}
function startNew(i,kind){
 sfx('ok');curSlot=i;ngSrc=kind==='ng'?readSlot(i):null;
 newGame();
}
function startAd(){mode='ad';ad={t:0,bx:UW-34,by:6,tries:0,msg:0,say:''};bgm('')}
function startMini(cb){mini={cb,round:0,a:0,sp:2.4,tg:Math.random()*TAU,sc:[],ph:'play',t:0,rw:null}}
