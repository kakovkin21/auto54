// Photo-first navigation. Photographs show component types, not confirmed fitment.
const visualGroups = [
 ['engine','Engine & cooling','Block, filters and pumps'],['power','Power train & mounts','Engine mounts'],
 ['internals','Engine internals','Pistons, crankshaft & cylinder head'],['transmission','Transmission','CVT / manual drivetrain'],
 ['front','Front axle & hubs','Wheel bearings and knuckles'],['suspension','Suspension','Struts, arms and stabilizer'],
 ['brakes','Brakes','Discs, pads and covers'],['exhaust','Exhaust','Manifold, catalyst and muffler'],
 ['lighting','Lighting','Headlamps and tail lamps'],['electrical','Electrical','Starter, alternator and wiring'],
 ['body','Body & interior','Exterior panels and trim']
];
catalogParts.brakes.push(['Front brake pads','Pending','Verify axle']);
catalogParts.engine.push(['Engine oil filter','Pending','Verify exact engine'],['Engine air filter','Pending','Verify air box'],['Spark plug','Pending','Verify engine'],['Oil drain plug gasket','Pending','Verify oil pan']);
const photoItems=[
 [/brake disc$|brake pads/i,'brakes.png','Disc brake assembly (example)','Disc_brakes.jpg','Envy fstop','CC BY-SA 4.0','by-sa/4.0'],
 [/engine oil filter/i,'oil-filter.jpg','Mazda oil filter (example)','OFMM_1.jpg','01x07x2022000','CC0','publicdomain/zero/1.0'],
 [/wheel hub assembly/i,'hub.jpg','Opel Vectra rear hub (example)','Wheel_hub_assembly.jpg','Cschirp','CC BY 3.0','by/3.0'],
 [/engine air filter/i,'air-filter.png','New and used air filters (example)','Воздушные_фильтры,_отработанный_и_новый.JPG','Andshel','CC BY-SA 4.0','by-sa/4.0'],
 [/wheel bearing/i,'bearing.png','SKF ball bearing (example)','Kugellager1_hg.jpg','Hgrobe','CC BY-SA 4.0','by-sa/4.0']
];
const sourcedCS2A=new Set(['MU140067','MR403500','MR403405','MR403406','MB948961','MB808445','MR449770','MR449771','MR407861','MR407862']);
const exampleCatalog='https://partsouq.com/en/catalog/genuine/parts?c=Mitsubishi&gid=544&q=&ssd=%24%2AKwHj18ainICcg-iFg5PM8buvj4iW5-jl5Pbl2qryo_Tr8o33pKT58-rmq6-ll66q8rjr8o30_fK0u6q8uJDg5uCa4OfsyaS287O-9Ovh-_f9pKDz4eH74OHn96Sk8_Pq9efg5vjkubDF4OHn4-Hg5e240risrqGzuZCs9-GkoL-lu7r98rT3sqTb4eHhneHg7pSqqri88u30koPllKqquLK89ezzg5mfzaTnAAAAAEbGvOw%3D%24&vid=0';
const photoFor=p=>photoItems.find(x=>x[0].test(p[0]));
const photoSource=x=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(x[3]);
const licenseURL=x=>x[5]==='CC0'?'https://creativecommons.org/publicdomain/zero/1.0/':'https://creativecommons.org/licenses/'+x[6]+'/';
const photoHTML=p=>{const x=photoFor(p);return x?'<img loading="lazy" src="assets/parts/'+x[1]+'" alt="'+x[2]+'"><small>'+x[2]+'</small>':'<div class="photo-missing">No licensed photo yet</div>'};
const ext=(url,label)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
const oemFor=p=>/^(MR|MB|MU)\d+$/.test(p[1])&&p[2].split(' / ').includes(selectedFrame)?p[1]:'';
const oemURL=ref=>'https://partsouq.com/en/search/all?q='+encodeURIComponent(ref);
let activeGroup='front',activePart=0,selectedFrame='CS2A';
const groupList=document.querySelector('.system-list'),partDiagram=document.querySelector('#partDiagram'),partFilter=document.querySelector('#partFilter'),partDetail=document.querySelector('#partDetail'),allPartSearch=document.querySelector('#allPartSearch'),allPartResults=document.querySelector('#allPartResults');
groupList.innerHTML=visualGroups.map(([key,title,desc])=>'<button type="button" class="system visual-system" data-system="'+key+'"><span class="system-caption"><strong>'+title+'</strong><small>'+desc+'</small></span><span class="system-arrow">›</span></button>').join('');
function currentRows(){return catalogParts[activeGroup]}
function refreshDetail(){
 const p=currentRows()[activePart];if(!p){partDetail.innerHTML='';return}
 const ref=oemFor(p),x=photoFor(p),sourced=ref&&selectedFrame==='CS2A'&&sourcedCS2A.has(ref);
 partDetail.innerHTML='<div class="detail-illustration">'+photoHTML(p)+'</div><div><span class="summary-label">Selected component</span><strong>'+p[0]+'</strong><p>OEM: <b>'+(ref||'Requires catalog lookup')+'</b></p><span class="detail-fit">'+(sourced?'Listed in a CS2A example catalog; exact fitment unverified':ref?'Unverified legacy sample reference':'Exact compatibility requires the full EPC')+'</span>'+
 (ref?'<p>'+ext(oemURL(ref),'Open OEM reference')+(sourced?' · '+ext(exampleCatalog,'Example CS2A catalog'):'')+'</p>':'')+
 (x?'<p class="photo-attribution">'+ext(photoSource(x),x[4]+' / Wikimedia Commons')+' · '+ext(licenseURL(x),x[5])+' · Representative only; not a photo of the selected OEM.</p>':'')+
 '</div>'+(ref?'<button class="demo-button copy-oem" data-oem="'+ref+'">Copy OEM</button>':'');
 const copy=partDetail.querySelector('.copy-oem');if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(copy.dataset.oem);copy.textContent='Copied ✓'}catch{copy.textContent=copy.dataset.oem}};
}
function matches(p,q){return (p[0]+' '+oemFor(p)).toLowerCase().includes(q)}
function refreshRows(){
 const q=partFilter.value.trim().toLowerCase(),rows=currentRows();
 const shown=rows.map((p,i)=>({p,i})).filter(({p})=>matches(p,q));
 partsTable.innerHTML='<div class="part-row head"><span>Component</span><span>OEM reference</span><span>Fitment</span></div>'+shown.map(({p,i})=>'<button type="button" class="part-row part-select '+(i===activePart?'is-selected':'')+'" data-part="'+i+'"><span><span class="row-index">'+(i+1)+'</span> '+p[0]+'</span><span class="part-number">'+(oemFor(p)||'Pending')+'</span><span>'+(oemFor(p)?'Verify exact vehicle':p[1]==='Pending'?p[2]:'Verify selected frame')+'</span></button>').join('');
 if(!shown.length)partsTable.insertAdjacentHTML('beforeend','<p class="empty-parts">No components match your filter.</p>');
 partsTable.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>selectPart(Number(b.dataset.part)));
}
function refreshAllParts(){
 const q=allPartSearch.value.trim().toLowerCase();allPartResults.hidden=!q;
 if(!q){allPartResults.innerHTML='';return}
 const hits=visualGroups.flatMap(([key,title])=>catalogParts[key].map((p,i)=>({key,title,p,i}))).filter(({p})=>matches(p,q));
 allPartResults.innerHTML=hits.length?hits.map(({key,title,p,i})=>'<button class="global-part-result" data-group="'+key+'" data-part="'+i+'" type="button"><strong>'+p[0]+'</strong><span>'+title+' · '+(oemFor(p)||'OEM pending')+'</span></button>').join(''):'<p class="empty-parts">No matches for this frame.</p>';
 allPartResults.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{showParts(b.dataset.group);selectPart(Number(b.dataset.part));partDetail.scrollIntoView({behavior:'smooth',block:'nearest'})});
}
function selectPart(index){activePart=index;refreshDiagram();refreshRows();refreshDetail()}
function refreshDiagram(){
 partDiagram.innerHTML='<div class="photo-grid">'+currentRows().map((p,i)=>'<button type="button" class="photo-tile '+(i===activePart?'is-selected':'')+'" aria-pressed="'+(i===activePart)+'" data-part="'+i+'">'+photoHTML(p)+'<strong>'+p[0]+'</strong><span>'+(oemFor(p)||'OEM pending')+'</span></button>').join('')+'</div>';
 partDiagram.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>selectPart(Number(b.dataset.part)));
}
showParts=function(key){activeGroup=key;currentSystem=key;activePart=0;partFilter.value='';systemTitle.textContent=visualGroups.find(g=>g[0]===key)[1];groupList.querySelectorAll('.system').forEach(b=>{b.classList.toggle('active',b.dataset.system===key);b.setAttribute('aria-pressed',String(b.dataset.system===key))});refreshDiagram();refreshRows();refreshDetail()};
const initialShowFrame=showFrame;
showFrame=function(code){selectedFrame=code;initialShowFrame(code);refreshAllParts();refreshDetail()};
groupList.querySelectorAll('.system').forEach(b=>b.onclick=()=>showParts(b.dataset.system));
partFilter.oninput=refreshRows;allPartSearch.oninput=refreshAllParts;
showFrame('CS2A');showParts('front');
