(function(){
var f=document.getElementById('estimate-form'); if(!f) return;
var q=new URLSearchParams(location.search);
function setSel(id,v){var s=document.getElementById(id); if(!s||!v) return; for(var i=0;i<s.options.length;i++){if(s.options[i].value===v||s.options[i].text===v){s.selectedIndex=i;break;}}}
setSel('town',q.get('town')); setSel('service',q.get('service'));
document.getElementById('source_page').value=document.referrer||'direct';
var msg=document.getElementById('form-msg');
f.addEventListener('submit',function(e){
  e.preventDefault();
  if(!f.checkValidity()){f.reportValidity();return;}
  if(f.action.indexOf('YOUR_FORM_ID')>-1){msg.className='err';msg.textContent='This form is not connected yet (preview only). Nothing was sent.';return;}
  var b=f.querySelector('button[type=submit]'); b.disabled=true; msg.className='';msg.textContent='Sending...';
  fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}}).then(function(r){
    if(r.ok){f.reset();msg.className='ok';msg.textContent='Thank you. Your request was sent. Watch your email for a confirmation from us (check spam too).';}
    else{throw new Error('bad');}
  }).catch(function(){b.disabled=false;msg.className='err';msg.textContent='Sorry, that did not go through. Please try again in a little while.';});
});
})();