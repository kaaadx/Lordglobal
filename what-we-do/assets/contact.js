
document.getElementById('kf').onsubmit=async e=>{e.preventDefault();
const f=e.target,msg=f.querySelector('[role=status]'),btn=f.querySelector('button'),d=Object.fromEntries(new FormData(f));
if(d.trap)return;delete d.trap;btn.disabled=true;msg.textContent='Sending…';
try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
body:JSON.stringify({...d,access_key:'8472dec2-56f2-40dd-b816-d3d3b1a62cd1',subject:'Website message',from_name:'Lord Global website'})});
if(!(await r.json()).success)throw 0;f.reset();msg.textContent='Thank you. Your message has been sent.'}
catch(x){msg.textContent='Sorry, that did not send. Please email exports@lordglobal.co.uk instead.'}
btn.disabled=false};
