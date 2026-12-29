'use strict';
function BGC_clear(){for(const k in BGC)delete BGC[k]}
function tx(s,x,y,o){o=o||{};ctx.font=(o.b===false?'':'bold ')+((o.s||8)*TF)+'px '+FONT;ctx.textAlign=o.a||'left';ctx.textBaseline='top';
 if(o.sh!==false){ctx.fillStyle='rgba(0,0,0,.75)';ctx.fillText(s,x+.6,y+.6)}
 ctx.fillStyle=o.c||'#fff';ctx.fillText(s,x,y)}
function wrapText(s,w,sz){ctx.font='bold '+((sz||8)*TF)+'px '+FONT;const out=[];let ln='';for(const ch of s){if(ch==='\n'){out.push(ln);ln='';continue}const t=ln+ch;if(ctx.measureText(t).width>w*.95&&ln){out.push(ln);ln=ch}else ln=t}if(ln)out.push(ln);return out}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawDlg(){
 const bw=portrait?168:304,bh=portrait?70:52,bx=(W-bw)/2,by=H-bh-6;
 R(0,0,W,H,()=>aq.push('ok'));
 box(bx,by,bw,bh);
 if(dlg.name){const w=tw(dlg.name,8)+14;box(bx+6,by-10,w,13,.98);tx(dlg.name,bx+13,by-8,{c:'#ffd54f'})}
 let n=Math.floor(dlg.n);const col=dlg.name?'#fff':'#cfe3ff';
 dlg.lines.forEach((ln,i)=>{const s=ln.slice(0,Math.max(0,n));n-=ln.length;tx(s,bx+8,by+7+i*12,{c:col})});
 if(dlg.n>=dlg.text.length&&!dlg.choice&&Math.floor(tt*3)%2)tx('▼',bx+bw-12,by+bh-12,{c:'#ffd54f',s:7});
 if(dlg.choice){
  const c=dlg.choice,cw=88,ch=c.o.length*11+8,cx=bx+bw-cw-4,cy=by-ch-4;
  box(cx,cy,cw,ch);
  slist(c.o.map(t=>({t})),cx+8,cy+5,cw-14,c.cur,c.o.length,{tap:i=>{c.cur=i;dlgOk()}});
 }
}
function drawObj(o){
 const x=o.x*16-camX,y=o.y*16-camY;
 switch(o.type){
 case'chest':g.drawImage(OS[G.flags['c_'+G.map+'_'+o.id]?'chest1':'chest0'],x,y);break;
 case'herb':g.drawImage(OS.herb,x,y);if((tt*3|0)%2)rect(g,x+3+((tt*7|0)%9),y+3,1,1,'#fff');break;
 case'sign':g.drawImage(OS.sign,x,y);break;
 case'btn':{const p=(tt*4|0)%2;rect(g,x+2,y+11,12,4,'#555');rect(g,x+3,y+7,10,5,p?'#ff4040':'#c01818');rect(g,x+4,y+6,8,2,'#ff9a9a');rect(g,x+7,y+1+p,2,3,'#ffe066');break}
 case'bed':g.drawImage(G.flags.seedPlanted?OS.bed1:OS.bed0,x,y);break;
 case'stump':if(G.flags.seedPlanted)g.drawImage(G.flags.fruit?OS.tree0:OS.tree1,x-16,y-40);else g.drawImage(OS.stump,x,y);break;
 case'crystal':{const p=Math.sin(tt*3)*.5+.5;rect(g,x+5,y+12,6,3,'#6f8584');for(let i=0;i<10;i++){const w=i<5?i+1:10-i;rect(g,x+8-Math.ceil(w/2),y+1+i,w,1,i%2?'#7fd8ff':'#b8ecff')}rect(g,x+7,y+4,2,5,'#e8fbff');g.fillStyle='rgba(127,216,255,'+(.12+p*.15)+')';g.fillRect(x-2,y-2,20,18);break}
 case'rift':case'gate':{
  if(o.type==='gate'){rect(g,x+1,y+1,3,15,'#9ab0af');rect(g,x+12,y+1,3,15,'#9ab0af');rect(g,x+1,y,14,3,'#b5cbca')}
  disc(g,x+8,y+8,6,'#2a6a66');disc(g,x+8,y+8,4,'#68e4dc');disc(g,x+8,y+8,2,'#bef4f0');
  for(let k=0;k<6;k++){const a=tt*2+k*1.05;rect(g,x+8+Math.round(Math.cos(a)*6),y+8+Math.round(Math.sin(a)*6),1,1,'#fff')}break}
 case'boss1':g.drawImage(EI.golem,x-8,y-20,32,32);break;
 case'boss2':g.drawImage(EI.morphe,x-4,y-20,24,32);break;
 }
}
function drawPrompt(m){
 if(P.mv||script||dlg||menu||shop||trans||mini)return;
 const dd=DIRS[P.d],fx=P.x+dd[0],fy=P.y+dd[1];
 let t=npcAt(m,fx,fy)||objAt(m,fx,fy);
 if(!t)for(const q of m.objs)if(q.type==='herb'&&q.x===fx&&q.y===fy&&objVis(q))t=q;
 if(!t||(t.type&&t.type!=='herb'&&t.type!=='chest'&&!t.talk))return;
 const bx=Math.round(t.x*16-camX+(t.ox||0))+4,by=Math.round(t.y*16-camY+(t.oy||0))-13+Math.round(Math.sin(tt*5));
 rect(g,bx-1,by-1,11,11,'#1f3534');rect(g,bx,by,9,9,'#fff');rect(g,bx+4,by+2,1,3,'#c9453b');rect(g,bx+4,by+6,1,1,'#c9453b');
}
function drawDust(){for(let i=dust.length-1;i>=0;i--){const d=dust[i],a=tt-d.b;if(a>.45){dust.splice(i,1);continue}g.globalAlpha=.55*(1-a/.45);const s=1+Math.floor(a*5);rect(g,Math.round(d.x+d.vx*a-camX),Math.round(d.y+d.vy*a-camY),s,s,'#efe6cc')}g.globalAlpha=1}
const WALLS={W:1,H:1,h:1,D:1,R:1,r:1},lunR=new DPFX.Ribbon(12);
let watF=null;
function mapAO(m){
 if(m._ao)return m._ao;
 const s=(x,y)=>x>=0&&y>=0&&x<m.w&&y<m.h&&WALLS[m.t[y][x]],a=[];
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)a.push(s(x,y)?0:DPFX.aoMask(s,x,y));
 Object.defineProperty(m,'_ao',{value:a,enumerable:false,configurable:true});
 return a;
}
function cloudShade(){
 g.imageSmoothingEnabled=true;g.globalAlpha=.2;
 for(let i=0;i<3;i++){const w=190+i*46,h=w*.55,p=W+w*2,q=H+h*2;g.drawImage(DPFX.cloud(i,'#0b1a2c','#0b1a2c'),(((i*197+tt*7-camX)%p)+p)%p-w,(((i*131+tt*2-camY)%q)+q)%q-h,w,h)}
 g.globalAlpha=1;g.imageSmoothingEnabled=false;
}
function drawField(){
 const fxOn=DPFX.on;
 if(fxOn&&!watF)watF=DPFX.flow(['#2a62b8','#3a7bd5','#6aa8ee','#d4efff'],64,12,3);
 const m=mapOf();
 const px=P.x*16+(P.mv?(P.tx-P.x)*16*P.mt:0),py=P.y*16+(P.mv?(P.ty-P.y)*16*P.mt:0),mw=m.w*16,mh=m.h*16;
 camX=mw<=W?-Math.floor((W-mw)/2):clamp(Math.round(px+8-W/2),0,mw-W);
 camY=mh<=H?-Math.floor((H-mh)/2):clamp(Math.round(py+8-H/2),0,mh-H);
 g.fillStyle='#000';g.fillRect(0,0,W,H);
 const x0=Math.max(0,Math.floor(camX/16)),x1=Math.min(m.w-1,Math.floor((camX+W)/16)),y0=Math.max(0,Math.floor(camY/16)),y1=Math.min(m.h-1,Math.floor((camY+H)/16));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
  const ch=m.t[y][x],e=TILE[ch];if(!e)continue;
  if(fxOn&&ch==='~'){g.drawImage(watF[((tt*6)|0)%12],(x&3)*16,(y&3)*16,16,16,x*16-camX,y*16-camY,16,16);continue}
  const im=e.anim?e.a[Math.floor(tt*2.5)%e.a.length]:e.a[(x*3+y*7)%e.a.length];
  g.drawImage(im,x*16-camX,y*16-camY);
  if(fxOn){const q=mapAO(m)[y*m.w+x];if(q)g.drawImage(DPFX.ao(q),x*16-camX,y*16-camY,16,16)}
 }
 if(P.mv&&tt-dustT>(OPT.run?.07:.12)){dustT=tt;dust.push({x:px+6+Math.random()*4,y:py+13,b:tt,vx:(Math.random()-.5)*10,vy:-4-Math.random()*5})}
 const ents=[];
 for(const o of m.objs)if(objVis(o))ents.push({y:o.y*16+(o.type==='herb'||o.type==='rift'?-1:0),f:()=>drawObj(o)});
 for(const n of m.npcs)if(!n.vis||n.vis())ents.push({y:n.y*16,f:()=>{const nx=Math.round(n.x*16-camX+(n.ox||0)),ny=Math.round(n.y*16-camY+(n.oy||0));shd(nx,ny);g.drawImage(getPerson(n.sty,n.d,0),nx,ny-1-(Math.sin(tt*2.4+n.x*1.7+n.y*.9)>.8?1:0))}});
 const fr=P.mv?(P.mt<.5?1:2):0;
 G.party.slice(1).forEach((id,i)=>{
  const a=trail[i+1],b=trail[i];if(!a||!b)return;
  const k=P.mv?P.mt:1,fx=(a.x+(b.x-a.x)*k)*16,fy=(a.y+(b.y-a.y)*k)*16;
  ents.push({y:fy+.4,f:()=>{shd(Math.round(fx)-camX,Math.round(fy)-camY);g.drawImage(getPerson(CH[id].sty,a.d,P.mv?fr:0),Math.round(fx)-camX,Math.round(fy)-camY-1)}});
 });
 ents.push({y:py+.5,f:()=>{shd(Math.round(px)-camX,Math.round(py)-camY);g.drawImage(getPerson(CH[G.party[0]].sty,P.d,fr),Math.round(px)-camX,Math.round(py)-camY-1)}});
 ents.sort((a,b)=>a.y-b.y);ents.forEach(e=>e.f());drawDust();
 drawPrompt(m);
 if(m.era==='past'){g.fillStyle='rgba(255,170,60,.10)';g.fillRect(0,0,W,H)}
 if(m.enc&&m.enc.bg==='tower'||m.id==='workshop'||m.id==='tower_now'){g.fillStyle='rgba(6,34,32,.18)';g.fillRect(0,0,W,H)}
 if(m.tint){g.fillStyle=m.tint;g.fillRect(0,0,W,H)}
 if(m.id==='solla'||m.id==='world_now'){
  const ph=(G.time%300)/300;let a=0,c='15,25,90';
  if(ph>.5&&ph<.6){a=(ph-.5)*1.6;c='255,120,40'}else if(ph>=.6&&ph<.68)a=(ph-.6)/.08*.3;else if(ph>=.68&&ph<.9)a=.3;else if(ph>=.9)a=.3*(1-(ph-.9)*10);
  if(fxOn)cloudShade();
  if(a>0){g.fillStyle='rgba('+c+','+a.toFixed(3)+')';g.fillRect(0,0,W,H);if(a>=.12)fireflies(0)}
 }
 if(m.id==='hub')fireflies(1);
 vignette();
}
function fxName(a){return a.type==='atk'?'slash':a.type==='skill'?a.sk.fx:a.type==='combo'?a.cb.fx:a.type==='item'?'heal':a.type==='es'?(a.es.fx||'impact'):null}
function fxDraw(n,x,y,p){
 if(p<0||p>1)return;
 const r=(a,b,w,h,c)=>rect(g,Math.round(a),Math.round(b),w,h,c);
 switch(n){
 case'slash':{const l=Math.floor(26*Math.min(1,p*2));for(let i=0;i<l;i++){r(x-13+i,y-13+i,2,2,'#fff');if(p>.3&&i<l-6)r(x+13-i,y-13+i,1,1,'#bcd')}break}
 case'whirl':for(let a=0;a<24;a++){const an=a*.2618+p*4,rr=6+p*18;r(x+Math.cos(an)*rr,y+Math.sin(an)*rr*.7,2,2,'#fff')}break;
 case'fire':for(let i=0;i<12;i++){const s=Math.max(1,4-Math.floor(p*3)),yy=y+10-p*26-i*1.2;r(x+Math.sin(i*2.1+p*5)*8,yy,s,s,i%2?'#ff8a1e':'#ffd23a')}break;
 case'ice':for(let i=0;i<6;i++){const xx=x+(i-2.5)*5,yy=y-24+p*28-(i%2)*6;r(xx,yy,3,5,'#bff4ff');r(xx+1,yy-2,1,2,'#fff')}break;
 case'bolt':{let xx=x,yy=y-40;const rg=mulberry(Math.floor(p*9)+3);while(yy<y){const nx=x+(rg()-.5)*12;line(g,xx,yy,nx,yy+8,'#fff36a');xx=nx;yy+=8}if(p<.3){g.fillStyle='rgba(255,255,200,.35)';g.fillRect(0,0,W,H)}break}
 case'heal':for(let i=0;i<5;i++){const xx=x-10+i*5,yy=y+8-p*22-(i%2)*5;r(xx,yy,1,3,'#6aff8a');r(xx-1,yy+1,3,1,'#6aff8a')}break;
 case'impact':for(let a=0;a<8;a++){const an=a*.785,l=p*16;line(g,x,y,x+Math.cos(an)*l,y+Math.sin(an)*l,a%2?'#fff':'#ffd23a')}break;
 case'flame':disc(g,x,y,Math.floor(4+p*14),p<.5?'#ff8a1e':'#ffd23a');disc(g,x,y,Math.floor(2+p*7),'#fff2a0');break;
 case'buff':for(let a=0;a<16;a++){const an=a*.39,rr=4+p*14;r(x+Math.cos(an)*rr,y+Math.sin(an)*rr,2,2,'#8ec8ff')}break;
 case'time':for(let k=0;k<3;k++){const rr=Math.floor((p*22+k*7)%22)+2;for(let a=0;a<20;a++){const an=a*.314;r(x+Math.cos(an)*rr,y+Math.sin(an)*rr,1,1,k%2?'#bef4f0':'#68e4dc')}}break;
 case'dark':for(let i=0;i<8;i++){const an=i*.785+p*3,rr=18*(1-p);r(x+Math.cos(an)*rr,y+Math.sin(an)*rr,3,3,'#68e4dc')}break;
 }
}
function drawBattleScene(){
 g.drawImage(getBG(B.bg),0,0);
 g.save();g.translate(OX+(shk>0?Math.round((Math.random()-.5)*shk*14):0),OY+(shk>0?Math.round((Math.random()-.5)*shk*10):0));
 const intro=B.state==='intro'?Math.max(0,1-B.t/.7):0;
 for(const e of B.en){
  if(e.dead&&e.fade<=0)continue;
  const img=EI[e.id],p=bpos(e),l=lunge(e);
  let x=Math.round(p.x-img.width/2+l.x-intro*60),y=Math.round(p.y-img.height/2+l.y+Math.sin(tt*2+e.i)*1.5);
  g.globalAlpha=e.dead?Math.max(0,e.fade):1;
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x+img.width/2,y+img.height-1,img.width*.34,2.6,0,0,6.2832);g.fill();
  g.drawImage(e.fl>0&&Math.floor(e.fl*30)%2?whiteOf(img):img,x,y);
  if(e.id==='morphe')for(let k=0;k<3;k++){const an=tt*1.5+k*2.1;disc(g,Math.round(x+24+Math.cos(an)*26),Math.round(y+30+Math.sin(an)*14),3,'#d6b13a')}
  g.globalAlpha=1;
 }
 for(const pl of B.party){
  const p=bpos(pl),l=lunge(pl),img=getPerson(CH[pl.id].sty,portrait?1:2,0);
  const x=Math.round(p.x-16+l.x+intro*60+(pl.fl>0?(Math.random()-.5)*3:0)),y=Math.round(p.y-16+l.y-(B.state==='win'&&!pl.dead?Math.abs(Math.sin(tt*7+pl.pi*1.3))*7:0));
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+16,y+30,9,2.4,0,0,6.2832);g.fill();
  if(l.x||l.y){lunR.push(x+16,y+16,120);lunR.draw(g,0,0,16,'#bfe8ff',.4)}
  if(pl.dead){g.globalAlpha=.45;g.drawImage(img,x,y+8,32,32);g.globalAlpha=1}
  else{g.drawImage(pl.fl>0&&Math.floor(pl.fl*30)%2?whiteOf(img):img,x,y,32,32);if(pl.rdy&&!B.act&&Math.floor(tt*4)%2)rect(g,x+13,y-6,6,3,'#ffd54f')}
 }
 if(B.act){const a=B.act,fx=fxName(a);if(fx){const p=(a.t-(a.ap-.1))/.6;(a.sk&&a.sk.guard?aliveP():a.targets).forEach(t=>{const q=bpos(t);fxDraw(fx,q.x,q.y,p);if(p>0&&p<.7&&fx!=='heal'&&fx!=='buff'&&fx!=='dark')DPFX.flare(g,q.x,q.y,34,W/2-OX,H/2-OY,(1-p/.7)*.6,fx==='ice'||fx==='time'?'#bff4ff':'#ffe0a0')})}}else lunR.fade()
 g.restore();
 DPFX.rise(shk,.28,.9);DPFX.radial(g,buf);
 if(B.conf)for(const c of B.conf){const a=tt-c.t0;if(a<0)continue;const y=-8+a*c.v;if(y>H)continue;rect(g,Math.round(c.x+Math.sin(a*3+c.p)*8),Math.round(y),2,3,c.c)}
 vignette();
}
function drawBattleUI(){
 const L=BL(),pn=L.pan;
 box(pn.x,pn.y,pn.w,pn.h);
 if(!G.flags.tutB&&B.state==='fight'&&!B.auto&&!B.bnr){const s='게이지가 차면 행동! 대상은 A로 선택',w=tw(s,8)+22,hy=portrait?22:3;box((W-w)/2,hy,w,15,.85);ico('sword',(W-w)/2+6,hy+3,9,'#ffd54f');tx(s,(W-w)/2+18,hy+4,{s:8})}
 if(B.auto&&B.state==='fight'){tx('AUTO  ·  B / 터치로 해제',6,6,{s:8,c:'#8affb0'});R(0,0,130,20,()=>aq.push('cancel'))}
 if(B.state==='fight'){const f=B.reso>=100,rw=pn.w-12;bar(pn.x+6,pn.y-5,rw,3,B.reso/100,f?(Math.floor(tt*6)%2?'#fff':'#9cede8'):'#80e9e2');if(f)tx('공명 가능',pn.x+pn.w-6,pn.y-15,{s:7,a:'right',c:'#9cede8'})}
 B.party.forEach((p,i)=>{
  const rd=p.rdy&&!p.dead,nc=rd?'#ffd54f':p.dead?'#ff7a7a':'#fff',gc=p.gauge>=100?(Math.floor(tt*6)%2?'#fff4a0':'#ffd54f'):(p.buffs.slow>0?'#9cede8':'#3fa7ff');
  if(portrait){const x=pn.x+6,y=pn.y+4+i*24;tx(p.name+' Lv'+p.c.lv,x,y,{c:nc});tx('HP '+p.c.hp+'/'+p.mhp,x+66,y,{s:7,c:p.c.hp<p.mhp*.3?'#ff9a9a':'#fff'});tx('MP '+p.c.mp,x+126,y,{s:7,c:'#9ad0ff'});bar(x,y+13,160,4,p.gauge/100,gc)}
  else{const x=pn.x+6+i*104,y=pn.y+3;tx(p.name+' Lv'+p.c.lv,x,y,{c:nc});tx('HP '+p.c.hp+'/'+p.mhp,x,y+11,{s:7,c:p.c.hp<p.mhp*.3?'#ff9a9a':'#fff'});tx('MP '+p.c.mp+'/'+p.mmp,x,y+20,{s:7,c:'#9ad0ff'});bar(x,y+32,94,4,p.gauge/100,gc)}
 });
 for(const p of B.pops){const a=1-p.t;ctx.globalAlpha=Math.max(0,Math.min(1,a*1.6));tx(p.s,p.x,p.y-p.t*16,{s:9,a:'center',c:p.c});ctx.globalAlpha=1}
 if(B.bnr){const ls=wrapText(B.bnr.s,W-40,8),w=Math.min(W-12,Math.max(...ls.map(l=>tw(l,8)))+16);box((W-w)/2,4,w,ls.length*11+4,.9);ls.forEach((l,i)=>tx(l,W/2,7+i*11,{a:'center',c:'#ffd54f'}))}
 if(B.state==='intro'&&B.boss){const k=Math.min(1,B.t/1.4),sl=Math.min(1,B.t*4);ctx.fillStyle='#000';ctx.fillRect(-OX,-OY,FW,OY+16*sl);ctx.fillRect(-OX,H-16*sl,FW,FH);if(k<.5){ctx.globalAlpha=(.5-k)*.7;ctx.fillStyle='#ff3030';ctx.fillRect(-OX,-OY,FW,FH);ctx.globalAlpha=1}tx('— BOSS —',W/2+Math.sin(B.t*40)*(1-k)*3,H*.3,{s:12+Math.round((1-k)*6),a:'center',c:'#ff8a8a'});tx(B.en[0].name,W/2,H*.3+24,{s:10,a:'center',c:'#fff'})}
 const u=B.ui;
 if(u&&B.state==='fight'){
  if(u.k==='tgt'){
   const t=u.list[u.cur],q=bpos(t);
   const img=t.side==='e'?EI[t.id]:null,hh=img?img.height/2:16;
   tx('▼',q.x,q.y-hh-12+Math.sin(tt*8)*2,{s:9,a:'center',c:'#ffd54f'});
   const nm=t.name+(t.side==='e'?'  '+t.c.hp+'/'+t.mhp:'');const w=Math.max(70,tw(nm,8)+16);
   box((W-w)/2,22,w,22,.9);tx(nm,W/2,25,{a:'center'});bar((W-w)/2+6,37,w-12,3,t.c.hp/t.mhp,'#5ae07a');
   u.list.forEach((x,i)=>{const p=bpos(x),im=x.side==='e'?EI[x.id]:null,hw=im?im.width/2:16,h2=im?im.height/2:16;R(p.x-hw,p.y-h2,hw*2,h2*2,()=>{u.cur=i;sfx('ok');u.fn(x)})});
  }else{
   const mb=L.mb;box(mb.x,mb.y,mb.w,mb.h);
   let y=mb.y+4;if(!portrait){tx(u.who.name,mb.x+8,y,{c:'#ffd54f',s:7});y+=11}
   const grid=portrait&&u.items.length>4&&u.items.every(i=>i.r==null),rows=portrait?(u.items.length>4?4:u.items.length||1):7,tap=i=>{u.cur=i;if(u.items[i].dis)sfx('buzz');else{sfx('ok');u.items[i].go()}};
   if(grid)sgrid(u.items,mb.x+4,mb.y+3,mb.w-8,u.cur,mb.h-6,tap);
   else slist(u.items.map(i=>({t:i.t,r:i.r,dis:i.dis})),mb.x+8,y,mb.w-18,u.cur,rows,{rh:portrait?12.6:11,tap});
  }
 }
 if(B.state==='win'&&B.res&&B.wt>.9){
  const ls=B.res.lines,w=portrait?164:200,h=ls.length*11+26,x=(W-w)/2,y=Math.max(8,(H-h)/2-20);
  box(x,y,w,h);tx('승리!',W/2,y+5,{a:'center',c:'#ffd54f',s:10});
  ls.forEach((l,i)=>tx(l,x+10,y+21+i*11,{c:l.startsWith('  ')?'#9ff0b0':l.includes('Lv')?'#ffd54f':'#fff'}));
  if(Math.floor(tt*3)%2)tx('▼',x+w-14,y+h-12,{s:7,c:'#ffd54f'});
  R(0,0,W,H,()=>aq.push('ok'));
 }
 if(B.state==='lose'){ctx.fillStyle='rgba(120,0,0,'+Math.min(.6,(B.lt||0)*.5)+')';ctx.fillRect(-OX,-OY,FW,FH)}
}
function drawAd(){
 if(!ad)return;
 const cw=Math.min(W-20,250),cx=(W-cw)/2,chh=Math.min(H-90,130),cy=Math.max(26,(H-chh)/2-14);
 box(cx,cy,cw,chh,.96);
 tx('AD',cx+6,cy+5,{s:7,c:'#91b1af'});
 tx('회의실 의자, 500년 앉아도 편안하게',W/2,cy+16,{s:9,a:'center',c:'#ffe08a'});
 wrapText(ADL[ad.msg%ADL.length],cw-20,8).forEach((l,i)=>tx(l,W/2,cy+36+i*11,{s:8,a:'center'}));
 const bw=104,bx=(W-bw)/2,by=cy+chh-26;
 box(bx,by,bw,18,.95);tx('자료 받기 (12,000쪽)',W/2,by+4,{s:8,a:'center',c:'#9fe8b0'});
 R(bx,by,bw,18,()=>{ad.msg++;sfx('buzz');ad.say='자료를 받으셨습니다'});
 const rd=adReady();
 tx(rd?'이제 닫을 수 있습니다':'안건 '+Math.max(0,Math.ceil(9-ad.t))+'초 남음',W/2,cy+chh+8,{s:8,a:'center',c:'#adf1ec'});
 if(ad.say)tx(ad.say,W/2,cy+chh+22,{s:8,a:'center',c:'#ff9a9a'});
 const sx=ad.bx+(rd?0:Math.sin(tt*5)*3),sy=ad.by;
 ctx.fillStyle=rd?'#eaf6f5':'rgba(223,237,236,.5)';ctx.fillRect(sx,sy,20,20);
 ico('x',sx+4,sy+4,12,rd?'#222':'#555');
 R(sx-3,sy-3,26,26,adTap);
}
function drawMini(){
 const m=mini,cx=W/2,cy=H*.44,r=Math.min(W,H)*.28;
 ctx.fillStyle='rgba(11,27,26,.92)';ctx.fillRect(-OX,-OY,FW,FH);
 R(0,0,W,H,()=>aq.push('ok'));
 tx('시계 맞추기',W/2,10,{a:'center',s:10,c:'#ffd54f'});
 tx('라운드 '+Math.min(5,m.round+1)+' / 5',W/2,26,{a:'center',s:8,c:'#d6f8f6'});
 ctx.lineWidth=3;ctx.strokeStyle='#669c99';ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.stroke();
 ctx.strokeStyle='#ffd54f';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,r,m.tg-1.5708-.35,m.tg-1.5708+.35);ctx.stroke();
 ctx.strokeStyle='#8affb0';ctx.beginPath();ctx.arc(cx,cy,r,m.tg-1.5708-.14,m.tg-1.5708+.14);ctx.stroke();
 const an=m.a-1.5708;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(an)*r*.92,cy+Math.sin(an)*r*.92);ctx.stroke();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx,cy,3,0,TAU);ctx.fill();
 tx('점수 '+m.sc.reduce((x,y)=>x+y,0)+' / 15',W/2,cy+r+14,{a:'center',s:9});
 if(m.ph==='show')tx(['빗나감','좋아요','훌륭해요','완벽!'][m.last],W/2,cy+r+28,{a:'center',s:9,c:'#ffd54f'});
 else if(m.ph==='play')tx('A / 터치로 바늘을 멈추세요',W/2,H-16,{a:'center',s:7,c:'#adf1ec'});
 if(m.ph==='end'){box(W/2-80,H/2-26,160,52);tx('총점 '+m.rw.s+' / 15',W/2,H/2-20,{a:'center',s:10,c:'#ffd54f'});tx(m.rw.t,W/2,H/2-4,{a:'center',s:7});if(m.t>.5)tx('▼',W/2+68,H/2+10,{s:7,c:'#ffd54f'})}
}
function goalText(){const f=G.flags;if(!f.elder)return'이장 오르딘을 만나자';const q=QUESTS.find(x=>x.st(f)===1);return q?q.t:'자유롭게 탐험하자'}
function drawUI(){
 if(mode==='title'){
  drawTitleUI();
 }else if(mode==='intro'){
  {const bl=Math.floor(tt*2)%2,gx=W/2,gy=H*.22;ctx.fillStyle='rgba(255,70,70,.12)';rr(gx-60,gy-14,120,36,6);ctx.fill();tx('MON',gx-44,gy-10,{s:9,c:'#ff6a6a'});tx('07'+(bl?':':' ')+'30',gx+34,gy-12,{s:22,a:'center',c:'#ff8a8a'})}
  const a=Math.min(1,intro.t);ctx.globalAlpha=a;
  wrapText(INTRO[intro.i]||'',W-40,9).forEach((l,i)=>tx(l,W/2,H/2-14+i*14,{s:9,a:'center'}));ctx.globalAlpha=1;
  tx('▼',W/2,H-20,{s:7,a:'center',c:'#85a8a6'});R(0,0,W,H,()=>aq.push('ok'));
  ico('skip',W-62,8,8,'#adf1ec');tx('건너뛰기',W-51,8,{s:8,c:'#adf1ec'});R(W-68,0,68,22,()=>aq.push('cancel'));
 }else if(mode==='ad'){drawAd();
 }else if(mode==='gameover'){
  tx('GAME OVER',W/2,H*.2,{s:22,a:'center',c:'#ff6a6a'});
  wrapText(goMsg,W-40,8).forEach((l,i)=>tx(l,W/2,H*.2+30+i*11,{s:8,a:'center',c:'#ffd0d0'}));
  const it=goItems().map(t=>({t,ic:GOI[t]}));
  slist(it,W/2-70,H*.2+68,140,tsel%it.length,it.length,{rh:15,s:9,tap:i=>{tsel=i;aq.push('ok')}});
 }else if(mode==='battle'&&B)drawBattleUI();
 else if(mode==='field'){
  if(bnr){const w=tw(bnr.s,8)+18;ctx.globalAlpha=Math.min(1,bnr.t*2);box((W-w)/2,26,w,16);tx(bnr.s,W/2,30,{a:'center'});ctx.globalAlpha=1}
  if(!dlg&&!shop&&!menu&&!mini&&!endCard&&!script)drawHud();
  if(mini)drawMini();else if(dlg)drawDlg();else if(shop)drawShop();else if(menu)drawMenu();
  if(endCard){ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(-OX,-OY,FW,FH);tx('회의 종료!',W/2,H*.3,{s:24,a:'center',c:'#ffe08a'});tx('다음 회의는 없습니다. 드디어.',W/2,H*.3+34,{s:9,a:'center'});tx('플레이 타임 '+fmtTime(G.time),W/2,H*.3+54,{s:8,a:'center',c:'#d6f8f6'});tx('Lv '+G.ch.haru.lv+' / '+G.ch.mina.lv+' / '+G.ch.bor.lv,W/2,H*.3+68,{s:8,a:'center',c:'#d6f8f6'});if(endCard.t>1){tx('계속 탐험하려면 A',W/2,H-24,{s:8,a:'center',c:'#9fe8b0'});R(0,0,W,H,()=>aq.push('ok'))}}
 }
 if(toast){const w=tw(toast.s,8)+18;box((W-w)/2,H-36,w,16);tx(toast.s,W/2,H-32,{a:'center'})}
 if(trans){const T=trans,a=T.ph===0?T.p:1-T.p;ctx.globalAlpha=clamp(a,0,1);ctx.fillStyle=T.col;ctx.fillRect(-OX,-OY,FW,FH);ctx.globalAlpha=1}
}
function render(){
 regs=[];g.setTransform(K,0,0,K,0,0);g.imageSmoothingEnabled=false;
 document.body.classList.toggle('ontitle',mode==='title');
 if(mode==='title')drawTitleBg();
 else if(mode==='field'&&G)drawField();
 else if(mode==='battle'&&B)drawBattleScene();
 else{g.fillStyle=mode==='gameover'?'#120406':mode==='ad'?'#142625':'#000';g.fillRect(0,0,W,H)}
 scrollable=false;
 ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(buf,0,0,W*S,H*S);
 ctx.setTransform(S,0,0,S,OX*S,OY*S);ctx.imageSmoothingEnabled=true;
 const w0=W,h0=H;W=UW;H=UH;try{drawUI()}finally{W=w0;H=h0}
 if(snapReq>0&&--snapReq===0)snapGo();
}
function resize(){
 const vw=innerWidth,vh=innerHeight,touch=document.body.classList.contains('touch');
 portrait=vh>vw;UW=portrait?180:320;UH=portrait?320:180;
 let sx=0,sy=0,sw=vw,sh=vh;
 if(touch){if(portrait)sh=vh-150;else{sx=132;sw=vw-264}}
 const sc=Math.max(.5,Math.min(sw/UW,sh/UH)),dpr=DPQuality.ratio;
 SC=sc;W=FW=Math.ceil(vw/sc);H=FH=Math.ceil(vh/sc);
 OX=Math.round((sx+(sw-UW*sc)/2)/sc);OY=Math.round((sy+(sh-UH*sc)/2)/sc);
 cv.style.width=vw+'px';cv.style.height=vh+'px';cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);
 S=sc*dpr;K=clamp(Math.ceil(S-.25),1,6);buf.width=W*K;buf.height=H*K;g.imageSmoothingEnabled=false;
 BGC_clear();
}
