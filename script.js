// Obidalar ma’lumoti. Yangi obida qo‘shish uchun shu ro‘yxatga yozuv qo‘shing.
// year — saralash uchun taxminiy yil (miloddan avvalgi bo‘lsa manfiy).
const monuments = [
  { id:1, name:"Registon ansambli", type:"Ansambl", city:"Samarqand", period:"XV–XVII asrlar", year:1417, unesco:true, icon:"🕌", img:"", text:"Samarqand markazidagi uchta madrasadan iborat mashhur ansambl: Ulug‘bek, Sherdor va Tillakori. Shahar YuNESKO Butunjahon merosi ro‘yxatiga kiritilgan." },
  { id:2, name:"Gur-Emir maqbarasi", type:"Maqbara", city:"Samarqand", period:"XV asr boshi", year:1403, unesco:true, icon:"🏛️", img:"", text:"Amir Temur va uning avlodlari dafn etilgan maqbara. Feruza rangli qovurg‘ali gumbazi bilan mashhur." },
  { id:3, name:"Shohizinda ansambli", type:"Maqbara", city:"Samarqand", period:"XI–XIX asrlar", year:1000, unesco:true, icon:"🏛️", img:"", text:"Samarqanddagi maqbaralar majmuasi: ensiz yo‘lak bo‘ylab bir necha asrlar davomida qurilgan maqbaralar joylashgan." },
  { id:4, name:"Kalon minorasi (Poyi Kalon)", type:"Minora", city:"Buxoro", period:"1127-yil", year:1127, unesco:true, icon:"🗼", img:"", text:"Buxoroning markaziy ansambli Poyi Kalonning bosh minorasi, 1127-yilda qurilgan. Eski shaharning ramzi hisoblanadi." },
  { id:5, name:"Chor Minor", type:"Minora", city:"Buxoro", period:"1807-yil", year:1807, unesco:false, icon:"🗼", img:"", text:"To‘rt minorali darvozaxona, madrasa qoshida qurilgan. Har bir minora o‘ziga xos bezakka ega." },
  { id:6, name:"Ichan Qal’a", type:"Qal’a va shahar", city:"Xiva", period:"Qadimdan; hozirgi ko‘rinishi asosan XVIII–XIX asrlar", year:1700, unesco:true, icon:"🏰", img:"", text:"Xivaning devor bilan o‘ralgan ichki shahri. 1990-yilda YuNESKO Butunjahon merosi ro‘yxatiga kiritilgan birinchi o‘zbek obyektlaridan biri." },
  { id:7, name:"Kalta Minor", type:"Minora", city:"Xiva", period:"1851-yildan", year:1851, unesco:true, icon:"🗼", img:"", text:"Feruza koshinlar bilan qoplangan keng, past minora. Qurilishi tugallanmay qolgan." },
  { id:8, name:"Mingtepa", type:"Arxeologik", city:"Andijon viloyati", period:"Miloddan avvalgi V–IV va milodiy IV asrlar", year:-400, unesco:false, icon:"⛏️", img:"", text:"Marhamat tumanidagi qadimiy Dovon davlati poytaxti Ershi shahri xarobalari. Andijon shahridan taxminan 38 km uzoqlikda." }
];
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e=document.createElement(tag); if(cls)e.className=cls; if(text!==undefined)e.textContent=text; return e; };
let onlyUnesco=false, onlyFav=false, favs=[];
try { favs=JSON.parse(localStorage.getItem("obidaFavs"))||[]; } catch(e) {}
const saveFavs=()=>{ try { localStorage.setItem("obidaFavs",JSON.stringify(favs)); } catch(e) {} };
const fill=(select,first,values)=>select.replaceChildren(new Option(first,""),...[...new Set(values)].sort().map(v=>new Option(v,v)));
fill($("type"),"Barcha turlar",monuments.map(m=>m.type)); fill($("city"),"Barcha joylar",monuments.map(m=>m.city)); $("count").textContent=monuments.length;
function card(m){
 const c=el("article","card"), thumb=el("div","thumb");
 if(m.img){const img=el("img");img.src=m.img;img.alt=m.name;thumb.append(img);} else thumb.textContent=m.icon;
 const body=el("div","body"), more=el("button","btn","Batafsil"); more.onclick=()=>openDialog(m);
 const star=el("button","star","★"); star.title="Tanlanganlarga qo‘shish"; star.setAttribute("aria-pressed",favs.includes(m.id));
 star.onclick=()=>{favs=favs.includes(m.id)?favs.filter(i=>i!==m.id):[...favs,m.id];saveFavs();render();};
 const short=m.text.length>90?m.text.slice(0,90)+"…":m.text;
 body.append(el("span","tag",m.type+" · "+m.city),el("h3","",m.name),el("p","",short),el("div","row")); body.lastChild.append(more,star); c.append(thumb,body); return c;
}
function render(){
 const q=$("search").value.trim().toLowerCase();
 const list=monuments.filter(m=>m.name.toLowerCase().includes(q)&&(!$ ("type").value||m.type===$("type").value)&&(!$("city").value||m.city===$("city").value)&&(!onlyUnesco||m.unesco)&&(!onlyFav||favs.includes(m.id)));
 const sort=$("sort").value; list.sort((a,b)=>sort==="old"?a.year-b.year:sort==="new"?b.year-a.year:a.name.localeCompare(b.name));
 $("cards").replaceChildren(...list.map(card)); $("empty").hidden=list.length>0; $("favCount").textContent=favs.length; $("unesco").setAttribute("aria-pressed",onlyUnesco); $("favOnly").setAttribute("aria-pressed",onlyFav);
}
function renderTimeline(){ $("timeline").replaceChildren(...[...monuments].sort((a,b)=>a.year-b.year).map(m=>{const li=el("li"),btn=el("button","",m.name);btn.onclick=()=>openDialog(m);li.append(btn,el("div","",m.period+" · "+m.city));return li;})); }
function openDialog(m){ $("dTitle").textContent=m.name; $("dMeta").textContent=`${m.type} · ${m.city} · ${m.period}`+(m.unesco?" · YuNESKO":""); $("dText").textContent=m.text; $("dMap").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(m.name+" "+m.city); $("dialog").showModal(); }
["search","type","city","sort"].forEach(id=>$(id).addEventListener("input",render)); $("unesco").onclick=()=>{onlyUnesco=!onlyUnesco;render();}; $("favOnly").onclick=()=>{onlyFav=!onlyFav;render();}; $("close").onclick=()=>$("dialog").close(); render(); renderTimeline();
