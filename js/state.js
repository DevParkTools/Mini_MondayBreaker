'use strict';
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const buf=document.createElement('canvas'),g=buf.getContext('2d');
try{document.fonts.load('700 16px "Noto Sans KR"')}catch(e){}
const _DI=CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage=function(im,...a){
 const h=im&&im._hi;
 if(!h)return _DI.call(this,im,...a);
 const sm=this.imageSmoothingEnabled,sq=this.imageSmoothingQuality;this.imageSmoothingEnabled=true;this.imageSmoothingQuality='medium';
 try{
  if(a.length===2)_DI.call(this,h,a[0],a[1],im.width,im.height);
  else if(a.length===4)_DI.call(this,h,a[0],a[1],a[2],a[3]);
  else if(a.length===8){const k=h.width/im.width;_DI.call(this,h,a[0]*k,a[1]*k,a[2]*k,a[3]*k,a[4],a[5],a[6],a[7])}
  else _DI.call(this,im,...a);
 }finally{this.imageSmoothingEnabled=sm;this.imageSmoothingQuality=sq}
};
let K=1,UW=320,UH=180,OX=0,OY=0,SC=3,FW=320,FH=180,W=320,H=180,S=3,portrait=false,mode='title',tt=0,regs=[];
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const pick=a=>a[Math.floor(Math.random()*a.length)];
try{Object.assign(OPT,JSON.parse(localStorage.getItem('tr_opt')||'{}'))}catch(e){}
const saveOpt=()=>{try{localStorage.setItem('tr_opt',JSON.stringify(OPT))}catch(e){}};
const grass=(q,r)=>{rect(q,0,0,16,16,'#5fae45');spk(q,r,10,['#52a03a','#6dbd50','#4d9636'])};
const floorT=(q,r)=>{rect(q,0,0,16,16,'#8b9f9d');rect(q,0,0,16,1,'#758887');rect(q,0,0,1,16,'#758887');spk(q,r,5,['#9aafad','#7d9290'])};
const wallT=(q,x0)=>{rect(q,0,0,16,16,'#e8dcb8');rect(q,0,0,16,2,'#7a5230');rect(q,0,14,16,2,'#7a5230');rect(q,0,0,2,16,'#7a5230');rect(q,14,0,2,16,'#7a5230')};
TL('.',(q,i,r)=>grass(q,r),3);
TL(',',(q,i,r)=>{grass(q,r);for(let k=0;k<4;k++){const x=1+Math.floor(r()*13),y=1+Math.floor(r()*13);rect(q,x,y,1,1,pick(['#fff','#ffe066','#ff8fb1']));rect(q,x+1,y,1,1,'#ffd54f')}},2);
TL('#',q=>{grass(q,mulberry(3));rect(q,7,10,3,5,'#6b4423');disc(q,8,6,6,'#2f7a2f');disc(q,6,5,3,'#3f9a3a');disc(q,10,8,3,'#276b28');disc(q,6,4,1,'#7ad472')});
TL('~',(q,f)=>{rect(q,0,0,16,16,'#3a7bd5');for(const y of[3,8,13])rect(q,(2+f*4+y)%12,y,5,1,'#79b0f0');rect(q,(9+f*3)%13,5,3,1,'#2c63b0')},2,true);
TL('=',(q,i,r)=>{rect(q,0,0,16,16,'#c8a46b');spk(q,r,12,['#b8935a','#d6b57c','#a98450'])},2);
TL('^',q=>{grass(q,mulberry(4));for(let y=1;y<16;y++){const w=Math.floor(y*.55)+1;rect(q,8-w,y,w*2,1,'#8c8279');rect(q,8,y,w,1,'#6f665f')}rect(q,6,1,4,3,'#f3f7f7');rect(q,5,4,6,1,'#f3f7f7')});
TL('W',(q,i,r)=>{rect(q,0,0,16,16,'#4b5c5b');for(let y=0;y<16;y+=4){rect(q,0,y+3,16,1,'#2e3d3c');const o=(y/4)%2?4:0;rect(q,o,y,1,3,'#2e3d3c');rect(q,o+8,y,1,3,'#2e3d3c')}rect(q,0,0,16,1,'#6a7f7e')});
TL('f',(q,i,r)=>floorT(q,r),2);
TL('g',(q,i,r)=>{rect(q,0,0,16,16,'#5d7372');rect(q,0,0,16,1,'#4b605e');rect(q,0,0,1,16,'#4b605e');disc(q,8,8,4,'#6d8a88');disc(q,8,8,1,'#4b605e');for(let a=0;a<8;a++)rect(q,8+Math.round(Math.cos(a*.785)*5),8+Math.round(Math.sin(a*.785)*5),1,1,'#6d8a88')});
const roof=(q,a,b,c)=>{rect(q,0,0,16,16,a);for(let y=0;y<16;y+=4){rect(q,0,y+3,16,1,b);const o=(y/4)%2?4:0;rect(q,o,y,1,3,b);rect(q,o+8,y,1,3,b)}rect(q,0,0,16,1,c)};
TL('R',q=>roof(q,'#c4472f','#8d2f1f','#e06a4f'));
TL('r',q=>roof(q,'#3e6fc4','#27498a','#6a97e6'));
TL('H',q=>wallT(q));
TL('h',q=>{wallT(q);rect(q,4,4,8,8,'#7a5230');rect(q,5,5,6,6,'#9fd6ff');rect(q,7,5,2,6,'#7a5230');rect(q,5,7,6,2,'#7a5230')});
TL('D',q=>{wallT(q);rect(q,3,2,10,14,'#6b3f1d');rect(q,4,3,8,13,'#8a5a2b');rect(q,10,9,2,2,'#ffd54f')});
TL('B',q=>{rect(q,0,0,16,16,'#a8743c');for(let y=0;y<16;y+=4)rect(q,0,y+3,16,1,'#7a5028');rect(q,0,0,1,16,'#7a5028')});
TL('s',(q,i,r)=>{rect(q,0,0,16,16,'#e8d79c');spk(q,r,10,['#d6c283','#f3e7b8'])});
TL('p',q=>{floorT(q,mulberry(5));rect(q,4,0,8,16,'#a9bfbe');rect(q,4,0,2,16,'#c6d9d8');rect(q,10,0,2,16,'#8aa1a0');rect(q,3,0,10,2,'#d4e4e3');rect(q,3,14,10,2,'#d4e4e3')});
TL('c',q=>{rect(q,0,0,16,16,'#a3263d');rect(q,0,0,2,16,'#d9b44a');rect(q,14,0,2,16,'#d9b44a')});
TL('L',(q,f)=>{floorT(q,mulberry(6));rect(q,7,6,2,8,'#5a3b22');disc(q,8,4-f,2,'#ffb02e');disc(q,8,4-f,1,'#fff2a0')},2,true);
TL('F',q=>{grass(q,mulberry(8));rect(q,1,5,2,9,'#8a5a2b');rect(q,13,5,2,9,'#8a5a2b');rect(q,0,7,16,2,'#a06c36');rect(q,0,11,16,2,'#a06c36')});
TL('q',(q,i,r)=>{rect(q,0,0,16,16,'#b4aa96');for(let y=0;y<16;y+=8){rect(q,0,y,16,1,'#8f8672');const o=(y/8)%2?4:0;rect(q,o,y,1,8,'#8f8672');rect(q,o+8,y,1,8,'#8f8672')}spk(q,r,4,['#c6bda9'])});
TL('v',q=>{grass(q,mulberry(9));rect(q,2,8,6,5,'#eadcb9');rect(q,1,5,8,3,'#c4472f');rect(q,9,9,5,4,'#eadcb9');rect(q,8,7,7,2,'#3e6fc4');rect(q,4,10,2,3,'#6b3f1d')});
TL('d',q=>{grass(q,mulberry(10));rect(q,4,1,8,14,'#2e3d3c');rect(q,5,2,6,13,'#8b9f9d');rect(q,4,1,2,2,'#2e3d3c');rect(q,8,1,2,2,'#2e3d3c');rect(q,10,1,2,2,'#2e3d3c');rect(q,7,10,2,5,'#1a2c2b');disc(q,8,6,2,'#d6b13a')});
TL('z',(q,f,r)=>{rect(q,0,0,16,16,'#0c1c1b');spk(q,r,4,['#fff','#adf1ec','#586363']);rect(q,(5+f*6)%14,(3+f*5)%14,1,1,'#fff')},2,true);
TL('y',(q,i,r)=>{rect(q,0,0,16,16,'#c9d4f0');rect(q,0,0,16,1,'#a9b6dc');rect(q,0,0,1,16,'#a9b6dc');spk(q,r,4,['#dbe4fa','#b7c4e6']);if(i===1)disc(q,8,8,3,'#a9b6dc')},2);
let PH=null;
EI.jelly=mkc(32,32,q=>{disc(q,16,20,12,'#1d6a3b');disc(q,16,20,11,'#4cc26b');q.clearRect(0,29,32,3);disc(q,11,14,2,'#bff5cf');rect(q,12,18,2,4,'#123');rect(q,19,18,2,4,'#123');rect(q,15,25,3,1,'#123')});
EI.bat=mkc(32,32,q=>{for(let i=0;i<11;i++){const h=9-Math.floor(i*.6);rect(q,12-i,10+Math.floor(i*.7),1,h,i%3?'#36615e':'#214341');rect(q,19+i,10+Math.floor(i*.7),1,h,i%3?'#36615e':'#214341')}disc(q,16,17,6,'#558682');rect(q,11,9,2,4,'#558682');rect(q,19,9,2,4,'#558682');rect(q,13,16,2,2,'#ff5a5a');rect(q,18,16,2,2,'#ff5a5a');rect(q,14,21,1,2,'#fff');rect(q,17,21,1,2,'#fff')});
EI.gearrat=mkc(32,32,q=>{disc(q,15,21,8,'#7e8794');disc(q,15,21,7,'#a3acb8');disc(q,8,22,5,'#a3acb8');disc(q,7,17,2,'#e8a0a0');rect(q,5,21,2,2,'#e22');rect(q,26,24,5,1,'#7e8794');rect(q,30,20,1,5,'#7e8794');disc(q,19,13,6,'#c9a42a');disc(q,19,13,4,'#e8c84a');disc(q,19,13,1,'#6b5410');for(let a=0;a<8;a++)rect(q,19+Math.round(Math.cos(a*.785)*7)-1,13+Math.round(Math.sin(a*.785)*7)-1,2,2,'#c9a42a');rect(q,9,27,2,3,'#7e8794');rect(q,19,27,2,3,'#7e8794')});
EI.ironbug=mkc(32,32,q=>{[8,14,20,26].forEach((x,i)=>{disc(q,x,20,5,'#7a3c12');disc(q,x,20,4,i%2?'#c4721f':'#d98a2e');rect(q,x-1,25,1,4,'#4a2208');rect(q,x+1,25,1,4,'#4a2208')});disc(q,4,19,4,'#4a2208');rect(q,3,18,2,2,'#ff5');rect(q,1,12,1,5,'#4a2208');rect(q,6,13,1,4,'#4a2208')});
EI.wisp=mkc(32,32,q=>{disc(q,16,13,9,'#498d89');disc(q,16,13,8,'#74c6c1');disc(q,9,17,5,'#74c6c1');disc(q,23,17,5,'#74c6c1');disc(q,16,22,4,'#63b3ae');disc(q,16,27,2,'#54a09b');rect(q,12,12,3,4,'#fff');rect(q,18,12,3,4,'#fff');rect(q,13,13,1,2,'#210');rect(q,19,13,1,2,'#210')});
EI.ghost=mkc(32,32,q=>{disc(q,15,12,8,'#cfdcf5');rect(q,7,12,16,14,'#cfdcf5');for(let i=0;i<4;i++)rect(q,7+i*4,26,3,3,'#cfdcf5');rect(q,6,5,18,5,'#5b6881');rect(q,13,2,4,4,'#c9453b');rect(q,10,13,3,4,'#264442');rect(q,17,13,3,4,'#264442');rect(q,27,2,2,28,'#8a8a98');rect(q,26,0,4,4,'#dae6e5')});
EI.golem=mkc(64,64,q=>{
 rect(q,16,46,12,16,'#3c4350');rect(q,36,46,12,16,'#3c4350');rect(q,14,58,16,5,'#2a303a');rect(q,34,58,16,5,'#2a303a');
 rect(q,4,22,10,26,'#4d5565');rect(q,50,22,10,26,'#4d5565');rect(q,2,46,14,10,'#6c7380');rect(q,48,46,14,10,'#6c7380');
 rect(q,12,18,40,30,'#2a303a');rect(q,13,19,38,28,'#8d96a6');rect(q,13,19,38,3,'#aab3c4');rect(q,13,44,38,3,'#6c7380');
 disc(q,32,33,10,'#2a303a');disc(q,32,33,9,'#d6b13a');disc(q,32,33,5,'#8a6b12');disc(q,32,33,2,'#2a303a');
 for(let a=0;a<8;a++)rect(q,32+Math.round(Math.cos(a*.785)*10)-1,33+Math.round(Math.sin(a*.785)*10)-1,3,3,'#d6b13a');
 rect(q,22,4,20,16,'#2a303a');rect(q,23,5,18,14,'#7b8494');rect(q,26,10,4,4,'#ff4040');rect(q,34,10,4,4,'#ff4040');rect(q,28,16,8,2,'#2a303a');rect(q,18,2,2,6,'#4d5565');rect(q,44,2,2,6,'#4d5565')});
