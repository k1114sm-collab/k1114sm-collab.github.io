/* 그린휴상조 — 공개 단가와 동일한 원 단위 계산 기준 */
(function(root){
const P={director:500000,assistant:130000,helper:110000,vehicle:350000,coffin:180000,burial:300000,entry:170000,flower:20000,urn:150000,wood:10000,board:150000,transfer:70000,altar:80000,cotton:180000,hemp:400000,hanbok:2500000,male:35000,female:5000,size:400000,extraKm:2000};
const undecided='미선택(상담 후 결정)';
const helpers={family:3,normal:4,medium:6,large:8,extra:10};
const qty=(n)=>Math.max(0,Math.floor(Number(n)||0));
function calculate(s){
 const rows=[],add=(n,d,a)=>rows.push({name:n,detail:d,amount:a});
 const burial=s.method==='burial', count=helpers[s.guests]||4, support=s.support==='yes'?qty(s.supportCount):0, paid=Math.max(0,count-support);
 add('장례지도사','1명 · 전반 1:1 케어',P.director);
 add('입관지도사','1명 · 2인 1조 입관',P.assistant);
 add('접객관리사',(helpers[s.guests]?count+'명 예상':undecided+' · 4명 기준')+' / '+(s.support==='unknown'?undecided:support?'지원 '+support+'명 · 유료 '+paid+'명':'외부 지원 없음'),paid*P.helper);
 add('수의',s.shroud==='own'?'가족 직접 준비':s.shroud==='cotton'?'면수의 · 국내산 면 100%':s.shroud==='hemp'?'대마수의':s.shroud==='hanbok'?'프리미엄 한복수의 · 1벌':undecided,P[s.shroud]||0);
 add('오동나무 관','보통 · 특관',P.coffin);
 if(burial)add('매장 장례 구성','매장용 관 및 매장용품 구성 · 대마수의 제외',P.burial);
 add('입관용품','종교별 입관용품 일체',P.entry);
 if(s.body==='yes'&&(Number(s.height)>182||Number(s.weight)>80))add('특수 규격 용품','관 · 수의 규격 조정',P.size);
 else if(s.body==='no')add('특수 규격 용품',undecided,0);
 if(burial)add('매장용 횡대','오동 횡대',P.board);
 else add('유골함',s.place==='own'?'가족 직접 준비':s.place==='natural'?(s.wood==='basic'?'목함':s.wood==='premium'?'최고급 목함':undecided):s.place==='family'?(s.wood==='basic'?'가족선영 · 목함':s.wood==='urn'?'가족선영 · 유골함':'가족선영 · '+undecided):s.place==='indoor'?'실내용 유골함':undecided,s.place==='own'?0:['natural','family'].includes(s.place)&&s.wood==='basic'?P.wood:P.urn);
 add('빈소용품','위패 · 향 · 부의록 등',P.altar);
 add('헌화꽃','30송이',P.flower);
 add('남상복',s.male==='yes'?qty(s.maleCount)+'벌 · 셔츠·타이 포함':'미사용',s.male==='yes'?qty(s.maleCount)*P.male:0);
 add('여상복',s.female==='yes'?qty(s.femaleCount)+'벌':'미사용',s.female==='yes'?qty(s.femaleCount)*P.female:0);
 const vehicles=s.vehicles==='two'?2:1;
 add('장의차량',s.vehicles==='two'?'2대 · 리무진 + 버스 · 왕복 200km 포함':s.vehicles==='one'?'1대 · 버스 또는 리무진 상담 후 결정 · 왕복 200km 포함':undecided+' · 1대 기준',P.vehicle*vehicles);
 const extra=s.vehicles!=='unknown'&&s.distance==='yes'?Math.max(0,qty(s.km)-200):0;
 if(extra)add('장의차량 초과거리',extra+'km × '+vehicles+'대',extra*vehicles*P.extraKm);
 else if(s.distance==='unknown')add('장의차량 초과거리',undecided,0);
 add('긴급이송차량',s.transfer==='hospital'?'현재 병원 장례식장 이용 · 이송 없음':s.transfer==='outside'?'시외 이동'+(s.transferKm?' · 약 '+qty(s.transferKm)+'km':'')+' · 상담 후 확정 (관내 기준 금액)':s.transfer==='local'?'관내 기준 · 15km 초과 시 상담 후 확정':undecided+' · 관내 기준 / 시외 이동 상담 후 확정',s.transfer==='hospital'?0:P.transfer);
 [['꽃관','사전 상담 시 제공'],['그린휴상조 근조기 대여','무료 대여'],['운구인력','팀장 + 기사 1명'],['고인목욕','서비스'],['화장예약',burial?'미사용':'서비스'],['모바일 부고','부고 문자 서비스'],['법률상담','상속 케어 서비스'],['추모영상','요청 시 제공']].forEach(([n,d])=>add(n,d,0));
 add('장례식장 할인','협력 장례식장', '20~50% 할인 제공');
 add('장지 할인','장지 상담', '20~50% 할인 제공');
 return {rows,total:rows.reduce((sum,x)=>sum+(typeof x.amount==='number'?x.amount:0),0),count,paid};
}
root.GREENHUE={P,helpers,calculate,undecided};
})(typeof window==='object'?window:globalThis);
