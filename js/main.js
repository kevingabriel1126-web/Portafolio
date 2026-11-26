document.querySelectorAll('.proj button').forEach(function(b){
  b.addEventListener('click',function(){
    var p=b.parentElement, o=p.classList.toggle('open');
    b.setAttribute('aria-expanded',o);
  });
});
document.getElementById('copiar').addEventListener('click',function(e){
  var t=document.getElementById('toast'), m=e.currentTarget.dataset.mail;
  function ok(){t.textContent='Correo copiado: '+m}
  function fail(){t.textContent='Mi correo: '+m}
  try{navigator.clipboard.writeText(m).then(ok,fail)}catch(err){fail()}
});
