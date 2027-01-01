const listings=[
 {title:'Mitsubishi Lancer Cedia',meta:'2000 · 1.5 L · petrol · automatic\nBerlin · 57 km by road',price:'320 000 €',source:'Drom · 18 minutes ago',tag:'LANCER'},
 {title:'Toyota Corolla RunX',meta:'2002 · 1.5 L · petrol · automatic\nPotsdam · 28 km by road',price:'465 000 €',source:'Drom · 42 minutes ago',tag:'COROLLA'},
 {title:'Honda Civic Ferio',meta:'2001 · 1.5 L · petrol · automatic\nLeipzig · 35 km by road',price:'398 000 €',source:'Auto.ru · 1 hour ago',tag:'CIVIC'}
];
const cards=document.querySelector('#cards');
function render(){cards.innerHTML=listings.map((x,i)=>`<article class="car" data-catalog="${i===0}"><div class="car-img">${x.tag}</div><div class="car-body"><h3>${x.title}</h3><div class="meta">${x.meta.replace('\n','<br>')}</div><div class="price">${x.price}</div><div class="source">${x.source}${i===0?' · Open catalog →':''}</div></div></article>`).join('')}
render();
document.querySelector('#search').onclick=()=>{const model=document.querySelector('#model').value||'cars';document.querySelector('#resultTitle').textContent=`Results for “${model}”`;document.querySelector('#search').textContent='Search updated ✓';setTimeout(()=>document.querySelector('#search').innerHTML='Show listings <span>→</span>',1500)};
document.querySelector('#reset').onclick=()=>{document.querySelector('#model').value='Mitsubishi Lancer Cedia';document.querySelector('#price').value='600000';document.querySelector('#city').value='Berlin';document.querySelector('#radius').value='180 km';document.querySelector('#resultTitle').textContent='Matching listings'};
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>c.classList.toggle('active'));

const vinInput=document.querySelector('#vin');
const vinResults=document.querySelector('#vinResults');
const vinStatus=document.querySelector('#vinStatus');
const lancerDemo=document.querySelector('#lancerDemo');
const wmiMap={WVW:'Volkswagen',WVG:'Volkswagen',JHM:'Honda',JTD:'Toyota',JTDB:'Toyota',JMB:'Mitsubishi',JH4:'Acura',KMH:'Hyundai',KNA:'Kia',WDB:'Mercedes-Benz',WBA:'BMW','1HG':'Honda','1N4':'Nissan','2T1':'Toyota'};
function normalizeVin(value){return value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,17)}
vinInput.addEventListener('input',()=>{vinInput.value=normalizeVin(vinInput.value);vinStatus.textContent=`${vinInput.value.length}/17 characters`});
lancerDemo.onclick=()=>{vinInput.value='JMBXDM54CEDA00001';document.querySelector('#market').value='Germany';document.querySelector('#category').value='All parts';vinStatus.textContent='Demo VIN loaded · synthetic example';vinStatus.style.color='#64748b';document.querySelector('#vinSearch').click()};
document.querySelector('#vinSearch').onclick=()=>{
 const vin=normalizeVin(vinInput.value); vinInput.value=vin;
 if(vin.length!==17){vinStatus.textContent='Enter a valid 17-character VIN';vinStatus.style.color='#c2410c';vinResults.hidden=true;return}
 const make=wmiMap[vin.slice(0,3)]||'Vehicle manufacturer'; const market=document.querySelector('#market').value; const category=document.querySelector('#category').value;
 vinStatus.textContent='VIN format accepted';vinStatus.style.color='#16834b';vinResults.hidden=false;
 const parts=[['Front brake pads','OEM-compatible reference','€34–€68'],['Cabin air filter','Vehicle-specific fitment','€12–€29'],['Front suspension arm','Verify trim and axle','€76–€145']];
 vinResults.innerHTML=`<div class="vin-summary"><div><strong>${make} vehicle</strong><span>VIN ${vin} · Market: ${market} · Category: ${category}</span></div><span>Demo catalog results</span></div><div class="part-list">${parts.map(p=>`<article class="part"><strong>${p[0]}</strong><p>${p[1]}</p><div class="part-price">${p[2]}</div></article>`).join('')}</div>`;
};

const catalog=document.querySelector('#vehicleCatalog');
const partsTable=document.querySelector('#partsTable');
const systemTitle=document.querySelector('#systemTitle');
const catalogParts={power:[['Engine mounting','MR491479','CS2A / CS5A'],['Transmission mounting','MR554244','CS2A / CS5A'],['Engine mount kit','MR403666','CS2A'],['Transmission mount','MR961540','CS5A']],front:[['Front wheel hub bolt','MU140067','CS2A'],['Front wheel bearing','MR403500','CS2A'],['Front knuckle LH','MR403405','CS2A'],['Front knuckle RH','MR403406','CS2A'],['Front wheel hub assembly','MB948961','CS2A'],['Front hub snap ring','MB808445','CS2A']],brakes:[['Front brake disc','MR449770','CS2A'],['Front brake disc','MR449771','CS2A'],['Brake disc cover LH','MR407861','CS2A'],['Brake disc cover RH','MR407862','CS2A']],body:[['Body and trim','Catalog link','Verify frame'],['Interior trim','Catalog link','Verify grade'],['Exterior panels','Catalog link','Verify market']]};
function showParts(key){const names={power:'Power train · sample OEM references',front:'Front axle and hub · sample OEM references',brakes:'Brake components · sample OEM references',body:'Body and interior · catalog integration points'};systemTitle.textContent=names[key];partsTable.innerHTML='<div class="part-row head"><span>Component</span><span>OEM reference</span><span>Fitment</span></div>'+catalogParts[key].map(p=>`<div class="part-row"><span>${p[0]}</span><span class="part-number">${p[1]}</span><span>${p[2]}</span></div>`).join('')}
showParts('power');
document.querySelectorAll('.car[data-catalog="true"]').forEach(card=>card.addEventListener('click',()=>{catalog.hidden=false;catalog.scrollIntoView({behavior:'smooth',block:'start'})}));
document.querySelector('#closeCatalog').onclick=()=>{catalog.hidden=true};
document.querySelectorAll('.system').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.system').forEach(x=>x.classList.remove('active'));btn.classList.add('active');showParts(btn.dataset.system)}));
