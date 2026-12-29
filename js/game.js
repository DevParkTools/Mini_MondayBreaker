'use strict';
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hx(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mix(a,b,t){const x=hx(a),y=hx(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(',')+')'}
function nf(n){const m=/^([A-G])([#b]?)(\d)$/.exec(n);if(!m)return 0;const s=NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return 440*Math.pow(2,(s-9+(+m[3]-4)*12)/12)}
function nz(t,d,v,dest){
 const s=AU.c.createBufferSource();s.buffer=AU.nb;const gg=AU.c.createGain();
 gg.gain.setValueAtTime(v,t);gg.gain.exponentialRampToValueAtTime(0.0001,t+d);
 s.connect(gg);gg.connect(dest);s.start(t);s.stop(t+d+0.03);
}
function prepTrack(t){
 if(t._p)return t._p;
 const mk=s=>{const a=s.replace(/\|/g,' ').trim().split(/\s+/),ev={};let i=0;
  while(i<a.length){const k=a[i];if(k==='-'||k==='~'){i++;continue}let n=1;while(a[i+n]==='~')n++;ev[i]={f:nf(k),d:n};i+=n}
  return{ev,len:a.length}};
 const l=mk(t.lead),b=mk(t.bass),p=t.perc?t.perc.replace(/\|/g,''):'';
 t._p={l:l.ev,b:b.ev,len:Math.max(l.len,b.len,p.length),p,bpm:t.bpm,lw:t.lw||'square',bw:t.bw||'triangle'};
 return t._p;
}
function rect(q,x,y,w,h,c){q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),w,h)}
function disc(q,cx,cy,r,c){q.fillStyle=c;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.6)q.fillRect(cx+x,cy+y,1,1)}
function line(q,x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;q.fillStyle=c;for(let i=0;i<=n;i++)q.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1)}
function TL(ch,gen,n,anim){TILE[ch]={a:Array.from({length:n||1},(_,i)=>mkc(16,16,q=>gen(q,i,mulberry(ch.charCodeAt(0)*31+i+7)))),anim:!!anim}}
function spk(q,r,n,cols){for(let i=0;i<n;i++)rect(q,Math.floor(r()*16),Math.floor(r()*16),1,1,cols[Math.floor(r()*cols.length)])}
function person(q,d,f,o){
 const r=(x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(x,y,w,h)};
 r(4,14,8,2,'rgba(0,0,0,.25)');
 r(5,11,3,f===1?2:3,o.bot);r(8,11,3,f===2?2:3,o.bot);
 if(d<2){r(4,6,8,5,o.top);r(3,7,1,4,o.top);r(12,7,1,4,o.top);r(3,11,1,1,o.skin);r(12,11,1,1,o.skin)}
 else{r(5,6,6,5,o.top);r(7,8,2,3,'rgba(0,0,0,.2)')}
 r(4,10,8,1,o.belt||o.bot);
 r(4,1,8,6,o.skin);
 if(o.helm){r(3,0,10,4,o.helm);r(3,4,2,3,o.helm);r(11,4,2,3,o.helm);if(d===0)r(5,4,6,1,'#222');r(7,-0,2,1,'#c9453b')}
 else{
  if(d===0){r(3,0,10,3,o.hair);r(3,3,2,3,o.hair);r(11,3,2,3,o.hair);r(5,3,2,1,o.hair);if(o.long){r(3,3,2,8,o.hair);r(11,3,2,8,o.hair)}}
  else if(d===1){r(3,0,10,7,o.hair);if(o.long)r(3,0,10,10,o.hair)}
  else if(d===2){r(3,0,10,3,o.hair);r(8,3,5,4,o.hair);if(o.long)r(8,3,5,8,o.hair)}
  else{r(3,0,10,3,o.hair);r(3,3,5,4,o.hair);if(o.long)r(3,3,5,8,o.hair)}
 }
 if(d===0){r(6,4,1,2,'#1a1a1a');r(9,4,1,2,'#1a1a1a')}
 else if(d===2)r(5,4,1,2,'#1a1a1a');else if(d===3)r(10,4,1,2,'#1a1a1a');
 if(o.band)r(4,2,8,1,o.band);
 if(o.ribbon)r(3,0,3,2,o.ribbon);
 if(o.crown)r(4,-0,8,1,o.crown);
 if(o.hat){r(2,1,12,1,o.hat);r(4,0,8,1,o.hat)}
 if(o.beard&&d!==1)r(5,6,6,2,o.beard);
}
function getPerson(k,d,f){const key=k+d+f;const c=PC[key]||(PC[key]=mkc(16,16,q=>person(q,d,f,STY[k])));
 if(PH&&!c._hi){const r=HI.stys.indexOf(k);if(r>=0)c._hi=mkc(64,64,q=>q.drawImage(PH,(d*3+f)*64,r*64,64,64,0,0,64,64))}
 return c}
function makeBG(name,w,h){return mkc(w,h,q=>{
 const hz=Math.floor(h*(w>h?.56:.42));
 if(name==='tower'||name==='work'){
  const T=name==='tower',c1=T?'#162a28':'#0e2227',c2=T?'#2b4947':'#1c3b43',f1=T?'#4c6160':'#3a4b48',f2=T?'#3b4e4d':'#2e3c3a';
  rect(q,0,0,w,hz,c1);
  for(let y=0;y<hz;y+=8)for(let x=((y/8)%2)*8-8;x<w;x+=16)rect(q,x,y,15,7,c2);
  for(let x=22;x<w;x+=72){rect(q,x,0,12,hz,f1);rect(q,x,0,3,hz,'#8ba1a0')}
  if(!T){disc(q,Math.floor(w*.3),Math.floor(hz*.5),16,'#1a3b44');disc(q,Math.floor(w*.7),Math.floor(hz*.4),12,'#1a3b44')}
  rect(q,0,hz,w,h-hz,f1);
  for(let y=hz,i=0;y<h;i++){const hh=3+i*2;rect(q,0,y,w,hh,i%2?f1:f2);y+=hh}
 }else{
  const p=name==='pgrass'?['#e8904a','#ffe3b0','#9a8a42','#867636']:['#6cb8ee','#d4eeff','#5aa845','#4a9438'];
  for(let y=0;y<hz;y+=2)rect(q,0,y,w,2,mix(p[0],p[1],y/hz));
  for(const[cx,cy,r]of[[.2,.18,9],[.55,.1,7],[.82,.24,10]]){disc(q,Math.floor(w*cx),Math.floor(hz*cy*2),r,'rgba(255,255,255,.75)');disc(q,Math.floor(w*cx)+r,Math.floor(hz*cy*2)+3,r-2,'rgba(255,255,255,.75)')}
  disc(q,Math.floor(w*.15),hz+8,Math.floor(hz*.45),mix(p[2],'#000000',.25));disc(q,Math.floor(w*.75),hz+10,Math.floor(hz*.38),mix(p[2],'#000000',.18));
  rect(q,0,hz,w,h-hz,p[2]);
  for(let y=hz,i=0;y<h;i++){const hh=3+i*2;rect(q,0,y,w,hh,i%2?p[2]:p[3]);y+=hh}
 }
})}
function getBG(n){const k=n+W+'x'+H;const c=BGC[k]||(BGC[k]=makeBG(n,W,H));
 if(!c._hi){const im=BGI[n+'_'+(W<H?1:0)];if(im){const w=W*K,h=H*K,sc=Math.max(w/im.width,h/im.height),sw=w/sc,sh=h/sc;c._hi=mkc(w,h,q=>q.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,0,0,w,h))}}
 return c}
