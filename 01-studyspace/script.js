const form=document.querySelector('#task-form'), input=document.querySelector('#task-input'), priority=document.querySelector('#priority');
const list=document.querySelector('#task-list'), empty=document.querySelector('#empty');
let tasks=JSON.parse(localStorage.getItem('studyspace-tasks')||'[]'), filter='all';
document.querySelector('#today').textContent=new Date().toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
function save(){localStorage.setItem('studyspace-tasks',JSON.stringify(tasks));render()}
function render(){
  const visible=tasks.filter(t=>filter==='all'||(filter==='active'&&!t.done)||(filter==='done'&&t.done));
  list.innerHTML='';
  visible.forEach(t=>{const li=document.createElement('li');li.className='task'+(t.done?' done':'');
    const check=document.createElement('input');check.type='checkbox';check.checked=t.done;check.setAttribute('aria-label','Mark task complete');check.addEventListener('change',()=>{t.done=check.checked;save()});
    const label=document.createElement('label');label.textContent=t.text;
    const badge=document.createElement('span');badge.className='priority '+t.priority;badge.textContent=t.priority;
    const del=document.createElement('button');del.className='remove';del.textContent='×';del.setAttribute('aria-label','Delete task');del.addEventListener('click',()=>{tasks=tasks.filter(x=>x.id!==t.id);save()});
    li.append(check,label,badge,del);list.append(li);
  });
  empty.hidden=visible.length>0;document.querySelector('#count').textContent=tasks.length+' task'+(tasks.length===1?'':'s');
  const done=tasks.filter(t=>t.done).length,pct=tasks.length?Math.round(done/tasks.length*100):0;
  document.querySelector('#progress-label').textContent=pct+'% completed';document.querySelector('#progress-bar').style.width=pct+'%';
}
form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text)return;tasks.unshift({id:Date.now(),text,priority:priority.value,done:false});input.value='';save();input.focus()});
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()}));
render();
