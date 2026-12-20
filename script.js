// ===== РАСПИСАНИЕ =====
const DAYS = {
  1: { name:"Понедельник",
    lessons: [
      ["08:30","09:15","Разговоры о важном","205"],
      ["09:30","10:15","География","310"],
      ["10:30","11:15","Практикум по математике","201"],
      ["11:30","12:15","Русский язык","209"],
      ["12:35","13:20","История","302"],
      ["13:40","14:25","Физика","205"]
    ],
    dops: [["19:20","Английский и русский"]]
  },
  2: { name:"Вторник",
    lessons: [
      ["08:30","09:15","Литература","209"],
      ["09:30","10:15","Русский язык","209"],
      ["10:30","11:15","История","302"],
      ["11:30","12:15","Английский язык","210"],
      ["12:35","13:20","Музыка","301"],
      ["13:40","14:25","Математика","201"]
    ],
    dops: [["17:20","Бассейн"]]
  },
  3: { name:"Среда",
    lessons: [
      ["08:30","09:15","Литература","209"],
      ["09:30","10:15","Физра","306"],
      ["10:30","11:15","Английский язык","302"],
      ["11:30","12:15","История","201"],
      ["12:35","13:20","Математика","201"],
      ["13:40","14:25","Русский язык","209"]
    ],
    dops: []
  },
  4: { name:"Четверг",
    lessons: [
      ["08:30","09:15","Литература","209"],
      ["09:30","10:15","Изо","102"],
      ["10:30","11:15","Труды","110"],
      ["11:30","12:15","Труды","110"],
      ["12:35","13:20","Математика","201"],
      ["13:40","14:25","Английский","310"],
      ["14:40","15:25","Русский язык","209"]
    ],
    dops: [["18:20","Английский, русский"]]
  },
  5: { name:"Пятница",
    lessons: [
      ["08:30","09:15","Биология","310"],
      ["09:30","10:15","Русский язык","209"],
      ["10:30","11:15","Математика","201"],
      ["11:30","12:15","Физра","306"],
      ["12:35","13:20","Математика","201"],
      ["13:40","14:25","Русский язык","209"]
    ],
    dops: [["17:20","Бассейн"]]
  }
};

const BUSES_SCHOOL = [
  "06:34","06:54","07:14","07:30","07:46","08:02","08:18","08:34","08:49",
  "09:05","09:21","09:54","10:28","10:57","11:26","11:54","12:14","12:34",
  "12:54","13:14","13:39","13:54","14:14","14:34","14:54","15:14","15:39",
  "16:04","16:24","16:44","17:04","17:24","17:49","18:09","18:29","18:49",
  "19:19","19:54","20:29","21:04","21:39","22:14"
];

const BUSES_HOME = [
  "05:55","06:15","06:34","06:48","07:01","07:16","07:30","07:44","07:58",
  "08:14","08:30","08:48","09:19","09:50","10:21","10:52","11:23","11:54",
  "12:25","12:56","13:27","13:58","14:29","15:00","15:31","16:02","16:18",
  "16:34","16:50","17:06","17:22","17:38","17:54","18:10","18:26","18:49",
  "19:13","19:38","20:04","20:30","20:56","21:22"
];

const TUTORS = [
  { day:"Пн", time:"19:20", name:"Английский и русский", place:"доп" },
  { day:"Вт", time:"17:20", name:"Бассейн", place:"доп" },
  { day:"Чт", time:"18:20", name:"Английский, русский", place:"доп" },
  { day:"Пт", time:"17:20", name:"Бассейн", place:"доп" }
];

// ===== УТИЛИТЫ =====
function toMin(t){ const [h,m]=t.split(":").map(Number); return h*60+m; }
function nowMin(){ const d=new Date(); return d.getHours()*60+d.getMinutes(); }
function diffText(min){
  if(min<=0) return "уже идёт";
  const h=Math.floor(min/60), m=min%60;
  if(h>0) return "через "+h+" ч "+(m?m+" мин":"");
  return "через "+m+" мин";
}
function todayKey(){ const d=new Date().getDay(); return d===0||d===6?null:d; }

