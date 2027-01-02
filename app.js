const listings=[
 {title:'Mitsubishi Lancer Cedia',meta:'2000 · 1.5 L · petrol · automatic\nBerlin · 57 km by road · chassis CS2A-3009578',price:'2 000 €',source:'Illustrative listing · primary chassis demo',tag:'LANCER',primary:true},
 {title:'Toyota Corolla RunX',meta:'2002 · 1.5 L · petrol · automatic\nPotsdam · 28 km by road',price:'4 000 €',source:'Illustrative listing',tag:'COROLLA'},
 {title:'Honda Civic Ferio',meta:'2001 · 1.5 L · petrol · automatic\nLeipzig · 35 km by road',price:'3 000 €',source:'Illustrative listing',tag:'CIVIC'},
 {title:'BMW 320i',meta:'2004 · 2.0 L · petrol · automatic\nBerlin · 18 km by road',price:'4 500 €',source:'Illustrative listing',tag:'BMW'},
 {title:'Mercedes-Benz C180',meta:'2003 · 1.8 L · petrol · automatic\nHamburg · 31 km by road',price:'3 800 €',source:'Illustrative listing',tag:'MERCEDES'},
 {title:'Audi A4 Avant',meta:'2005 · 1.8 L · petrol · manual\nMunich · 22 km by road',price:'4 200 €',source:'Illustrative listing',tag:'AUDI'}
];
const cards=document.querySelector('#cards');
let visibleListings=listings;
function render(items=visibleListings){visibleListings=items;const displayed=document.querySelector('#sort').value==='Lowest price first'?[...items].sort((a,b)=>Number(a.price.replace(/[^0-9]/g,''))-Number(b.price.replace(/[^0-9]/g,''))):items;cards.innerHTML=displayed.map((x,i)=>`<article class="car" data-catalog="${!!x.primary}"><div class="car-img">${x.primary?'<img class="cedia-listing-photo" src="assets/cedia.webp" alt="Representative Mitsubishi Lancer Cedia model">':x.tag}${x.primary?'<span class="primary-label">PRIMARY DEMO</span>':''}</div><div class="car-body"><h3>${x.title}</h3><div class="meta">${x.meta.replace('\n','<br>')}</div><div class="price">${x.price}</div><div class="source">${x.source}${x.primary?' · Open catalog →':''}</div></div></article>`).join('')}
render();
document.querySelector('#sort').onchange=()=>render();
document.querySelector('#search').onclick=()=>{const model=document.querySelector('#model').value.trim();const price=Number(document.querySelector('#price').value)||Infinity;const matches=listings.filter(x=>(!model||x.title.toLowerCase().includes(model.toLowerCase()))&&Number(x.price.replace(/[^0-9]/g,''))<=price);render(matches);document.querySelector('#resultTitle').textContent=`${matches.length} sample listing${matches.length===1?'':'s'} matching model and price`;};
document.querySelector('#reset').onclick=()=>{document.querySelector('#model').value='Mitsubishi Lancer Cedia';document.querySelector('#price').value='5000';document.querySelector('#city').value='Berlin';document.querySelector('#radius').value='180 km';document.querySelector('#resultTitle').textContent='Sample listings';render(listings)};
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>c.classList.toggle('active'));

