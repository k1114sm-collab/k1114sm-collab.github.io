(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);});
    nav.addEventListener('click',function(e){if(e.target.closest('a,button')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}});
  }
  var dlg=document.getElementById('nobinso-dlg');
  document.querySelectorAll('[data-open-nobinso]').forEach(function(b){
    b.addEventListener('click',function(){
      if(dlg.showModal){dlg.showModal();}else{dlg.setAttribute('open','');}
      dlg.querySelector('.x').focus();
    });
  });
  if(dlg){
    dlg.querySelector('.x').addEventListener('click',function(){dlg.close?dlg.close():dlg.removeAttribute('open');});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
  }
  /* 예상견적서 */
  var box=document.getElementById('est-list');
  if(box&&window.GREENHUE_ESTIMATE_ITEMS){
    var items=window.GREENHUE_ESTIMATE_ITEMS,total=document.getElementById('est-total'),fmt=function(n){return n.toLocaleString('ko-KR')+'원';};
    var last=null,html='';
    items.forEach(function(it){
      if(it.group!==last){html+='<p class="est-group">'+it.group+'</p>';last=it.group;}
      html+='<label class="est-row"><input type="checkbox" data-id="'+it.id+'"><span class="nm">'+it.name+'</span><span class="pr">'+fmt(it.price)+'</span></label>';
    });
    box.innerHTML=html;
    var calc=function(){
      var s=0,names=[];
      box.querySelectorAll('input:checked').forEach(function(c){
        var it=items.filter(function(x){return x.id===c.dataset.id;})[0];s+=it.price;
      });
      total.textContent=fmt(s);
    };
    box.addEventListener('change',calc);
    document.getElementById('est-reset').addEventListener('click',function(){box.querySelectorAll('input').forEach(function(c){c.checked=false;});calc();});
    document.getElementById('est-print').addEventListener('click',function(){
      var d=document.getElementById('est-date');d.textContent=new Date().toLocaleDateString('ko-KR');window.print();});
    calc();
  }
})();
