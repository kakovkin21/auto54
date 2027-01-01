const listings=[
 {title:'Mitsubishi Lancer Cedia',meta:'2000 · 1.5 L · petrol · automatic\nBerlin · 57 km by road',price:'320 000 €',source:'Drom · 18 minutes ago',tag:'LANCER'},
 {title:'Toyota Corolla RunX',meta:'2002 · 1.5 L · petrol · automatic\nPotsdam · 28 km by road',price:'465 000 €',source:'Drom · 42 minutes ago',tag:'COROLLA'},
 {title:'Honda Civic Ferio',meta:'2001 · 1.5 L · petrol · automatic\nLeipzig · 35 km by road',price:'398 000 €',source:'Auto.ru · 1 hour ago',tag:'CIVIC'}
];
const cards=document.querySelector('#cards');
function render(){cards.innerHTML=listings.map(x=>`<article class="car"><div class="car-img">${x.tag}</div><div class="car-body"><h3>${x.title}</h3><div class="meta">${x.meta.replace('\n','<br>')}</div><div class="price">${x.price}</div><div class="source">${x.source}</div></div></article>`).join('')}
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
