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
