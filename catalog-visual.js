// Independent illustration and navigation layer. Existing sample references are retained;
// unknown part numbers are intentionally left unresolved.
const visualGroups = [
  ['engine','Engine & cooling','Block, cylinder head and pumps'],
  ['power','Power train & mounts','Engine mounting components'],
  ['internals','Engine internals','Pistons, crankshaft & cylinder head'],
  ['transmission','Transmission','CVT / manual drivetrain'],
  ['front','Front axle & hubs','Wheel bearings and knuckles'],
  ['suspension','Suspension','Struts, arms and stabilizer'],
  ['brakes','Brakes','Discs, pads and covers'],
  ['exhaust','Exhaust','Manifold, catalyst and muffler'],
  ['lighting','Lighting','Headlamps and tail lamps'],
  ['electrical','Electrical','Starter, alternator and wiring'],
  ['body','Body & interior','Exterior panels and trim']
];
catalogParts.brakes.push(['Front brake pads','Verify OEM','Verify axle']);
const partShapes={
 mount:'<path d="M-46 22 L-39 -19 Q-36 -30 -19 -30 L19 -30 Q36 -30 39 -19 L46 22Z" fill="#cbd5e1"/><ellipse cx="0" cy="-2" rx="25" ry="22" fill="#64748b"/><ellipse cx="0" cy="-2" rx="12" ry="10" fill="#f8fafc"/><path d="M-58 24H58V36H-58Z" fill="#e2e8f0"/><circle cx="-43" cy="30" r="4"/><circle cx="43" cy="30" r="4"/>',
 bearing:'<ellipse rx="39" ry="33" fill="#cbd5e1"/><ellipse rx="28" ry="23" fill="#f8fafc"/><ellipse rx="20" ry="17" fill="#94a3b8"/><ellipse rx="13" ry="11" fill="#fff"/><path d="M-34 -11L-26 -8M-30 20L-22 14M26 -16L20 -11M32 13L24 9"/>',
 bolt:'<path d="M-13 -32H13L21 -19L13 -10H-13L-21 -19Z" fill="#cbd5e1"/><path d="M-8 -10V36L0 43L8 36V-10Z" fill="#94a3b8"/><path d="M-8 0L8 6M-8 9L8 15M-8 18L8 24M-8 27L8 33"/>',
 hub:'<ellipse rx="46" ry="32" fill="#cbd5e1"/><ellipse rx="22" ry="16" fill="#94a3b8"/><ellipse rx="11" ry="8" fill="#fff"/><circle cx="-30" cy="-7" r="4"/><circle cx="30" cy="-7" r="4"/><circle cx="0" cy="-23" r="4"/><circle cx="0" cy="23" r="4"/>',
 knuckle:'<path d="M-18 -48L3 -48L8 -21L37 -9L32 16L13 22L5 45L-20 45L-18 17L-38 2L-32 -19L-16 -23Z" fill="#cbd5e1"/><ellipse rx="18" ry="16" fill="#fff"/><circle cx="-13" cy="-36" r="4"/><circle cx="-8" cy="34" r="4"/>',
 ring:'<path d="M28 -22A36 29 0 1 0 29 22L20 16A25 20 0 1 1 20 -16Z" fill="#94a3b8"/>',
 disc:'<ellipse rx="51" ry="39" fill="#cbd5e1"/><ellipse rx="40" ry="30" fill="#e2e8f0"/><ellipse rx="18" ry="14" fill="#94a3b8"/><ellipse rx="10" ry="8" fill="#fff"/><path d="M-40 0H-27M40 0H27M0 -31V-23M0 31V23"/><circle cx="0" cy="-18" r="3"/><circle cx="-22" cy="0" r="3"/><circle cx="22" cy="0" r="3"/>',
 cover:'<path d="M-42 -26Q-1 -53 42 -26L30 -12Q0 -32 -28 -12L-31 16Q0 41 34 14L42 25Q0 53 -42 25Z" fill="#94a3b8"/>',
 pad:'<path d="M-45 17Q-50 -23 -25 -29H25Q50 -23 45 17Z" fill="#64748b"/><path d="M-33 10V-13H33V10" fill="#cbd5e1"/><path d="M0 -12V10"/>',
 strut:'<path d="M-16 -45H16V-38H-16Z M-8 -35H8V36H-8Z" fill="#94a3b8"/><path d="M-22 -24L22 -16L-22 -8L22 0L-22 8L22 16L-22 24" fill="none" stroke-width="5"/><ellipse cy="41" rx="12" ry="9" fill="#cbd5e1"/>',
 arm:'<path d="M-44 25L-29 -22L35 -28L50 12L27 25L-18 7L-29 37Z" fill="#cbd5e1"/><circle cx="-28" cy="-12" r="8" fill="#fff"/><circle cx="33" cy="-14" r="8" fill="#fff"/><circle cx="-30" cy="22" r="7" fill="#fff"/>',
 shaft:'<path d="M-57 -7H57V7H-57Z" fill="#94a3b8"/><path d="M-45 -16L-36 16L-27 -16L-18 16M27 -16L36 16L45 -16" fill="none" stroke-width="5"/><circle cx="-57" r="10" fill="#cbd5e1"/><circle cx="57" r="10" fill="#cbd5e1"/>',
 head:'<path d="M-55 -22L-35 -38H42L55 -20V25H-55Z" fill="#cbd5e1"/><path d="M-42 -8H42M-42 9H42"/><circle cx="-32" cy="-1" r="8"/><circle cx="-10" cy="-1" r="8"/><circle cx="12" cy="-1" r="8"/><circle cx="34" cy="-1" r="8"/>',
 piston:'<ellipse cy="-23" rx="29" ry="9" fill="#e2e8f0"/><path d="M-29 -23V15Q0 32 29 15V-23M-29 -10H29M-29 0H29" fill="#cbd5e1"/><ellipse cy="15" rx="29" ry="8" fill="#94a3b8"/><circle r="8" fill="#f8fafc"/>',
 rod:'<path d="M-14 -27L-8 22H8L14 -27Z" fill="#94a3b8"/><circle cy="-29" r="17" fill="#cbd5e1"/><circle cy="-29" r="8" fill="#fff"/><circle cy="29" r="13" fill="#cbd5e1"/><circle cy="29" r="6" fill="#fff"/>',
 crank:'<path d="M-58 0H-42V-19H-20V19H0V-19H20V19H42V0H58" fill="none" stroke-width="10"/><path d="M-42 -19H-20M0 -19H20" stroke="#94a3b8" stroke-width="20"/>',
 housing:'<path d="M-52 -30L-25 -42L26 -32L55 -7L43 32L-27 37L-52 15Z" fill="#cbd5e1"/><ellipse cx="15" rx="28" ry="24" fill="#e2e8f0"/><ellipse cx="15" rx="13" ry="11" fill="#64748b"/><path d="M-38 -19V22M-28 -27V29M-18 -31V32"/>',
 pipe:'<path d="M-57 -25H-28Q-10 -25 -10 -6V8Q-10 24 10 24H57" fill="none" stroke="#94a3b8" stroke-width="14"/><path d="M-57 -25H-28Q-10 -25 -10 -6V8Q-10 24 10 24H57" fill="none" stroke-width="2"/>',
 manifold:'<path d="M-45 -38V-8Q-45 12 -12 12M-15 -38V-10Q-15 12 0 12M15 -38V-10Q15 12 0 12M45 -38V-8Q45 12 12 12M0 12V39" fill="none" stroke-width="9"/>',
 muffler:'<path d="M-65 0H-42M42 0H65" stroke-width="10"/><rect x="-42" y="-25" width="84" height="50" rx="17" fill="#cbd5e1"/><path d="M-27 -25V25M27 -25V25"/>',
 lamp:'<path d="M-52 -12L-20 -29L47 -20L56 1L41 24H-48Z" fill="#cbd5e1"/><ellipse cx="-24" cy="0" rx="15" ry="14" fill="#f8fafc"/><ellipse cx="19" cy="0" rx="18" ry="15" fill="#e0f2fe"/><path d="M43 -13V13M49 -7V8"/>',
 motor:'<ellipse cx="-22" rx="22" ry="30" fill="#94a3b8"/><path d="M-22 -30H24V30H-22" fill="#cbd5e1"/><ellipse cx="24" rx="22" ry="30" fill="#e2e8f0"/><ellipse cx="24" rx="9" ry="11" fill="#64748b"/><path d="M46 0H58" stroke-width="8"/><path d="M-12 -20V20M0 -20V20"/>',
 wire:'<path d="M-53 -30Q-15 -30 -8 0T52 28M-53 28Q-15 28 -8 0T52 -28M-22 0H38" fill="none" stroke-width="5"/><rect x="-60" y="-36" width="12" height="13" fill="#cbd5e1"/><rect x="45" y="-35" width="12" height="13" fill="#cbd5e1"/>',
 panel:'<path d="M-55 -22L-33 -36L38 -27L55 -4L47 28H-45Z" fill="#cbd5e1"/><path d="M-31 -26L33 -20L40 -5H-36Z" fill="#e0f2fe"/><path d="M-45 10H45M14 4H28"/>'
};
const namesForShape = [
 [/knuckle/,'knuckle'],[/bearing/,'bearing'],[/bolt/,'bolt'],[/snap ring/,'ring'],[/hub/,'hub'],[/brake disc cover/,'cover'],[/brake disc/,'disc'],[/pads/,'pad'],[/absorber|strut/,'strut'],[/lower arm/,'arm'],[/link|shaft/,'shaft'],[/cylinder head|cylinder block|gasket/,'head'],[/pump|filter/,'motor'],[/piston ring|washer/,'ring'],[/piston/,'piston'],[/connecting rod/,'rod'],[/crankshaft/,'crank'],[/housing|transmission assembly|CVT assembly/,'housing'],[/manifold/,'manifold'],[/pipe/,'pipe'],[/converter|muffler/,'muffler'],[/lamp/,'lamp'],[/starter|alternator/,'motor'],[/wiring/,'wire'],[/bumper|fender|trim|panels/,'panel']
];
function shapeFor(name){return partShapes[(namesForShape.find(([re])=>re.test(name.toLowerCase()))||[null,'mount'])[1]]}
let activeGroup='front', activePart=0, selectedFrame='CS2A';
const groupList=document.querySelector('.system-list'),partDiagram=document.querySelector('#partDiagram'),partFilter=document.querySelector('#partFilter'),partDetail=document.querySelector('#partDetail');
groupList.innerHTML=visualGroups.map(([key,title,desc])=>`<button type="button" class="system visual-system" data-system="${key}"><span class="system-icon"><svg viewBox="-70 -54 140 108" aria-hidden="true"><g stroke="#475569" stroke-width="2.5" stroke-linejoin="round">${shapeFor(catalogParts[key][0][0])}</g></svg></span><span class="system-caption"><strong>${title}</strong><small>${desc}</small></span><span class="system-arrow">›</span></button>`).join('');
function currentRows(){return catalogParts[activeGroup]}
function diagramMarkup(rows){
 const cols=Math.min(3,rows.length), h=Math.ceil(rows.length/cols)*155+24, w=600;
 return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Simplified illustrated component view"><defs><pattern id="gridDots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.85" fill="#dbe4ef"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#gridDots)"/>${rows.map((p,i)=>{const x=(i%cols+.5)*w/cols,y=Math.floor(i/cols)*155+72;return `<g class="diagram-part ${i===activePart?'is-selected':''}" data-part="${i}" role="button" tabindex="0" aria-label="${p[0]}"><rect x="${x-86}" y="${y-56}" width="172" height="126" rx="13" class="part-target"/><g transform="translate(${x} ${y})" stroke="#475569" stroke-width="2" stroke-linejoin="round" fill="none">${shapeFor(p[0])}</g><circle cx="${x-68}" cy="${y-39}" r="14" class="callout"/><text x="${x-68}" y="${y-34}" text-anchor="middle" class="callout-text">${i+1}</text><text x="${x}" y="${y+58}" class="component-label" text-anchor="middle">${p[0]}</text></g>`}).join('')}</svg>`;
}
function refreshDetail(){
 const p=currentRows()[activePart]; if(!p){partDetail.innerHTML='';return}
 const known=/^(MR|MB|MU)\d+$/.test(p[1]);
 const match=p[2].split(' / ').includes(selectedFrame);
 partDetail.innerHTML=`<div class="detail-illustration"><svg viewBox="-75 -60 150 120" aria-hidden="true"><g stroke="#475569" stroke-width="2.5" stroke-linejoin="round">${shapeFor(p[0])}</g></svg></div><div><span class="summary-label">Selected component · ${activePart+1}</span><strong>${p[0]}</strong><p>OEM: <b>${known&&match?p[1]:'Requires catalog lookup'}</b></p><span class="detail-fit">${known&&match?'Sample reference for selected frame':known?'Reference for '+p[2]+'; verify selected frame':'Exact compatibility requires the full EPC'}</span></div>${known&&match?`<button class="demo-button copy-oem" data-oem="${p[1]}">Copy OEM</button>`:''}`;
 const copy=partDetail.querySelector('.copy-oem');if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(copy.dataset.oem);copy.textContent='Copied ✓'}catch{copy.textContent=copy.dataset.oem}};
}
function refreshRows(){
 const q=partFilter.value.trim().toLowerCase(); const rows=currentRows();
 const shown=rows.map((p,i)=>({p,i})).filter(({p})=>p.join(' ').toLowerCase().includes(q));
 partsTable.innerHTML='<div class="part-row head"><span>Component</span><span>OEM reference</span><span>Fitment</span></div>'+shown.map(({p,i})=>`<button type="button" class="part-row part-select ${i===activePart?'is-selected':''}" data-part="${i}"><span><span class="row-index">${i+1}</span> ${p[0]}</span><span class="part-number">${/^(MR|MB|MU)\d+$/.test(p[1])&&p[2].split(' / ').includes(selectedFrame)?p[1]:'Pending'}</span><span>${p[2]}</span></button>`).join('');
 if(!shown.length)partsTable.insertAdjacentHTML('beforeend','<p class="empty-parts">No components match your filter.</p>');
 partsTable.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>selectPart(Number(b.dataset.part)));
}
function selectPart(index){activePart=index;refreshDiagram();refreshRows();refreshDetail()}
function refreshDiagram(){partDiagram.innerHTML=diagramMarkup(currentRows());partDiagram.querySelectorAll('[data-part]').forEach(el=>{el.onclick=()=>selectPart(Number(el.dataset.part));el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectPart(Number(el.dataset.part))}}})}
showParts=function(key){activeGroup=key;currentSystem=key;activePart=0;partFilter.value='';systemTitle.textContent=visualGroups.find(g=>g[0]===key)[1];groupList.querySelectorAll('.system').forEach(b=>{b.classList.toggle('active',b.dataset.system===key);b.setAttribute('aria-pressed',String(b.dataset.system===key))});refreshDiagram();refreshRows();refreshDetail()};
const initialShowFrame=showFrame;
showFrame=function(code){selectedFrame=code;initialShowFrame(code);refreshDetail()};
groupList.querySelectorAll('.system').forEach(b=>b.onclick=()=>showParts(b.dataset.system));
partFilter.oninput=refreshRows;
document.querySelector('#diagramZoom').onclick=()=>{const dialog=document.createElement('dialog');dialog.className='diagram-dialog';dialog.innerHTML='<button class="demo-button" type="button">Close ×</button>'+diagramMarkup(currentRows());document.body.appendChild(dialog);dialog.querySelector('button').onclick=()=>dialog.close();dialog.addEventListener('close',()=>dialog.remove());dialog.showModal()};
const oldVINHandler=document.querySelector('#vinSearch').onclick;
function openVisualCatalog(scroll=true){catalog.hidden=false;if(scroll)catalog.scrollIntoView({behavior:'smooth',block:'start'})}
document.querySelector('#vinSearch').onclick=()=>{
 oldVINHandler();
 const normalized=vinInput.value.replace(/-/g,'');const exact=normalized==='CS2A3009578';const match=Object.keys(frameData).find(code=>normalized.startsWith(code)&&/^\d{6,8}$/.test(normalized.slice(code.length)));
 if(match){
  vinResults.hidden=false;vinResults.innerHTML='<div class="identified-banner"><b>'+ (exact?'Mitsubishi Lancer Cedia':'Mitsubishi Lancer family')+' · '+match+' family</b><span>Catalog demo available · exact grade unverified</span><button type="button" class="demo-button" id="viewIdentifiedCatalog">View illustrated catalog ↓</button></div>';
  document.querySelector('#viewIdentifiedCatalog').onclick=()=>openVisualCatalog();
  showFrame(match);
  const lookup={'Engine and cooling':'engine','Brakes and suspension':'brakes','Electrical':'electrical','Body parts':'body','Interior':'body'};
  showParts(lookup[document.querySelector('#category').value]||'front');openVisualCatalog();
 }else if(!vinResults.hidden){catalog.hidden=true;vinResults.innerHTML='<p class="catalog-note">Identifier format accepted. Full vehicle identification and exact parts fitment require a connected catalog. The illustrated demo covers the Lancer Cedia example.</p>'}
 else {catalog.hidden=true}
};
showFrame('CS2A');showParts('front');
