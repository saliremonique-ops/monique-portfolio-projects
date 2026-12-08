const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const sessions=[{"day": "Tuesday", "subject": "ITEC 80", "instructor": "DECIPULO", "room": "TBA 4", "start": "07:00", "end": "09:00", "type": "blue"}, {"day": "Tuesday", "subject": "DCIT 60", "instructor": "OCAMPO", "room": "305", "start": "09:00", "end": "10:30", "type": "blue"}, {"day": "Tuesday", "subject": "INSY 55", "instructor": "CARVAJAL", "room": "CL 1", "start": "11:00", "end": "12:30", "type": "gold"}, {"day": "Tuesday", "subject": "ITEC 80", "instructor": "DECIPULO", "room": "Not specified", "start": "14:00", "end": "15:00", "type": "green"}, {"day": "Tuesday", "subject": "ITEC 90", "instructor": "BELLEZA", "room": "TBA 4", "start": "15:00", "end": "17:00", "type": "blue"}, {"day": "Wednesday", "subject": "DCIT 60", "instructor": "OCAMPO", "room": "Not specified", "start": "09:00", "end": "10:00", "type": "green"}, {"day": "Wednesday", "subject": "ITEC 85", "instructor": "Not specified", "room": "DCS 2", "start": "10:00", "end": "11:00", "type": "green"}, {"day": "Wednesday", "subject": "ITEC 90", "instructor": "BELLEZA", "room": "Not specified", "start": "15:00", "end": "16:30", "type": "green"}, {"day": "Friday", "subject": "ITEC 80", "instructor": "DECIPULO", "room": "CL 2", "start": "07:00", "end": "09:00", "type": "gold"}, {"day": "Friday", "subject": "ITEC 90", "instructor": "BELLEZA", "room": "CL 2", "start": "09:00", "end": "10:30", "type": "gold"}, {"day": "Friday", "subject": "INSY 55", "instructor": "CARVAJAL", "room": "301", "start": "11:00", "end": "12:30", "type": "blue"}, {"day": "Friday", "subject": "ITEC 85", "instructor": "Not specified", "room": "305", "start": "15:00", "end": "17:00", "type": "blue"}, {"day": "Friday", "subject": "ITEC 85", "instructor": "Not specified", "room": "CL 1", "start": "17:00", "end": "19:00", "type": "gold"}, {"day": "Saturday", "subject": "DCIT 26", "instructor": "Not specified", "room": "CL 4", "start": "07:00", "end": "09:00", "type": "gold"}, {"day": "Saturday", "subject": "DCIT 26", "instructor": "Not specified", "room": "305", "start": "09:00", "end": "10:30", "type": "blue"}, {"day": "Saturday", "subject": "INSY 55", "instructor": "CARVAJAL", "room": "Not specified", "start": "10:30", "end": "11:30", "type": "green"}, {"day": "Saturday", "subject": "DCIT 26", "instructor": "Not specified", "room": "DCS 1", "start": "11:30", "end": "12:30", "type": "green"}];
const dayTabs=document.querySelector('#day-tabs');
const grid=document.querySelector('#timetable-grid');
const todayList=document.querySelector('#today-list');
const now=new Date();
const dayName=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][now.getDay()];
let selected=days.includes(dayName)?dayName:'Tuesday';
const fmt=t=>{let [h,m]=t.split(':').map(Number);const ap=h>=12?'PM':'AM';h=h%12||12;return `${h}:${String(m).padStart(2,'0')} ${ap}`};
const mins=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const start=7*60,end=21*60,step=30,slots=(end-start)/step;
function makeTabs(){dayTabs.innerHTML='';days.forEach(d=>{const b=document.createElement('button');b.className='day-tab'+(d===selected?' active':'');b.textContent=d.slice(0,3);b.setAttribute('role','tab');b.setAttribute('aria-selected',d===selected?'true':'false');b.addEventListener('click',()=>{selected=d;render();});dayTabs.append(b)})}
function makeGrid(){
 grid.innerHTML='<div class="time-head">TIME</div>'+days.map(d=>`<div class="day-head">${d.slice(0,3).toUpperCase()}</div>`).join('');
 for(let i=0;i<slots;i++){const t=start+i*step,h=Math.floor(t/60),m=t%60,label=`${String(h%12||12).padStart(2,'0')}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`;
  const time=document.createElement('div');time.className='time-label';time.textContent=label;grid.append(time);
  days.forEach(d=>{const c=document.createElement('div');c.className='time-cell'+(d===selected?' selected-day':'');grid.append(c)});
 }
 sessions.filter(s=>s.day===selected).forEach(s=>{
  const dayIndex=days.indexOf(s.day),startSlot=(mins(s.start)-start)/step,duration=(mins(s.end)-mins(s.start))/step;
  const block=document.createElement('div');block.className=`class-block ${s.type}`;
  block.style.gridColumn=String(dayIndex+2);block.style.gridRow=`${startSlot+2}/span ${duration}`;
  block.innerHTML=`<strong>${s.subject}</strong><span>${s.instructor}</span><span class="room">${s.room}</span>`;
  if(s.day===dayName&&mins(s.start)<=now.getHours()*60+now.getMinutes()&&mins(s.end)>now.getHours()*60+now.getMinutes())block.classList.add('now');
  else if(s.day===dayName&&mins(s.end)<=now.getHours()*60+now.getMinutes())block.classList.add('past');
  grid.append(block);
 });
}
function renderToday(){
 const todays=sessions.filter(s=>s.day===dayName).sort((a,b)=>mins(a.start)-mins(b.start));
 document.querySelector('#today-count').textContent=todays.length;
 document.querySelector('#today-label').textContent=dayName==='Sunday'?'No scheduled classes':'Classes scheduled today';
 document.querySelector('#today-date').textContent=now.toLocaleDateString('en-PH',{weekday:'long',month:'short',day:'numeric'});
 todayList.innerHTML='';
 if(!todays.length){todayList.innerHTML='<div class="today-empty">No classes are listed for today. Enjoy your free day or use the weekly timetable to plan ahead.</div>';return}
 todays.forEach(s=>{const item=document.createElement('article');item.className='today-item';const time=document.createElement('div');time.className='time';time.textContent=`${fmt(s.start)} – ${fmt(s.end)}`;const title=document.createElement('b');title.textContent=s.subject;const detail=document.createElement('small');detail.textContent=`${s.instructor} · ${s.room}`;item.append(time,title,detail);todayList.append(item)});
}
function render(){makeTabs();makeGrid();document.querySelector('#day-summary').textContent=`${selected}: ${sessions.filter(s=>s.day===selected).length} scheduled class session(s)`;}
function tick(){const d=new Date();document.querySelector('#clock').textContent=d.toLocaleTimeString('en-PH',{hour12:true});}
document.querySelector('#subject-count').textContent=new Set(sessions.map(s=>s.subject)).size;
document.querySelector('#session-count').textContent=sessions.length;
renderToday();render();tick();setInterval(tick,1000);