const vinInput=document.querySelector('#vin');
const vinResults=document.querySelector('#vinResults');
const vinStatus=document.querySelector('#vinStatus');
const lancerDemo=document.querySelector('#lancerDemo');
const wmiMap={WVW:'Volkswagen',WVG:'Volkswagen',JHM:'Honda',JTD:'Toyota',JTDB:'Toyota',JMB:'Mitsubishi',JH4:'Acura',KMH:'Hyundai',KNA:'Kia',WDB:'Mercedes-Benz',WBA:'BMW','1HG':'Honda','1N4':'Nissan','2T1':'Toyota'};
function normalizeVin(value){return value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,17)}
vinInput.addEventListener('input',()=>{vinInput.value=vinInput.value.toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,20);vinStatus.textContent=`${vinInput.value.length} characters`});
lancerDemo.onclick=()=>{vinInput.value='CS2A-3009578';document.querySelector('#market').value='Japan';document.querySelector('#category').value='All parts';vinStatus.textContent='Real Lancer Cedia chassis-number example loaded';vinStatus.style.color='#64748b';document.querySelector('#vinSearch').click()};
document.querySelector('#vinSearch').onclick=()=>{
 const vin=vinInput.value.toUpperCase().replace(/[^A-Z0-9-]/g,''); vinInput.value=vin;
 const isChassis=/^[A-Z0-9]{3,8}-?\d{6,8}$/.test(vin) && !/^[A-HJ-NPR-Z0-9]{17}$/.test(vin);
 const normalized=vin.replace(/-/g,''); const exactCedia=normalized==='CS2A3009578'; const knownFrame=isChassis?Object.keys(frameData).find(code=>normalized.startsWith(code) && /^\d{6,8}$/.test(normalized.slice(code.length))):null;
 const isVin=/^[A-HJ-NPR-Z0-9]{17}$/.test(vin);
 if(!isChassis && !isVin){vinStatus.textContent='Enter a valid VIN or chassis number such as CS2A-3009578';vinStatus.style.color='#c2410c';vinResults.hidden=true;return}
 const make=knownFrame?'Mitsubishi Lancer family':isChassis?'Japanese chassis / frame number':(wmiMap[vin.slice(0,3)]||'Vehicle manufacturer unknown'); const market=document.querySelector('#market').value; const category=document.querySelector('#category').value;
 vinStatus.textContent=exactCedia?'Real chassis example · CS2A family match':knownFrame?'Recognized frame family · exact vehicle unverified':isChassis?'Chassis format accepted · identification unavailable':'VIN format accepted · full decoding unavailable';vinStatus.style.color='#16834b';vinResults.hidden=false;
 const parts=knownFrame?[['Front brake pads','Example group · verify exact fitment','Not priced'],['Cabin air filter','Example group · verify exact fitment','Not priced'],['Front suspension arm','Example group · verify exact fitment','Not priced']]:[];
 vinResults.innerHTML=`<div class="vin-summary"><div><strong>${exactCedia?'Mitsubishi Lancer Cedia':make}</strong><span>${isChassis?'Chassis':'VIN'} ${vin} · Market: ${market} · Category: ${category}</span></div><span>${knownFrame?'Demo catalog results':'No verified parts data'}</span></div><div class="part-list">${parts.map(p=>`<article class="part"><strong>${p[0]}</strong><p>${p[1]}</p><div class="part-price">${p[2]}</div></article>`).join('')}</div>`;
 if(knownFrame){catalog.hidden=false;showFrame(knownFrame);showParts('engine');document.querySelectorAll('.system').forEach(x=>x.classList.toggle('active',x.dataset.system==='engine'));}
};

