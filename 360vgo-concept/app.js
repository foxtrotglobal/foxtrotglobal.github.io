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
