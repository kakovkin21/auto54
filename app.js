const listings=[
 {title:'Mitsubishi Lancer Cedia',meta:'2000 · 1.5 л · бензин · автомат\nБердск · 57 км по дороге',price:'320 000 ₽',source:'Drom · 18 минут назад',tag:'LANCER'},
 {title:'Toyota Corolla RunX',meta:'2002 · 1.5 л · бензин · автомат\nКольцово · 28 км по дороге',price:'465 000 ₽',source:'Drom · 42 минуты назад',tag:'COROLLA'},
 {title:'Honda Civic Ferio',meta:'2001 · 1.5 л · бензин · автомат\nОбь · 35 км по дороге',price:'398 000 ₽',source:'Авто.ру · 1 час назад',tag:'CIVIC'}
];
const cards=document.querySelector('#cards');
function render(){cards.innerHTML=listings.map(x=>`<article class="car"><div class="car-img">${x.tag}</div><div class="car-body"><h3>${x.title}</h3><div class="meta">${x.meta.replace('\n','<br>')}</div><div class="price">${x.price}</div><div class="source">${x.source}</div></div></article>`).join('')}
render();
document.querySelector('#search').onclick=()=>{const model=document.querySelector('#model').value||'автомобили';document.querySelector('#resultTitle').textContent=`Результаты для «${model}»`;document.querySelector('#search').textContent='Поиск обновлён ✓';setTimeout(()=>document.querySelector('#search').innerHTML='Показать объявления <span>→</span>',1500)};
document.querySelector('#reset').onclick=()=>{document.querySelector('#model').value='Mitsubishi Lancer Cedia';document.querySelector('#price').value='600000';document.querySelector('#city').value='Новосибирск';document.querySelector('#radius').value='180 км';document.querySelector('#resultTitle').textContent='Подходящие объявления'};
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>c.classList.toggle('active'));