function stats(id,c){
 const b=CH[id],l=c.lv-1,w=IT[c.w],a=IT[c.a],x=c.x?IT[c.x]:{};
 return{mhp:Math.round(b.hp[0]+b.hp[1]*l)+c.bh+(x.hp||0),mmp:Math.round(b.mp[0]+b.mp[1]*l)+c.bm,
  atk:Math.round(b.atk[0]+b.atk[1]*l+(w.atk||0)+(x.atk||0)),mag:Math.round(b.mag[0]+b.mag[1]*l+(w.mag||0)+(x.mag||0)),
  def:Math.round(b.def[0]+b.def[1]*l+(a.def||0)+(x.def||0)),spd:Math.round(b.spd[0]+b.spd[1]*l+(x.spd||0))};
}
function newG(){return{map:'solla',x:13,y:12,d:1,party:['haru'],ch:{haru:mkCh('haru',1)},items:{potion:2},gold:30,flags:{},time:0,bank:0,dex:{},ach:{},st:{kills:0}}}
function gain(id,xp){
 const c=G.ch[id],out=[];c.xp+=xp;
 while(c.lv<MAXLV&&c.xp>=xpNeed(c.lv)){
  const o=stats(id,c);c.xp-=xpNeed(c.lv);c.lv++;const s=stats(id,c);
  c.hp+=s.mhp-o.mhp;c.mp+=s.mmp-o.mmp;
  out.push(CH[id].n+' Lv '+c.lv+' !');
  for(const k in SK)if(SK[k].who===id&&SK[k].lv===c.lv)out.push('  새 기술: '+SK[k].n);
  for(const k in CB)if(CB[k].who.includes(id)&&CB[k].lv===c.lv&&CB[k].who.every(w=>G.ch[w]&&G.ch[w].lv>=c.lv))out.push('  새 콤보: '+CB[k].n);
 }
 return out;
}
function rc(t,x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(t[j]&&t[j][i]!==undefined)t[j][i]=c}
function pt(t,x,y,c){if(t[y]&&t[y][x]!==undefined)t[y][x]=c}
function house(t,x,y,w,rf){rc(t,x,y,w,2,rf||'R');rc(t,x,y+2,w,1,'H');if(w>=5){pt(t,x+1,y+2,'h');pt(t,x+w-2,y+2,'h')}pt(t,x+(w>>1),y+2,'D')}
function border(t,c){const h=t.length,w=t[0].length;rc(t,0,0,w,1,c);rc(t,0,h-1,w,1,c);rc(t,0,0,1,h,c);rc(t,w-1,0,1,h,c)}
function carve(t,pts){for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];for(let x=Math.min(a[0],b[0]);x<=Math.max(a[0],b[0]);x++)for(let y=Math.min(a[1],b[1]);y<=Math.max(a[1],b[1]);y++)pt(t,x,y,'=')}}
function elderTalk(){
 const f=FL();
 if(f.boss2)return['오르딘|시계탑이 다시 가는구나. 정말 해낼 줄은 몰랐다.','오르딘|고맙다. 감사패는 다음 회의에서 정하기로 했다.'];
 if(!f.elder)return['오르딘|하루 왔구나. 회의는 아직 1번 안건이다.','하루|어제도 1번 안건이었어요.','오르딘|500년째 인사말이다. 그런데 북쪽 폐허 시계탑에서 빛이 난다더구나.','미나|이장님, 회의록에 적을까요?','오르딘|적지 마라. 적으면 안건이 된다. 여비를 줄 테니 다녀오너라.',()=>{give('potion',3);G.gold+=50;f.elder=1;sfx('chest')},'▶ 박카스 ×3, 50G를 받았다!','오르딘|폐허는 북동쪽이다. 화장실 간다고 하고 나가거라.'];
 if(!f.boss1)return['오르딘|아직 안 갔느냐? 북동쪽이다. 지금 다들 졸고 있으니 어서 나가라.'];
 return['오르딘|과거의 첫 회의로 간다고? 거기서 마이크를 뺏어라.'];
}
function linaTalk(){
 const f=FL();
 if(f.boss2)return['리나|오늘은 회의실에서 쓰러진 사람이 한 명도 없어. 덕분이야.'];
 if(!f.herbQ)return['리나|하루, 졸음 퇴치 풀 3개만 구해 줘. 참석자 80명이 전부 졸고 있어.',()=>{f.herbQ=1},'리나|마을 가장자리에서 반짝이는 풀이야.'];
 if(!f.herbDone){
  if(have('wildherb')>=3)return['리나|고마워. 이제 다들 눈은 뜨고 있겠다. 이건 보상이야.',()=>{take('wildherb',3);give('leather');give('potion',2);f.herbDone=1;sfx('chest')},'▶ 패딩 조끼, 박카스 ×2를 받았다!','리나|조끼는 장비 메뉴에서 입을 수 있어. 회의실이 추워.'];
  return['리나|아직 풀이 모자라. ('+have('wildherb')+'/3) 방금 이장님도 졸기 시작했어.'];
 }
 return['리나|졸음 퇴치제가 잘 팔려. 회의가 길어서 장사는 걱정 없어.'];
}
function tobiTalk(){
 const f=FL();
 if(f.fruit)return['토비|그 황금 로또, 회의 끝나는 날짜 맞히는 거예요?'];
 if(f.seedPlanted)return['토비|나무가 생겼어요! 이제 회의하다가 그늘에서 쉴 수 있어요!'];
 return['토비|저 그루터기, 옛날에는 엄청 큰 나무였대요. 쉬는 시간도 있었대요.','토비|누가 옛날에 씨앗을 심어 주면 좋을 텐데.'];
}
function innTalk(){return['하나|어서 오세요. 회의 중간에 나오셨죠? 비밀로 해 드릴게요.',{ch:['쉬어 간다','괜찮아요'],on:i=>i===0?[()=>{sfx('save');fade(healAll,nextStep);return'wait'},'하나|잘 주무셨어요? 회의는 아직 같은 페이지예요.']:['하나|네, 졸리면 언제든지 오세요.']}]}
function stumpTalk(){
 const f=FL();
 if(!f.seedPlanted)return['오래된 나무 그루터기다. 과거에 뭔가 심으면 자랄 것 같다.'];
 if(!f.fruit)return['거대한 나무에 황금빛 로또가 주렁주렁 열려 있다!',()=>{give('goldfruit');f.fruit=1;sfx('chest')},'▶ 황금 로또를 얻었다!','(긁지 말고 메뉴의 아이템에서 사용하자. 능력이 영구적으로 오른다.)'];
 return['거대한 나무가 바람에 살랑거린다. 쉬는 시간 냄새가 난다.'];
}
function borTalk(){
 const f=FL();
 if(f.borMet)return['보르|여왕님은 성 안에 계신다. 회의 시작 전에 만나라.'];
 return['보르|멈춰라. 후드티에 슬리퍼? 회의 참석자인가?','미나|500년 뒤에서 왔어요. 이 회의가 아직도 안 끝났거든요.','보르|역시 그랬군. 팀장 모르페가 “하나만 더”를 외치며 회의를 늘리고 있다.','하루|500년 회의가 그 한마디에서 시작됐구나.','보르|먼저 여왕님을 만나라. 나는 도시락 배달이 48개 밀렸다.',()=>{f.borMet=1}];
}
function queenTalk(){
 const f=FL();
 if(f.permit)return['세레나|회의는 아직 진행 중입니다. 방금 부록으로 넘어갔어요.'];
 if(!f.borMet)return['세레나|처음 보는 얼굴이군요. 먼저 보르를 만나고 오세요.'];
 return['세레나|미래에서 온 분들이군요. 모르페가 모두의 퇴근 시간을 회의로 바꾸고 있어요.','하루|저희가 끝내겠습니다. 500년 뒤에도 인사말을 듣고 있어요.','미나|(속삭임) 이 장면도 회의록에 적을까?','세레나|이 명찰을 받으세요. 명찰이 있어야 회의실에 들어갈 수 있습니다.',()=>{give('permit');f.permit=1;f.borJoin=1;joinParty('bor',Math.max(3,G.ch.haru.lv-1));sfx('ok');banner('보르가 파티에 합류했다!')},'보르|나도 가겠다. 도시락이 식기 전에 끝내야 한다.','미나|든든해요! 잘 부탁드려요, 보르 님.'];
}
function smithTalk(){
 const f=FL();
 if(f.smithDone)return['드웨인|칼은 잘 드는가? 회의도 잘 잘리길 바라네.'];
 if(!f.smithQ)return['드웨인|고철 3개를 구해 오면 회의를 끊는 칼을 만들어 주지.',()=>{f.smithQ=1},'드웨인|연장 벌레가 떨어뜨린다네. 10분만 더 하자고 우는 벌레야.'];
 if(have('ore')>=3)return['드웨인|좋은 고철이군. 잠깐 기다리게.',()=>{take('ore',3);give('ssword');f.smithDone=1;sfx('chest')},'▶ 종료의 검을 받았다!','드웨인|종료의 검이다. 말이 길어지는 자에게 쓰게.'];
 return['드웨인|고철이 아직 모자라네. ('+have('ore')+'/3) 연장 벌레를 찾아보게.'];
}
function ottoTalk(){
 const f=FL();
 if(f.seedPlanted)return['오토|싹이 났어요. 회의가 끝날 때쯤이면 큰 나무가 되겠네요.'];
 if(have('seed'))return['오토|그 씨앗을 이 화단에 심으시겠어요?',{ch:['씨앗을 심는다','그만둔다'],on:i=>i===0?[()=>{take('seed');f.seedPlanted=1;sfx('save')},'▶ 휴식 나무 씨앗을 심었다.','오토|잘 심었어요. 500년 뒤 사람들은 그늘에서 쉬겠네요.','미나|미래 솔라 마을에 가서 확인하자, 하루!']:['오토|천천히 정하세요. 저는 회의에 안 불려 갔어요.']}];
 return['오토|이 화단에 씨앗을 심으면 500년 뒤에 큰 나무가 된대요.'];
}
function crystalTalk(){return['크리스탈이 빛난다. 회의실 의자보다 편하다.',()=>{healAll();sfx('heal')},'HP/MP가 모두 회복되었다!',{ch:['기록한다','그만둔다'],on:i=>i===0?[()=>{doSave()}]:[]}]}
function chaos(){
 G.st=G.st||{kills:0};const n=G.st.btn=(G.st.btn||0)+1;sfx('buzz');
 const ev=[
  ()=>{shk=.9;return['…찰칵.','쿠구궁! 하늘에서 대형 치킨이 떨어졌다!',()=>{healAll();sfx('heal')},'▶ 전원 HP/MP 회복! (치킨은 보르가 챙겼다)']},
  ()=>{G.gold=Math.max(0,G.gold-30);return['삐—— 회의실 대여료가 자동 결제되었습니다.','▶ -30G (환불 불가)']},
  ()=>{G.gold+=77;sfx('chest');return['띠링! 정체불명의 입금이 들어왔다.','▶ +77G (출처는 묻지 마세요)']},
  ()=>{cv.style.transition='transform 1s';cv.style.transform='rotate(180deg)';setTimeout(()=>{cv.style.transform=''},6000);return['화면이 뒤집혔다!','하루|…안건이 뒤집힌 것 같아.','(6초 뒤 원래대로 돌아옵니다.)']},
  ()=>['버튼|"눌러 주셔서 감사합니다. 당신은 오늘 365,127번째 호기심입니다."','미나|저 숫자 어디서 나온 거야…'],
  ()=>['쾅! 메모 슬라임 떼가 몰려왔다!',{battle:{ids:['jelly','jelly','jelly'],bg:'grass'}},'하루|…누르지 말라는 덴 이유가 있었어.']
 ];
 return ev[n===1?0:Math.floor(Math.random()*ev.length)]();
}
function chestTalk(o){
 const k='c_'+G.map+'_'+o.id;
 if(G.flags[k])return['비어 있다.'];
 G.flags[k]=1;const out=[];
 for(const[id,n]of o.it||[]){give(id,n);out.push('▶ '+IT[id].n+(n>1?' ×'+n:'')+' 획득!')}
 if(o.gold){G.gold+=o.gold;out.push('▶ '+o.gold+'G 획득!')}
 sfx('chest');return out;
}
function herbPick(o){
 const k='h_'+o.id;if(G.flags[k])return;
 G.flags[k]=1;give('wildherb');sfx('chest');runScript(['▶ 야생 약초를 찾았다! ('+have('wildherb')+'/3)']);
}
function gateTalk(o){
 if(!FL().boss1)return['일렁이는 빛의 문이다. “회의 중” 푯말이 붙어 있다.'];
 const d=o.dests;
 return['시간의 문이 일렁인다. 첫 회의로 이어진 문이다.',{ch:d.map(x=>x.n).concat('그만둔다'),on:i=>i<d.length?[()=>{sfx('warp');warpTo(d[i].to,d[i].x,d[i].y,d[i].d,afterEnter);return'wait'}]:[]}];
}
function bankPast(){
 const f=FL();
 if((G.bank||0)>0)return['은행원|맡겨 주신 '+G.bank+'G는 500년 뒤에도 안전합니다. 이자요? 시간이 알아서 불려 줄 거예요! (연 0%)'];
 return['은행원|저는 크로니 은행의 은행원입니다. 지금 맡기시면 500년 뒤 후손이 3배로 돌려드립니다! (인플레이션은 책임지지 않습니다)',{ch:['50G 맡긴다','150G 맡긴다','전액 맡긴다','그만둔다'],on:i=>{if(i===3)return[];const amt=i===0?50:i===1?150:G.gold;if(amt<=0||G.gold<amt)return['은행원|잔액이 부족하군요.'];return[()=>{G.gold-=amt;G.bank=amt;f.bankIn=1;sfx('buy')},'은행원|'+amt+'G, 확실히 맡았습니다. 미래에서 찾아가세요!']}}];
}
function bankNow(){
 const f=FL();
 if(f.bankDone)return['은행원|조상님 덕분에 은행이 번창했어요! 저는 아직 회의 중이지만요.'];
 if((G.bank||0)>0)return['은행원|오오! 먼 조상님이 맡기신 '+G.bank+'G의 증서가 있습니다! 3배인 '+G.bank*3+'G를 드릴게요. 복리의 힘이죠!',()=>{G.gold+=G.bank*3;G.bank=0;f.bankDone=1;sfx('chest')},'▶ 골드를 받았다!'];
 return['은행원|크로니 은행은 500년 전부터 이어진 가업이랍니다. 혹시 과거에 맡기신 돈이 있나요? 영수증 지참하셨죠?'];
}
function festTalk(){return['로제|회의 탈출 이벤트! 시계 바늘을 딱 맞춰 보세요. 5번 도전하고 점수에 따라 상품을 드립니다!',{ch:['도전한다','그만둔다'],on:i=>i===0?[()=>{startMini(nextStep);return'wait'}]:['로제|언제든지 다시 오세요!']}]}
function orelTalk(){
 const f=FL();
 if(!f.orelGift){return['오렐|손님이라니 오랜만이군. 나는 정거장 지킴이 오렐. 회의를 피해서 여기까지 왔다네.','오렐|여기선 모든 시대의 문이 열려 있지. 이 목걸이는 선물일세. 회의실 열쇠라네.',()=>{give('starpendant');f.orelGift=1;sfx('chest')},'▶ 회의실 열쇠 목걸이를 받았다!','오렐|장비 메뉴에서 장신구로 착용하게나.']}
 if(!f.boss2)return['오렐|모르페 팀장은 과거 공방 깊은 곳에서 발표 중이라네. 자료가 48,000장이야.','오렐|왼쪽 문은 현재, 오른쪽 문은 과거로 이어져 있지.'];
 if(!f.eternal)return['오렐|이제 아래쪽에 끝나지 않는 회의가 깨어났다네. 500년 치 안건이 모인 존재지.','오렐|도전할 준비가 되면 아래의 균열로 가게.'];
 return['오렐|이겼군. 이제 나도 돌아가도 되겠어. 회의는 정말 끝난 거지?'];
}
function eternalScript(){
 return['끝나지 않는 회의|그러면… 이어서…','미나|500년 치 안건이 한꺼번에 깨어났어!','보르|상대가 누구든 철가방은 흔들리지 않는다.','하루|마지막 안건이다. 끝내자!',{battle:{ids:['eternal'],bg:'work'}},'끝나지 않는 회의|이상으로… 회의를…','끝나지 않는 회의|…마치겠습니다.',()=>{give('timewatch');FL().eternal=1;sfx('chest')},'▶ 6시 정각 손목시계를 얻었다!','오렐|들었나? 마치겠다고 했네. 500년 만이야.'];
}
function riftTalk(){
 return['빛의 균열이 소용돌이친다. 저 너머에서 “자, 시작할까요?” 소리가 들린다.',{ch:['균열로 들어간다','그만둔다'],on:i=>i===0?[()=>{sfx('warp');warpTo('arca',24,9,2,afterEnter);return'wait'}]:[]}];
}
function tower1(){
 return['안건 거신|1번… 안건… 인사말…','미나|저건 시계탑을 막고 있던 안건이야! 부록까지 붙어 있어!','하루|500년 동안 같은 줄만 읽었어. 이제 넘기자!',{battle:{ids:['golem'],bg:'tower'}},'안건 거신|이의… 없으시면… 통과…',()=>{FL().boss1=1;sfx('warp')},'미나|이 빛… 시간의 균열이야! 저 너머가 첫 회의장이야.','하루|가자. “하나만 더”라고 한 사람이 저기 있어.'];
}
function tw(s,sz){ctx.font='bold '+((sz||8)*TF)+'px '+FONT;return ctx.measureText(s).width}
function box(x,y,w,h,a){
 a=a||.93;const r=Math.min(5,h/3);
 ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=6;ctx.shadowOffsetY=2;
 const gr=ctx.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(42,90,87,'+a+')');gr.addColorStop(1,'rgba(17,39,38,'+a+')');
 ctx.fillStyle=gr;rr(x,y,w,h,r);ctx.fill();ctx.restore();
 ctx.lineWidth=1;ctx.strokeStyle='#d4f7f5';rr(x+.5,y+.5,w-1,h-1,r);ctx.stroke();
 ctx.strokeStyle='rgba(110,197,191,.9)';rr(x+2,y+2,w-4,h-4,Math.max(1,r-1.5));ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(x+r,y+1,w-2*r,1)}
