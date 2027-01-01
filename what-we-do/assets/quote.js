
document.getElementById('f').onsubmit=async e=>{e.preventDefault();
const v=id=>document.getElementById(id).value,msg=document.getElementById('msg'),btn=document.getElementById('send');
if(v('hp'))return;btn.disabled=true;msg.textContent='Sending…';
try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
body:JSON.stringify({access_key:'8472dec2-56f2-40dd-b816-d3d3b1a62cd1',subject:'Quote request: '+v('cat'),from_name:'Lord Global website',Name:v('n'),email:v('em'),Phone:v('p'),Category:v('cat'),Quantity:v('qty'),'Make and model':v('mk')||'Open to options',Condition:v('con'),'Maximum age':v('yr'),Fuel:v('fuel'),Needed:v('when'),'Total budget (GBP)':v('bud'),'Budget covers shipping and import charges':v('inc'),Notes:v('m')})});
const d=await r.json();if(!r.ok||String(d.success)!=='true')throw 0;
e.target.reset();document.getElementById('cat').dispatchEvent(new Event('change'));msg.textContent='Thank you. Your enquiry has been sent.'}
catch(x){msg.textContent='Sorry, that did not send. Please email exports@lordglobal.co.uk instead.'}
btn.disabled=false};
