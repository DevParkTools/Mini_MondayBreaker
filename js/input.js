'use strict';
function tapAt(x,y){const inside=x>=0&&x<=UW&&y>=0&&y<=UH;for(let i=regs.length-1;i>=0;i--){const r=regs[i];if(!inside&&!r.o&&!(r.x<=0&&r.y<=0&&r.w>=UW&&r.h>=UH))continue;if(x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h){r.fn();return true}}return false}
function onStep(){
 const m=mapOf();G.x=P.x;G.y=P.y;G.d=P.d;
 for(const w of m.warps)if(w.x===P.x&&w.y===P.y){
  if(w.cond&&!w.cond()){if(w.deny)runScript(w.deny());return}
  sfx('warp');warpTo(w.to,w.tx,w.ty,w.d,afterEnter);return;
 }
 for(const o of m.objs)if(o.auto&&o.x===P.x&&o.y===P.y&&objVis(o)){o.auto(o);return}
 for(const t of m.trig)if(t.x===P.x&&t.y===P.y&&t.when()){runScript(t.run());return}
 if(m.enc){encLeft--;if(encLeft<=0){encLeft=ri(m.enc.r[0],m.enc.r[1]);startEncounter(m)}}
}
function btInput(a){
 const u=B.ui;if(!u||B.state!=='fight')return;
 if(u.k==='tgt'){
  const n=u.list.length;
  if(a==='left'||a==='up'){u.cur=(u.cur+n-1)%n;sfx('sel')}
  else if(a==='right'||a==='down'){u.cur=(u.cur+1)%n;sfx('sel')}
  else if(a==='ok'){sfx('ok');u.fn(u.list[u.cur])}
  else if(a==='cancel'){sfx('cancel');B.ui=u.prev}
  return;
 }
 const n=u.items.length;
 const gd=portrait&&n>4&&u.items.every(i=>i.r==null),st=gd?2:1;
 if(a==='up'){u.cur=gd&&u.cur<2?u.cur:(u.cur+n-st)%n;sfx('sel')}
 else if(a==='down'){u.cur=gd?Math.min(n-1,u.cur+2):(u.cur+1)%n;sfx('sel')}
 else if(gd&&(a==='left'||a==='right')){u.cur=clamp(u.cur+(a==='left'?-1:1),0,n-1);sfx('sel')}
 else if(a==='ok'){const it=u.items[u.cur];if(it.dis)sfx('buzz');else{sfx('ok');it.go()}}
 else if(a==='cancel'){
  if(u.k==='root'){if(B.ready.length>1){sfx('cancel');B.ready.push(B.ready.shift());B.ui=null}}
  else{sfx('cancel');B.ui=u.prev}
 }
}
function syncPad(){
 const on=OPT.pad===1||(OPT.pad===0&&touchSeen),cl=document.body.classList;
 if(cl.contains('touch')!==on){cl.toggle('touch',on);resize()}
}
function setStick(d){if(d===stickDir)return;if(!d&&P)P.buf=null;if(stickDir)held[stickDir]=false;stickDir=d;if(d){held[d]=true;aq.push(d);stickT=0}}
function stickMove(e){
 const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),m=Math.hypot(dx,dy),mx=r.width/2-10,k=m>mx?mx/m:1;
 knob.style.transform='translate('+dx*k+'px,'+dy*k+'px)';
 {const ax=Math.abs(dx),ay=Math.abs(dy),hz=stickDir==='left'||stickDir==='right',k2=hz?ax>ay*.75:(stickDir?!(ay>ax*.75):ax>ay);setStick(m>10?(k2?(dx>0?'right':'left'):(dy>0?'down':'up')):null)}
}
function bindBtn(id,a){document.getElementById(id).addEventListener('pointerdown',e=>{auInit();aq.push(a==='x'?(menu?'cancel':'menu'):a);e.preventDefault()})}