// ===== ГЛАВНЫЙ ЭКРАН =====
function render(){
  const key = todayKey();
  const now = nowMin();
  const day = key ? DAYS[key] : null;

  const nowEl = document.getElementById("nowContent");
  let current = null;
  if(day){
    for(const l of day.lessons){
      if(now>=toMin(l[0]) && now<toMin(l[1])){ current={...l,type:"урок"}; break; }
    }
    if(!current){
      for(const d of day.dops){
        if(now>=toMin(d[0]) && now<toMin(d[0])+45){ current={...d,type:"доп"}; break; }
      }
    }
  }
  if(current){
    nowEl.className="";
    if(current.type==="урок"){
      nowEl.innerHTML = `<div class="big">${current[2]}</div>
        <div class="sub">каб. ${current[3]}</div>
        <div class="time">${current[0]} – ${current[1]}</div>
        <div class="countdown">до конца: ${diffText(toMin(current[1])-now).replace("через ","")}</div>`;
    } else {
      nowEl.innerHTML = `<div class="big">${current[1]}</div>
        <div class="sub">доп</div>
        <div class="time">начало ${current[0]}</div>`;
    }
  } else {
    nowEl.className="empty";
    nowEl.textContent = key ? "Сейчас ничего нет" : "Выходной";
  }

  const nextName=document.getElementById("nextName");
  const nextRoom=document.getElementById("nextRoom");
  const nextTime=document.getElementById("nextTime");
  const nextCd=document.getElementById("nextCountdown");
  let next=null;
  if(day){
    for(const l of day.lessons){
      if(toMin(l[0])>now){ next=l; break; }
    }
  }
  if(next){
    nextName.textContent=next[2];
    nextRoom.textContent="кабинет "+next[3];
    nextTime.textContent=next[0]+" – "+next[1];
    nextCd.textContent=diffText(toMin(next[0])-now);
  } else {
    nextName.textContent="—"; nextRoom.textContent=""; nextTime.textContent="";
    nextCd.textContent= key?"Уроков больше нет":"Выходной";
  }

  const dopEl=document.getElementById("dopContent");
  if(day && day.dops.length){
    const upcoming=day.dops.filter(d=>toMin(d[0])+45>now);
    if(upcoming.length){
      dopEl.className="";
      dopEl.innerHTML = upcoming.map(d=>
        `<div class="big" style="font-size:18px">${d[1]}</div>
         <div class="time">начало в ${d[0]}</div>
         <div class="countdown">${diffText(toMin(d[0])-now)}</div>`
      ).join("<hr style='border:none;border-top:1px solid rgba(255,255,255,.1);margin:10px 0'>");
    } else {
      dopEl.className="empty"; dopEl.textContent="Допы на сегодня закончились";
    }
  } else {
    dopEl.className="empty";
    dopEl.textContent = key ? "Допов нет" : "Выходной";
  }

  const busEl=document.getElementById("busContent");
  const list = homeBusSource === "home" ? BUSES_HOME : BUSES_SCHOOL;
  const upcomingBuses=list.filter(t=>toMin(t)>now).slice(0,2);
  if(upcomingBuses.length){
    busEl.className="";
    busEl.innerHTML = upcomingBuses.map(t=>
      `<div class="bus">
         <span class="num">№ 1064</span>
         <span class="t">${t}</span>
         <span class="in">${diffText(toMin(t)-now)}</span>
       </div>`
    ).join("");
  } else {
    busEl.className="empty";
    busEl.textContent="Автобусов больше нет";
  }
}

// ===== ПЕРЕКЛЮЧАТЕЛЬ НА ГЛАВНОЙ =====
let homeBusSource = "school";
function setHomeBus(src){
  homeBusSource = src;
  document.getElementById("homeSchool").classList.toggle("active", src==="school");
  document.getElementById("homeHome").classList.toggle("active", src==="home");
  render();
}

// ===== ПАНЕЛЬ =====
const TABS = [
  { id:"1", title:"Пн" }, { id:"2", title:"Вт" }, { id:"3", title:"Ср" },
  { id:"4", title:"Чт" }, { id:"5", title:"Пт" },
  { id:"tutors", title:"Репетиторы" },
  { id:"buses", title:"Автобусы" }
];
let activeTab = "1";
let busSource = "school";

function openOverlay(){
  document.getElementById("overlay").classList.add("open");
  buildTabs();
  renderTab(activeTab);
}
function closeOverlay(){
  document.getElementById("overlay").classList.remove("open");
}
function buildTabs(){
  const el = document.getElementById("tabs");
  el.innerHTML = TABS.map(t=>
    `<button class="tab ${t.id===activeTab?'active':''}" onclick="switchTab('${t.id}')">${t.title}</button>`
  ).join("");
  document.getElementById("subswitch").style.display = (activeTab === "buses") ? "flex" : "none";
}
function switchTab(id){
  activeTab = id;
  buildTabs();
  renderTab(id);
}
function setBusSource(src){
  busSource = src;
  document.getElementById("subSchool").classList.toggle("active", src==="school");
  document.getElementById("subHome").classList.toggle("active", src==="home");
  renderTab("buses");
}
function renderTab(id){
  const el = document.getElementById("tabContent");
  if(id === "tutors"){
    el.innerHTML = TUTORS.map(t=>
      `<div class="item">
         <div class="name">${t.name}</div>
         <div class="meta">${t.day} · ${t.place||""}</div>
         <div class="tt">${t.time}</div>
       </div>`
    ).join("");
    return;
  }
  if(id === "buses"){
    const list = (busSource === "home") ? BUSES_HOME : BUSES_SCHOOL;
    el.innerHTML = list.map(t=>
      `<div class="item">
         <div class="name">№ 1064</div>
         <div class="tt">${t}</div>
       </div>`
    ).join("");
    return;
  }
  const day = DAYS[id];
  let html = "";
  day.lessons.forEach((l,i)=>{
    html += `<div class="item">
      <div class="name">${i+1}. ${l[2]}</div>
      <div class="meta">кабинет ${l[3]}</div>
      <div class="tt">${l[0]} – ${l[1]}</div>
    </div>`;
  });
  if(day.dops.length){
    day.dops.forEach(d=>{
      html += `<div class="item" style="border-color:rgba(255,255,255,.35)">
        <div class="name">Доп: ${d[1]}</div>
        <div class="tt">начало в ${d[0]}</div>
      </div>`;
    });
  }
  el.innerHTML = html;
}

// ===== ЧАСТИЦЫ =====
(function(){
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let W, H, particles = [];

  function resize(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const COUNT = Math.max(60, Math.min(220, Math.floor(W * H / 4000)));
  for(let i=0; i<COUNT; i++){
    particles.push({
      x: Math.random()*W, y: Math.random()*H,
      r: Math.random()*1.8 + 0.4,
      vx: (Math.random()-0.5)*0.35,
      vy: (Math.random()-0.5)*0.35,
      a: Math.random()*0.6 + 0.2
    });
  }

  function draw(){
    ctx.clearRect(0,0,W,H);
    for(const p of particles){
      p.x += p.vx; p.y += p.vy;
      if(p.x<0) p.x=W; if(p.x>W) p.x=0;
      if(p.y<0) p.y=H; if(p.y>H) p.y=0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = "rgba(255,255,255,"+p.a+")";
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ===== ЗАГРУЗКА =====
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 900);
});

render();
setInterval(render, 1000);
