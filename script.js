(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});}
  var y=document.getElementById('yr'); if(y){y.textContent=new Date().getFullYear();}

  // Build explorer tabs
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  function activate(tab,focus){
    tabs.forEach(function(tb){
      var on=tb===tab;
      tb.setAttribute('aria-selected',on?'true':'false');
      tb.tabIndex=on?0:-1;
      var p=document.getElementById(tb.getAttribute('aria-controls'));
      if(p){ if(on){p.removeAttribute('hidden');} else {p.setAttribute('hidden','');} }
    });
    if(focus) tab.focus();
  }
  tabs.forEach(function(tb,i){
    tb.addEventListener('click',function(){activate(tb);});
    tb.addEventListener('keydown',function(e){
      var k=e.key,j=-1;
      if(k==='ArrowDown'||k==='ArrowRight') j=(i+1)%tabs.length;
      else if(k==='ArrowUp'||k==='ArrowLeft') j=(i-1+tabs.length)%tabs.length;
      else if(k==='Home') j=0; else if(k==='End') j=tabs.length-1;
      if(j>=0){e.preventDefault();activate(tabs[j],true);}
    });
  });
  function openKey(key){
    var tb=document.getElementById('tab-'+key);
    if(tb) activate(tb);
  }
  // open panel from hash (#panel-xxx) and footer links
  function fromHash(){
    var h=location.hash||'';
    var m=h.match(/^#(?:panel-|tab-)(\w+)/);
    if(m){openKey(m[1]);}
  }
  fromHash();
  window.addEventListener('hashchange',fromHash);
  [].slice.call(document.querySelectorAll('[data-open]')).forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      openKey(a.getAttribute('data-open'));
      var b=document.getElementById('builds'); if(b) b.scrollIntoView({behavior:'smooth'});
    });
  });

  // "Request Spec for This Build" preselects build type
  var typeSel=document.getElementById('s-type');
  [].slice.call(document.querySelectorAll('[data-select]')).forEach(function(a){
    a.addEventListener('click',function(){
      var v=a.getAttribute('data-select');
      if(typeSel){ for(var i=0;i<typeSel.options.length;i++){ if(typeSel.options[i].text===v){typeSel.selectedIndex=i;break;} } }
    });
  });

  // spec form -> mailto
  var f=document.getElementById('spec');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(id){var el=document.getElementById(id);return el?el.value.trim():'';};
    var sizeEl=f.querySelector('input[name="size"]:checked');
    var mods=[].slice.call(f.querySelectorAll('input[name="mod"]:checked')).map(function(c){return c.value;});
    var subject='Custom Build Spec Request - '+v('s-type')+(v('s-name')?' - '+v('s-name'):'');
    var body=['Name: '+v('s-name'),'Company: '+v('s-company'),'Email: '+v('s-email'),'Phone: '+v('s-phone'),
      'Build Type: '+v('s-type'),'Container Size: '+(sizeEl?sizeEl.value:'Not specified'),'Delivery Location: '+v('s-loc'),
      'Required Modifications: '+(mods.length?mods.join(', '):'None selected'),'','Notes:',v('s-details')].join('\n');
    window.location.href='mailto:johnathan@littlearrowenterprisesllc.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });}
})();
