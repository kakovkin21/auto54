(function(){
 const $=s=>document.querySelector(s),esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const {brands,source}=JapaneseDirectory,make=$('#jdmMake'),query=$('#jdmQuery'),out=$('#jdmDirectoryResults');
 make.innerHTML='<option value="">All makes</option>'+brands.map(b=>'<option>'+esc(b.make)+'</option>').join('');
 const total=brands.reduce((n,b)=>n+b.models.length,0);
 $('#jdmDirectoryCount').textContent=brands.length+' makes · '+total+' model/nameplate entries';
 function render(){
  const q=query.value.trim().toLowerCase(),selected=make.value;
  const results=brands.filter(b=>!selected||b.make===selected).map(b=>({...b,models:b.models.filter(m=>(b.make+' '+m).toLowerCase().includes(q))})).filter(b=>b.models.length);
  out.innerHTML=results.length?results.map(b=>'<details class="directory-brand" '+((selected||q)?'open':'')+'><summary><strong>'+esc(b.make)+'</strong><span>'+b.models.length+' models</span></summary><p><a href="'+esc(b.url)+'" target="_blank" rel="noopener noreferrer">Manufacturer website ↗</a></p><div class="directory-models">'+b.models.map(m=>'<a href="https://www.google.com/search?q='+encodeURIComponent(b.make+' '+m+' OEM parts catalogue')+'" target="_blank" rel="noopener noreferrer">'+esc(m)+' ↗</a>').join('')+'</div></details>').join(''):'<p>No model nameplates match. Enter a full identifier in the parts finder if your vehicle is not listed.</p>';
 }
 make.onchange=render;query.oninput=render;render();
 const swap=$('#swapSelect'),swapOut=$('#swapResults');
 swap.innerHTML=SwapPlans.map(p=>'<option value="'+p.id+'">'+esc(p.recipient+' ← '+p.engine)+'</option>').join('');
 function show(){
  const p=SwapPlans.find(x=>x.id===swap.value)||SwapPlans[0];
  swapOut.innerHTML='<div class="swap-heading"><h3>'+esc(p.recipient)+' ← '+esc(p.engine)+'</h3><span>Research scenario · not an approved conversion</span></div><p>Documented engine donor examples: <strong>'+esc(p.donors.join(' / '))+'</strong></p><p>'+p.sources.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>').join(' · ')+'</p><div class="swap-table"><table><thead><tr><th>System / part</th><th>Candidate source</th><th>Status</th><th>What must be verified</th></tr></thead><tbody>'+p.parts.map(([part,donor,status,check])=>'<tr><td>'+esc(part)+'</td><td>'+esc(donor)+'</td><td><span class="swap-status">'+esc(status)+'</span></td><td>'+esc(check)+'</td></tr>').join('')+'</tbody></table></div>';
 }
 swap.onchange=show;show();
})();
