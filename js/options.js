const optRange=(label,k)=>({tab:'sound',type:'range',label,min:0,max:10,step:1,format:v=>v*10+'%',get:()=>OPT[k],set:v=>{OPT[k]=v}});
const optChoice=(tab,label,k,options,hint)=>({tab,type:'choice',label,options,hint,get:()=>OPT[k],set:v=>{OPT[k]=v}});
const optSwitch=(tab,label,k,hint)=>({tab,type:'toggle',label,hint,get:()=>!!OPT[k],set:v=>{OPT[k]=v?1:0}});
DPQuality.onChange(resize);
DPSettings.setup({
theme:{bg:'#fff7dc',text:'#173b3a',accent:'#ff7a3d',accentText:'#1d1630',line:'#1d1630',off:'#c9c2a4'},
onChange(){saveOpt();applyOpt()},
rows:[
optRange('전체 소리','vol'),
optRange('배경음','bgv'),
optRange('효과음','sgv'),
DPFX.row,
optChoice('screen','글자 크기','fs',[[0,'보통'],[1,'크게']]),
optChoice('control','조이스틱과 버튼','pad',[[0,'자동'],[1,'항상 표시'],[2,'숨김']]),
optSwitch('control','자동 달리기','run'),
optSwitch('control','진동','vib'),
optChoice('game','난이도','diff',[[0,'쉬움'],[1,'보통'],[2,'어려움']]),
optChoice('game','전투 방식','atb',[[0,'액티브'],[1,'대기']],'대기는 메뉴를 고르는 동안 게이지가 멈춥니다'),
optChoice('game','전투 속도','bs',[[0,'1배'],[1,'1.5배'],[2,'2배']])
]
});