function bar(x,y,w,h,v,c,bg){ctx.fillStyle=bg||'#172726';ctx.fillRect(x,y,w,h);const fw=Math.round(w*clamp(v,0,1));if(fw>0){ctx.fillStyle=c;ctx.fillRect(x,y,fw,h);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x,y,fw,Math.max(1,h/3))}ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=.6;ctx.strokeRect(x-.3,y-.3,w+.6,h+.6)}
function R(x,y,w,h,fn){regs.push({x,y,w,h,fn})}
function slist(items,x,y,w,cur,rows,o){
 o=o||{};const rh=o.rh||11,sz=o.s||8,st=clamp(cur-(rows>>1),0,Math.max(0,items.length-rows));
 for(let k=0;k<rows&&st+k<items.length;k++){
  const i=st+k,it=items[i],yy=y+k*rh;
  if(i===cur){const gr=ctx.createLinearGradient(x-3,0,x+w+3,0);gr.addColorStop(0,'rgba(149,236,230,.65)');gr.addColorStop(1,'rgba(149,236,230,.1)');ctx.fillStyle=gr;rr(x-3,yy-1,w+6,rh,3);ctx.fill();ctx.fillStyle='#ffd54f';ctx.fillRect(x-3,yy+1,2,rh-4);tx('▶',x+Math.sin(tt*6)*.8,yy+1,{s:sz-1,c:'#ffd54f'})}
  if(it.ic)ico(it.ic,x+9,yy+(rh-sz-1)/2+.5,sz+1,it.dis?'#819190':'#cfe3ff');
  tx(it.t,x+9+(it.ic?sz+4:0),yy+1,{s:sz,c:it.dis?'#819190':(it.c||'#fff')});
  if(it.r!=null)tx(String(it.r),x+w,yy+1,{s:sz,a:'right',c:it.dis?'#819190':'#d6f8f6'});
  R(x-2,yy-1,w+4,rh,()=>o.tap&&o.tap(i));
 }
 if(items.length>rows){const th=rows*rh,bh=Math.max(10,th*rows/items.length),by=y+(th-bh)*(st/(items.length-rows));ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(x+w+4,y,2,th);ctx.fillStyle='rgba(170,195,255,.85)';ctx.fillRect(x+w+4,by,2,bh);scrollable=true}
 if(st>0)tx('▲',x+w-6,y-9,{s:6});if(st+rows<items.length)tx('▼',x+w-6,y+rows*rh,{s:6});
}
function banner(s){bnr={s,t:2.4}}
function bannerB(s){banner(s)}
function fade(mid,done,col,dur){trans={p:0,ph:0,mid,done,col:col||'#000',dur:dur||.35}}
function updTrans(dt){const T=trans;T.p+=dt/T.dur;if(T.ph===0&&T.p>=1){T.ph=1;T.p=0;if(T.mid)T.mid()}else if(T.ph===1&&T.p>=1){const d=T.done;trans=null;if(d)d()}}
function runScript(items,cb){script={items:items.slice(),i:0,cb};nextStep()}
function nextStep(){
 const s=script;if(!s)return;
 while(s.i<s.items.length){
  const it=s.items[s.i++];
  if(typeof it==='string'){showSay(it);return}
  if(it.ch){if(!dlg)dlg={name:'',text:'',lines:[],n:0,choice:null};dlg.n=1e9;dlg.choice={o:it.ch,cur:0,on:it.on};return}
  dlg=null;
  if(typeof it==='function'){const r=it();if(r==='wait')return;if(Array.isArray(r))s.items.splice(s.i,0,...r);continue}
  if(it.shop){openShop(it.shop);return}
  if(it.battle){const b=it.battle;sfx('enc');fade(()=>{mode='battle';startBattle(b.ids,{boss:1,bg:b.bg,done:nextStep})},null,'#fff',.3);return}
 }
 const cb=s.cb;script=null;dlg=null;if(cb)cb();
}
function dlgOk(){
 if(!dlg)return;
 if(dlg.choice){const c=dlg.choice;sfx('ok');dlg.choice=null;const arr=c.on(c.cur)||[];script.items.splice(script.i,0,...arr);nextStep();return}
 if(dlg.n<dlg.text.length){dlg.n=dlg.text.length;return}
 sfx('sel');nextStep();
}
function dlgUpd(dt,acts){
 dlg.n+=dt*45;
 for(const a of acts){
  if(a==='ok')dlgOk();
  else if(dlg&&dlg.choice){const c=dlg.choice;if(a==='up'||a==='down'){c.cur=(c.cur+(a==='up'?-1:1)+c.o.length)%c.o.length;sfx('sel')}else if(a==='cancel'&&c.o.length>1){c.cur=c.o.length-1;dlgOk()}}
 }
}
function objAt(m,x,y){for(const o of m.objs)if(o.x===x&&o.y===y&&objVis(o)&&o.type!=='herb')return o;return null}
function canWalk(m,x,y){
 if(x<0||y<0||x>=m.w||y>=m.h||!WALK[m.t[y][x]])return false;
 if(npcAt(m,x,y))return false;
 const o=objAt(m,x,y);if(o&&SOLID[o.type])return false;
 return true;
}
function warpTo(id,x,y,d,done){fade(()=>enterMap(id,x,y,d),()=>{if(done)done();if(!script&&mode==='field')autoSave()})}
function interact(){
 const m=mapOf(),[dx,dy]=DIRS[P.d],fx=P.x+dx,fy=P.y+dy;
 const n=npcAt(m,fx,fy);
 if(n){n.d={0:1,1:0,2:3,3:2}[P.d];const s=n.talk();if(s&&s.length)runScript(s);return}
 let o=objAt(m,fx,fy);
 if(!o)for(const q of m.objs)if(q.type==='herb'&&q.x===fx&&q.y===fy&&objVis(q))o=q;
 if(o){
  if(o.type==='herb')herbPick(o);
  else if(o.type==='chest')runScript(chestTalk(o));
  else if(o.talk){const s=o.talk(o);if(s&&s.length)runScript(s)}
 }
}
function wanderUpd(dt){
 const m=mapOf();
 for(const n of m.npcs){
  if(n.ox)n.ox=Math.abs(n.ox)<=dt*70?0:n.ox-Math.sign(n.ox)*dt*70;
  if(n.oy)n.oy=Math.abs(n.oy)<=dt*70?0:n.oy-Math.sign(n.oy)*dt*70;
  if(!n.wander||(n.vis&&!n.vis()))continue;
  n.wt=(n.wt===undefined?rnd(1,3):n.wt)-dt;
  if(n.wt>0)continue;
  n.wt=rnd(1.5,4);
  if(n.hx===undefined){n.hx=n.x;n.hy=n.y}
  const d=ri(0,3),nx=n.x+DIRS[d][0],ny=n.y+DIRS[d][1];
  n.d=d;
  if(Math.abs(nx-n.hx)>2||Math.abs(ny-n.hy)>2)continue;
  if(!canWalk(m,nx,ny)||(nx===P.x&&ny===P.y)||(P.mv&&nx===P.tx&&ny===P.ty))continue;
  if(m.warps.some(w=>w.x===nx&&w.y===ny))continue;
  n.ox=-DIRS[d][0]*16;n.oy=-DIRS[d][1]*16;n.x=nx;n.y=ny;
 }
}
function tryMove(d){
 P.d=d;const m=mapOf(),nx=P.x+DIRS[d][0],ny=P.y+DIRS[d][1];
 if(canWalk(m,nx,ny)){trail.unshift({x:P.x,y:P.y,d});trail.length=4;P.mv=true;P.mt=0;P.tx=nx;P.ty=ny}
}
function fieldUpd(dt,acts){
 if(script)return;
 for(const a of acts){if(a==='up')P.buf={d:1,t:.12};else if(a==='down')P.buf={d:0,t:.12};else if(a==='left')P.buf={d:2,t:.12};else if(a==='right')P.buf={d:3,t:.12};else if(a==='ok'&&P.mv)P.okb=.3}
 if(P.buf){P.buf.t-=dt;if(P.buf.t<=0)P.buf=null}
 if(P.okb>0)P.okb-=dt;
 if(!P.mv&&P.okb>0&&!dlg&&!trans&&!menu&&!shop){P.okb=0;interact();if(script)return}
 if(!P.mv)for(const a of acts){if(a==='ok'){interact();if(script)return}else if(a==='cancel'||a==='menu'){openMenu();return}}
 if(dlg||trans||menu||shop||script||mode!=='field')return;
 wanderUpd(dt);
 if(P.mv){
  P.mt+=dt*((held.run||OPT.run)?13:8.5);
  if(P.mt>=1){P.ov=P.mt-1;P.x=P.tx;P.y=P.ty;P.mv=false;P.mt=0;onStep()}
 }
 if(!P.mv&&!dlg&&!trans&&!script&&mode==='field'&&!menu){
  let d=null;if(held.up)d=1;else if(held.down)d=0;else if(held.left)d=2;else if(held.right)d=3;
  if(d===null&&P.buf){d=P.buf.d;P.buf=null}
  if(d!==null){tryMove(d);if(P.mv&&P.ov)P.mt=Math.min(P.ov,.6)}
  P.ov=0;
 }
}
function shd(x,y){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+8,y+14.4,5.6,1.7,0,0,6.2832);g.fill()}
function vignette(){const k=W+'x'+H;if(vigK!==k){vigK=k;vigC=document.createElement('canvas');vigC.width=W;vigC.height=H;const c=vigC.getContext('2d'),gr=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.hypot(W,H)*.55);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=gr;c.fillRect(0,0,W,H)}g.drawImage(vigC,0,0)}
function BL(){
 if(portrait)return{es:[[[90,66]],[[52,62],[128,72]],[[90,36],[46,76],[134,80]]],ps:[[40,146],[90,158],[140,146]],mb:{x:6,y:176,w:168,h:58},pan:{x:4,y:240,w:172,h:76}};
 return{es:[[[78,72]],[[64,52],[80,96]],[[80,40],[54,74],[88,108]]],ps:[[236,44],[256,78],[236,112]],mb:{x:106,y:30,w:104,h:98},pan:{x:2,y:134,w:316,h:44}};
}
function bpos(b){
 const L=BL();
 if(b.side==='e'){const p=L.es[B.en.length-1][b.i];return{x:p[0],y:p[1]}}
 const n=B.party.length,idx=n===3?b.pi:n===2?[0,2][b.pi]:1,p=L.ps[idx];return{x:p[0],y:p[1]};
}
function wch(l){let t=0;l.forEach(x=>t+=x[1]);let r=Math.random()*t;for(const x of l){r-=x[1];if(r<=0)return x[0]}return l[0][0]}
function eChoose(e){
 e.turn++;const k=e.d.ai?e.d.ai(e):wch(e.d.sk),es=ES[k],al=aliveP();
 return{type:'es',actor:e,es,targets:es.t==='all'?al:(al.length?[pick(al)]:[])};
}
function pop(t,s,c,dy){const q=bpos(t);B.pops.push({x:q.x,y:q.y-14+(dy||0),t:0,s,c})}
function calcRaw(base,t,el,cr){
 let v=Math.max(1,base)*(.9+Math.random()*.2),weak=false,crit=false;
 if(t.buffs.guard>0)v*=.6;
 if(el&&t.w===el){v*=1.5;weak=true}
 if(cr&&Math.random()<.08){v*=1.5;crit=true}
 return{v:Math.max(1,Math.round(v)),weak,crit};
}
function calc(a,d,m,mag,el){return calcRaw(mag?a.mag*m-d.def*.3:a.atk*m-d.def*.5,d,el,true)}
function begin(a){
 const as=a.actors||[a.actor];
 if(as.some(x=>x.dead)){as.forEach(x=>{x.q=false;if(x.side==='p'&&!x.dead&&!x.rdy){x.rdy=true;B.ready.push(x)}});return}
 const ally=(a.type==='skill'&&a.sk.tg==='ally')||a.type==='item',foes=a.actor.side==='p'?aliveE():aliveP();
 if(a.type==='reso')a.targets=aliveP();
 if(a.type==='atk'||a.type==='es'||a.type==='combo'||(a.type==='skill'&&!ally&&a.sk.tg!=='party')){
  const all=(a.sk&&a.sk.tg==='all')||(a.cb&&a.cb.tg==='all')||(a.es&&a.es.t==='all');
  a.targets=a.targets.filter(t=>!t.dead);
  if(all)a.targets=foes;else if(!a.targets.length&&foes.length)a.targets=[pick(foes)];
  if(!a.targets.length){as.forEach(x=>{x.q=false});return}
 }
 if(ally&&a.targets[0].dead&&!(a.item&&a.item.rev)){const al=aliveP();a.targets=[al.sort((x,y)=>x.c.hp/x.mhp-y.c.hp/y.mhp)[0]]}
 const D={atk:[.85,.4],skill:[1,.45],combo:[1.5,.75],item:[.8,.3],es:[1,.45],flee:[.9,.45],reso:[1.2,.5]}[a.type];
 a.t=0;a.dur=D[0];a.ap=D[1];a.done=false;
 const lb=a.type==='reso'?'시공 공명!':a.sk?a.sk.n:a.cb?a.cb.n:a.es&&a.es.n!=='공격'?a.es.n:a.item?a.item.n:a.type==='flee'?'도망친다!':null;
 if(lb)B.bnr={s:(a.actor.side==='e'?a.actor.name+': ':'')+lb,t:1.2};
 if(a.type!=='reso')as.forEach(x=>{x.gauge=0});B.act=a;
}
function apply(a){
 const ac=a.actor,fx=fxName(a);
 if(fx)sfx({slash:'slash',whirl:'slash',fire:'fire',flame:'fire',ice:'ice',bolt:'bolt',heal:'heal',buff:'buff',time:'time',dark:'bolt'}[fx]||'hit');
 if(a.type==='atk'){const r=calc(ac,a.targets[0],1,false);hurt(a.targets[0],r);if(r.crit)sfx('crit')}
 else if(a.type==='skill'){
  const s=a.sk;
  if(s.heal)healHP(a.targets[0],Math.round(s.heal[0]+ac.mag*s.heal[1]));
  else if(s.guard)aliveP().forEach(t=>{t.buffs.guard=14;pop(t,'방어↑','#8ec8ff')});
  else a.targets.forEach(t=>{hurt(t,calc(ac,t,s.pw,!!s.mag,s.el));if(s.slow&&!t.dead){t.buffs.slow=6;pop(t,'둔화','#9ff',-10)}});
 }else if(a.type==='combo'){
  const cb=a.cb,pw=a.actors.reduce((s,x)=>s+Math.max(x.atk,x.mag),0)*.62;
  a.targets.forEach(t=>{hurt(t,calcRaw(pw*cb.pw-t.def*.4,t,cb.el));if(cb.stun&&!t.dead){t.gauge=0;t.buffs.stun=2;pop(t,'기절','#ff9',-10)}if(cb.slow&&!t.dead){t.buffs.slow=8;pop(t,'둔화','#9ff',-10)}});
  if(cb.splash)aliveE().filter(x=>!a.targets.includes(x)).forEach(t=>hurt(t,calcRaw(pw*cb.pw*cb.splash-t.def*.4,t,cb.el)));
  if(cb.heal)aliveP().forEach(p=>healHP(p,Math.round(p.mhp*cb.heal)));
 }else if(a.type==='item'){
  const it=a.item,t=a.targets[0];sfx('heal');
  if(it.rev){if(t.dead){t.dead=false;t.c.hp=Math.round(t.mhp/2);t.gauge=0;t.q=false;pop(t,'부활!','#6aff8a')}}
  else{if(it.hp)healHP(t,it.hp);if(it.mp){t.c.mp=Math.min(t.mmp,t.c.mp+it.mp);pop(t,'MP+'+it.mp,'#8ec8ff')}}
 }else if(a.type==='es'){
  const es=a.es;
  a.targets.forEach(t=>{
   if(t.dead)return;
   hurt(t,calcRaw((es.mag?ac.mag:ac.atk)*es.m-(es.mag?t.def*.3:t.def*.5),t,null));
   if(!t.dead&&es.slow){t.buffs.slow=8;pop(t,'둔화','#9ff',-10)}
   if(!t.dead&&es.stun){t.gauge=0;t.buffs.stun=1.5;t.rdy=false;B.ready=B.ready.filter(x=>x!==t);pop(t,'정지','#a8f0eb',-10)}
  });
 }else if(a.type==='reso'){
  B.reso=0;G.st=G.st||{kills:0};G.st.reso=1;sfx('lvup');
  aliveP().forEach(t=>{healHP(t,Math.round(t.mhp*.35));t.gauge=100;t.buffs.stun=0;t.buffs.slow=0});
  aliveE().forEach(t=>{t.buffs.slow=6});
 }else if(a.type==='flee'){if(Math.random()<.65)B.fled=true;else pop(ac,'도망 실패!','#fff')}
}
function updAct(dt){
 const a=B.act;a.t+=dt;
 if(!a.done&&a.t>=a.ap){a.done=true;apply(a)}
 if(a.t>=a.dur){(a.actors||[a.actor]).forEach(x=>{x.q=false});B.act=null;if(B.fled)endBattle(false)}
}
function victory(){
 G.flags.tutB=1;B.state='win';B.wt=0;B.ui=null;B.Q=[];sfx('win');bgm('');
 let xp=0,gold=0;const lines=[];
 const first0=!(G.st&&G.st.kills);G.dex=G.dex||{};G.st=G.st||{kills:0};G.st.kills=(G.st.kills||0)+B.en.length;if(B.auto)G.st.auto=1;
 B.en.forEach(e=>{G.dex[e.id]=(G.dex[e.id]||0)+1;xp+=e.d.xp;gold+=e.d.g;if(e.d.drop&&Math.random()<e.d.drop.r){give(e.d.drop.id);lines.push(IT[e.d.drop.id].n+' 획득!')}});
 if(first0){xp*=4;gold*=3}
 G.gold+=gold;lines.unshift('경험치 +'+xp+'   골드 +'+gold+'G');if(first0)lines.push('첫 승리 보너스 4배!');
 B.conf=Array.from({length:70},()=>({x:Math.random()*W,v:30+Math.random()*55,p:Math.random()*6,c:['#ffd54f','#ff6a9a','#6affb0','#7ac8ff'][Math.random()*4|0],t0:tt+Math.random()*.6}));
 let lv=false;
 B.party.forEach(p=>{if(p.dead)return;gain(p.id,xp).forEach(l=>{lines.push(l);lv=true})});
 B.party.forEach(p=>{const s=stats(p.id,p.c);p.mhp=s.mhp;p.mmp=s.mmp});
 if(lv){setTimeout(()=>sfx('lvup'),700);B.bnr={s:'LEVEL UP!!',t:2.4};shk=.5}
 B.res={lines};
}
function btUpd(dt,acts){
 dt*=[1,1.5,2][OPT.bs||0];B.t+=dt;G.time+=dt;
 if(shk>0)shk=Math.max(0,shk-dt);
 if(B.bnr){B.bnr.t-=dt;if(B.bnr.t<=0)B.bnr=null}
 B.pops.forEach(p=>p.t+=dt);B.pops=B.pops.filter(p=>p.t<1);
 for(const b of B.all){if(b.fl>0)b.fl-=dt;if(b.side==='e'&&b.dead&&b.fade>0)b.fade-=dt*2}
 if(B.state==='intro'){if(B.t>(B.boss?1.4:.7))B.state='fight';return}
 if(B.state==='win'){B.wt+=dt;if(B.wt>.9)for(const a of acts)if(a==='ok'){sfx('ok');endBattle(true);break}return}
 if(B.state==='lose'){B.lt=(B.lt||0)+dt;if(B.lt>1.2&&!trans)fade(()=>{mode='gameover';B=null;bgm('');tsel=0;goMsg=ROAST[Math.floor(Math.random()*ROAST.length)];G.st=G.st||{kills:0};G.st.deaths=(G.st.deaths||0)+1},null);return}
 if(B.state!=='fight')return;
 if(B.act)updAct(dt);else if(B.Q.length)begin(B.Q.shift());
 if(!B||B.state!=='fight')return;
 const paused=!!B.act||(OPT.atb===1&&!!B.ui);
 if(!paused){
  for(const b of B.all){
   if(b.dead)continue;
   for(const k in b.buffs)if(b.buffs[k]>0)b.buffs[k]-=dt;
   if(b.buffs.stun>0||b.q)continue;
   if(b.gauge<100)b.gauge+=(14+b.spd*2.8)*(b.buffs.slow>0?.5:1)*dt;
   if(b.gauge>=100){
    if(b.side==='p'){b.gauge=100;if(!b.rdy){b.rdy=true;B.ready.push(b)}}
    else{b.gauge=0;b.q=true;B.Q.push(eChoose(b))}
   }
  }
 }
 if(B.ui&&B.ui.who&&B.ui.who.dead)B.ui=null;
 if(!B.ui){const r=B.ready.find(x=>!x.dead);if(r){if(B.auto)autoAct(r);else openRoot(r)}}
 for(const a of acts){if(B.auto&&a==='cancel'){B.auto=false;toastMsg('자동 전투 해제');continue}btInput(a)}
 if(B&&!B.act){if(!aliveE().length)victory();else if(!aliveP().length){B.state='lose';B.ui=null;bgm('')}}
}
function qAct(o){const as=o.actors||[o.actor];o.actors=as;as.forEach(x=>{x.rdy=false;x.q=true});B.ready=B.ready.filter(r=>!as.includes(r));B.Q.push(o);B.ui=null}
function lunge(b){
 const a=B.act;if(!a||!(a.actors||[a.actor]).includes(b))return{x:0,y:0};
 const t=a.t,k=t<.2?t/.2:t<.45?1:Math.max(0,1-(t-.45)/.3),fx=fxName(a);
 const melee=a.type==='atk'||(a.type==='es'&&!a.es.mag)||fx==='slash'||fx==='whirl'||fx==='impact'||fx==='flame';
 if(melee&&a.targets[0]){const p=bpos(b),q=bpos(a.targets[0]);return{x:(q.x-p.x)*.5*k,y:(q.y-p.y)*.5*k}}
 return{x:0,y:-6*Math.sin(Math.min(1,t/.5)*Math.PI)};
}
function ngPlus(o){
 const n=newG();n.ng=(o.ng||0)+1;n.gold=o.gold;n.dex=o.dex||{};n.ach=o.ach||{};n.st=o.st||{kills:0};
 for(const k in o.items)if(IT[k]&&IT[k].k!=='key')n.items[k]=o.items[k];
 n.carry=o.ch;n.ch.haru=o.ch.haru;return n;
}
function newGame(){
 G=ngSrc?ngPlus(ngSrc):newG();if(ngSrc){healAll();ngSrc=null}
 fade(()=>{mode='field';enterMap('solla',13,12,1);doSave(curSlot,true)},()=>runScript(['미나|하루, 일어나. 회의 중이야.','하루|아직도 안 끝났어?','미나|500년째잖아. 이장님이 널 찾으셔. 회의록 들고 따라갈게.',()=>{joinParty('mina',1);banner('미나가 파티에 합류했다!');sfx('ok')},()=>{give('potion',3);give('ether',2);give('revive');G.gold+=200;G.ch.haru.w='isword';const a=gain('haru',60).concat(gain('mina',60));healAll();sfx('lvup');banner('첫 접속 보급품 도착!');return['미나|회의실 앞에 보급품이 와 있었어.','▶ 박카스 ×3 / 아이스 아메리카노 ×2 / 월차 쿠폰 ×1 / 200G','▶ 커터칼을 장착했다!'].concat(a)},'미나|북쪽 큰 집이 이장님 댁이야. 조용히 빠져나가자.','(이동: 방향키/WASD  결정: Enter·Z·Space  메뉴: X·Esc  /  터치: 스틱·A·B)']));
}
function tgo(st){tm.s=st;tm.cur=st==='conf'?1:0}
function askConf(msg,fn,back){tm.cf={msg,fn,back};tgo('conf')}
function introUpd(dt,acts){
 intro.t+=dt;
 for(const a of acts)if(a==='cancel'&&intro.i<INTRO.length){intro.i=INTRO.length;sfx('ok');newGame()}else if(a==='ok'){if(intro.t<1.2)intro.t=1.2;else{intro.i++;intro.t=0;sfx('sel');if(intro.i>=INTRO.length){newGame()}}}
}
function goUpd(acts){
 const it=goItems();
 for(const a of acts){if(a==='up'||a==='down'){tsel=(tsel+(a==='up'?it.length-1:1))%it.length;sfx('sel')}else if(a==='ok'){const k=it[tsel%it.length];sfx('ok');if(k==='타이틀로')goTitle();else if(k==='쪽지 보고 부활')startAd();else if(k==='패배 회의록 저장')snapReq=2;else loadGame(curSlot)}}
}
function adReady(){return ad.tries>=3||ad.t>9}
function adTap(){
 if(!ad||ad.done)return;
 if(adReady()){adDone();return}
 ad.tries++;sfx('buzz');
 ad.bx=Math.max(2,Math.min(UW-24,Math.random()*(UW-30)));ad.by=Math.max(2,Math.min(UH-24,Math.random()*(UH-30)));
 ad.say=['아직 안 끝났습니다','부록이 있습니다','질문 받겠습니다'][ad.tries-1];
}
function adDone(){
 G.party.forEach(id=>{const c=G.ch[id],s=stats(id,c);c.hp=Math.max(1,Math.round(s.mhp*.5));c.mp=Math.round(s.mmp*.5)});
 G.st=G.st||{kills:0};G.st.ads=(G.st.ads||0)+1;
 script=null;dlg=null;ad.done=1;
 fade(()=>{mode='field';ad=null;bgm(mapOf().bgm)},null);
 toast={s:'부활했습니다. 회의가 재개됩니다',t:2.2};sfx('lvup');
}
function adUpd(dt,acts){if(!ad)return;ad.t+=dt;for(const a of acts)if(a==='ok')adTap()}
function snapGo(){
 try{
  const N=1080,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');
  const gr=x.createLinearGradient(0,0,0,N);gr.addColorStop(0,'#1d5753');gr.addColorStop(1,'#0e201f');x.fillStyle=gr;x.fillRect(0,0,N,N);
  const sc=Math.min((N-80)/cv.width,(N-420)/cv.height),dw=Math.round(cv.width*sc),dh=Math.round(cv.height*sc),dx=Math.round((N-dw)/2),dy=230;
  x.fillStyle='#000';x.fillRect(dx-8,dy-8,dw+16,dh+16);x.imageSmoothingEnabled=true;x.drawImage(cv,dx,dy,dw,dh);
  x.textAlign='center';x.textBaseline='middle';
  x.fillStyle='#ffe08a';x.font='900 92px '+FONT;x.fillText('회의가 500년째',N/2,92);
  x.fillStyle='#ffb0b0';x.font='700 44px '+FONT;x.fillText(CAPS[Math.floor(Math.random()*CAPS.length)],N/2,172);
  x.fillStyle='#fff';x.font='700 40px '+FONT;x.fillText(G?('Lv '+G.ch.haru.lv+' · '+fmtTime(G.time)+' · 안건 '+((G.st&&G.st.kills)||0)+'개 처리'):'회의 끝내는 중',N/2,Math.min(dy+dh+60,N-90));
  x.fillStyle='#adf1ec';x.font='600 30px '+FONT;x.fillText('MONDAY BREAKER',N/2,N-40);
  c.toBlob(b=>{if(!b)return;const f=new File([b],'monday-breaker.png',{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'회의가 500년째'}).catch(()=>{});
   else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='monday-breaker.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
  },'image/png');
  toast={s:'회의록 저장!',t:1.6};sfx('save');
 }catch(e){toast={s:'회의록 저장 실패',t:1.6}}
}
function useItem(key,id){
 const it=IT[key],c=G.ch[id],s=stats(id,c);
 if(it.boost){c.bh+=30;c.bm+=8;c.hp+=30;c.mp+=8;take(key);sfx('lvup');toastMsg(CH[id].n+'의 최대 HP+30, MP+8');return}
 if(it.rev){if(c.hp>0){sfx('buzz');return}c.hp=Math.round(s.mhp/2);take(key);sfx('heal');return}
 const hf=it.hp&&c.hp>0&&c.hp<s.mhp,mf=it.mp&&c.mp<s.mmp;
 if(!hf&&!mf){sfx('buzz');return}
 if(hf)c.hp=Math.min(s.mhp,c.hp+it.hp);
 if(mf)c.mp=Math.min(s.mmp,c.mp+it.mp);
 take(key);sfx('heal');
}
function equipCands(id,slot){return Object.keys(G.items).filter(k=>slot===0?(IT[k].k==='weapon'&&IT[k].who===id):slot===1?IT[k].k==='armor':IT[k].k==='acc')}
function cyc(u,a,key,n){if(a==='left'){u[key]=(u[key]+n-1)%n;sfx('sel');return true}if(a==='right'){u[key]=(u[key]+1)%n;sfx('sel');return true}return false}
function nav(u,a,n,key){key=key||'cur';if(a==='up'){u[key]=(u[key]+n-1)%n;sfx('sel')}else if(a==='down'){u[key]=(u[key]+1)%n;sfx('sel')}}
function rootGo(k){
 if(k==='close'){menu=null;sfx('cancel')}
 else if(k==='snap'){menu=null;snapReq=3;sfx('ok')}
 else if(k==='save')mpush({k:'slots',mode:'save',cur:curSlot});
 else if(k==='load'){if(hasSave())mpush({k:'slots',mode:'load',cur:curSlot});else sfx('buzz')}
 else if(k==='title')mpush({k:'confirm',cur:1,msg:'타이틀로 돌아갈까요? (저장하지 않은 진행은 사라집니다)',fn:goTitle});
 else mpush({k,cur:0,ci:0,slot:0,mode:0});
}
function memRow(id,x,y,w){
 const c=G.ch[id],s=stats(id,c);
 tx(CH[id].n+'  Lv'+c.lv,x,y,{c:c.hp<=0?'#ff7a7a':'#fff'});tx(CH[id].cls,x+w,y,{a:'right',s:7,c:'#adf1ec'});
 ico('heart',x,y+11,8,'#ff7a8a');tx(c.hp+'/'+s.mhp,x+10,y+11,{s:7});bar(x+58,y+13,w-58,3,c.hp/s.mhp,'#5ae07a');
 ico('drop',x,y+20,8,'#7ec8ff');tx(c.mp+'/'+s.mmp,x+10,y+20,{s:7,c:'#9ad0ff'});bar(x+58,y+22,w-58,3,c.mp/s.mmp,'#5aa8ff');
}
function miniUpd(dt,acts){
 const m=mini;m.t+=dt;
 if(m.ph==='play'){
  m.a=(m.a+m.sp*dt)%TAU;
  if(acts.includes('ok')){
   const d=Math.abs(m.a-m.tg),e=Math.min(d,TAU-d),pt=e<.14?3:e<.35?2:e<.7?1:0;
   m.sc.push(pt);sfx(pt?'ok':'buzz');m.ph='show';m.t=0;m.last=pt;
  }
 }else if(m.ph==='show'){
  if(m.t>.8){
   m.round++;
   if(m.round>=5){
    const s=m.sc.reduce((x,y)=>x+y,0);m.ph='end';m.t=0;
    const r=s>=13?['elixir','elixir']:s>=9?['elixir']:s>=5?['ether']:['potion'];
    r.forEach(k=>give(k));G.gold+=s*10;sfx('chest');
    G.st=G.st||{kills:0};G.st.mini=Math.max(G.st.mini||0,s);m.rw={s,t:r.map(k=>IT[k].n).join(', ')+' / '+s*10+'G'};
   }else{m.ph='play';m.tg=Math.random()*TAU;m.sp=2.4+m.round*.45}
  }
 }else if(m.t>.5&&acts.includes('ok')){sfx('ok');const cb=m.cb;mini=null;cb()}
}
function optItems(){return[
 {t:'전투 방식',r:OPT.atb?'대기':'액티브'},
 {t:'전투 속도',r:['×1','×1.5','×2'][OPT.bs]},
 {t:'난이도',r:['쉬움','보통','어려움'][OPT.diff]},
 {t:'마스터 볼륨',r:OPT.vol+' / 10'},
 {t:'음악 볼륨',r:OPT.bgv+' / 10'},
 {t:'효과음 볼륨',r:OPT.sgv+' / 10'},
 {t:'글자 크기',r:FS_N[OPT.fs]},
 {t:'터치 컨트롤',r:PAD_N[OPT.pad]},
 {t:'자동 달리기',r:OPT.run?'ON':'OFF'},
 {t:'화면 회전',r:DPRotate.can?DPRotate.on?'ON':'OFF':'모바일 전용'},
 {t:'돌아가기'}]}
