
document.getElementById('cf').onsubmit=ev=>{ev.preventDefault();
const g=i=>document.getElementById(i).value,out=document.getElementById('out');
const ty=g('ty'),fu=g('fu'),or=g('or'),cc=+g('cc'),fr=new Date(g('fr')),ar=new Date(g('ar'));
const plus=y=>{const d=new Date(fr);d.setFullYear(d.getFullYear()+y);return d};
const lim=ty==='car'?5:12;let res='Potentially eligible',why='Within the general age and steering rules. A permit and checks still apply.';
if(ar<fr){out.textContent='The arrival date is before the registration date.';return}
if(ty==='oth'){res='Requires manual verification';why='We have not confirmed the rules or rates for this type.'}
else if(ar>plus(lim)){res='Not eligible under the general age rule';why='Over '+lim+' years old on arrival. Limited exceptions may exist.'}
else if(g('st')==='l'){res='Requires manual verification';why='Left-hand drive is normally refused.'}
else if(ty==='com'&&ar>plus(10)){res='Requires manual verification';why='Sources disagree whether the commercial limit is 10 or 12 years.'}
else if(ar>plus(lim)-15778800000)why+=' Warning: within 6 months of the age limit.';
let h='<h3>'+res+'</h3><p>'+why+'</p>';
if(ty==='oth'||res.startsWith('Not')){out.innerHTML=h+'<p>Please request a manual quote below.</p>';return}
let duty=null;
if(or==='3')duty=ty==='car'?.1:fu==='e'?null:cc>2500?.22:.1;
if(or==='eu'){if(ty==='com')duty=0;else if(fu!=='e')duty=cc>(fu==='p'?2000:2500)?.1:0}
if(duty===null||(fu!=='e'&&!cc)){out.innerHTML=h+'<p>We cannot confirm the rates for this combination, so no figure is shown. Please request a manual quote.</p>';return}
const old=ar>plus(8),eu=or==='eu';
const fif=ty==='com'?(eu?(old?.31:.16):(old?.21:.06)):fu==='e'?.05:cc>3000?.12:cc>2000?.08:.03;
const vat=ty==='com'?.16:fu==='e'?.05:.2;
const v=+g('cv')||g('gb')*g('rt');
const rows=[['Customs duty',v*duty],['Price Stability Fund',v*fif],['Wharf charge (sea arrival)',v*.044],['Security Forces Contribution',v*.025],['Stamp charge (bandrol)',v*.003+50]];
const tax=vat*(v+rows.reduce((a,r)=>a+r[1],0));
rows.push(['VAT at '+vat*100+'%',tax],['Withholding tax',v*.04]);
const total=rows.reduce((a,r)=>a+r[1],0),f=n=>Math.round(n).toLocaleString('en-GB')+' TL';
out.innerHTML=h+'<p>Taxable value used: '+f(v)+'</p><ul>'+rows.map(r=>'<li>'+r[0]+': '+f(r[1])+'</li>').join('')+'</ul><p><strong>Subtotal of the charges listed: '+f(total)+'</strong> (about £'+Math.round(total/g('rt')).toLocaleString('en-GB')+')</p><p><strong>This is not the full bill.</strong> A 15% special fund shown by the broker is left out because we could not confirm when or how it applies. Registration, road tax, port handling and broker fees are also excluded.</p>'};
