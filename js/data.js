'use strict';
const FONT='"Noto Sans KR","Pretendard","Apple SD Gothic Neo","Malgun Gothic","Nanum Gothic",system-ui,sans-serif';
const TS=16,MAXLV=12;
const OPT={atb:0,bgm:1,sfx:1,vol:6,diff:1,bs:0,bgv:10,sgv:10,fs:0,pad:0,run:0};
const AU={c:null,m:null,mg:null,sg:null,want:null,cur:null,tr:null,step:0,nt:0,nb:null};
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const TR={
 title:{bpm:80,lw:'triangle',bw:'sine',
  lead:'A4 - C5 - E5 ~ ~ - | D5 - C5 - B4 ~ ~ - | C5 - E5 - G5 ~ F5 E5 | D5 ~ ~ ~ E5 ~ ~ -',
  bass:'A2 - - - E3 - - - | F2 - - - C3 - - - | C3 - - - G3 - - - | D3 - - - E3 - - -'},
 town:{bpm:112,
  lead:'E5 - G5 E5 C5 - D5 E5 | F5 - A5 F5 C5 - E5 F5 | G5 - E5 D5 C5 - D5 E5 | D5 - - - G4 - - -',
  bass:'C3 - G3 - C3 - G3 - | F3 - C4 - F3 - C4 - | C3 - G3 - E3 - G3 - | G3 - D4 - G3 - - -'},
 world:{bpm:118,
  lead:'D5 - F#5 A5 - G5 F#5 - | E5 - G5 B5 - A5 G5 - | F#5 - A5 D6 - C#6 B5 A5 | B5 - A5 G5 F#5 - E5 -',
  bass:'D3 - A3 - D3 - A3 - | E3 - B3 - E3 - B3 - | F#3 - C#4 - F#3 - C#4 - | G3 - D4 - A3 - E3 -'},
 dungeon:{bpm:96,lw:'triangle',
  lead:'D4 - - F4 - - A4 - | G#4 - - - E4 - - - | D4 - - F4 - - C5 - | B4 - - - A4 - - -',
  bass:'D2 - - - - - A2 - | E2 - - - - - B2 - | D2 - - - - - A2 - | G2 - - - A2 - - -'},
 battle:{bpm:152,
  lead:'E5 E5 - G5 E5 - B4 - | C5 C5 - E5 C5 - G4 - | D5 D5 - F#5 D5 - A4 - | B4 - D5 - E5 - - -',
  bass:'E2 E2 E3 E2 E2 E3 E2 E2 | C2 C2 C3 C2 C2 C3 C2 C2 | D2 D2 D3 D2 D2 D3 D2 D2 | B1 B1 B2 B1 B1 B2 E2 E2',
  perc:'k-h-s-h-|k-h-s-h-|k-h-s-h-|k-h-skss'},
 boss:{bpm:168,
  lead:'A4 A4 C5 A4 E5 - D5 C5 | B4 B4 D5 B4 F5 - E5 D5 | C5 C5 E5 C5 G5 - F5 E5 | D#5 - E5 - A5 - - -',
  bass:'A2 A2 A3 A2 A2 A3 A2 A3 | G2 G2 G3 G2 G2 G3 G2 G3 | F2 F2 F3 F2 F2 F3 F2 F3 | E2 E2 E3 E2 E2 E3 E2 E2',
  perc:'k-hhs-h-|k-hhs-h-|k-hhs-h-|k-hhskss'},
 past:{bpm:100,lw:'triangle',
  lead:'B4 - D5 - G5 ~ F5 D5 | E5 - C5 - A4 ~ B4 C5 | D5 - B4 - G4 ~ A4 B4 | C5 ~ D5 ~ E5 ~ - -',
  bass:'G2 - D3 - G2 - D3 - | C3 - G3 - C3 - G3 - | G2 - D3 - G2 - D3 - | C3 - D3 - G2 - - -'},
 ending:{bpm:76,lw:'triangle',bw:'sine',
  lead:'C5 - E5 - G5 ~ ~ - | A5 ~ G5 - E5 ~ ~ - | F5 - A5 - C6 ~ B5 A5 | G5 ~ ~ ~ ~ ~ ~ -',
  bass:'C3 - G3 - C3 - G3 - | A2 - E3 - A2 - E3 - | F2 - C3 - F2 - C3 - | G2 - D3 - G2 - - -'},
 hub:{bpm:72,lw:'triangle',bw:'sine',
  lead:'E5 - B4 - G4 ~ ~ - | A4 - E4 - C5 ~ ~ - | D5 - A4 - F#4 ~ ~ - | G4 ~ ~ ~ B4 ~ ~ -',
  bass:'E3 - - - B3 - - - | A2 - - - E3 - - - | D3 - - - A3 - - - | G2 - - - D3 - - -'}
};
const VIB={hurt:25,lvup:[30,40,60],chest:[15,30,15],win:[20,30,20],die:60};
const TILE={};
const WALK={'.':1,'y':1,',':1,'=':1,'f':1,'g':1,'B':1,'s':1,'c':1,'q':1,'v':1,'d':1};
const STY={
 haru:{hair:'#b8402b',skin:'#f3cfa6',top:'#2f6fb5',bot:'#4a3b2e',band:'#f4f4f4',belt:'#e0b030'},
 mina:{hair:'#d86aa8',skin:'#f6d5b3',top:'#60b1ab',bot:'#498d89',long:1,ribbon:'#ffd54f',belt:'#ffd54f'},
 bor:{hair:'#8c97a8',skin:'#e8c39b',top:'#6e7f96',bot:'#4c5a6e',helm:'#aab4c4',belt:'#33414f'},
 elder:{hair:'#e8e8e8',skin:'#f0c9a2',top:'#7a5230',bot:'#5a3d22',beard:'#e8e8e8',belt:'#d9b44a'},
 lina:{hair:'#7a4a2a',skin:'#f6d5b3',top:'#f4f4f4',bot:'#d9d9d9',long:1,ribbon:'#e84a4a',belt:'#e84a4a'},
 merchant:{hair:'#3b3b3b',skin:'#e8c39b',top:'#c9902c',bot:'#6b4a1f',hat:'#8b3a1f',belt:'#5a3b22'},
 inn:{hair:'#c88a4a',skin:'#f6d5b3',top:'#e8a0b0',bot:'#f4f4f4',long:1,belt:'#fff'},
 kid:{hair:'#3c78d8',skin:'#f6d5b3',top:'#e8d24a',bot:'#4a6a3a'},
 smith:{hair:'#2a2a2a',skin:'#d9a878',top:'#5a5a62',bot:'#33333a',beard:'#2a2a2a',belt:'#8a5a2b'},
 queen:{hair:'#f3d36b',skin:'#f6d5b3',top:'#b8368c',bot:'#8e2670',long:1,crown:'#ffe066',belt:'#ffe066'},
 gard:{hair:'#7a5a2a',skin:'#e8c39b',top:'#4a8a3a',bot:'#5a4a2a',hat:'#d9c27a',belt:'#7a5230'},
 guard:{hair:'#444',skin:'#e8c39b',top:'#3a5ca8',bot:'#2a3a68',helm:'#c8ccd8',belt:'#ddd'},
 fest:{hair:'#e8b030',skin:'#f6d5b3',top:'#e0508a',bot:'#44706d',hat:'#ffd54f',belt:'#fff'},
 banker:{hair:'#555',skin:'#e8c39b',top:'#2c3837',bot:'#1c2625',hat:'#2c3837',belt:'#d6b13a'},
 orel:{hair:'#d6f8f6',skin:'#f0c9a2',top:'#467e7a',bot:'#2f5755',beard:'#d6f8f6',hat:'#79c1bc',belt:'#ffd54f'}
};
const PC={};
const EI={};
const WH={};
const OS={};
const BGI={};
const BGC={};
const CH={
 haru:{n:'하루',cls:'회의 불참 용사',hp:[60,13],mp:[10,2],atk:[12,2.4],mag:[5,1],def:[4,1.3],spd:[10,.3],w0:'wsword',sty:'haru'},
 mina:{n:'미나',cls:'회의록 마법사',hp:[44,9],mp:[28,4.5],atk:[6,1],mag:[14,3],def:[3,.9],spd:[11,.3],w0:'wstaff',sty:'mina'},
 bor:{n:'보르',cls:'다과 배달 기사',hp:[88,16],mp:[14,2.5],atk:[12,2.2],mag:[4,.8],def:[8,1.7],spd:[7,.2],w0:'mace',sty:'bor'}
};
const SK={
 timecut:{n:'회의 종료 선언',who:'haru',lv:2,mp:4,tg:'one',pw:1.9,fx:'slash',d:'강력한 일격'},
 whirl:{n:'음소거 난무',who:'haru',lv:4,mp:7,tg:'all',pw:1.1,fx:'whirl',d:'적 전체 공격'},
 rift:{n:'연차 폭발',who:'haru',lv:7,mp:10,tg:'one',pw:2.8,fx:'slash',d:'시간을 가르는 필살검'},
 fire:{n:'빨간 펜 불꽃',who:'mina',lv:1,mp:3,tg:'one',pw:1.6,mag:1,el:'fire',fx:'fire',d:'불 속성 마법'},
 heal:{n:'쉬는 시간 5분',who:'mina',lv:1,mp:4,tg:'ally',heal:[20,2],fx:'heal',d:'아군 1명 HP 회복'},
 ice:{n:'얼죽아 샷',who:'mina',lv:3,mp:5,tg:'one',pw:1.9,mag:1,el:'ice',fx:'ice',slow:1,d:'얼음 속성 + 둔화'},
 thunder:{n:'자료 폭풍',who:'mina',lv:5,mp:10,tg:'all',pw:1.35,mag:1,el:'thunder',fx:'bolt',d:'적 전체 번개 공격'},
 smash:{n:'도시락 던지기',who:'bor',lv:1,mp:3,tg:'one',pw:1.8,fx:'impact',d:'묵직한 일격'},
 wall:{n:'철가방 방패',who:'bor',lv:1,mp:4,tg:'party',guard:1,fx:'buff',d:'전원 받는 피해 감소'},
 repair:{n:'다과 배달',who:'bor',lv:3,mp:5,tg:'ally',heal:[30,2],fx:'heal',d:'아군 1명 HP 회복'},
 shock:{n:'급정거',who:'bor',lv:5,mp:8,tg:'all',pw:1.2,fx:'impact',d:'적 전체 공격'},
 meteor:{n:'로켓 배송',who:'mina',lv:8,mp:14,tg:'all',pw:1.9,mag:1,el:'fire',fx:'flame',d:'적 전체 대마법'}
};
const CB={
 flame:{n:'열정 발표 폭발',who:['haru','mina'],mp:4,pw:3,tg:'one',el:'fire',fx:'flame',splash:.5,lv:3},
 charge:{n:'회의실 돌격',who:['haru','bor'],mp:3,pw:2.6,tg:'one',fx:'impact',stun:1,lv:4},
 bolt:{n:'첨부파일 폭격',who:['mina','bor'],mp:5,pw:1.9,tg:'all',el:'thunder',fx:'bolt',lv:4},
 chrono:{n:'회의 종료 모드',who:['haru','mina','bor'],mp:6,pw:3.2,tg:'all',fx:'time',heal:.25,lv:6},
 icesword:{n:'침묵 냉동',who:['haru','mina'],mp:5,pw:2.7,tg:'one',el:'ice',fx:'ice',slow:1,lv:5}
};
const IT={
 potion:{n:'박카스',k:'use',hp:60,p:20,d:'HP 60 회복'},
 hipotion:{n:'비싼 영양제',k:'use',hp:160,p:70,d:'HP 160 회복'},
 herb:{n:'삼각김밥',k:'use',hp:30,p:8,d:'HP 30 회복'},
 ether:{n:'아이스 아메리카노',k:'use',mp:25,p:50,d:'MP 25 회복'},
 revive:{n:'월차 쿠폰',k:'use',rev:1,p:150,d:'전투불능 회복'},
 goldfruit:{n:'황금 로또',k:'use',boost:1,d:'긁지 말고 쓰자. 최대 HP+30, MP+8'},
 wildherb:{n:'졸음 퇴치 풀',k:'key',d:'리나가 찾는 졸음 퇴치 재료'},
 seed:{n:'휴식 나무 씨앗',k:'key',d:'500년 뒤에 큰 그늘이 된다는 씨앗'},
 permit:{n:'참석자 명찰',k:'key',d:'세레나 여왕이 발급한 회의 참석자 명찰'},
 ore:{n:'고철',k:'key',d:'대장장이가 원하는 고철'},
 wsword:{n:'레이저 포인터',k:'weapon',who:'haru',atk:0,d:'발표용 포인터'},
 isword:{n:'커터칼',k:'weapon',who:'haru',atk:7,p:120,d:'공격+7'},
 ssword:{n:'종료의 검',k:'weapon',who:'haru',atk:14,d:'공격+14'},
 wstaff:{n:'볼펜',k:'weapon',who:'mina',atk:0,mag:0,d:'회의에서 받은 볼펜'},
 cstaff:{n:'고급 만년필',k:'weapon',who:'mina',atk:2,mag:7,p:110,d:'마력+7'},
 tstaff:{n:'빛나는 형광펜',k:'weapon',who:'mina',atk:3,mag:14,d:'마력+14'},
 mace:{n:'철가방',k:'weapon',who:'bor',atk:0,d:'기본 무기 (도시락이 들어 있음)'},
 smace:{n:'대형 보온통',k:'weapon',who:'bor',atk:9,p:140,d:'공격+9'},
 cloth:{n:'후줄근 맨투맨',k:'armor',def:0,d:'평범한 집 옷'},
 leather:{n:'패딩 조끼',k:'armor',def:4,p:80,d:'방어+4'},
 chain:{n:'롱패딩',k:'armor',def:8,p:150,d:'방어+8'},
 relic:{n:'출근 카드',k:'armor',def:11,d:'방어+11'},
 elixir:{n:'연차 휴가',k:'use',hp:999,mp:999,p:300,d:'HP/MP 완전 회복'},
 clockband:{n:'스마트워치',k:'acc',spd:3,p:200,d:'속도+3'},
 guardring:{n:'짝 잃은 이어폰',k:'acc',def:4,p:180,d:'방어+4'},
 starpendant:{n:'회의실 열쇠 목걸이',k:'acc',mag:6,hp:20,d:'마력+6, 최대HP+20'},
 timewatch:{n:'6시 정각 손목시계',k:'acc',spd:5,atk:6,mag:6,def:3,hp:30,d:'모든 능력 상승'}
};
const SHOPS={now:['potion','herb','ether','isword','leather','cstaff','guardring'],past:['hipotion','ether','revive','smace','chain','clockband'],hub:['hipotion','elixir','revive','guardring','clockband']};
const ES={
 atk:{n:'훈화 말씀',m:1,t:'one'},big:{n:'안건 추가',m:1.6,t:'one'},all:{n:'단체 회의',m:.8,t:'all'},
 dark:{n:'빨간 펜 불꽃',m:1.3,t:'one',mag:1,fx:'dark'},crush:{n:'자료 폭탄',m:1.8,t:'one'},tremor:{n:'긴급 회의',m:.8,t:'all'},
 slow:{n:'종료 지연',m:.4,t:'all',mag:1,slow:1,fx:'time'},stop:{n:'회의 연장',m:.5,t:'all',mag:1,stun:1,fx:'time'},
 storm:{n:'메일 폭풍',m:.9,t:'all',mag:1,fx:'time'},chime:{n:'회의 시작 종소리',m:1.2,t:'all',mag:1,fx:'time'},bolt:{n:'긴급 요청',m:1.4,t:'one',mag:1,fx:'dark'}
};
const MAPS={};
const SOLID={chest:1,crystal:1,stump:1,gate:1,bed:1,boss1:1,boss2:1,sign:1,rift:1,btn:1};
const P={x:0,y:0,tx:0,ty:0,mv:false,mt:0,d:0};
const held={up:false,down:false,left:false,right:false,run:false};
const aq=[];
const DIRS=[[0,1],[0,-1],[-1,0],[1,0]],DN={down:0,up:1,left:2,right:3};
const ROOT=[['items','아이템'],['skills','기술'],['equip','장비'],['status','상태'],['quest','퀘스트'],['dex','도감'],['ach','업적'],['snap','회의록'],['opt','설정'],['save','저장'],['load','불러오기'],['title','타이틀로'],['close','닫기']];
const SLOTS=3;
const INTRO=['500년 전, 시계탑 아래에서 회의가 하나 열렸다.','팀장이 말했다. “하나만 더요.”','그 회의는 아직 끝나지 않았다. 지금도 1번 안건, 인사말이다.','하루는 결심했다. 과거로 가서 그 회의를 끝내기로.'];
const TAGS=['500년째 회의 중','안건 하나를 물리친 용사','도시락을 들고 세계를 구함','회의록에 남을 활약'];
const ROAST=['회의가 30분 연장되었습니다','1번 안건부터 다시 시작합니다','회의록에 “전원 졸았음”으로 기록되었습니다','메모 슬라임이 회의록을 대신 쓰고 있습니다','회복 아이템은 전투 중에도 쓸 수 있습니다','발표 자료가 12장 추가되었습니다','다음 회의 일정이 잡혔습니다','마이크를 다시 빼앗겼습니다'];
const GOI={'쪽지 보고 부활':'play','저장 데이터 불러오기':'folder','패배 회의록 저장':'heart','타이틀로':'home'};
const ADL=['잠깐, 안건이 하나 남았습니다','끝까지 들으면 부활합니다','※ 닫기 버튼이 움직입니다. 잡아 보세요','마지막으로 하나만 더요','지금 부활하면 다음 회의도 참석할 수 있습니다'];
const CAPS=['500년째 회의 중','회의를 끝내러 과거로 가는 중','1번 안건은 아직 인사말이다','회의록에 남을 활약','회의록이 48,000장이다','오늘 안에 끝날 것 같지 않다'];
const FS_N=['보통','크게'],PAD_N=['자동','항상 표시','숨김'],OPT_HINT=['액티브: 메뉴 선택 중에도 게이지가 찬다 / 대기: 선택 중 정지','전투 게이지와 연출 속도','적에게 받는 피해량이 달라진다','전체 소리 크기','음악 크기','효과음 크기','크게: 모든 글자가 18% 커진다','모바일 조이스틱·버튼 표시 방식','Shift 키 없이 항상 달린다','휴대폰 자동회전 없이 가로와 세로를 바꾼다',''];
const ROOT_IC={items:'bag',skills:'star',equip:'sword',status:'person',quest:'scroll',dex:'book',ach:'trophy',opt:'gear',save:'disk',load:'folder',title:'home',snap:'heart',close:'x'};
const KM={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