const catalog=document.querySelector('#vehicleCatalog');
const partsTable=document.querySelector('#partsTable');
const systemTitle=document.querySelector('#systemTitle');
const frameList=document.querySelector('#frameList');
const frameTitle=document.querySelector('#frameTitle');
const frameSub=document.querySelector('#frameSub');
const frameStatus=document.querySelector('#frameStatus');
const frameNote=document.querySelector('#frameNote');
const variantRows=document.querySelector('#variantRows');
const frameData={
 CS2A:{sub:'1.5 sedan · 4G15 · FF · CVT or 5MT',engine:'4G15 · 1,468 cc',trans:'CVT or 5MT',drive:'FF',wheels:'185/65R14 · 195/55R15',grade:'1.5 sedan · Japan',status:'Detailed demo',note:'Sample OEM groups and references available.'},
 CS2V:{sub:'1.5 wagon · 4G15 · FF · CVT',engine:'4G15 · 1,468 cc',trans:'CVT',drive:'FF',wheels:'185/65R14',grade:'1.5 wagon · Japan',status:'Frame listed',note:'Connect the full EPC to load exact trim data.'},
 CS2W:{sub:'1.5 wagon · 4G15 · FF · CVT',engine:'4G15 · 1,468 cc',trans:'CVT',drive:'FF',wheels:'185/65R14',grade:'1.5 wagon · Japan',status:'Frame listed',note:'Connect the full EPC to load exact trim data.'},
 CS5A:{sub:'1.8 sedan · 4G93 · FF · CVT',engine:'4G93 · 1,834 cc',trans:'CVT',drive:'FF',wheels:'185/65R14 · 195/55R15',grade:'1.8 sedan · Japan',status:'Detailed demo',note:'Sample OEM groups and references available.'},
 CS5AR:{sub:'1.8 sedan · 4G93 · 4WD',engine:'4G93 · 1,834 cc',trans:'CVT',drive:'4WD',wheels:'185/65R14 · 195/55R15',grade:'1.8 sedan · Japan',status:'Frame listed',note:'Connect the full EPC to load exact trim data.'},
 CS5AZ:{sub:'1.8 sedan · 4G93 · 4WD',engine:'4G93 · 1,834 cc',trans:'CVT',drive:'4WD',wheels:'185/65R14 · 195/55R15',grade:'1.8 sedan · Japan',status:'Frame listed',note:'Connect the full EPC to load exact trim data.'},
 CS5W:{sub:'1.8 wagon · 4G93 · FF / 4WD',engine:'4G93 · 1,834 cc',trans:'CVT',drive:'FF / 4WD',wheels:'185/65R14 · 195/55R15',grade:'1.8 wagon · Japan',status:'Frame listed',note:'Connect the full EPC to load exact trim data.'},
 CS6A:{sub:'1.8 sedan · frame-specific',engine:'Frame-specific',trans:'Frame-specific',drive:'Frame-specific',wheels:'Frame-specific',grade:'Lancer Cedia · Japan',status:'Frame listed',note:'Connect the full EPC to load exact trim data.'},
 CT9A:{sub:'2.0 performance sedan · frame-specific',engine:'4G63 family · verify frame',trans:'5MT · verify frame',drive:'4WD · verify frame',wheels:'Frame-specific',grade:'Performance variant · Japan',status:'Frame listed',note:'Connect the full EPC to load exact trim data.'},
 CT9W:{sub:'2.0 performance wagon · frame-specific',engine:'4G63 family · verify frame',trans:'5MT · verify frame',drive:'4WD · verify frame',wheels:'Frame-specific',grade:'Performance wagon · Japan',status:'Frame listed',note:'Connect the full EPC to load exact trim data.'}
};
const catalogParts={engine:[['Cylinder block','Pending','Verify exact engine'],['Cylinder head','Pending','Verify exact engine'],['Cylinder head gasket','Pending','Verify exact engine'],['Engine oil pump','Pending','Verify exact engine'],['Water pump','Pending','Verify exact engine']],internals:[['Piston','Pending','Verify bore / grade'],['Piston ring set','Pending','Verify bore / grade'],['Connecting rod','Pending','Verify exact engine'],['Thrust washer','Pending','Verify crankshaft'],['Connecting rod bolt','Pending','Verify exact engine']],transmission:[['CVT assembly','Pending','Verify gearbox code'],['Manual transmission assembly','Pending','Verify gearbox code'],['Transmission oil filter','Pending','Verify gearbox type'],['Drive shaft','Pending','Verify drive / gearbox']],exhaust:[['Exhaust manifold','Pending','Verify engine'],['Catalytic converter','Pending','Verify market'],['Muffler','Pending','Verify body']],lighting:[['Headlamp assembly','Pending','Verify market / side'],['Tail lamp','Pending','Verify body / side'],['Fog lamp','Pending','Verify grade']],power:[['Engine mounting','MR491479','CS2A / CS5A'],['Transmission mounting','MR554244','CS2A / CS5A'],['Engine mount kit','MR403666','CS2A'],['Transmission mount','MR961540','CS5A']],front:[['Front wheel hub bolt','MU140067','CS2A'],['Front wheel bearing','MR403500','CS2A'],['Front knuckle LH','MR403405','CS2A'],['Front knuckle RH','MR403406','CS2A'],['Front wheel hub assembly','MB948961','CS2A'],['Front hub snap ring','MB808445','CS2A']],brakes:[['Front brake disc','MR449770','CS2A'],['Front brake disc','MR449771','CS2A'],['Brake disc cover LH','MR407861','CS2A'],['Brake disc cover RH','MR407862','CS2A']],body:[['Body and trim','Catalog link','Verify frame'],['Interior trim','Catalog link','Verify grade'],['Exterior panels','Catalog link','Verify market']],electrical:[['Headlamp assembly','Catalog link','Verify frame'],['Starter motor','Catalog link','Verify engine'],['Wiring harness','Catalog link','Verify grade']],suspension:[['Front shock absorber','Catalog link','Verify frame'],['Lower arm','Catalog link','Verify drive'],['Stabilizer link','Catalog link','Verify trim']]};
let currentFrame='CS2A';let currentSystem='engine';
function showParts(key){currentSystem=key;const names={engine:'Engine · component index',internals:'Engine internals · component index',transmission:'Transmission · component index',exhaust:'Exhaust · component index',lighting:'Lighting · component index',power:'Power train · sample OEM references',front:'Front axle and hub · sample OEM references',brakes:'Brake components · sample OEM references',body:'Body and interior · catalog group',electrical:'Electrical · catalog group',suspension:'Suspension · catalog group'};systemTitle.textContent=names[key];partsTable.innerHTML='<div class="part-row head"><span>Component</span><span>OEM reference</span><span>Fitment</span></div>'+catalogParts[key].map(p=>{const ref=/^(MR|MB|MU)\d+$/.test(p[1]);const applicable=!ref||p[2].split(' / ').includes(currentFrame);return `<div class="part-row"><span>${p[0]}</span><span class="part-number">${applicable?(p[1]==='Catalog link'?'Pending':p[1]):'Pending'}</span><span>${applicable?p[2]:'Verify selected frame'}</span></div>`}).join('')}
function showFrame(code){currentFrame=code;const d=frameData[code];frameTitle.textContent=code;frameSub.textContent=d.sub;frameStatus.textContent=d.status;frameNote.textContent=d.note;variantRows.innerHTML=`<tr><td><strong>${code}</strong></td><td>${d.grade}</td><td>${d.engine}</td><td>${d.trans}</td><td>${d.drive}</td><td>${d.wheels}</td><td>Exact grade unverified</td><td><span class="${d.status==='Detailed demo'?'verified':''}">${d.status}</span></td></tr>`;document.querySelectorAll('.frame-choice').forEach(x=>x.classList.toggle('active',x.dataset.frame===code));showParts(currentSystem)}
Object.keys(frameData).forEach(code=>{const b=document.createElement('button');b.className='frame-choice';b.dataset.frame=code;b.innerHTML=`<strong>${code}</strong><span>Japan</span>`;b.onclick=()=>showFrame(code);frameList.appendChild(b)});
showFrame('CS2A');
showParts('engine');
cards.addEventListener('click',e=>{if(e.target.closest('.car[data-catalog="true"]')){catalog.hidden=false;showFrame('CS2A');catalog.scrollIntoView({behavior:'smooth',block:'start'})}});
document.querySelector('#closeCatalog').onclick=()=>{catalog.hidden=true};
document.querySelectorAll('.system').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.system').forEach(x=>x.classList.remove('active'));btn.classList.add('active');showParts(btn.dataset.system)}));

