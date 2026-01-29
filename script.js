/* Session Guard */
if (location.pathname.includes("home") && !localStorage.getItem("currentUser")) {
  location.href = "login.html";
}

function login() {
  localStorage.setItem("currentUser","demo");
  location.href = "home.html";
}

/* Toast */
function showToast(msg){
  const t=document.getElementById("toast");
  t.innerText=msg;
  t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2500);
}

/* Safety Tip */
const tips=[
  "Avoid sharing personal documents.",
  "Stay in well-lit areas at night.",
  "Keep emergency numbers saved.",
  "Avoid isolated routes after dark."
];
document.addEventListener("DOMContentLoaded",()=>{
  document.getElementById("safetyTip").innerText=
    tips[Math.floor(Math.random()*tips.length)];
});

/* Map */
function initMap(){
  navigator.geolocation.getCurrentPosition(pos=>{
    const {latitude,longitude}=pos.coords;
    const map=L.map("map").setView([latitude,longitude],15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
    L.marker([latitude,longitude]).addTo(map).bindPopup("You are here").openPopup();
    [[latitude+0.005,longitude+0.005]].forEach(z=>{
      L.circle(z,{radius:400,color:"red",fillOpacity:.25}).addTo(map);
    });
  });
}

/* SOS Countdown */
let timer;
function startSOS(){
  let c=5;
  document.getElementById("count").innerText=c;
  document.getElementById("sosModal").classList.remove("hidden");
  timer=setInterval(()=>{
    c--;
    document.getElementById("count").innerText=c;
    if(c===0){
      clearInterval(timer);
      document.getElementById("sosModal").classList.add("hidden");
      showToast("🚨 SOS sent to authorities & contacts");
    }
  },1000);
}
function cancelSOS(){
  clearInterval(timer);
  document.getElementById("sosModal").classList.add("hidden");
}

/* AI Risk */
function showAIRisk(){
  const risks=["Low risk","Moderate risk","High crowd risk"];
  document.getElementById("riskText").innerText=
    risks[Math.floor(Math.random()*risks.length)];
  document.getElementById("aiModal").classList.remove("hidden");
}
function closeAI(){
  document.getElementById("aiModal").classList.add("hidden");
}

/* Contacts */
function addContact(){
  const n=contactName.value,p=contactPhone.value;
  if(!n||!p) return showToast("Fill all fields");
  const c=JSON.parse(localStorage.getItem("contacts")||"[]");
  c.push({n,p});
  localStorage.setItem("contacts",JSON.stringify(c));
  renderContacts();
}
function renderContacts(){
  const l=document.getElementById("contactList");
  if(!l) return;
  l.innerHTML="";
  JSON.parse(localStorage.getItem("contacts")||"[]")
    .forEach(c=>l.innerHTML+=`<li>${c.n} — ${c.p}</li>`);
}

/* Offline */
function updateOnlineStatus(){
  document.getElementById("offlineBadge")
    ?.classList.toggle("hidden",navigator.onLine);
}
window.addEventListener("online",updateOnlineStatus);
window.addEventListener("offline",updateOnlineStatus);

document.addEventListener("DOMContentLoaded",()=>{
  if(document.getElementById("map")) initMap();
  renderContacts();
  updateOnlineStatus();
});