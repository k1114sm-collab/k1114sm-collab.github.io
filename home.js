(function(){
  var form=document.getElementById('lead');if(!form)return;
  var ENDPOINT='https://formspree.io/f/xaejbwda';
  var phone=document.getElementById('phone'),consent=document.getElementById('consent'),msg=document.getElementById('lead-msg'),btn=document.getElementById('lead-btn');
  var busy=false;
  var pd=document.getElementById('privacy-dlg');
  document.querySelectorAll('[data-open-privacy]').forEach(function(b){b.addEventListener('click',function(){pd.showModal?pd.showModal():pd.setAttribute('open','');pd.querySelector('.x').focus();});});
  pd.querySelector('.x').addEventListener('click',function(){pd.close?pd.close():pd.removeAttribute('open');});
  pd.addEventListener('click',function(e){if(e.target===pd)pd.close();});
  function show(t,c){msg.className='msg '+(c||'');msg.textContent=t;}
  function validPhone(v){var d=v.replace(/[\s-]/g,'');
    if(!/^\d+$/.test(d))return false;
    return /^(01[016789]\d{7,8}|02\d{7,8}|0[3-6][1-5]\d{7,8}|070\d{8})$/.test(d);}
  phone.addEventListener('input',function(){if(msg.classList.contains('err'))show('');});
  consent.addEventListener('change',function(){if(msg.classList.contains('err'))show('');});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(busy)return;
    var v=phone.value.trim();
    phone.removeAttribute('aria-invalid');
    if(!validPhone(v)){phone.setAttribute('aria-invalid','true');show('연락처를 올바르게 입력해 주세요. (예: 010-1234-5678)','err');phone.focus();return;}
    if(!consent.checked){show('개인정보 수집 및 이용에 동의해 주세요.','err');consent.focus();return;}
    if(form.elements._gotcha&&form.elements._gotcha.value){return;}
    busy=true;btn.disabled=true;btn.setAttribute('aria-busy','true');show('전송 중이에요…');
    var fd=new FormData();
    fd.append('phone',v);fd.append('consent','동의 (개인정보 수집 및 이용)');fd.append('_subject','그린휴상조 간편 상담 신청');
    var ctl=window.AbortController?new AbortController():null;
    var timer=setTimeout(function(){if(ctl)ctl.abort();},15000);
    fetch(ENDPOINT,{method:'POST',body:fd,headers:{'Accept':'application/json'},signal:ctl?ctl.signal:undefined})
      .then(function(r){
        if(!r.ok)throw new Error('http '+r.status);
        return r.json().catch(function(){return {};});
      })
      .then(function(j){
        if(j&&(j.error||j.errors))throw new Error('rejected');
        phone.value='';consent.checked=false;
        show('상담 신청이 접수되었어요. 곧 연락드릴게요.','ok');
      })
      .catch(function(){
        show('접수에 실패했어요. 입력하신 내용은 그대로예요. 다시 시도하시거나 1551-8741로 전화해 주세요.','err');
      })
      .then(function(){clearTimeout(timer);busy=false;btn.disabled=false;btn.removeAttribute('aria-busy');});
  });
})();
