(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  // 모든 페이지의 공통 상단 메뉴.
  if(nav){
    var path=location.pathname.split('/').pop()||'index.html';
    if(path==='columbarium.html'||path==='sea.html')path='destination.html';
    var itemsNav=[['estimate.html','셀프견적서'],['products.html','상조품목'],['destination.html','2차장지'],['nobinso.html','무빈소신청'],['relocation.html','개장·이장절차'],['tel:15518741','24시간 전화상담 1551-8741']];
    nav.replaceChildren();
    itemsNav.forEach(function(item){
      var a=document.createElement('a');a.href=item[0];a.textContent=item[1];
      if(item[0]==='estimate.html'&&path!=='estimate.html'){a.target='_blank';a.rel='noopener';}
      if(item[0]===path)a.setAttribute('aria-current','page');
      if(item[0].startsWith('tel:'))a.className='gh-nav-call';
      nav.appendChild(a);
    });
    var style=document.createElement('style');
    style.textContent='#nav .gh-nav-call{color:#765118;font-weight:800;white-space:nowrap}#nav a{white-space:nowrap}@media(min-width:1100px){.site-header .hd{padding-inline:4%;gap:18px}.site-header #nav{gap:clamp(12px,1.45vw,25px)}.site-header #nav a{font-size:clamp(14px,1.1vw,19px)}}@media(min-width:1000px) and (min-height:620px){body.home .site-header .hd{padding-inline:4%;gap:1.4cqw}body.home .site-header #nav{gap:1.7cqw}body.home .site-header #nav a{font-size:max(11px,1.15cqw)}}';
    document.head.appendChild(style);
  }
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);});
    nav.addEventListener('click',function(e){if(e.target.closest('a,button')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}});
  }

  document.querySelectorAll('[data-open-nobinso]').forEach(function(b){
    b.addEventListener('click',function(){window.location.href='nobinso.html';});
  });
  /* 공통 가격표: 상품 선택과 예상견적서에 동일한 데이터를 표시합니다. */
  var items=window.GREENHUE_ESTIMATE_ITEMS||[];
  var fmt=function(n){return n.toLocaleString('ko-KR')+'원';};
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  function row(it){
    return '<label class="est-row"><input type="'+(it.exclusive?'radio':'checkbox')+'" name="'+esc(it.exclusive||it.id)+'" data-id="'+esc(it.id)+'"><span class="nm">'+esc(it.name)+(it.note?'<small style="display:block;font-size:.82rem;color:#6b5843;font-weight:400">'+esc(it.note)+'</small>':'')+'</span><span class="pr">'+fmt(it.price)+'</span></label>';
  }
  function chosen(box){return Array.from(box.querySelectorAll('input[data-id]:checked')).map(function(c){return c.dataset.id;});}
  function sum(box){var keys=chosen(box);return items.reduce(function(s,it){return s+(keys.indexOf(it.id)!==-1?it.price:0);},0);}
  function groups(){var out=[];items.forEach(function(it){var g=out.find(function(x){return x.name===it.group;});if(!g){g={name:it.group,rows:[]};out.push(g);}g.rows.push(it);});return out;}
  function clearBtn(g){return g.rows.some(function(it){return it.exclusive;})?'<button type="button" class="btn2 no-print" style="padding:6px 12px;min-height:36px;margin-top:8px" data-clear-group="urn">선택 해제</button>':'';}
  function clearListener(box,calc){box.addEventListener('click',function(e){var clear=e.target.closest('[data-clear-group]');if(clear){box.querySelectorAll('input[type=radio]').forEach(function(x){if(x.name===clear.dataset.clearGroup)x.checked=false;});calc();}});}
  var product=document.getElementById('product-list');
  if(product){
    product.innerHTML=groups().map(function(g){return '<article class="product-group"><h2>'+esc(g.name)+'</h2>'+g.rows.map(row).join('')+clearBtn(g)+'</article>';}).join('');
    var link=document.getElementById('product-estimate');
    function productCalc(){
      document.getElementById('product-total').textContent=fmt(sum(product));
      var q=new URLSearchParams();q.set('items',chosen(product).join(','));link.href='estimate.html?'+q.toString();
    }
    product.addEventListener('change',productCalc);clearListener(product,productCalc);productCalc();
  }
  var box=document.getElementById('est-list');
  if(box){
    box.innerHTML=groups().map(function(g){return '<p class="est-group">'+esc(g.name)+'</p>'+g.rows.map(row).join('')+clearBtn(g);}).join('');
    var requested=(new URLSearchParams(window.location.search).get('items')||'').split(',');
    box.querySelectorAll('input[data-id]').forEach(function(x){if(requested.indexOf(x.dataset.id)!==-1)x.checked=true;});
    var total=document.getElementById('est-total');
    function calc(){total.textContent=fmt(sum(box));}
    box.addEventListener('change',calc);clearListener(box,calc);
    document.getElementById('est-reset').addEventListener('click',function(){box.querySelectorAll('input').forEach(function(x){x.checked=false;});calc();});
    var date=document.getElementById('est-date');date.textContent=new Date().toLocaleDateString('ko-KR');
    document.getElementById('est-print').addEventListener('click',function(){date.textContent=new Date().toLocaleDateString('ko-KR');window.print();});
    calc();
  }
})();
