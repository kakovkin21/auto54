(function(){
 const $=s=>document.querySelector(s),status=$('#oemConnection'),results=$('#oemResults'),q=$('#oemQuery'),decode=$('#oemDecode'),search=$('#oemSearch');
 let generation=0,available=false;
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function setAvailable(value){available=value;decode.disabled=!value;search.disabled=!value}
 setAvailable(false);
 // GitHub Pages remains offline: no API key or private identifier is sent there.
 if(!['127.0.0.1','localhost'].includes(location.hostname)){status.textContent='Live OEM lookup requires the separately configured local backend. This public demo does not have a provider key.';return}
 fetch('/api/oem/status',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{setAvailable(Boolean(data?.configured));status.textContent=available?'Provider configured. Your identifier is sent only when you request a lookup.':'Provider not configured. Follow the setup guide.'}).catch(()=>{status.textContent='Local OEM backend unavailable.'});
 async function run(kind){
  if(!available)return;
  const id=$('#vin').value.trim(),query=q.value.trim();
  if(!/^[A-HJ-NPR-Z0-9]{17}$/i.test(id)&&!/^\w{3,8}-\d{5,8}$/.test(id)){results.textContent='Enter a complete VIN or hyphenated FRAME in the Parts finder.';return}
  if(kind==='search'&&!query){results.textContent='Enter a part name or OEM reference.';return}
  const token=++generation;decode.disabled=true;search.disabled=true;results.textContent='Contacting the configured OEM catalogue…';
  try{
   const r=await fetch('/api/oem/'+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({identifier:id,query})});
   const d=await r.json();if(token!==generation)return;if(!r.ok)throw new Error(d.error||'OEM service unavailable');
   const v=d.vehicle||{};const summary=[v.make,v.model,v.engine,v.productionDate,v.region].filter(Boolean).map(esc).join(' · ');
   results.innerHTML='<h3>Provider response: SoloCatalog</h3><p>'+(summary||'No recognizable vehicle fields returned.')+'</p>'+
    (kind==='search'?(d.parts?.length?'<div class="oem-list">'+d.parts.map(p=>'<article><strong>'+esc(p.oem)+'</strong><span>'+esc(p.name)+'</span><small>'+ (p.status==='vin-confirmed'?'Provider reports VIN-confirmed fitment':'Catalogue candidate — verify fitment')+(p.quantity?' · Qty '+esc(p.quantity):'')+(p.callout?' · Callout '+esc(p.callout):'')+'</small><button class="demo-button" type="button" data-copy="'+esc(p.oem)+'">Copy OEM</button></article>').join('')+'</div>':'<p>No recognizable part rows. Check spelling, source coverage or provider response format. No part numbers were inferred.</p>'):'')+
    (d.remaining!==null&&d.remaining!==undefined?'<p class="catalog-note">Provider requests/searches remaining: '+esc(d.remaining)+'</p>':'');
   results.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch{b.textContent=b.dataset.copy}});
  }catch(e){if(token===generation)results.textContent=e.message}
  finally{if(token===generation)setAvailable(true)}
 }
 decode.onclick=()=>run('decode');search.onclick=()=>run('search');
 $('#vin').addEventListener('input',()=>{generation++;results.textContent='';setAvailable(available)});
})();