EI.morphe=mkc(48,64,q=>{
 for(let y=22;y<62;y++){const w=8+Math.floor((y-22)*.5);rect(q,24-w,y,w*2,1,y%6<3?'#34615e':'#2c5451')}
 rect(q,14,60,20,3,'#1f413f');rect(q,19,34,10,20,'#183231');rect(q,6,30,5,14,'#34615e');rect(q,37,30,5,14,'#34615e');rect(q,6,44,5,4,'#e8d0b0');rect(q,37,44,5,4,'#e8d0b0');
 rect(q,12,20,24,5,'#1f413f');disc(q,24,13,11,'#d6b13a');disc(q,24,13,10,'#f3ead0');
 for(let i=0;i<12;i++)rect(q,24+Math.round(Math.cos(i*.5236)*8),13+Math.round(Math.sin(i*.5236)*8),1,1,'#38625f');
 rect(q,24,7,1,7,'#203a39');rect(q,24,13,5,1,'#203a39');rect(q,41,14,2,46,'#8a6a3a');disc(q,42,12,4,'#6fe0ff');disc(q,42,12,2,'#e8fbff')});
EI.eternal=mkc(64,64,q=>{disc(q,32,32,31,'#1d3f3d');disc(q,32,32,29,'#d6b13a');disc(q,32,32,26,'#f3ead0');for(let i=0;i<12;i++)rect(q,32+Math.round(Math.cos(i*.5236)*21)-1,32+Math.round(Math.sin(i*.5236)*21)-1,3,3,'#38625f');for(let i=0;i<16;i++)rect(q,32+Math.round(Math.cos(i*.3927)*31)-2,32+Math.round(Math.sin(i*.3927)*31)-2,4,4,'#d6b13a');rect(q,31,12,2,21,'#203a39');rect(q,32,31,15,2,'#203a39');disc(q,32,32,3,'#c9453b');rect(q,22,26,4,4,'#ff4040');rect(q,38,26,4,4,'#ff4040');rect(q,24,40,16,2,'#38625f')});
var whiteOf=function(img){return WH[img.id||(img.id=Math.random())]||(WH[img.id]=mkc(img.width,img.height,q=>{q.drawImage(img,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,img.width,img.height)}))}
OS.chest0=mkc(16,16,q=>{rect(q,2,6,12,8,'#7a4318');rect(q,3,7,10,6,'#9a5a22');rect(q,2,4,12,4,'#b8742e');rect(q,7,5,2,9,'#e8c040');rect(q,7,8,2,2,'#fff2a0')});
OS.chest1=mkc(16,16,q=>{rect(q,2,6,12,8,'#7a4318');rect(q,3,7,10,3,'#2b1a0a');rect(q,2,1,12,4,'#b8742e');rect(q,7,2,2,3,'#e8c040')});
OS.herb=mkc(16,16,q=>{rect(q,7,8,2,6,'#2f8a2f');rect(q,4,7,3,2,'#3aa33a');rect(q,9,6,3,2,'#3aa33a');rect(q,6,5,3,2,'#52c452');rect(q,7,3,2,2,'#ff8fd0')});
OS.stump=mkc(16,16,q=>{rect(q,4,7,8,7,'#6b4423');rect(q,3,6,10,2,'#a8743c');rect(q,6,6,4,1,'#6b4423');rect(q,3,14,10,1,'rgba(0,0,0,.25)')});
OS.sign=mkc(16,16,q=>{rect(q,7,8,2,7,'#6b4423');rect(q,2,3,12,7,'#c89b5a');rect(q,3,4,10,1,'#7a5230');rect(q,4,6,8,1,'#7a5230');rect(q,4,8,6,1,'#7a5230')});
OS.bed0=mkc(16,16,q=>{rect(q,1,8,14,7,'#6b4423');rect(q,2,9,12,5,'#4a2f18')});
OS.bed1=mkc(16,16,q=>{rect(q,1,8,14,7,'#6b4423');rect(q,2,9,12,5,'#4a2f18');rect(q,4,5,1,5,'#3aa33a');rect(q,10,4,1,6,'#3aa33a');rect(q,3,4,3,2,'#ff8fb1');rect(q,9,3,3,2,'#ffe066')});
const bigtree=fruit=>mkc(48,56,q=>{rect(q,20,28,8,26,'#6b4423');rect(q,18,50,12,4,'#6b4423');disc(q,24,18,18,'#2b6e2c');disc(q,16,14,9,'#3f9a3a');disc(q,32,22,8,'#2f7a2f');disc(q,18,10,3,'#7ad472');if(fruit)for(const[x,y]of[[12,20],[24,8],[34,16],[22,26],[30,26]]){disc(q,x,y,2,'#f0b400');rect(q,x-1,y-1,1,1,'#fff2a0')}});
OS.tree0=bigtree(0);
OS.tree1=bigtree(1);
OS.clock=mkc(128,128,q=>{disc(q,64,64,62,'#1d3f3d');disc(q,64,64,58,'#cdb978');disc(q,64,64,54,'#f3ead0');for(let i=0;i<12;i++)rect(q,64+Math.round(Math.cos(i*.5236)*46)-1,64+Math.round(Math.sin(i*.5236)*46)-1,3,3,'#38625f');for(let i=0;i<24;i++)rect(q,64+Math.round(Math.cos(i*.2618)*62)-2,64+Math.round(Math.sin(i*.2618)*62)-2,4,4,'#1d3f3d')});
hiLoad(HI.persons,im=>{PH=im});
hiLoad(HI.tiles,im=>{
 for(const[ch,n]of HI.tmap){const t=TILE[ch];if(!t)continue;const r=HI.tmap.findIndex(x=>x[0]===ch);
  t.a.forEach((cv0,i)=>{const c=Math.min(i,n-1);cv0._hi=mkc(64,64,q=>q.drawImage(im,c*64,r*64,64,64,0,0,64,64))})}
});
for(const k in HI.enemy)hiLoad(HI.enemy[k],im=>{if(EI[k])EI[k]._hi=im});
for(const k in HI.obj)hiLoad(HI.obj[k],im=>{if(OS[k])OS[k]._hi=im});
for(const k in HI.bg)hiLoad(HI.bg[k],im=>{BGI[k]=im});
const _whiteOf0=whiteOf;
whiteOf=function(img){const c=_whiteOf0(img);if(img._hi&&!c._hi){const h=img._hi;c._hi=mkc(h.width,h.height,q=>{q.drawImage(h,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,h.width,h.height)})}return c};
const ED={
 jelly:{n:'메모 슬라임',t:['이 내용 적으셨어요?','회의록은 누가 쓰죠?','한 장 더 붙일게요'],hp:32,atk:10,def:2,spd:5,xp:9,g:7,w:'fire',sk:[['atk',1]]},
 bat:{n:'청구서 박쥐',t:['회의실 대여료입니다','500년 치 정산입니다','연체료가 추가됩니다'],hp:26,atk:12,def:2,spd:9,xp:10,g:8,w:'thunder',sk:[['atk',3],['big',1]]},
 gearrat:{n:'돌림 노래 쥐',t:['아까 그 얘기인데요','처음부터 다시 볼까요'],hp:44,atk:13,def:5,spd:7,xp:13,g:11,w:'thunder',sk:[['atk',3],['big',1]]},
 ironbug:{n:'연장 벌레',t:['10분만 더 하죠','거의 끝났습니다','마지막으로 하나만요'],hp:78,atk:27,def:10,spd:6,xp:22,g:16,w:'fire',drop:{id:'ore',r:.6},sk:[['atk',3],['big',1]]},
 wisp:{n:'다과 요정',t:['과자 더 드릴까요?','녹차는 다 떨어졌어요','커피도 500년 됐어요'],hp:60,atk:16,mag:26,def:5,spd:9,xp:21,g:15,w:'ice',sk:[['dark',3],['atk',1]]},
 ghost:{n:'퇴장 못한 유령',t:['…저도 참석자입니다…','…끝난 줄 알았어요…','…제 발표 순서가 아직…'],hp:110,atk:31,def:12,spd:7,xp:28,g:20,w:'fire',sk:[['atk',3],['all',1]]},
 golem:{n:'안건 거신',t:['1번 안건, 인사말','2번 안건, 1번 안건 검토','3번 안건, 다음 회의 일정'],hp:560,atk:28,def:8,spd:6,xp:90,g:150,w:'thunder',boss:1,
  ai:e=>{if(e.hp<e.mhp*.4&&!e.rage){e.rage=1;e.atk*=1.25;bannerB('안건 거신이 부록을 꺼냈다!')}const n=e.turn%5;return n===0?'tremor':n===3?'crush':'atk'}},
 morphe:{n:'팀장 모르페',t:['하나만 더 말씀드리면','좋은 질문입니다','그 부분은 다시 논의하죠'],hp:1200,atk:36,mag:40,def:10,spd:9,xp:200,g:300,boss:1,
  ai:e=>{if(e.hp<e.mhp*.5&&!e.p2){e.p2=1;e.atk*=1.2;e.mag*=1.2;bannerB('모르페: 회의는 끝나지 않는다!');return'stop'}
   const a=e.p2?['bolt','storm','stop','bolt','storm']:['bolt','slow','bolt','storm'];return a[e.turn%a.length]}},
 eternal:{n:'끝나지 않는 회의',t:['그러면 이어서…','다음 장 보시겠습니다','총 48,000장 중 12장입니다'],hp:2600,atk:44,mag:48,def:14,spd:10,xp:400,g:600,w:'thunder',boss:1,
  ai:e=>{const a=e.hp<e.mhp*.4?['bolt','chime','stop','storm','chime']:['bolt','storm','chime','stop','bolt','slow'];return a[e.turn%a.length]}}
};
const QUESTS=[
 {t:'회의의 원인 찾기',st:f=>f.boss1?2:f.elder?1:0,d:f=>f.boss1?'안건 거신을 쓰러뜨렸다.':'이장 오르딘의 부탁으로 북동쪽 폐허에서 회의가 안 끝나는 원인을 찾는다.'},
 {t:'첫 회의로 가기',st:f=>f.boss2?2:f.boss1?1:0,d:f=>!f.permit?'과거 왕국 아르카에서 여왕 세레나를 만나자.':'연장 공방에서 팀장 모르페를 막아야 한다.'},
 {t:'리나의 졸음 퇴치',st:f=>f.herbDone?2:f.herbQ?1:0,d:f=>'마을 가장자리의 졸음 퇴치 풀 3개를 모은다. ('+have('wildherb')+'/3)'},
 {t:'드웨인의 고철 수집',st:f=>f.smithDone?2:f.smithQ?1:0,d:f=>'연장 벌레가 떨어뜨리는 고철 3개를 모은다. ('+have('ore')+'/3)'},
 {t:'500년 뒤의 그늘',st:f=>f.fruit?2:(f.seedPlanted||have('seed'))?1:0,d:f=>f.seedPlanted?'현재의 솔라 마을 그루터기를 확인하자.':'휴식 나무 씨앗을 과거 아르카의 화단에 심자.'},
 {t:'시간 은행',st:f=>f.bankDone?2:f.bankIn?1:0,d:f=>'과거 아르카의 은행에 맡긴 '+(G.bank||0)+'G를 현재 솔라 마을 은행에서 찾자.'},
 {t:'끝나지 않는 회의',st:f=>f.eternal?2:f.boss2?1:0,d:f=>'시간의 정거장 아래에서 깨어난 끝나지 않는 회의에 도전한다.'}
];
const xpNeed=l=>10+10*l;
const give=(id,n)=>{G.items[id]=(G.items[id]||0)+(n||1)};
const have=id=>(G&&G.items[id])||0;
const take=(id,n)=>{G.items[id]=Math.max(0,have(id)-(n||1));if(!G.items[id])delete G.items[id]};
let G=null;
const FL=()=>G.flags;
const afterEnter=()=>{const m=MAPS[G.map];if(m.onEnter){const s=m.onEnter();if(s&&s.length)runScript(s)}};
let shk=0,dust=[],dustT=0,vigC=null,vigK='';
let trans=null,dlg=null,script=null,menu=null,shop=null,toast=null,bnr=null,endCard=null,B=null,encLeft=10,camX=0,camY=0;
let trail=[];
let TF=1,scrollable=false;
const objVis=o=>!o.vis||o.vis();
const aliveE=()=>B.en.filter(e=>!e.dead),aliveP=()=>B.party.filter(p=>!p.dead);
let curSlot=0,slotInfo=[null,null,null],ngSrc=null,touchSeen=false,achT=0;
const slotKey=i=>'tr_save_'+(i+1);
const hasSave=()=>slotInfo.some(Boolean);
let goMsg='';
let intro={i:0,t:0},tsel=0;
let tm={s:'main',cur:0,sc:0,oc:0,cf:null};
const goItems=()=>{const a=['쪽지 보고 부활'];if(slotInfo[curSlot])a.push('저장 데이터 불러오기');a.push('패배 회의록 저장');a.push('타이틀로');return a};
let ad=null,snapReq=0;
const mtop=()=>menu[menu.length-1];
const mpush=o=>{menu.push(o);sfx('ok')};
const mpop=()=>{menu.pop();sfx('cancel');if(!menu.length)menu=null};
const invList=()=>Object.keys(G.items).sort((a,b)=>(IT[a].k==='use'?0:1)-(IT[b].k==='use'?0:1));
const fmtTime=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h+':'+String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const shopList=()=>shop.sell?Object.keys(G.items).filter(k=>G.items[k]>0&&IT[k].p&&IT[k].k!=='key'):shop.ids;
