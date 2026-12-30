(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  // 모든 페이지의 공통 상단 메뉴.
  if(nav){
    var path=location.pathname.split('/').pop()||'index.html';
    if(['columbarium.html','sea.html','forest.html'].indexOf(path)!==-1)path='destination.html';
    var itemsNav=[['estimate.html','셀프견적서'],['products.html','상조품목'],['destination.html','2차장지'],['nobinso.html','무빈소신청'],['relocation.html','개장·이장절차']];
    nav.replaceChildren();
    itemsNav.forEach(function(item){
      var a=document.createElement('a');a.href=item[0];a.textContent=item[1];
      if(item[0]==='estimate.html'&&path!=='estimate.html'){a.target='_blank';a.rel='noopener';}
      if(item[0]===path)a.setAttribute('aria-current','page');
      nav.appendChild(a);
    });
    var badge=nav.parentElement.querySelector('.gh-header-call');
    if(!badge){badge=document.createElement('a');badge.className='gh-header-call';badge.href='tel:15518741';badge.setAttribute('aria-label','24시간 전화상담 1551-8741');badge.innerHTML='<span>24시간 전화상담</span><strong>1551-8741</strong>';nav.parentElement.appendChild(badge);}
    var style=document.createElement('style');
    style.textContent="\n/* Always-visible telephone button, desktop and mobile. */\n.hd .brand{order:0;flex:0 1 auto}.hd #nav{order:1}.hd .menu-btn{order:3;flex:none}.hd>.gh-header-call{order:2;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;gap:1px;background:#e7b95e;border:1px solid #bf913b;border-radius:9px;color:#43260c;text-decoration:none;font-weight:800;line-height:1.15;text-align:center;padding:7px 13px;white-space:nowrap;min-width:140px}.hd>.gh-header-call span{font-size:clamp(12px,1.15vw,17px)}.hd>.gh-header-call strong{font-size:clamp(20px,2vw,30px);letter-spacing:-.035em;font-weight:900}.hd>.gh-header-call:hover{background:#f1c96f}.hd>.gh-header-call:focus-visible{outline:3px solid #765118;outline-offset:2px}.hd #nav a{white-space:nowrap}\n@media(min-width:1100px){.site-header .hd{padding-inline:3%;gap:12px}.site-header #nav{gap:clamp(10px,1.4vw,25px)}.site-header #nav a{font-size:clamp(14px,1.1vw,19px)}}\n@media(min-width:1000px) and (min-height:620px){body.home .site-header .hd{padding-inline:3%;gap:1.1cqw}body.home .site-header #nav{gap:1.5cqw}body.home .site-header #nav a{font-size:max(11px,1.15cqw)}body.home .hd>.gh-header-call{padding:4px 12px;min-width:12cqw}body.home .hd>.gh-header-call span{font-size:max(10px,1.12cqw)}body.home .hd>.gh-header-call strong{font-size:max(17px,1.85cqw)}}\n@media(max-width:1099px){.hd>.gh-header-call{padding:5px 9px;min-width:120px}.hd>.gh-header-call span{font-size:11px}.hd>.gh-header-call strong{font-size:19px}}\n@media(max-width:480px){.hd{gap:6px!important;padding-inline:9px!important}.hd .brand img{width:108px!important;height:auto!important;max-width:100%}.hd .brand{font-size:17px}.hd>.gh-header-call{min-width:108px;padding:5px 6px;margin-left:auto}.hd>.gh-header-call span{font-size:10px}.hd>.gh-header-call strong{font-size:17px}.hd .menu-btn{width:38px;min-width:38px;padding:3px;font-size:12px}}\n";
    style.textContent += "\n.hd>.gh-header-call{background:#18354e;border-color:#18354e;color:#fff1ce;border-radius:10px}\n.hd>.gh-header-call span{color:#fff8ed}\n.hd>.gh-header-call:hover{background:#254962}\n@media(min-width:1000px) and (min-height:620px){body.home .site-header .hd{height:6.75cqw;padding-inline:2.5cqw;gap:1.3cqw}body.home .hd .brand img{height:auto;width:14.1cqw}body.home .site-header #nav{flex:1;justify-content:space-evenly;gap:.9cqw}body.home .site-header #nav a{font-size:1.55cqw;font-weight:700}body.home .hd>.gh-header-call{width:18.9cqw;padding:.55cqw .7cqw;min-height:4.65cqw}body.home .hd>.gh-header-call span{font-size:1.25cqw}body.home .hd>.gh-header-call strong{font-size:1.94cqw}.home .cards{top:29cqw}.home .card{height:18.4cqw}}\n@media(min-width:1100px){body:not(.home) .hd{max-width:1600px;padding-inline:2.5%;gap:16px}body:not(.home) .hd #nav{flex:1;justify-content:space-evenly;gap:12px}body:not(.home) .hd #nav a{font-size:clamp(14px,1.25vw,20px);font-weight:700}body:not(.home) .hd>.gh-header-call{min-width:clamp(180px,17vw,270px)}}\n@media(max-width:1099px){body:not(.home) .hd{position:relative;padding-inline:15px;gap:12px}body:not(.home) .hd .menu-btn{display:grid;place-items:center}body:not(.home) .hd #nav{display:none;position:absolute;top:100%;left:0;right:0;z-index:30;background:#fffaf0;padding:10px 20px;flex-direction:column;align-items:stretch;gap:0}body:not(.home) .hd #nav.open{display:flex}body:not(.home) .hd #nav a{padding:10px 4px;border-bottom:1px solid #e4d7bc}body:not(.home) .hd>.gh-header-call{margin-left:auto}}\n";
    var headerRow=nav.parentElement,headerShell=headerRow.closest('header');
    if(headerShell){
      headerShell.classList.add('gh-header-shell');
      headerRow.classList.add('gh-header-row');
      var brand=headerRow.querySelector('.brand');
      if(brand&&!brand.querySelector('img')){
        var logo=document.createElement('img');logo.src='assets/logo-greenhue.png';logo.alt='그린휴상조 GREEN HUE';logo.width=320;logo.height=103;brand.replaceChildren(logo);
      }
      style.textContent += "\n/* 그린휴 공통 헤더: 메인 화면의 가로 폭 기준을 모든 페이지에 적용 */\n.gh-header-shell{--gh-width:min(100vw,182.648dvh);background:#fbf6eb!important;border-bottom:1px solid #dbcaac!important;position:relative!important;z-index:20!important;flex:none}\n.gh-header-shell .gh-header-row{display:flex!important;align-items:center!important;justify-content:space-between!important;box-sizing:border-box!important;margin:0 auto!important;width:100%;padding:0 16px!important;gap:10px!important;height:60px!important;min-height:0!important;position:relative!important}\n.gh-header-row .brand{display:flex!important;align-items:center!important;flex:0 0 auto!important;order:0!important;text-decoration:none!important}\n.gh-header-row .brand img{display:block!important;width:auto!important;height:44px!important;max-width:none!important}\n.gh-header-row>.gh-header-call{flex:none!important;order:2!important;background:#18354e!important;border-color:#18354e!important;border-radius:10px!important;display:flex!important;justify-content:center!important;align-items:center!important;flex-direction:column!important;gap:1px!important;white-space:nowrap!important;text-align:center;color:#fff1ce!important;padding:5px 9px!important;width:auto!important;min-width:120px!important;min-height:0!important;height:auto!important;line-height:1.15!important;margin-left:auto!important;text-decoration:none!important}\n.gh-header-row>.gh-header-call span{color:#fff8ed!important;font-size:11px!important;font-weight:800!important}\n.gh-header-row>.gh-header-call strong{color:#fff1ce!important;font-size:19px!important;font-weight:900!important;letter-spacing:-.035em}\n.gh-header-row>.gh-header-call:hover{background:#254962!important}\n.gh-header-row .menu-btn{display:grid!important;place-items:center!important;order:3!important;flex:none!important;width:40px!important;height:40px!important;min-width:40px!important;padding:4px!important;border:1px solid #d9c59d!important;border-radius:8px!important;background:transparent!important;color:#3e2c1c!important;font-size:12px!important;font-weight:700!important;cursor:pointer}\n.gh-header-row .menu-btn svg{width:23px!important;height:23px!important}\n.gh-header-row #nav{order:1!important;display:none!important;position:absolute!important;top:100%!important;left:0!important;right:0!important;padding:6px 16px 12px!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;background:#fffaf0!important;border-bottom:1px solid #e4d7bc!important;box-shadow:0 12px 20px rgba(80,50,10,.15)!important;z-index:30}\n.gh-header-row #nav.open{display:flex!important}\n.gh-header-row #nav a{display:block;text-decoration:none!important;color:#3e2c1c!important;font-weight:700!important;font-size:17px!important;line-height:1.2!important;padding:12px 4px!important;white-space:nowrap!important;border-bottom:1px solid #e4d7bc!important;text-align:left!important}\n.gh-header-row #nav a[aria-current=\"page\"]{color:#765118!important}\n@media(max-width:480px){\n .gh-header-shell .gh-header-row{height:52px!important;padding:0 9px!important;gap:6px!important}\n .gh-header-row .brand img{width:108px!important;height:auto!important}\n .gh-header-row>.gh-header-call{min-width:108px!important;padding:5px 6px!important}\n .gh-header-row>.gh-header-call span{font-size:10px!important}\n .gh-header-row>.gh-header-call strong{font-size:17px!important}\n .gh-header-row .menu-btn{width:38px!important;height:38px!important;min-width:38px!important}\n}\n@media(min-width:1000px) and (min-height:620px){\n .gh-header-shell .gh-header-row{max-width:var(--gh-width)!important;width:100%!important;height:calc(var(--gh-width)*.0675)!important;padding:0 calc(var(--gh-width)*.025)!important;gap:calc(var(--gh-width)*.013)!important}\n .gh-header-row .brand img{width:calc(var(--gh-width)*.141)!important;height:auto!important}\n .gh-header-row #nav,.gh-header-row #nav.open{display:flex!important;flex:1 1 auto!important;min-width:0!important;position:static!important;flex-direction:row!important;align-items:center!important;justify-content:space-evenly!important;gap:calc(var(--gh-width)*.009)!important;background:none!important;border:0!important;padding:0!important;box-shadow:none!important}\n .gh-header-row #nav a{display:block;position:relative;font-size:calc(var(--gh-width)*.0155)!important;font-weight:700!important;line-height:1.2!important;padding:calc(var(--gh-width)*.004) 0!important;border:0!important;text-align:center!important;color:#3e2c1c!important}\n .gh-header-row #nav a:after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:2px;background:#ae8740;transform:scaleX(0);transition:transform .2s}\n .gh-header-row #nav a:hover:after,.gh-header-row #nav a[aria-current=\"page\"]:after{transform:scaleX(1)}\n .gh-header-row>.gh-header-call{width:calc(var(--gh-width)*.189)!important;min-width:0!important;min-height:calc(var(--gh-width)*.0465)!important;padding:calc(var(--gh-width)*.0055) calc(var(--gh-width)*.007)!important;margin-left:0!important}\n .gh-header-row>.gh-header-call span{font-size:calc(var(--gh-width)*.0125)!important}\n .gh-header-row>.gh-header-call strong{font-size:calc(var(--gh-width)*.0194)!important}\n .gh-header-row .menu-btn{display:none!important}\n}\n";
    }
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
