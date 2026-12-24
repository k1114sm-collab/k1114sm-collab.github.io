(function(){
'use strict';
const {calculate,helpers,undecided}=window.GREENHUE;
const $=id=>document.getElementById(id), body=$('wizard-body'), footer=$('wizard-footer');
const money=n=>typeof n==='number'?n.toLocaleString('ko-KR')+'원':n;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={},page='method',history=[];
const notesTitle='상담 후 확정되는 항목', notesItems='조문객 규모 . 도우미 지원여부 .이송차량 . 장지타입 . 장의차량대수 등', notesRates='홈페이지에 공개 되어있는 단가표와 동일한 기준으로 계산 됨을 참고부탁드립니다.', notesFinal='위 금액은 고객님의 입력내용을 바탕으로 한 예상 견적입니다.\n견적에대한 상담신청을 하시면 무료출장 및 유선상담으로 친절히 안내해 드리겠습니다.';
const tip=t=>'<div class="tip"><strong>TIP</strong>'+t+'</div>';
const title=t=>'<h2 tabindex="-1">'+t+'</h2>';
function options(key,arr){return arr.map(([v,label,desc])=>'<label class="choice"><span class="option-main"><input type="radio" name="'+key+'" value="'+v+'" '+(state[key]===v?'checked':'')+'><span>'+label+'</span></span>'+(desc?'<small>'+desc+'</small>':'')+'</label>').join('')}
function input(key,label,unit,min=0,max=99999,optional=false){return '<label>'+label+'<input type="number" inputmode="numeric" name="'+key+'" min="'+min+'" max="'+max+'" step="1" value="'+esc(state[key]??'')+'" placeholder="'+unit+'" '+(optional?'':'required')+'></label>'}
function nested(html){return '<div class="nested">'+html+'</div>'}
const pages={
 method:{name:'장법 선택',n:1,render:()=>tip('장법에 따라 필요한 용품과 서비스가 달라집니다.<br>선택한 내용을 기준으로 예상 견적을 계산해 드립니다.')+title('장법의 종류를 선택해 주세요.')+options('method',[['cremation','화장으로 모실 예정입니다','화장용 관 · 유골함 등 구성'],['burial','매장으로 모실 예정입니다','매장용 관 · 매장용품 구성'],['consult','전문가와의 상담을 원합니다','편하게 전화 상담을 신청하실 수 있습니다.']])+(state.method==='consult'?consult():'')},
 guests:{name:'예상 조문객',n:2,render:()=>tip('어느 정도일지 예측하는 용도이니 편히 선택해 주시면 됩니다^^')+title('장례 예상 인원은 어느 정도이실까요?')+options('guests',[['family','100명 미만','가족장례'],['normal','100명 ~ 150명 미만','일반장례'],['medium','150명 ~ 200명 미만','중규모장례'],['large','200명 ~ 300명 미만','대규모장례'],['extra','300명 이상','초대규모장례'],['unknown','아직 잘 모르겠어요','상담 후 결정']])},
 support:{name:'도우미 지원',n:3,render:()=>tip((helpers[state.guests]?'예상 도우미(접객관리사)는 <b>'+helpers[state.guests]+'명</b>입니다.<br>':'예상 도우미 인원은 상담 후 결정됩니다.<br>')+'비용 절감을 위해 회사나 종교단체의 인력 지원 여부를 확인해 주세요.')+title('회사 및 종교단체에서 도우미 지원을 받으시나요?')+options('support',[['no','아니요'],['yes','예, 지원받습니다'],['unknown','아직 잘 모르겠어요']])+(state.support==='yes'?nested(input('supportCount','지원받는 도우미 인원','명',0,500)):'')},
 clothes:{name:'상복 선택',n:4,render:()=>tip('상복은 통상적으로 아들, 사위, 손자, 배우자 등께서 많이 입으십니다.')+title('남자 상복 입으실 분이 계신가요?')+options('male',[['yes','예','셔츠 · 넥타이 포함'],['no','아니요']])+(state.male==='yes'?nested(input('maleCount','남자 상복 수량','벌',1,500)):'')+'<h2>여자 상복 입으실 분이 계신가요?</h2>'+options('female',[['yes','예'],['no','아니요']])+(state.female==='yes'?nested(input('femaleCount','여자 상복 수량','벌',1,500)):'')},
 shroud:{name:'수의 선택',n:5,render:()=>tip('직접 준비하신 수의가 있다면 사용하실 수 있습니다.<br>필요한 경우에만 수의를 선택해 주세요.')+title('직접 준비하신 수의가 있으신지요?')+options('ownShroud',[['yes','네. 준비했습니다'],['no','아니요'],['unknown','아직 잘 모르겠어요']])+(state.ownShroud==='no'?nested('<h3>원하시는 수의를 선택해 주세요.</h3>'+options('shroud',[['cotton','면수의','국내산 면 100%'],['hemp','대마수의'],['hanbok','프리미엄 한복수의','명주 · 견 100%'],['unknown','아직 잘 모르겠어요']])):'')},
 body:{name:'고인 체격',n:6,render:()=>tip('관, 수의를 산정하기 위함이니 편하게 선택하셔도 됩니다.')+title('모실 분 체격을 아시나요?')+options('body',[['yes','예'],['no','아니요 / 잘 모르겠어요']])+(state.body==='yes'?nested('<div class="twofields">'+input('height','신장 (cm)','cm',1,300)+input('weight','체중 (kg)','kg',1,500)+'</div>'):'')},
 transfer:{name:'긴급이송',n:7,render:()=>tip('임종 직후 장례식장까지 안전하게 모실 이송차량이 필요한지 확인해 주세요.<br>다른 지역으로 이동하시면 시외 이동입니다.')+title('임종 직후, 이동이 필요한 상황이신가요?')+options('transfer',[['local','같은 지역(시내) 안에서 모십니다.','최대 15km까지 지원 · 초과 시 거리에 따른 추가비용 발생'],['outside','다른 지역(시외)으로 모십니다.','시외 이동 비용은 상담 후 확정'],['hospital','현재 병원 장례식장 이용','이송 없이 그대로 진행됩니다.'],['unknown','아직 잘 모르겠어요']])+(state.transfer==='outside'?nested(input('transferKm','장례식장까지 예상 거리 (선택)','km',0,99999,true)+'<small>모르시면 비워두셔도 됩니다.</small>'):'')},
 place:{name:'장지 선택',n:8,render:()=>tip('화장 후 유골을 모실 장지 형태에 따라 물품이 달라집니다.<br>상담하시면서 정하셔도 무관합니다.')+title('화장 후 장지를 결정하셨나요?')+options('place',[['unknown','아직 정해지지 않았습니다.','상담 후 결정'],['indoor','납골당 또는 봉안당','실내용 유골함'],['natural','수목장, 잔디장, 해양장','목함 또는 전분함'],['family','가족선영','목함 또는 유골함'],['own','유골함 준비해 놓은 게 있습니다.']])+(state.place==='natural'?nested('<h3>원하시는 목함을 선택해 주세요.</h3>'+options('wood',[['premium','최고급 목함'],['basic','목함'],['unknown','아직 잘 모르겠어요']])):state.place==='family'?nested('<h3>원하시는 용품을 선택해 주세요.</h3>'+options('wood',[['basic','목함'],['urn','유골함'],['unknown','아직 잘 모르겠어요']])):'')},
 vehicles:{name:'장의차량',n:9,render:()=>tip('발인 당일 화장장, 장지까지 모실 장의차량입니다.<br>기본 1대(리무진 또는 버스), 왕복 200km까지 포함됩니다.')+title('장의차량이 몇 대 필요하시나요?')+options('vehicles',[['unknown','잘 모르겠어요','상담 후 결정'],['one','1대','리무진 또는 버스'],['two','2대','리무진 + 버스']])},
 distance:{name:'장의차량 · 이동거리',n:9,render:()=>tip('왕복 기준으로 편도 100km(왕복 200km)까지 포함됩니다.<br>초과거리는 차량 대수에 따라 계산됩니다.')+title('장지까지 왕복 이동거리가 200km를 초과하나요?')+options('distance',[['no','아니요','왕복 200km 이내'],['yes','예','왕복 200km 초과'],['unknown','아직 잘 모르겠어요']])+(state.distance==='yes'?nested(input('km','예상 왕복 이동거리','km',201,99999)):'')}
};
function consult(){return '<section class="consult"><h3>전문 상담 신청</h3><p>연락처를 남겨주시면 전문상담원이 연락드리겠습니다.</p><form class="consult-form"><label>연락처<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-1234-5678" required maxlength="14"></label><label class="consent-row"><input type="checkbox" name="consent" required>개인정보 수집 및 이용에 동의합니다. (필수)</label><details><summary>개인정보 수집 및 이용 안내</summary>수집 항목: 연락처. 목적: 상담 신청 확인 및 전화 상담 연락. 입력 내용은 Formspree를 통해 그린휴상조 담당자에게 전달됩니다. 동의를 거부할 수 있으며 전화 상담은 가능합니다.</details><button type="submit" class="wbtn">상담 신청하기</button><p class="error" role="status"></p></form><p class="call-number"><a href="tel:15518741">24시간 전화 상담 1551-8741</a></p></section>'}
function result(){const r=calculate(state);return '<div class="summary"><div class="sum-label">예상 견적</div><span class="sum-value">'+money(r.total)+'</span><p>예상견적 이오니 참고만 부탁드립니다.</p></div><details class="breakdown" open><summary>내 견적 구성 보기</summary><div class="itemlist"><h3>빈소 상품 항목별 금액</h3>'+r.rows.map(x=>'<div class="itemline"><div><b>'+esc(x.name)+'</b><small>'+esc(x.detail)+'</small></div><div class="amount">'+esc(money(x.amount))+'</div></div>').join('')+'</div></details><section class="notes"><h3>비고 및 안내사항</h3><div class="note-inner"><strong>&lt;'+notesTitle+'&gt;</strong><p>'+notesItems+'</p><p>'+notesRates+'</p><a href="products.html" target="_blank" rel="noopener">전체 품목 단가 보기</a></div><p class="notice"><strong>※ 예상견적 안내</strong><br>'+notesFinal.split('\n').map(esc).join('<br>')+'</p></section>'+consult()}
function render(focus=true){
 const total=state.method==='burial'?8:9;
 const n=page==='result'?total:Math.max(1,pages[page].n-(state.method==='burial'&&pages[page].n>8?1:0));
 $('step-name').textContent=page==='result'?'견적 결과':pages[page].name;
 $('step-number').textContent=n+' / '+total;
 $('progress').style.width=(page==='result'?100:(n/total)*100)+'%';
 document.querySelector('.track').setAttribute('aria-valuenow',Math.round(n/total*100));
 body.innerHTML=page==='result'?result():pages[page].render();
 footer.innerHTML=page==='result'?'<div class="result-actions"><button class="wbtn" id="download">견적서 PDF 다운로드</button><a href="tel:15518741" class="wbtn secondary">전문상담 전화 연결</a></div><button class="revisit" id="back">이전 선택 수정하기</button><button class="revisit" id="reset">처음부터 다시 견적하기</button>':'<div class="actions">'+(history.length?'<button class="wbtn secondary" id="back">이전</button>':'')+'<button class="wbtn" id="next" '+(page==='method'&&state.method==='consult'?'disabled':'')+'>'+(page==='vehicles'&&state.vehicles==='unknown'||page==='distance'?'견적 결과 보기':'다음')+'</button></div><p class="error" id="validation" role="alert"></p>';
 if($('next'))$('next').onclick=advance;
 if($('back'))$('back').onclick=()=>{page=history.pop()||'method';render();};
 if($('reset'))$('reset').onclick=()=>{state={};history=[];page='method';render();};
 if($('download'))$('download').onclick=download;
 const form=body.querySelector('.consult-form');if(form)form.addEventListener('submit',submitConsult);
 if(focus){document.querySelector('.wizard').scrollIntoView({block:'start',behavior:'smooth'});body.querySelector('h2')?.focus({preventScroll:true});}
}
body.addEventListener('change',e=>{
 const el=e.target;if(!el.name||!['radio','number'].includes(el.type))return;
 state[el.name]=el.value;
 if(el.type==='number')return;
 if(el.name==='ownShroud')state.shroud=el.value==='yes'?'own':el.value==='unknown'?'unknown':undefined;
 if(el.name==='vehicles'){state.distance=undefined;state.km=undefined;}
 if(el.name==='place')state.wood=undefined;
 if(el.name==='method'&&el.value==='burial'){state.place=undefined;state.wood=undefined;}
 render(false);
});
body.addEventListener('input',e=>{if(e.target.type==='number')state[e.target.name]=e.target.value;});
function advance(){
 const required={method:['method'],guests:['guests'],support:['support'],clothes:['male','female'],shroud:['ownShroud'],body:['body'],transfer:['transfer'],place:['place'],vehicles:['vehicles'],distance:['distance']}[page];
 if(required.some(k=>!state[k])||page==='shroud'&&state.ownShroud==='no'&&!state.shroud||page==='place'&&['natural','family'].includes(state.place)&&!state.wood){$('validation').textContent='항목을 선택해 주세요.';return;}
 for(const el of body.querySelectorAll('input[type=number]')){if(!el.checkValidity()){el.reportValidity();$('validation').textContent='입력하신 숫자를 확인해 주세요.';return;}}
 const next={method:'guests',guests:'support',support:'clothes',clothes:'shroud',shroud:'body',body:'transfer',transfer:state.method==='burial'?'vehicles':'place',place:'vehicles',vehicles:state.vehicles==='unknown'?'result':'distance',distance:'result'}[page];
 history.push(page);page=next;render();
}
async function submitConsult(e){
 e.preventDefault();const f=e.currentTarget,msg=f.querySelector('.error'),phone=f.elements.phone.value.trim();
 if(!/^0\d{1,2}[- ]?\d{3,4}[- ]?\d{4}$/.test(phone.replace(/ /g,''))){msg.textContent='연락처를 확인해 주세요.';return;}
 const btn=f.querySelector('button');btn.disabled=true;msg.textContent='접수 중입니다.';
 try{const data=new FormData(f);data.set('문의 유형',page==='result'?'예상견적 상담':'전문가 상담');if(page==='result'){const r=calculate(state);data.set('예상 견적',money(r.total));data.set('견적 구성',r.rows.map(x=>x.name+' / '+x.detail+' / '+money(x.amount)).join('\n'));}
 const response=await fetch('https://formspree.io/f/xaejbwda',{method:'POST',body:data,headers:{Accept:'application/json'}});if(!response.ok)throw Error();
 msg.textContent='상담 신청이 접수되었습니다.';f.reset();
 }catch{msg.textContent='접수하지 못했습니다. 잠시 후 다시 시도하시거나 1551-8741로 연락해 주세요.';}finally{btn.disabled=false;}
}
// A self-contained PDF download, using canvas for reliable Korean glyph rendering.
async function download(){
 const button=$('download');button.disabled=true;button.textContent='PDF 준비 중…';
 try{await document.fonts.ready;const r=calculate(state),pages=[],W=1240,H=1754;
 let c,ctx,y;
 function text(s,x,yy,size=25,color='#153e2e',bold=false,align='left'){ctx.font=(bold?'700 ':'400 ')+size+'px "Noto Sans KR",sans-serif';ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(s,x,yy);}
 function start(first){
 c=document.createElement('canvas');c.width=W;c.height=H;ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.fillStyle='#214936';ctx.fillRect(0,0,W,12);
 text('그린휴상조 · 예상견적서',76,92,40,'#214936',true);text(new Date().toLocaleDateString('ko-KR'),W-76,92,23,'#526356',false,'right');y=140;
 if(first){ctx.fillStyle='#214936';ctx.fillRect(76,y,W-152,190);text('예상 견적',W/2,y+46,29,'#fff',true,'center');text(money(r.total),W/2,y+106,49,'#e8c77b',true,'center');text('예상견적 이오니 참고만 부탁드립니다.',W/2,y+155,25,'#fff',false,'center');y+=234;}
 text('내 견적 구성 보기',76,y+30,34,'#214936',true);y+=65;
 }
 function finish(){text('그린휴상조  |  24시간 전화 상담 1551-8741',76,H-55,22,'#526356');text(String(pages.length+1),W-76,H-55,22,'#526356',false,'right');pages.push(c.toDataURL('image/jpeg',.93));}
 function ensure(h){if(y+h>H-110){finish();start(false);}}
 function wrap(s,max,size){ctx.font='400 '+size+'px "Noto Sans KR",sans-serif';let out=[],line='';for(const ch of s){if(ctx.measureText(line+ch).width>max&&line){out.push(line);line=ch;}else line+=ch;}if(line)out.push(line);return out;}
 start(true);
 for(const a of r.rows){const lines=wrap(a.detail,720,22),height=56+lines.length*28;ensure(height);text(a.name,76,y+25,28,'#214936',true);text(money(a.amount),W-76,y+25,27,'#153e2e',true,'right');lines.forEach((line,i)=>text(line,76,y+55+i*28,22,'#526356'));y+=height;ctx.strokeStyle='#d6e1d8';ctx.beginPath();ctx.moveTo(76,y);ctx.lineTo(W-76,y);ctx.stroke();y+=8;}
 ensure(390);ctx.fillStyle='#214936';ctx.fillRect(76,y,W-152,57);text('비고 및 안내사항',96,y+39,28,'#fff',true);y+=82;text('<'+notesTitle+'>',76,y+23,26,'#94712c',true);y+=40;
 for(const p of [notesItems,notesRates,'※ 예상견적 안내',...notesFinal.split('\n')]){for(const l of wrap(p,W-152,24)){text(l,76,y+23,24);y+=34;}y+=10;}
 finish();const pdf=makePdf(pages,W,H);const url=URL.createObjectURL(pdf),a=document.createElement('a');a.href=url;a.download='그린휴상조_예상견적서.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
 }catch(err){console.error(err);alert('PDF 다운로드를 완료하지 못했습니다. 인쇄 화면에서 PDF로 저장할 수 있습니다.');window.print();}finally{button.disabled=false;button.textContent='견적서 PDF 다운로드';}
}
function makePdf(images,W,H){
 const enc=new TextEncoder(),chunks=[],offsets=[0];let size=0;
 const append=x=>{const b=typeof x==='string'?enc.encode(x):x;chunks.push(b);size+=b.length;};
 const obj=(id,parts)=>{offsets[id]=size;append(id+' 0 obj\n');parts.forEach(append);append('\nendobj\n');};
 append('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);obj(2,['<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>3+i*3+' 0 R').join(' ')+'] >>']);
 images.forEach((data,i)=>{const p=3+i*3,img=p+1,con=p+2,b=Uint8Array.from(atob(data.split(',')[1]),x=>x.charCodeAt(0)),stream='q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';obj(p,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+img+' 0 R >> >> /Contents '+con+' 0 R >>']);obj(img,['<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+b.length+' >>\nstream\n',b,'\nendstream']);obj(con,['<< /Length '+enc.encode(stream).length+' >>\nstream\n',stream,'endstream']);});
 const xref=size;append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');for(let i=1;i<offsets.length;i++)append(String(offsets[i]).padStart(10,'0')+' 00000 n \n');append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(chunks,{type:'application/pdf'});
}
render(false);
})();
