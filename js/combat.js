'use strict';
function healAll(){G.party.forEach(id=>{const c=G.ch[id],s=stats(id,c);c.hp=s.mhp;c.mp=s.mmp})}
function fireflies(k){const n=k?10:14;for(let i=0;i<n;i++){const fx=((i*97+Math.sin(tt*.6+i*2.1)*18)%W+W)%W,fy=((i*61+Math.cos(tt*.5+i*1.7)*12)%H+H)%H,al=.35+.65*Math.abs(Math.sin(tt*1.8+i*1.3));g.globalAlpha=al*.25;rect(g,Math.round(fx)-1,Math.round(fy)-1,3,3,k?'#8fe8ff':'#ffff90');g.globalAlpha=al;rect(g,Math.round(fx),Math.round(fy),1,1,k?'#e8ffff':'#ffffc0')}g.globalAlpha=1}
function hurt(t,r){
 if(t.side==='p')r.v=Math.max(1,Math.round(r.v*([.75,1,1.3][OPT.diff]||1)));
 t.c.hp=Math.max(0,t.c.hp-r.v);t.fl=.25;
 if(r.crit||r.weak||r.v>=t.mhp*.25)shk=Math.max(shk,t.side==='p'?.35:.28);
 B.reso=Math.min(100,B.reso+r.v*(t.side==='p'?.5:.15));
 pop(t,String(r.v),t.side==='p'?'#ff7a7a':(r.weak?'#ffd54f':r.crit?'#ffa040':'#fff'));
 if(r.weak)pop(t,'약점!','#ffd54f',-10);
 if(t.c.hp<=0){t.dead=true;sfx('die');if(t.side==='p'){t.rdy=false;t.gauge=0;t.q=false;B.ready=B.ready.filter(x=>x!==t)}}
 else if(t.side==='p')sfx('hurt');
}
function healHP(t,v){if(t.dead)return;t.c.hp=Math.min(t.mhp,t.c.hp+v);pop(t,String(v),'#6aff8a')}
function endBattle(win){
 const d=B.done;B.state='end';
 fade(()=>{if(win)G.party.forEach(id=>{if(G.ch[id].hp<=0)G.ch[id].hp=1});mode='field';B=null;bgm(mapOf().bgm)},()=>{if(win&&d)d()});
}
function availCombos(b){
 return Object.keys(CB).filter(k=>{const cb=CB[k];return cb.who.includes(b.id)&&cb.who.every(id=>{const p=B.party.find(x=>x.id===id);return p&&!p.dead&&p.rdy&&p.c.mp>=cb.mp&&p.c.lv>=cb.lv})});
}
function skillsOf(id){return Object.keys(SK).filter(k=>SK[k].who===id&&SK[k].lv<=G.ch[id].lv)}
