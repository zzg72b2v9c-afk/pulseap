(() => {
  const $ = id => document.getElementById(id);
  const tg = window.Telegram?.WebApp;
  if (tg) { tg.ready(); tg.expand(); try { tg.setHeaderColor('#10131d'); tg.setBackgroundColor('#10131d'); } catch(e) {} }

  const defaults = [
    {id:1,text:'Составить план на день',done:false},
    {id:2,text:'Уделить 15 минут себе',done:false},
    {id:3,text:'Узнать что-нибудь новое',done:false}
  ];
  let state;
  try { state = JSON.parse(localStorage.getItem('pulseData')) || {}; } catch(e) { state = {}; }
  state.tasks = Array.isArray(state.tasks) ? state.tasks : defaults;
  state.name = state.name || tg?.initDataUnsafe?.user?.first_name || 'Пользователь';
  state.bio = state.bio || '';
  state.likes = Number(state.likes || 0);
  const save = () => localStorage.setItem('pulseData', JSON.stringify(state));
  const initials = name => (name.trim()[0] || 'U').toUpperCase();
  const toast = msg => { $('toast').textContent=msg; $('toast').classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>$('toast').classList.remove('show'),1900); };
  const completed = () => state.tasks.filter(t=>t.done).length;

  function render() {
    const done=completed(), total=state.tasks.length, pct=total?Math.round(done/total*100):0;
    $('helloName').textContent=state.name.split(' ')[0];
    $('topAvatar').textContent=initials(state.name);
    $('profileAvatar').textContent=initials(state.name);
    $('profileName').textContent=state.name;
    $('profileHandle').textContent=tg?.initDataUnsafe?.user?.username ? '@'+tg.initDataUnsafe.user.username : (state.bio || '@telegram_user');
    $('nameInput').value=state.name;
    $('bioInput').value=state.bio;
    $('doneCount').textContent=done; $('profileDone').textContent=done;
    $('likeCount').textContent=state.likes; $('profileLikes').textContent=state.likes;
    $('progressLabel').textContent=pct+'%'; $('progressBar').style.width=pct+'%';
    $('progressHint').textContent=total===0?'Добавь первую задачу':done===total?'Отлично! Все задачи выполнены 🎉':`Осталось ${total-done} ${plural(total-done,'задача','задачи','задач')}`;
    $('taskTotal').textContent=total+' '+plural(total,'задача','задачи','задач');
    $('taskList').innerHTML='';
    state.tasks.forEach(task=>{
      const el=document.createElement('div'); el.className='task-item'+(task.done?' done':'');
      const check=document.createElement('button'); check.className='task-check'; check.textContent='✓'; check.setAttribute('aria-label','Отметить задачу');
      check.onclick=()=>{task.done=!task.done;save();render();};
      const label=document.createElement('b'); label.textContent=task.text;
      const del=document.createElement('button'); del.className='task-delete'; del.textContent='×'; del.setAttribute('aria-label','Удалить задачу');
      del.onclick=()=>{state.tasks=state.tasks.filter(t=>t.id!==task.id);save();render();toast('Задача удалена');};
      el.append(check,label,del); $('taskList').append(el);
    });
  }
  function plural(n,a,b,c){const x=n%10,y=n%100;return y>=11&&y<=14?c:x===1?a:x>=2&&x<=4?b:c;}
  function go(page) {
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    $(page+'Page').classList.add('active');
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('selected',b.dataset.page===page));
    window.scrollTo({top:0,behavior:'smooth'});
  }
  document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
  document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
  $('topAvatar').onclick=()=>go('profile');
  $('addTaskBtn').onclick=()=>{
    const text=$('newTask').value.trim(); if(!text){toast('Напиши название задачи');return;}
    state.tasks.push({id:Date.now(),text,done:false}); $('newTask').value='';save();render();toast('Задача добавлена');
  };
  $('newTask').addEventListener('keydown',e=>{if(e.key==='Enter')$('addTaskBtn').click();});
  $('saveProfile').onclick=()=>{
    const name=$('nameInput').value.trim()||'Пользователь';
    state.name=name;state.bio=$('bioInput').value.trim();save();render();toast('Профиль обновлён');
  };
  $('notifyToggle').onchange=e=>toast(e.target.checked?'Уведомления включены в демо':'Уведомления выключены в демо');
  $('compactToggle').onchange=e=>document.body.classList.toggle('compact',e.target.checked);
  $('resetData').onclick=()=>{
    if(!confirm('Сбросить задачи и профиль к начальным значениям?'))return;
    localStorage.removeItem('pulseData');state={tasks:defaults.map(x=>({...x})),name:tg?.initDataUnsafe?.user?.first_name||'Пользователь',bio:'',likes:0};save();render();toast('Демо-данные сброшены');
  };
  $('todayDate').textContent=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short'}).format(new Date());
  // Small interactive reaction: tap the daily ideas card to give yourself a reaction.
  document.querySelectorAll('.idea-card').forEach(card=>card.addEventListener('click',()=>{state.likes++;save();render();toast('+1 реакция — так держать!');}));
  if(tg?.initDataUnsafe?.user?.photo_url){$('profileAvatar').style.backgroundImage=`url("${tg.initDataUnsafe.user.photo_url}")`;$('profileAvatar').style.backgroundSize='cover';$('profileAvatar').textContent='';}
  render();
})();