const germanySearch=document.querySelector('#germanySearch');
const compareBmw=document.querySelector('#compareBmw');
const germanyResults=document.querySelector('#germanyResults');
const germanDemo=[
 {model:'BMW 318i',year:'2008',engine:'1,995 cc · 2.0 L petrol',power:'143 hp',gearbox:'6-speed manual',drive:'RWD',price:'4 990 €',source:'Mobile.de',url:'https://suchen.mobile.de/fahrzeuge/details.html?id=64571581362816&vip=1',thumb:'BMW 318i · nakhon100, CC BY 2.0',image:'assets/bmw318.jpg'},
 {model:'BMW 320i',year:'2009',engine:'2.0 L petrol',power:'170 hp',gearbox:'6-speed manual',drive:'RWD',price:'10 900 €',source:'Kleinanzeigen',url:'https://www.kleinanzeigen.de/s-anzeige/bmw-320-3-limousine-320i/3604129874-216-7613',thumb:'BMW 320i · M 93, attribution',image:'assets/bmw320.jpg'}
];
function showGermanComparison(){
 const listingHtml=germanDemo.map(x=>'<article><a class="listing-thumb" href="'+x.url+'" target="_blank" rel="noopener"><img src="'+x.image+'" alt="'+x.thumb+'"><span>'+x.thumb+'</span><small>Representative photo · Open listing ↗</small></a><strong>'+x.model+'</strong><span>'+x.year+' · '+x.engine+' · '+x.power+'</span><b>'+x.price+'</b><small>'+x.source+' · German listing reference</small></article>').join('');
 germanyResults.hidden=false;
 germanyResults.innerHTML='<div class="compare-head"><div><span class="summary-label">GERMANY MARKET DEMO</span><strong>BMW 318i vs BMW 320i</strong><span>Archived listing examples · representative photographs, not the listed cars. Availability and details may change.</span></div><span class="verified">Comparison ready</span></div><div class="compare-table"><div class="compare-row head"><span>Specification</span><span>BMW 318i</span><span>BMW 320i</span></div><div class="compare-row"><span>Engine</span><span>2.0 L petrol</span><span>2.0 L petrol</span></div><div class="compare-row"><span>Power</span><span>143 hp</span><span>170 hp</span></div><div class="compare-row"><span>Gearbox</span><span>6-speed manual</span><span>6-speed manual</span></div><div class="compare-row"><span>Drive</span><span>Rear-wheel drive</span><span>Rear-wheel drive</span></div></div><div class="listing-mini">'+listingHtml+'</div>';
}
germanySearch.onclick=showGermanComparison;
showGermanComparison();
compareBmw.onclick=showGermanComparison;


