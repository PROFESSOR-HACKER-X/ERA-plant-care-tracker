let plants=JSON.parse(localStorage.getItem('eraPlants')||'[]');
document.getElementById('last').value=new Date().toISOString().slice(0,10);
function save(){localStorage.setItem('eraPlants',JSON.stringify(plants));render()}
function status(p){const days=Math.floor((Date.now()-new Date(p.last))/86400000);const left=p.every-days;
return left<0?'Overdue by '+(-left)+' day(s)':left===0?'Water today':'Water in '+left+' day(s)'}
function render(){document.getElementById('total').textContent=plants.length;
document.getElementById('due').textContent=plants.filter(p=>status(p)!=='Water in '&&!status(p).startsWith('Water in')).length;
document.getElementById('list').innerHTML=plants.length?plants.map((p,i)=>'<div class="item"><b class="big">'+p.name+'</b><br>'+status(p)+' · every '+p.every+' day(s)<br>Sunlight: '+p.sun+(p.notes?'<br>Notes: '+p.notes:'')+'<div class="row" style="margin-top:10px"><button data-w="'+i+'">Mark Watered</button><button class="btn2" data-d="'+i+'">Remove</button></div></div>').join(''):'<p class="muted">No plants yet. Add your first plant above.</p>';
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{plants[+b.dataset.w].last=new Date().toISOString().slice(0,10);save()});
document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{plants.splice(+b.dataset.d,1);save()})}
document.getElementById('add').onclick=()=>{const name=document.getElementById('name').value.trim();if(!name)return;
plants.push({name,every:Math.max(1,+document.getElementById('every').value||3),last:document.getElementById('last').value,sun:document.getElementById('sun').value,notes:document.getElementById('notes').value.trim()});
document.getElementById('name').value='';document.getElementById('notes').value='';save()};
document.getElementById('sample').onclick=()=>{plants=[{name:'Money Plant',every:3,last:new Date().toISOString().slice(0,10),sun:'Bright indirect',notes:'New leaves growing'},{name:'Aloe Vera',every:10,last:new Date(Date.now()-9*86400000).toISOString().slice(0,10),sun:'Full sun',notes:'Healthy'}];save()};render();
