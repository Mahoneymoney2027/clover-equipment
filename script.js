(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});}
  var y=document.getElementById('yr'); if(y){y.textContent=new Date().getFullYear();}
  var f=document.getElementById('spec');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(id){var el=document.getElementById(id);return el?el.value.trim():'';};
    var subject='Custom Build Spec Request - '+v('s-type')+(v('s-name')?' - '+v('s-name'):'');
    var body=['Name: '+v('s-name'),'Company: '+v('s-company'),'Email: '+v('s-email'),'Phone: '+v('s-phone'),'Build Type: '+v('s-type'),'Delivery Location: '+v('s-loc'),'','Specs & Details:',v('s-details')].join('\n');
    window.location.href='mailto:johnathan@littlearrowenterprisesllc.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });}
})();
