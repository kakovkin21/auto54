(function(){
  'use strict';
  const VI=VehicleIdentification;
  const $=s=>document.querySelector(s);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
  const references=items=>items.map(([label,url])=>link(url,label)).join(' · ');
  const info=(label,val)=>'<div class="research-cell"><span>'+esc(label)+'</span><strong>'+esc(val)+'</strong></div>';
  const form=$('#vinSearch'),output=$('#vinResults'),status=$('#vinStatus'),input=$('#vin');
  let generation=0,controller=null;
  function cancel(){generation++;if(controller){controller.abort();controller=null}}
  function setStatus(message,error=false){status.textContent=message;status.style.color=error?'#c2410c':'#16834b'}
  function sourceLinks(make){const source=VI.makerLinks[String(make).toUpperCase()];return source?'<p class="research-links">'+link(source[1],source[0])+' <small>US catalog; JDM fitment may be unavailable.</small></p>':''}
  function renderFrame(result){
    const ref=result.reference;
    if(result.local){
      // Existing Cedia catalog is opened only for its own family.
      catalog.hidden=false;showFrame(result.frame);
      const lookup={'Engine and cooling':'engine','Brakes and suspension':'brakes','Electrical':'electrical','Body parts':'body','Interior':'body'};
      showParts(lookup[$('#category').value]||'front');
      output.innerHTML='<div class="identified-banner"><b>'+(result.id.replace('-','')==='CS2A3009578'?'Mitsubishi Lancer Cedia':'Mitsubishi Lancer family')+' · '+esc(result.frame)+'</b><span>Catalog family matched · exact grade unverified</span><button type="button" class="demo-button" id="viewIdentifiedCatalog">View parts catalog ↓</button></div>'+sourceLinks('Mitsubishi')+'<p class="research-links">'+link('https://www.mitsubishi-motors.co.jp/support/recall/information/index4.html','Mitsubishi Japan chassis-number guidance')+'</p>';
      $('#viewIdentifiedCatalog').onclick=()=>catalog.scrollIntoView({behavior:'smooth',block:'start'});
      setStatus(result.id.replace('-','')==='CS2A3009578'?'Real chassis example · CS2A family match':'Recognized frame family · exact vehicle unverified');
      return;
    }
    catalog.hidden=true;
    if(!ref){
      output.innerHTML='<div class="research-result"><h3>Unrecognized frame family: '+esc(result.frame)+'</h3><p>Frame format accepted. No verified model association exists in the AUTO54 index. Check the original Japanese registration document or manufacturer.</p><p>'+link('https://github.com/kakovkin21/auto54/issues/3','Suggest this model family (do not share the serial number)')+'</p></div>';
      setStatus('Frame format accepted · family not indexed');return;
    }
    const groupNames=['Engine and cooling','Transmission','Brakes','Suspension and steering','Electrical and lighting','Body and interior'];
    output.innerHTML='<div class="research-result"><h3>'+esc(ref.make+' '+ref.models)+'</h3><p class="catalog-note">Manufacturer references identify a model family, not the exact individual vehicle. Exact grade, gearbox, power, build date and fitment remain unknown.</p><div class="research-grid">'+info('Frame family',result.frame)+info('Engine reference',ref.engine)+info('Identifier scope',result.serial?'Family + serial (serial not decoded)':'Frame family only')+'</div><p class="research-links">'+references(ref.sources)+'</p>'+sourceLinks(ref.make)+'<h4>Parts research by system</h4><div class="research-actions">'+groupNames.map(name=>link(VI.researchURL(result.frame,name),name)).join('')+'</div></div>';
    setStatus('Manufacturer frame-family reference found');
  }
  function renderVin(result){
    catalog.hidden=true;
    const check=result.check===result.expectedCheck?'Matches US check-digit formula':'Does not match US check-digit formula';
    output.innerHTML='<div class="research-result"><h3>17-character VIN · local format check</h3><div class="research-grid">'+info('WMI (positions 1–3)',result.wmi)+info('Descriptor (4–8)',result.descriptor)+info('Check character (9)',result.check+' / expected '+result.expectedCheck)+info('Year code (10)',result.yearCode)+info('Plant code (11)',result.plantCode)+info('Check-digit result',check)+'</div><p class="catalog-note">This check does not establish a valid registration or a particular vehicle. US-market VINs use the check digit; it is not a universal rejection rule for every market. Year codes repeat and manufacturer descriptors vary.</p><div class="research-actions"><label>Model year (optional)<input id="vinModelYear" type="number" min="1980" max="'+(new Date().getFullYear()+2)+'" placeholder="e.g. 2011"></label><button class="primary" type="button" id="decodeOnline">Decode with NHTSA ↗</button></div><p class="catalog-note">Online decoding sends the entered 17-character VIN and optional year to the US NHTSA vPIC service only when you click the button. Coverage is strongest for US-market vehicles; results are not an EPC or fitment guarantee. No serial is sent by parts-search links.</p><div id="onlineVinResult" aria-live="polite"></div><p class="research-links">'+link('https://vpic.nhtsa.dot.gov/decoder/','Open official NHTSA decoder manually')+' · '+link('https://vpic.nhtsa.dot.gov/api/','API documentation')+'</p></div>';
    setStatus('VIN format accepted · optional online decoding available');
    $('#decodeOnline').onclick=async()=>{
      const dest=$('#onlineVinResult');let url;
      try{url=VI.apiURL(result.id,$('#vinModelYear').value)}catch(e){dest.textContent=e.message;return}
      cancel();const token=generation;controller=new AbortController();const current=controller;
      const button=$('#decodeOnline');button.disabled=true;dest.textContent='Requesting NHTSA data…';
      const timeout=setTimeout(()=>current.abort(),12000);
      try{
        const response=await fetch(url,{signal:current.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'});
        if(!response.ok)throw new Error('HTTP '+response.status);
        const data=VI.extract(await response.json());
        if(token!==generation)return;
        dest.innerHTML='<h4>'+ (data.clean&&data.hasIdentity?'NHTSA response · vehicle identity':'NHTSA response · partial or unverified')+'</h4><p class="catalog-note">'+esc(data.error||'No status explanation supplied.')+' (code '+esc(data.code||'unknown')+')</p><div class="research-grid">'+data.display.map(x=>info(x.label,x.value)).join('')+'</div>'+(!data.display.length?'<p>No usable specifications returned.</p>':'')+sourceLinks(data.make)+'<p class="catalog-note">Only fields returned by the source are displayed. No missing values are inferred. Bolt pattern and OEM part numbers are not derived from this response.</p>';
      }catch(e){if(token===generation)dest.innerHTML='<p class="catalog-note">Online lookup could not complete ('+esc(e.name==='AbortError'?'timeout or cancelled':e.message)+'). Use '+link('https://vpic.nhtsa.dot.gov/decoder/','the official decoder')+' manually. No specifications were fabricated.</p>'}
      finally{clearTimeout(timeout);if(token===generation){button.disabled=false;controller=null}}
    };
  }
  form.onclick=()=>{
    cancel();const result=VI.parse(input.value,Object.keys(frameData));input.value=result.id;
    if(result.type==='invalid'){catalog.hidden=true;output.hidden=true;setStatus('Enter a valid VIN or known frame code, or a chassis like CS2A-3009578',true);return}
    output.hidden=false;
    if(result.type==='frame')renderFrame(result);else renderVin(result);
  };
  input.addEventListener('input',()=>{cancel();output.hidden=true;catalog.hidden=true});
  const examples=$('#frameExamples');
  examples.innerHTML=Object.entries(VI.frameReferences).map(([code,ref])=>'<button type="button" class="demo-button frame-example" data-frame-example="'+esc(code)+'">'+esc(code)+' · '+esc(ref.make)+'</button>').join('');
  examples.querySelectorAll('[data-frame-example]').forEach(button=>button.onclick=()=>{input.value=button.dataset.frameExample;form.click()});
  // Attach research links to the existing selected-component panel, including unavailable OEM references.
  const priorRefresh=refreshDetail;
  refreshDetail=function(){
    priorRefresh();const p=currentRows()[activePart];if(!p)return;
    const ref=/^(MR|MB|MU)\d+$/.test(p[1])&&p[2].split(' / ').includes(selectedFrame)?p[1]:'';
    partDetail.insertAdjacentHTML('beforeend','<div class="part-research"><span class="summary-label">Research links · verify fitment</span>'+link(VI.researchURL(selectedFrame,p[0],ref),'Search part / OEM reference')+' · '+link('https://parts.mitsubishicars.com/','Mitsubishi genuine parts (US)')+'<small>Links use only the frame family and component, not the full chassis serial.</small></div>');
  };
  refreshDetail();
})();