// Japan-market listing snapshots. Factory data is separate from listed vehicle condition.
const japanDemo=[
 {model:'Toyota Mark II Tourer V',short:'Mark II',frame:'JZX100',year:'1998',engine:'1JZ-GTE · 2,491 cc turbo',power:'280 PS (factory)',gearbox:'5-speed manual',drive:'RWD',steering:'Right-hand drive',mileage:'107,000 km (listed)',history:'Repair history reported',location:'Ibaraki, Japan',price:5140000,bodyPrice:5001000,url:'https://www.carsensor.net/usedcar/detail/AU7407723382/index.html',catalogUrl:'https://www.carsensor.net/catalog/toyota/mark2/F003/M003G009/',condition:'Modified; actual power unverified'},
 {model:'Toyota Chaser Tourer V',short:'Chaser',frame:'JZX100',year:'1996',engine:'1JZ-GTE · 2,491 cc turbo',power:'280 PS (factory)',gearbox:'5-speed manual',drive:'RWD',steering:'Right-hand drive',mileage:'188,000 km (meter replaced)',history:'Repair history reported',location:'Hokkaido, Japan',price:4450000,bodyPrice:4300000,url:'https://www.carsensor.net/usedcar/detail/AU7378470162/index.html',catalogUrl:'https://www.carsensor.net/catalog/toyota/chaser/F003/M002G001/',condition:'Modified; actual power unverified'}
];
const yen = amount => '¥'+amount.toLocaleString('en-US');
function showJapanComparison(){
 const results=document.querySelector('#japanResults');
 const rows=[['Model / grade','model'],['Frame family','frame'],['First registration year','year'],['Engine (catalog reference)','engine'],['Rated power (factory)','power'],['Gearbox (listing)','gearbox'],['Drive','drive'],['Steering','steering'],['Mileage (listing)','mileage'],['Repair history','history'],['Location','location'],['Vehicle price','bodyPrice'],['Listed total price','price']];
 const cells=rows.map(([label,key])=>`<div class="compare-row"><span>${label}</span>${japanDemo.map(x=>`<span>${typeof x[key]==='number'?yen(x[key]):x[key]}</span>`).join('')}</div>`).join('');
 const listingCards=japanDemo.map(x=>`<article><strong>${x.model}</strong><span>${x.year} · ${x.location}</span><b>${yen(x.price)}</b><small>Carsensor listing snapshot · ${x.condition}</small><a class="demo-button" href="${x.url}" target="_blank" rel="noopener noreferrer">Open listing and photos ↗</a><a href="${x.catalogUrl}" target="_blank" rel="noopener noreferrer">Factory specification reference ↗</a></article>`).join('');
 results.hidden=false;
 results.innerHTML=`<div class="compare-head"><div><span class="summary-label">JAPAN MARKET · JDM</span><strong>Mark II vs Chaser JZX100</strong><span>Listing snapshots retrieved 2 January 2027 · prices and availability may change</span></div></div><div class="compare-table"><div class="compare-row head"><span>Specification</span><span>Mark II</span><span>Chaser</span></div>${cells}</div><div class="listing-mini">${listingCards}</div><p class="catalog-note">Both examples are modified cars. Factory output is not the measured output of either car. Total prices are domestic Japanese listing prices; shipping, import duties, taxes and registration abroad are not included. Verify condition and availability with the seller.</p>`;
}
document.querySelector('#compareJapan').onclick=showJapanComparison;
showJapanComparison();
