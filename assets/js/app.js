(function(){
  var H=document.documentElement;
  function get(k,d){var v=localStorage.getItem(k);return v===null?d:v}
  function apply(){
    ['mnc','gl','zh'].forEach(function(t){H.classList.toggle('no-'+t,get('adv-'+t,'1')==='0');
      var b=document.querySelector('.tools [data-t='+t+']'); if(b) b.classList.toggle('off',get('adv-'+t,'1')==='0');});
    H.dataset.fs=get('adv-fs','2');
  }
  function renderMnc(root){
    (root||document).querySelectorAll('.mnc[data-lat]').forEach(function(e){
      if(!e.dataset.done){e.textContent=Manchu.toManchu(e.dataset.lat.replace(/[?!]/g,'').replace(/[“”"]/g,''));e.dataset.done=1;}
    });
  }
  window.ADV={renderMnc:renderMnc};
  document.addEventListener('click',function(ev){
    var b=ev.target.closest('.tools button'); if(!b) return;
    var t=b.dataset.t,a=b.dataset.act;
    if(t){localStorage.setItem('adv-'+t,get('adv-'+t,'1')==='1'?'0':'1');}
    if(a==='fs+'||a==='fs-'){var f=+get('adv-fs','2')+(a==='fs+'?1:-1);f=Math.max(1,Math.min(5,f));localStorage.setItem('adv-fs',''+f);}
    if(a==='top') window.scrollTo({top:0,behavior:'smooth'});
    apply();
  });
  apply(); renderMnc();
})();
