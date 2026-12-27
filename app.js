const $=s=>document.querySelector(s);
const today=new Date();
const dateLabel=today.toLocaleDateString('ru-RU',{day:'numeric',month:'long',weekday:'long'});
const key='pulse_youth_v2';
const defaults={
 events:[
  {id:1,title:'Молодёжное служение',date:nextDate(2),time:'18:00',place:'Церковь',desc:'Вечер поклонения, общения и Божьего слова.'},
  {id:2,title:'Вечер настольных игр',date:nextDate(5),time:'17:00',place:'Молодёжный зал',desc:'Приходи провести время вместе!'}
 ],
 plans:[
  {id:'gospel',title:'Евангелие за 30 дней',desc:'Познакомься ближе с жизнью и учением Иисуса.',days:30},
  {id:'psalms',title:'Псалмы утешения',desc:'Короткие чтения о надежде, доверии и молитве.',days:14},
  {id:'start',title:'Начни с основ',desc:'Путь по ключевым библейским историям.',days:7}
 ],
 prayers:[],going:[],done:{},comments:{},theme:'light',name:'Друг',admin:false
};
function nextDate(n){let d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}
let data;try{data={...defaults,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{data={...defaults}}
function save(){localStorage.setItem(key,JSON.stringify(data))}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function fmt(d){return new Date(d+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'})}
function setTheme(){document.documentElement.dataset.theme=data.theme;$('#themeToggle').textContent=data.theme==='dark'?'☀':'☾'}
function nav(tab){document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));render(tab)}
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>nav(b.dataset.tab)));
$('#themeToggle').onclick=()=>{data.theme=data.theme==='dark'?'light':'dark';save();setTheme()};
function render(tab='home'){
 setTheme();const v=$('#view');
 if(tab==='home')v.innerHTML=home();
 if(tab==='bible')v.innerHTML=bible();
 if(tab==='events')v.innerHTML=events();
 if(tab==='calendar')v.innerHTML=calendar();
 if(tab==='prayer')v.innerHTML=prayer();
 if(tab==='profile')v.innerHTML=profile();
 bind(tab);
}
function home(){
 const next=[...data.events].sort((a,b)=>a.date.localeCompare(b.date))[0];
 return `<div class="eyebrow">${dateLabel}</div><h1>Рады видеть тебя!<br><span style="color:#6ca9cf">Ты дома.</span></h1>
 <div class="card hero"><div class="eyebrow">ПУЛЬС МОЛОДЁЖИ</div><h2 style="margin-top:8px">Расти в вере.<br>Будь частью семьи.</h2><p>Место, где мы встречаемся с Богом и друг с другом.</p></div>
 <div class="section"><div class="section-head"><h2>Стих дня</h2><span class="tag">Сегодня</span></div><div class="card"><div class="eyebrow">Псалом નો</div><div class="quote">«Господь — Пастырь мой; я ни в чём не буду нуждаться».</div><div class="muted small">Псалом 22:1</div></div></div>
 <div class="section"><div class="section-head"><h2>Ближайшее служение</h2><button class="btn ghost" data-go="events">Все события</button></div>
 ${next?eventMini(next):'<div class="card muted">События пока не добавлены.</div>'}</div>
 <div class="section"><div class="section-head"><h2>Подарок дня</h2><span class="tag">Только для тебя</span></div><div class="card gift row"><div class="gift-icon">🎁</div><div class="grow"><b>У тебя есть послание</b><div class="small">Небольшое напоминание на сегодня</div></div><button class="btn" data-gift>Открыть</button></div></div>
 <div class="section"><div class="section-head"><h2>Жизнь нашей молодёжи</h2><span class="muted small">Фото скоро появятся</span></div><div class="photo-placeholder">✧</div><p class="muted small">Здесь будут фотографии встреч, служений и общих моментов.</p></div>
 <div class="grid2 section"><div class="tile" data-go="bible"><div class="emoji">📖</div><b>Читаем вместе</b><p class="muted small">Библейские планы</p></div><div class="tile" data-go="prayer"><div class="emoji">🤍</div><b>Молитвенные нужды</b><p class="muted small">Поддержим друг друга</p></div></div>`;
}
function eventMini(e){return `<div class="card event-card"><div class="event-date"><b>${new Date(e.date+'T12:00:00').getDate()}</b><small>${new Date(e.date+'T12:00:00').toLocaleDateString('ru-RU',{month:'short'})}</small></div><div class="grow"><b>${esc(e.title)}</b><div class="muted small">${esc(e.time)} · ${esc(e.place)}</div></div><button class="btn secondary" data-going="${e.id}">${data.going.includes(e.id)?'Иду ✓':'Я пойду'}</button></div>`}
function bible(){return `<div class="eyebrow">СЛОВО БОЖЬЕ</div><h1>Читаем вместе</h1><p class="muted">Выбери план, двигайся в своём темпе и делись мыслями.</p>${data.plans.map(p=>`<div class="list-card"><span class="tag">${p.days} дней</span><h3 style="margin-top:10px">${esc(p.title)}</h3><p class="muted small">${esc(p.desc)}</p><div class="progress"><span style="width:${Math.min(100,Object.keys(data.done[p.id]||{}).length/p.days*100)}%"></span></div><div class="row between"><small class="muted">${Object.keys(data.done[p.id]||{}).length} из ${p.days} дней</small><button class="btn secondary" data-plan="${p.id}">Открыть план</button></div></div>`).join('')}<div class="admin-note">Совместные группы чтения и комментарии подключим вместе с общей базой данных. Сейчас это демонстрационный макет на этом устройстве.</div>`}
function events(){return `<div class="eyebrow">БУДЬ ЧАСТЬЮ</div><h1>События</h1><p class="muted">Встречаемся, служим, растём и создаём воспоминания.</p>${data.events.length?data.events.sort((a,b)=>a.date.localeCompare(b.date)).map(e=>`<div class="list-card">${eventMini(e)}<p class="muted small">${esc(e.desc||'')}</p>${data.admin?`<button class="btn ghost" data-edit="${e.id}">Изменить</button> <button class="btn ghost" data-delete="${e.id}">Удалить</button>`:''}</div>`).join(''):'<div class="empty">Пока нет опубликованных событий.</div>'}<div class="section">${data.admin?'<button class="btn full" data-add-event>＋ Добавить событие</button>':'<div class="admin-note">События публикуют только разработчики и администраторы.</div>'}</div>`}
function calendar(){const list=data.events.filter(e=>data.going.includes(e.id)).sort((a,b)=>a.date.localeCompare(b.date));return `<div class="eyebrow">ТВОИ ПЛАНЫ</div><h1>Мой календарь</h1><p class="muted">Здесь собраны события, на которые ты отметил(а), что пойдёшь.</p>${list.length?list.map(e=>`<div class="list-card row"><div class="event-date"><b>${new Date(e.date+'T12:00:00').getDate()}</b><small>${fmt(e.date).split(' ')[1]}</small></div><div class="grow"><b>${esc(e.title)}</b><div class="muted small">${fmt(e.date)} · ${esc(e.time)}</div></div><button class="btn ghost" data-going="${e.id}">Не пойду</button></div>`).join(''):'<div class="empty">Пока нет отмеченных событий.<br>Открой вкладку «События» и нажми «Я пойду».</div>'}`}
function prayer(){return `<div class="eyebrow">МЫ МОЛИМСЯ ДРУГ ЗА ДРУГА</div><h1>Молитвенные нужды</h1><p class="muted">Ты можешь поделиться тем, о чём хочешь попросить молитвы. Имя не требуется.</p><div class="card"><h3>Оставить просьбу</h3><div class="field"><label>Твоя просьба</label><textarea id="prayerText" placeholder="Напиши, о чём мы можем помолиться..."></textarea></div><div class="admin-note">Анонимный режим включён: в этой форме не запрашивается имя или профиль.</div><button class="btn full" data-prayer-submit>Отправить анонимно</button></div><div class="section"><h2>Молимся вместе</h2>${data.prayers.length?data.prayers.map(p=>`<div class="list-card"><div class="row between"><span class="tag">Анонимно</span><small class="muted">${esc(p.date)}</small></div><p>${esc(p.text)}</p><button class="btn secondary" data-prayed="${p.id}">♡ Молюсь за тебя (${p.count||0})</button></div>`).join(''):'<div class="empty">Здесь появятся молитвенные просьбы сообщества.</div>'}</div><div class="admin-note">Важно: в текущей демоверсии просьбы сохраняются только на этом устройстве. Для публикации всем участникам подключим защищённый сервер. Полную техническую анонимность нельзя обещать без проверки настроек сервера и его журналов.</div>`}
function profile(){return `<div class="eyebrow">ТВОЁ ПРОСТРАНСТВО</div><h1>Профиль и настройки</h1><div class="card"><div class="field"><label>Как к тебе обращаться</label><input id="userName" value="${esc(data.name)}" maxlength="40"></div><button class="btn" data-save-profile>Сохранить</button></div><div class="section card"><h3>Внешний вид</h3><p class="muted small">Выбери удобную тему оформления.</p><div class="row"><button class="btn ${data.theme==='light'?'':'secondary'}" data-theme-choice="light">☀ Светлая</button><button class="btn ${data.theme==='dark'?'':'secondary'}" data-theme-choice="dark">☾ Тёмная</button></div></div><div class="section card"><h3>Для разработчиков</h3><p class="muted small">Демонстрационный режим управления событиями. В рабочей версии доступ должен проверяться сервером, а не только переключателем в браузере.</p><button class="btn ghost" data-admin>${data.admin?'Выйти из демо-режима':'Открыть демо-режим разработчика'}</button></div><div class="section admin-note">Версия проекта: концепт ПУЛЬС • Молодёжная церковь.</div>`}
function giftModal(){const gifts=[['Ты важен. Твоя жизнь имеет ценность.','Иеремия 29:11'],['Даже маленький шаг веры имеет значение.','Притчи 3:5–6'],['Сегодня можно начать заново. Божья милость обновляется.','Плач Иеремии 3:22–23'],['Ты не проходишь свой путь один.','Исаия 41:10'],['Пусть любовь будет заметна в твоих словах и делах.','1 Коринфянам 16:14']];let seed=(new Date().toDateString()+data.name).split('').reduce((a,c)=>a+c.charCodeAt(0),0);let g=gifts[seed%gifts.length];$('#modalRoot').innerHTML=`<div class="modal-backdrop" data-close><div class="modal card" onclick="event.stopPropagation()"><div class="gift-icon">🎁</div><div class="eyebrow" style="margin-top:14px">ТВОЙ ПОДАРОК НА СЕГОДНЯ</div><h2>${g[0]}</h2><p class="muted">${g[1]}</p><button class="btn full" data-close-btn>Спасибо 🤍</button></div></div>`;$('#modalRoot').querySelectorAll('[data-close],[data-close-btn]').forEach(x=>x.onclick=()=>$('#modalRoot').innerHTML='')}
function openPlan(id){const p=data.plans.find(x=>x.id===id);let done=data.done[id]||{};$('#modalRoot').innerHTML=`<div class="modal-backdrop" data-close><div class="modal card" onclick="event.stopPropagation()"><div class="eyebrow">ПЛАН ЧТЕНИЯ</div><h2>${esc(p.title)}</h2><p class="muted">${esc(p.desc)}</p>${Array.from({length:p.days},(_,i)=>`<label class="checkline list-card"><input type="checkbox" data-day="${i+1}" ${done[i+1]?'checked':''}> День ${i+1} · ${i===0?'Начало пути':'Продолжай читать'}</label>`).join('')}<div class="admin-note">В демонстрации дни — отметки прогресса. Тексты Писания и совместные комментарии подключаются на следующем этапе.</div><button class="btn full" data-close-btn>Готово</button></div></div>`;$('#modalRoot').querySelector('[data-close]').onclick=()=>$('#modalRoot').innerHTML='';$('#modalRoot').querySelector('[data-close-btn]').onclick=()=>$('#modalRoot').innerHTML='';$('#modalRoot').querySelectorAll('[data-day]').forEach(c=>c.onchange=()=>{data.done[id]=data.done[id]||{};if(c.checked)data.done[id][c.dataset.day]=true;else delete data.done[id][c.dataset.day];save()})}
function eventForm(e){$('#modalRoot').innerHTML=`<div class="modal-backdrop"><div class="modal card"><h2>${e?'Изменить событие':'Новое событие'}</h2><div class="field"><label>Название</label><input id="evTitle" value="${esc(e?.title||'')}"></div><div class="field"><label>Дата</label><input id="evDate" type="date" value="${e?.date||nextDate(7)}"></div><div class="field"><label>Время</label><input id="evTime" type="time" value="${e?.time||'18:00'}"></div><div class="field"><label>Место</label><input id="evPlace" value="${esc(e?.place||'')}"></div><div class="field"><label>Описание</label><textarea id="evDesc">${esc(e?.desc||'')}</textarea></div><button class="btn full" data-save-event>Сохранить событие</button><button class="btn ghost full" data-close-event style="margin-top:8px">Отмена</button></div></div>`;$('#modalRoot').querySelector('[data-close-event]').onclick=()=>$('#modalRoot').innerHTML='';$('#modalRoot').querySelector('[data-save-event]').onclick=()=>{let obj={id:e?.id||Date.now(),title:$('#evTitle').value.trim(),date:$('#evDate').value,time:$('#evTime').value,place:$('#evPlace').value.trim(),desc:$('#evDesc').value.trim()};if(!obj.title||!obj.date)return alert('Укажи название и дату.');if(e)data.events=data.events.map(x=>x.id===e.id?obj:x);else data.events.push(obj);save();$('#modalRoot').innerHTML='';nav('events')}}
function bind(tab){
 vclick('[data-go]',el=>nav(el.dataset.go));
 vclick('[data-gift]',giftModal);
 vclick('[data-plan]',el=>openPlan(el.dataset.plan));
 vclick('[data-going]',el=>{let id=Number(el.dataset.going);data.going=data.going.includes(id)?data.going.filter(x=>x!==id):[...data.going,id];save();render(tab)});
 vclick('[data-prayed]',el=>{let p=data.prayers.find(x=>x.id===el.dataset.prayed);if(p){p.count=(p.count||0)+1;save();render(tab)}});
 vclick('[data-prayer-submit]',()=>{let t=$('#prayerText').value.trim();if(!t)return alert('Напиши молитвенную просьбу.');data.prayers.unshift({id:String(Date.now()),text:t,date:dateLabel,count:0});save();render('prayer')});
 vclick('[data-save-profile]',()=>{data.name=$('#userName').value.trim()||'Друг';save();alert('Профиль сохранён.')});
 vclick('[data-theme-choice]',el=>{data.theme=el.dataset.themeChoice;save();setTheme();render(tab)});
 vclick('[data-admin]',()=>{data.admin=!data.admin;save();render('profile')});
 vclick('[data-add-event]',()=>eventForm());
 vclick('[data-edit]',el=>eventForm(data.events.find(e=>e.id===Number(el.dataset.edit))));
 vclick('[data-delete]',el=>{if(confirm('Удалить событие?')){data.events=data.events.filter(e=>e.id!==Number(el.dataset.delete));data.going=data.going.filter(id=>id!==Number(el.dataset.delete));save();render('events')}});
}
function vclick(sel,fn){document.querySelectorAll(sel).forEach(el=>el.addEventListener('click',()=>fn(el)))}
render();
const tg=window.Telegram?.WebApp;if(tg){tg.ready();tg.expand()}
