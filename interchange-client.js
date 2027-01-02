(function(){
 const $=s=>document.querySelector(s),button=$('#compareOem'),output=$('#comparisonOutput'),status=$('#comparisonStatus'),recipient=$('#compareRecipient'),donor=$('#compareDonor'),query=$('#comparePart');
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 button.disabled=true;
 if(!['127.0.0.1','localhost'].includes(location.hostname)){status.textContent='Live comparison is available in the configured local OEM backend; public demo has no provider key.';return}
 let available=false,serial=0;
 fetch('/api/oem/status',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{available=Boolean(d?.configured);button.disabled=!available;status.textContent=available?'Compare two vehicles using two provider lookups. Quota applies.':'OEM provider not configured.'}).catch(()=>{status.textContent='Local OEM service unavailable.'});
 const valid=v=>/^[A-HJ-NPR-Z0-9]{17}$|^[A-Z0-9]{3,8}-\d{5,8}$/i.test(v.trim());
 async function lookup(identifier,query){
  const r=await fetch('/api/oem/search',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({identifier,query})});
  const d=await r.json();if(!r.ok)throw new Error(d.error||'OEM lookup failed');return d;
 }
 const list=parts=>parts.length?'<div class="oem-list">'+parts.map(p=>'<article><strong>'+esc(p.oem)+'</strong><span>'+esc(p.name)+'</span><small>'+esc(p.status==='vin-confirmed'?'Provider VIN-confirmed':'Candidate')+'</small></article>').join('')+'</div>':'<p>No returned parts in this group.</p>';
 function vehicle(d){return [d.vehicle?.make,d.vehicle?.model,d.vehicle?.engine,d.vehicle?.productionDate].filter(Boolean).map(esc).join(' · ')||'Vehicle identity fields unavailable'}
 button.onclick=async()=>{
  if(!available)return;
  const r=recipient.value.trim(),d=donor.value.trim(),q=query.value.trim();
  if(!valid(r)||!valid(d)||!q||q.length>80||r.toUpperCase()===d.toUpperCase()){output.textContent='Enter two different full VIN/FRAME identifiers and a part query (up to 80 characters).';return}
  const token=++serial;button.disabled=true;output.textContent='Requesting recipient OEM results…';
  try{
   const a=await lookup(r,q);if(token!==serial)return;output.textContent='Requesting donor OEM results…';const b=await lookup(d,q);if(token!==serial)return;
   const result=InterchangeCompare.compare(a,b);
   output.innerHTML='<p><strong>Recipient:</strong> '+vehicle(a)+'</p><p><strong>Donor:</strong> '+vehicle(b)+'</p><h3>Identical reference candidates ('+result.matches.length+')</h3>'+
    (result.matches.length?'<div class="oem-list">'+result.matches.map(m=>'<article><strong>'+esc(m.oem)+'</strong><span>Recipient: '+esc(m.recipient.name)+'</span><span>Donor: '+esc(m.donor.name)+'</span><small>Same reference text only — verify manufacturer, supersession, dimensions and applicability.</small></article>').join('')+'</div>':'<p>No identical numbers in the returned rows. This does not prove incompatibility.</p>')+
    '<details><summary>Recipient-only results ('+result.recipientOnly.length+')</summary>'+list(result.recipientOnly)+'</details><details><summary>Donor-only results ('+result.donorOnly.length+')</summary>'+list(result.donorOnly)+'</details>';
  }catch(e){if(token===serial)output.textContent='Comparison incomplete: '+e.message+'. No fitment conclusion was made.'}
  finally{if(token===serial)button.disabled=!available}
 };
 [recipient,donor,query].forEach(el=>el.addEventListener('input',()=>{serial++;output.textContent='';button.disabled=!available}));
})();
