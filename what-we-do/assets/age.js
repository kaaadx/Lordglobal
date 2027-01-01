
(()=>{const cat=document.getElementById('cat'),age=document.getElementById('yr');
const five=['Cars and SUVs','Electric and hybrid vehicles','Motorcycles'],twelve=['Vans and pickups','Lorries and HGVs'];
function fill(){const c=cat.value,max=five.includes(c)?5:twelve.includes(c)?12:0;
const o=!c?['Choose a category first']:c.startsWith('Tools')?['Not applicable']:['New only'].concat(Array.from({length:max||15},(_,i)=>'Up to '+(i+1)+(i?' years':' year')),max?[]:['Any age']);
age.innerHTML=o.map(t=>'<option>'+t+'</option>').join('');if(max)age.selectedIndex=max;
document.querySelector('#agenote small').textContent=max?'General Northern Cyprus import limit: '+max+' years from first registration to arrival. We confirm it for your vehicle before buying.':c?'We have not confirmed an import age limit for this category. We will check before buying.':''}
cat.addEventListener('change',fill);fill()})();