function optChange(i,a){
 if(a!=='left'&&a!=='right'&&a!=='ok')return false;
 const d=a==='left'?-1:1,cy=(v,n)=>(v+(a==='left'?n-1:1))%n,vl=v=>a==='ok'?(v>=10?0:v+1):clamp(v+d,0,10);
 if(i===0)OPT.atb=1-OPT.atb;
 else if(i===1)OPT.bs=cy(OPT.bs,3);
 else if(i===2)OPT.diff=cy(OPT.diff,3);
 else if(i===3)OPT.vol=vl(OPT.vol);
 else if(i===4)OPT.bgv=vl(OPT.bgv);
 else if(i===5)OPT.sgv=vl(OPT.sgv);
 else if(i===6)OPT.fs=cy(OPT.fs,2);
 else if(i===7)OPT.pad=cy(OPT.pad,3);
 else if(i===8)OPT.run=1-OPT.run;
 else if(i===9)DPRotate.toggle();
 else if(i===10)return a==='ok';
 saveOpt();applyOpt();sfx('sel');return false;
}
function applyOpt(){TF=OPT.fs?1.18:1;auVol();document.getElementById('bR').classList.toggle('on',!!OPT.run);syncPad()}
function checkAch(){
 if(!G.ach||!G.st)return;
 for(const a of ACH)if(!G.ach[a.id]&&a.ok(G)){G.ach[a.id]=1;G.gold+=50;toastMsg('업적 달성: '+a.t+' (+50G)');sfx('lvup')}
}
function update(dt){
 tt+=dt;
 if(toast){toast.t-=dt;if(toast.t<=0)toast=null}
 if(bnr){bnr.t-=dt;if(bnr.t<=0)bnr=null}
 if(stickDir){stickT+=dt;if(stickT>.3){stickT=.18;aq.push(stickDir)}}
 const acts=aq.splice(0);
 if(trans){updTrans(dt);return}
 if(mode==='title')titleUpd(acts);
 else if(mode==='intro')introUpd(dt,acts);
 else if(mode==='gameover')goUpd(acts);
 else if(mode==='ad')adUpd(dt,acts);
 else if(mode==='battle'&&B)btUpd(dt,acts);
 else if(mode==='field'&&G){
  G.time+=dt;
  if(endCard){endCard.t+=dt;for(const a of acts)if(a==='ok'&&endCard.t>1){endCard=null;sfx('ok');nextStep()}return}
  if(mini){miniUpd(dt,acts);return}
  if(saveFlash>0)saveFlash-=dt;
  achT-=dt;if(achT<=0){achT=1.5;checkAch()}
  if(dlg){dlgUpd(dt,acts);return}
  if(shop){shopUpd(acts);return}
  if(menu){menuUpd(acts);return}
  fieldUpd(dt,acts);
 }
}
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;update(dt);render();requestAnimationFrame(loop)}
function npcAt(m,x,y){for(const n of m.npcs)if(n.x===x&&n.y===y&&(!n.vis||n.vis()))return n;return null}
