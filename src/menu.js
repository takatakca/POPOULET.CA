(function(){
 var q=document.getElementById('q'),chips=[].slice.call(document.querySelectorAll('.chip')),
  secs=[].slice.call(document.querySelectorAll('section[data-cat]')),cat='',count=document.getElementById('count');
 function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
 function apply(){
  var t=norm(q.value.trim()),n=0;
  secs.forEach(function(s){
   var any=false;
   [].forEach.call(s.querySelectorAll('.item-card'),function(c){
    var ok=(!cat||s.dataset.cat===cat)&&(!t||norm(c.textContent).indexOf(t)>-1);
    c.hidden=!ok;if(ok){any=true;n++}
   });
   s.hidden=!any;
  });
  count.textContent=n+' produit'+(n>1?'s':'');
 }
 q.addEventListener('input',apply);
 chips.forEach(function(b){b.addEventListener('click',function(){
  cat=b.getAttribute('aria-pressed')==='true'?'':b.dataset.cat;
  chips.forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.cat===cat&&cat!==''))});
  apply();
 })});
 apply();
})();
