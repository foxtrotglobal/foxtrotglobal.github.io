const $=s=>document.querySelector(s),money=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:2});
function card(p){const pr=p.price!=null?`<div class="price">${money(p.price)}</div>`:`<div class="price q">${p.priceLabel}</div>`;
return `<article class="card rv"><div class="im"><img loading="lazy" src="${p.image}" alt="${p.name}"></div><div class="b"><span class="cat">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p>${pr}${p.price!=null?`<button class="btn" data-add="${p.id}">Add to Cart</button>`:`<a class="btn ghost" href="contact.html#quote">Request Quote</a>`}</div></article>`}
const f=$("#featured");if(f)f.innerHTML=PRODUCTS.filter(p=>FEATURED.includes(p.id)).map(card).join("");
const g=$("#products");if(g)g.innerHTML=PRODUCTS.map(card).join("");
const s=$("#services");if(s)s.innerHTML=SERVICES.map((x,i)=>`<div class="panel rv"><div class="ic"><b style="color:var(--cy);font:700 1rem 'Space Grotesk'">${String(i+1).padStart(2,"0")}</b></div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("");
let n=0;document.addEventListener("click",e=>{if(e.target.dataset.add){n++;const c=$("#cart");c.style.display="block";c.textContent="Cart: "+n+" — demo, checkout coming soon"}});
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("on",x===b));$("#tab-products").hidden=b.dataset.tab!="products";$("#tab-serv").hidden=b.dataset.tab!="serv"});
if(location.hash=="#360serv"){const b=document.querySelector('[data-tab=serv]');b&&b.click()}
document.querySelectorAll("form").forEach(fm=>fm.onsubmit=e=>{e.preventDefault();fm.innerHTML="<p><b>Thank you.</b> This is a concept preview, so the form isn't connected yet.</p>"});
const h=$("header");const sc=()=>h.classList.toggle("s",scrollY>20);sc();addEventListener("scroll",sc,{passive:true});
const bg=$(".burger");bg&&(bg.onclick=()=>$("nav").classList.toggle("open"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
(function(){
  const root=document.querySelector("[data-sg-gallery]");
  if(!root) return;
  const shots=[
    {src:"assets/sg/01-home-armed.webp",alt:"StealthGuard Home screen, with Arm, Remote Arm and Emergency SOS",cap:"Home screen, with Arm, Remote Arm and Emergency SOS"},
    {src:"assets/sg/02-room-sweep.webp",alt:"Room Sweep showing a possible hidden camera",cap:"Room Sweep, with a possible hidden camera flagged"},
    {src:"assets/sg/03-bluetooth-scan.webp",alt:"Room Sweep Bluetooth scan for trackers and unknown devices",cap:"Bluetooth scan for trackers and unknown devices"},
    {src:"assets/sg/04-alerts.webp",alt:"Notifications inbox with motion, unknown-person and device-tamper alerts",cap:"Alerts inbox: motion, unknown person and device tamper"}
  ];
  let i=0;
  const img=root.querySelector("[data-sg-main]");
  const cap=root.querySelector("[data-sg-cap]");
  const thumbs=[...root.querySelectorAll("[data-sg-thumb]")];
  const show=n=>{
    i=(n+shots.length)%shots.length;
    img.src=shots[i].src;
    img.alt=shots[i].alt;
    if(cap) cap.textContent=shots[i].cap;
    thumbs.forEach((b,k)=>{
      const on=k===i;
      b.classList.toggle("on",on);
      b.setAttribute("aria-selected",on?"true":"false");
    });
  };
  thumbs.forEach((b,k)=>b.addEventListener("click",()=>show(k)));
  const prev=root.querySelector("[data-sg-prev]");
  const next=root.querySelector("[data-sg-next]");
  prev&&prev.addEventListener("click",()=>show(i-1));
  next&&next.addEventListener("click",()=>show(i+1));
})();
