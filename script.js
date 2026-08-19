const demoTrains = [
  {name:"Godavari Express", no:"12727", from:"Vijayawada", to:"Visakhapatnam", dep:"07:15", arr:"12:35", dur:"5h 20m", fare:"₹485"},
  {name:"Janmabhoomi Express", no:"12806", from:"Vijayawada", to:"Visakhapatnam", dep:"06:10", arr:"11:05", dur:"4h 55m", fare:"₹410"},
  {name:"Ratnachal Express", no:"12718", from:"Vijayawada", to:"Visakhapatnam", dep:"16:35", arr:"21:40", dur:"5h 05m", fare:"₹445"}
];

document.getElementById("date").valueAsDate = new Date();

function swapStations(){
  const a=document.getElementById("from"), b=document.getElementById("to");
  [a.value,b.value]=[b.value,a.value];
}
function searchTrains(){
  const from=document.getElementById("from").value.trim() || "Your Station";
  const to=document.getElementById("to").value.trim() || "Destination";
  const results=document.getElementById("results");
  const matches=demoTrains.map(t=>({...t,from,to}));
  results.innerHTML = `<div style="font-weight:800;margin:12px 0 8px">Available trains: ${from} → ${to}</div>` +
    matches.map(t=>`<div class="train-result"><div><h3>${t.name} <span class="train-meta">#${t.no}</span></h3><div class="train-meta">${t.from} • ${t.dep} → ${t.to} • ${t.arr} • ${t.dur}</div></div><div class="fare">${t.fare}</div><button class="book-small" onclick="alert('Demo booking selected for ${t.name}. Connect this to a backend later!')">View</button></div>`).join("");
  results.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function showLogin(){document.getElementById("modal").classList.remove("hidden")}
function closeLogin(){document.getElementById("modal").classList.add("hidden")}
function demoLogin(){document.getElementById("loginMsg").textContent="Demo login successful — backend can be connected in the next stage."; setTimeout(closeLogin,1800)}
