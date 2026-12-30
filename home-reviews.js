(function(){
'use strict';
const topics=['갑작스러운 장례 상담','장례지도사의 친절함','장례 비용 안내','기존 상조 비교견적','무빈소 장례','가족 중심 장례','입관식 진행','꽃관 준비','접객관리사 서비스','장의차량 이용','장례식장 추천','화장장 예약 안내','납골당 상담','수목장 상담','해양장 상담','개장·이장 상담','불필요한 품목 제외','셀프견적서 이용','장례 전반의 진행 과정','장례 후 사후 안내'];
const endpoint='https://formspree.io/f/xaejbwda';
const dialog=document.getElementById('review-dlg'),form=document.getElementById('review-form'),select=document.getElementById('review-topic'),list=document.getElementById('review-list'),empty=document.getElementById('review-empty'),msg=document.getElementById('review-message'),submit=document.getElementById('review-submit');
if(!dialog||!form||!select)return;
for(const topic of topics){const option=document.createElement('option');option.value=topic;option.textContent=topic;select.appendChild(option)}
for(const item of (Array.isArray(window.GREENHUE_APPROVED_REVIEWS)?window.GREENHUE_APPROVED_REVIEWS:[])){if(!item||typeof item.text!=='string'||!item.text.trim())continue;const card=document.createElement('article');card.className='more-review-item';const title=document.createElement('strong');title.textContent=topics.includes(item.topic)?item.topic:'이용후기';const body=document.createElement('p');body.textContent=item.text;const author=document.createElement('small');author.textContent=(typeof item.author==='string'&&item.author.trim())?item.author:'익명';card.append(title,body,author);list.appendChild(card)}
empty.hidden=list.children.length>0;list.hidden=!list.children.length;
const openers=document.querySelectorAll('[data-open-review]');
for(const el of openers)el.addEventListener('click',()=>{if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','');select.focus()});
document.getElementById('review-close').addEventListener('click',()=>dialog.close?dialog.close():dialog.removeAttribute('open'));
dialog.addEventListener('click',e=>{if(e.target===dialog&&dialog.close)dialog.close()});
function show(text,error=false){msg.textContent=text;msg.className=error?'error':''}
function privateInfo(text){return /(?:01[016789]|02|0[3-6][1-5]|070)[\s-]*\d{3,4}[\s-]*\d{4}|\d{6}\s*-?\s*[1-8]\d{6}|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/.test(text)}
let busy=false;
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;
 const author=form.elements.author.value.trim()||'익명',topic=select.value,review=form.elements.review.value.trim();
 if(!topics.includes(topic)){show('이용후기 주제를 선택해 주세요.',true);select.focus();return}
 if(review.length<10||review.length>1500){show('이용후기를 10자 이상 1,500자 이하로 작성해 주세요.',true);form.elements.review.focus();return}
 if(privateInfo(author+' '+review)){show('전화번호, 이메일 등 개인 식별 정보는 삭제해 주세요.',true);return}
 if(!form.elements.publishConsent.checked){show('후기 공개 동의를 확인해 주세요.',true);form.elements.publishConsent.focus();return}
 if(form.elements._gotcha.value)return;
 busy=true;submit.disabled=true;show('후기를 전송하고 있어요…');
 const fd=new FormData();fd.append('_subject','그린휴상조 이용후기 승인 요청');fd.append('문의 유형','이용후기 (관리자 확인 후 게시)');fd.append('작성자',author.slice(0,30));fd.append('후기 주제',topic);fd.append('후기 내용',review);fd.append('공개 동의','동의');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{const res=await fetch(endpoint,{method:'POST',body:fd,headers:{Accept:'application/json'},signal:controller.signal});if(!res.ok)throw Error('submit');const data=await res.json().catch(()=>({}));if(data.error||data.errors)throw Error('rejected');form.reset();show('소중한 이용후기가 접수되었습니다. 관리자 확인 후 게시됩니다.');}
 catch{show('후기 전송에 실패했습니다. 작성하신 내용은 그대로예요. 잠시 후 다시 시도해 주세요.',true)}
 finally{clearTimeout(timer);busy=false;submit.disabled=false}
});
})();
