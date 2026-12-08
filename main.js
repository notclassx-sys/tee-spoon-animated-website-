/* ============================= DATA ============================= */
const PRODUCTS = [
  { id:1, name:"Everyday Neem Spoon", cat:"eating", catLabel:"Eating · 24 cm", desc:"The one you'll use for everything — dal, sabzi, chai and morning honey.", price:35, mrp:59, rating:4.9, reviews:2314, badge:"Bestseller", badgeClass:"", shape:"soup", tone:"pv1", finish:"Natural" },
  { id:2, name:"Classic Soup Spoon", cat:"eating", catLabel:"Eating · 21 cm", desc:"A deeper, rounder bowl made for soups, rasam and lazy Sunday noodles.", price:45, mrp:75, rating:4.8, reviews:1102, badge:"", badgeClass:"", shape:"round", tone:"pv2", finish:"Natural" },
  { id:3, name:"Grand Serving Spoon", cat:"serving", catLabel:"Serving · 31 cm", desc:"Long-handled and generous — serves family-style without touching the pot.", price:69, mrp:115, rating:4.9, reviews:864, badge:"Family favourite", badgeClass:"gold", shape:"serving", tone:"pv3", finish:"Natural" },
  { id:4, name:"Deep Cooking Ladle", cat:"serving", catLabel:"Cooking · 34 cm", desc:"Heat-safe tadka ladle that won't melt, scratch or stain. Built for daily kadhai duty.", price:79, mrp:135, rating:4.8, reviews:593, badge:"", badgeClass:"", shape:"ladle", tone:"pv1", finish:"Natural" },
  { id:5, name:"Baby's First Spoon", cat:"baby", catLabel:"Baby · 14 cm", desc:"Tiny, feather-light and splinter-free with rounded edges — gentle on new gums.", price:29, mrp:49, rating:5.0, reviews:1450, badge:"Mums love it", badgeClass:"gold", shape:"baby", tone:"pv2", finish:"Natural" },
  { id:6, name:"Kids Spoon Duo (Set of 2)", cat:"baby", catLabel:"Kids · 16 cm ×2", desc:"Two cheerful mini spoons sized for little hands learning to self-feed.", price:49, mrp:85, rating:4.9, reviews:977, badge:"Set of 2", badgeClass:"", shape:"baby", tone:"pv3", finish:"Natural" },
];
const REVIEWS = [
  { text:"I replaced every plastic spoon in my kitchen. The neem ones smell divine, feel warm in hand, and my kids actually fight over who gets the 'green spoon' now.", name:"Ananya Kapoor", meta:"Pune · Verified buyer", init:"AK" },
  { text:"Three years, daily use, zero cracks. It survived my mother's kadhai, hot chai and a toddler throwing it across the room. This spoon is tougher than me.", name:"Rohit Sharma", meta:"Jaipur · Verified buyer", init:"RS" },
  { text:"We gift the baby spoon at every baby shower now. Rounded, light, no chemicals near tiny mouths. The 3D viewer sold me before I even ordered.", name:"Priya Menon", meta:"Kochi · Verified buyer", init:"PM" },
  { text:"You can feel it's alive, in the way steel never can be. Every meal feels a little more rooted, a little more ayurvedic. Exactly what my amma used.", name:"Kavita Desai", meta:"Ahmedabad · Verified buyer", init:"KD" },
];
const FAQS = [
  ["Are neem spoons really antibacterial?","Yes. Neem wood naturally contains compounds such as azadirachtin and nimbin that discourage bacterial growth — which is why neem has been used for centuries to cleanse and protect. We add no coating; the wood itself does the work."],
  ["How do I care for my spoon?","Wash with mild soap and lukewarm water, towel-dry right away, and avoid long soaking or dishwashers. Every few weeks, rub in a little coconut oil and let it rest an hour — it will look new again."],
  ["Will it survive hot food and cooking?","Absolutely. Neem wood handles hot dals, curries and tadka without melting or leaching anything — unlike plastic. Just avoid leaving it on an open flame."],
  ["Is there any polish or chemical on it?","None. Each spoon is hand-sanded with natural abrasives and finished only with cold-pressed coconut oil. No lacquer, varnish or synthetic sealants ever touch your food."],
  ["Shipping & returns","Orders ship in 24 hours across Europe (2–5 days). Free shipping over €120, secure checkout available. If a spoon ever arrives damaged or cracks in the first year, we replace it free — no questions."],
];

/* ============================= HELPERS ============================= */
const $ = s => document.querySelector(s);
const inr = n => "€" + n.toLocaleString("en-IE") + " EUR";
let toastTimer;
function toast(msg){
  const t = $("#toast"); t.innerHTML = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>t.classList.remove("show"), 2600);
}
function spoonSVG(shape, uid){
  const defs = `<defs><linearGradient id="w${uid}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#c48e4e"/><stop offset=".5" stop-color="#a06a32"/><stop offset="1" stop-color="#7c4d1f"/></linearGradient></defs>`;
  const grain = `<path d="M56 14c-2 70 2 130 0 190M64 14c2 70-2 130 0 190" stroke="#5f3a12" stroke-width="2" opacity=".45" fill="none" stroke-linecap="round"/>`;
  const shapes = {
    soup:   `<path d="M52 8h16v170c24 9 38 34 38 64 0 46-21 78-46 78S14 288 14 242c0-30 14-55 38-64V8Z" fill="url(#w${uid})"/>${grain}<ellipse cx="60" cy="244" rx="34" ry="58" fill="#6d4318" opacity=".5"/>`,
    round:  `<path d="M53 8h14v150c26 8 42 30 42 58 0 44-22 74-49 74S11 260 11 216c0-28 16-50 42-58V8Z" fill="url(#w${uid})"/>${grain}<ellipse cx="60" cy="218" rx="38" ry="52" fill="#6d4318" opacity=".5"/>`,
    serving:`<path d="M50 4h20v190c30 10 46 40 46 74 0 50-25 84-56 84S4 318 4 268c0-34 16-64 46-74V4Z" fill="url(#w${uid})"/>${grain}<ellipse cx="60" cy="272" rx="42" ry="62" fill="#6d4318" opacity=".5"/>`,
    ladle:  `<path d="M52 4h16v140c28 8 44 28 44 54 0 46-23 76-52 76S8 244 8 198c0-26 16-46 44-54V4Z" fill="url(#w${uid})"/>${grain}<ellipse cx="60" cy="202" rx="40" ry="54" fill="#5d380f" opacity=".65"/><ellipse cx="60" cy="202" rx="40" ry="54" fill="none" stroke="#e0aa63" stroke-width="3" opacity=".7"/>`,
    baby:   `<path d="M48 30h24v120c24 8 36 28 36 52 0 40-21 66-48 66S12 242 12 202c0-24 12-44 36-52V30Z" fill="url(#w${uid})"/>${grain}<ellipse cx="60" cy="204" rx="34" ry="46" fill="#6d4318" opacity=".5"/><circle cx="60" cy="52" r="8" fill="#f4e3bb" opacity=".9"/>`,
  };
  return `<svg viewBox="0 0 120 340" fill="none" aria-hidden="true">${defs}${shapes[shape]||shapes.soup}</svg>`;
}

/* ============================= SHOP ============================= */
let activeFilter = "all", searchTerm = "", sortBy = "featured";
function renderProducts(animate = true){
  let list = PRODUCTS.filter(p =>
    (activeFilter === "all" || p.cat === activeFilter) &&
    (p.name + " " + p.catLabel + " " + p.desc).toLowerCase().includes(searchTerm.toLowerCase())
  );
  if (sortBy === "low") list = [...list].sort((a,b)=>a.price-b.price);
  if (sortBy === "high") list = [...list].sort((a,b)=>b.price-a.price);
  if (sortBy === "rating") list = [...list].sort((a,b)=>b.rating-a.rating);

  const grid = $("#productGrid");
  $("#resultCount").textContent = `${list.length} spoon${list.length!==1?"s":""} · hand-carved to order`;
  $("#emptyMsg").hidden = list.length > 0;
  grid.innerHTML = list.map(p => `
    <article class="product tilt" data-id="${p.id}">
      <div class="product-visual ${p.tone}">
        ${p.badge ? `<span class="badge ${p.badgeClass}">${p.badge}</span>` : ""}
        <button class="wish" data-wish="${p.id}" aria-label="Add to wishlist"></button>
        ${spoonSVG(p.shape, p.id)}
      </div>
      <div class="product-body">
        <span class="cat">${p.catLabel}</span>
        <h3>${p.name}</h3><p>${p.desc}</p>
        <div class="p-meta"><span class="p-stars">★★★★★ ${p.rating}</span><span>${p.reviews.toLocaleString("en-IN")} reviews</span></div>
        <div class="price-row">
          <div class="price">${inr(p.price)}<s>${inr(p.mrp)}</s><small>SAVE ${Math.round((1-p.price/p.mrp)*100)}% TODAY</small></div>
          <button class="add-btn" data-add="${p.id}">Add 🛒</button>
        </div>
      </div>
    </article>`).join("");

  grid.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", e => {
    addToCart(+b.dataset.add);
    b.classList.add("added"); b.innerHTML = "Added ✓";
    setTimeout(()=>{ b.classList.remove("added"); b.innerHTML = "Add 🛒"; }, 1400);
    e.stopPropagation();
  }));
  grid.querySelectorAll("[data-wish]").forEach(b => b.addEventListener("click", () => {
    b.classList.toggle("liked");
    toast(b.classList.contains("liked") ? "❤️ Added to your wishlist" : "Removed from wishlist");
  }));
  attachTilt(grid.querySelectorAll(".tilt"));
  if (animate && window.gsap){
    gsap.fromTo("#productGrid .product", {y:36, opacity:0, rotateX:6}, {y:0, opacity:1, rotateX:0, duration:.65, stagger:.08, ease:"power3.out", overwrite:true});
  }
}
$("#filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter"); if(!btn) return;
  document.querySelectorAll(".filter").forEach(f=>f.classList.remove("active"));
  btn.classList.add("active"); activeFilter = btn.dataset.filter; renderProducts();
});
$("#sortSel").addEventListener("change", e => { sortBy = e.target.value; renderProducts(); });
$("#searchInput").addEventListener("input", e => { searchTerm = e.target.value.trim(); renderProducts(false); if(searchTerm) $("#shop").scrollIntoView({behavior:"smooth", block:"start"}); });
$("#searchBtn").addEventListener("click", () => { const b=$("#searchBar"); b.classList.toggle("open"); if(b.classList.contains("open")) $("#searchInput").focus(); });

/* ============================= CART ============================= */
const cart = new Map(); let promoApplied = false;
function cartTotals(){
  let subtotal = 0, count = 0;
  cart.forEach((qty,id)=>{ const p = PRODUCTS.find(x=>x.id===id); subtotal += p.price*qty; count += qty; });
  const discount = promoApplied ? Math.round(subtotal*0.15) : 0;
  const shipping = subtotal === 0 ? 0 : (subtotal - discount >= 120 ? 0 : 12);
  return { subtotal, discount, shipping, total: subtotal - discount + shipping, count };
}
function renderCart(){
  const { subtotal, discount, shipping, total, count } = cartTotals();
  $("#cartCount").textContent = count;
  const box = $("#cartItems");
  if (cart.size === 0){
    box.innerHTML = `<div class="cart-empty"><span class="big">🌿</span><b>Your basket is empty</b><br><small>Add a hand-carved neem spoon to get started.</small><br><br><a href="#shop" class="btn btn-primary" id="emptyShop">Shop spoons →</a></div>`;
    const a = $("#emptyShop"); if(a) a.addEventListener("click", closeCart);
  } else {
    box.innerHTML = [...cart.entries()].map(([id,qty])=>{
      const p = PRODUCTS.find(x=>x.id===id);
      return `<div class="cart-item">
        <div class="cart-thumb" style="background:#f3e8cf">${spoonSVG(p.shape, "c"+id).replace('viewBox="0 0 120 340"','viewBox="0 0 120 340" style="height:52px"')}</div>
        <div><h4>${p.name}</h4><small>${inr(p.price)} each</small><br>
          <span class="qty"><button data-dec="${id}">−</button><b>${qty}</b><button data-inc="${id}">+</button></span></div>
        <div class="right"><b>${inr(p.price*qty)}</b><button class="remove" data-remove="${id}">Remove</button></div>
      </div>`;
    }).join("");
    box.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{ cart.set(+b.dataset.inc, cart.get(+b.dataset.inc)+1); renderCart(); });
    box.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{ const id=+b.dataset.dec, q=cart.get(id)-1; q<=0 ? cart.delete(id) : cart.set(id,q); renderCart(); });
    box.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{ cart.delete(+b.dataset.remove); renderCart(); toast("Removed from basket"); });
  }
  $("#cartSubtotal").textContent = inr(subtotal);
  $("#cartShipping").innerHTML = subtotal===0 ? "—" : (shipping===0 ? "<span style='color:var(--green2)'>FREE 🎉</span>" : inr(shipping)) + (discount?`<br><small style="color:var(--green2)">NEEM15 −${inr(discount)}</small>`:"");
  $("#cartTotal").textContent = inr(total);
  const pct = Math.min(100, (subtotal/120)*100);
  $("#shipProgress").style.width = pct + "%";
  $("#shipMsg").innerHTML = subtotal >= 120 ? "🎉 You've unlocked <b>FREE shipping!</b>" : `Add <b>${inr(120-subtotal)}</b> more for free shipping`;
}
function addToCart(id, label){
  cart.set(id, (cart.get(id)||0) + 1); renderCart();
  const p = PRODUCTS.find(x=>x.id===id);
  toast(`🌿 ${p.name}${label?" ("+label+")":""} added to basket`);
  const cc = $("#cartCount"); cc.animate([{transform:"scale(1)"},{transform:"scale(1.5)"},{transform:"scale(1)"}],{duration:350});
}
function openCart(){ $("#cartDrawer").classList.add("open"); $("#overlay").classList.add("show"); document.body.style.overflow="hidden"; }
function closeCart(){ $("#cartDrawer").classList.remove("open"); $("#overlay").classList.remove("show"); document.body.style.overflow=""; }
$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeCart(); });
document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(+b.dataset.add)));
$("#promoBtn").addEventListener("click", ()=>{
  const code = $("#promoInput").value.trim().toUpperCase();
  if (code === "NEEM15"){ promoApplied = true; renderCart(); toast("🎉 NEEM15 applied — 15% off!"); }
  else toast("⚠️ Invalid code — try NEEM15");
});
$("#checkoutBtn").addEventListener("click", ()=>{
  if (cart.size === 0) return toast("🌿 Your basket is empty — add a spoon first!");
  const { total, count } = cartTotals();
  toast(`✅ Order placed! ${count} spoon(s) · ${inr(total)} · Arriving in 2–5 days 🌿`);
  cart.clear(); promoApplied = false; $("#promoInput").value=""; renderCart();
  setTimeout(closeCart, 1200);
});

/* ============================= REVIEWS ============================= */
let revIdx = 0, revTimer;
function showReview(i){
  revIdx = (i + REVIEWS.length) % REVIEWS.length;
  const r = REVIEWS[revIdx], card = $("#reviewCard");
  const render = () => {
    card.innerHTML = `<span class="q">“</span><div class="rev-stars">★★★★★</div><blockquote>${r.text}</blockquote>
      <div class="rev-who"><span class="av">${r.init}</span><span><b>${r.name}</b><small>${r.meta}</small></span></div>`;
    $("#revDots").innerHTML = REVIEWS.map((_,j)=>`<button class="${j===revIdx?"active":""}" data-rev="${j}" aria-label="Review ${j+1}"></button>`).join("");
    $("#revDots").querySelectorAll("[data-rev]").forEach(d=>d.onclick=()=>{ showReview(+d.dataset.rev); restartRev(); });
  };
  if (window.gsap){
    gsap.to(card, {opacity:0, y:14, rotateX:4, duration:.28, ease:"power2.in", onComplete:()=>{ render(); gsap.to(card,{opacity:1,y:0,rotateX:0,duration:.5,ease:"power3.out"}); }});
  } else render();
}
function restartRev(){ clearInterval(revTimer); revTimer = setInterval(()=>showReview(revIdx+1), 5200); }
$("#revNext").addEventListener("click", ()=>{ showReview(revIdx+1); restartRev(); });
$("#revPrev").addEventListener("click", ()=>{ showReview(revIdx-1); restartRev(); });

/* ============================= FAQ / MISC UI ============================= */
$("#faqList").innerHTML = FAQS.map(([q,a],i)=>`
  <div class="faq-item"><button class="faq-q">${q}<span class="plus">+</span></button><div class="faq-a"><p>${a}</p></div></div>`).join("");
$("#faqList").querySelectorAll(".faq-item").forEach(item=>{
  item.querySelector(".faq-q").addEventListener("click", ()=>{
    const open = item.classList.contains("open");
    $("#faqList").querySelectorAll(".faq-item").forEach(x=>{ x.classList.remove("open"); x.querySelector(".faq-a").style.maxHeight = "0px"; });
    if (!open){ item.classList.add("open"); const a=item.querySelector(".faq-a"); a.style.maxHeight = a.scrollHeight + "px"; }
  });
});
$("#burger").addEventListener("click", ()=> $("#navLinks").classList.toggle("open"));
$("#navLinks").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#navLinks").classList.remove("open")));
window.addEventListener("scroll", ()=> $("#nav").classList.toggle("scrolled", scrollY > 30), {passive:true});
$("#newsletter").addEventListener("submit", e=>{
  e.preventDefault();
  const v = $("#newsEmail").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ $("#newsMsg").textContent = "⚠️ Please enter a valid email address."; return; }
  $("#newsMsg").textContent = "🎉 Welcome to the family! Your code NEEM15 is ready at checkout.";
  toast("🌿 Subscribed! Use NEEM15 for 15% off"); $("#newsEmail").value = "";
});
/* counters */
const counterIO = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count;
    const t0 = performance.now();
    (function tick(t){ const p = Math.min(1,(t-t0)/1600); el.textContent = Math.round(target*(1-Math.pow(1-p,3))).toLocaleString("en-IN") + (target>=1000?"+":""); if(p<1) requestAnimationFrame(tick); })(t0);
    counterIO.unobserve(el);
  });
},{threshold:.4});
document.querySelectorAll("[data-count]").forEach(el=>counterIO.observe(el));

/* 3D tilt cards */
function attachTilt(nodes){
  nodes.forEach(el=>{
    if (el.dataset.tiltBound) return; el.dataset.tiltBound = "1";
    el.addEventListener("pointermove", e=>{
      const r = el.getBoundingClientRect(), x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height;
      el.style.transform = `perspective(800px) rotateY(${(x-.5)*10}deg) rotateX(${(.5-y)*10}deg) translateY(-3px)`;
      const glowEl = el.classList.contains("benefit") ? el : el.querySelector(".benefit");
      el.style.setProperty("--mx", x*100+"%"); el.style.setProperty("--my", y*100+"%");
    });
    el.addEventListener("pointerleave", ()=>{ el.style.transform = ""; });
  });
}
attachTilt(document.querySelectorAll(".tilt"));

/* ============================= ANIMATED HERO BACKGROUND ============================= */
(function initBgLeaves(){
  const canvas = $("#bgLeaves"), hero = document.querySelector(".hero");
  if (!canvas || !hero) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = reduced, heroVisible = true;
  const ctx = canvas.getContext("2d");
  const COLORS = ["#6fae4a","#8fce6a","#4c8a34","#a8d97a"];
  let leaves = [], W = 0, H = 0;
  function resize(){
    const r = hero.getBoundingClientRect();
    W = canvas.width = Math.floor(r.width); H = canvas.height = Math.floor(r.height);
  }
  function spawn(y){
    return { x:Math.random()*W, y:y!==undefined?y:-20-Math.random()*80, s:7+Math.random()*15,
      vy:.4+Math.random()*1.1, sway:Math.random()*6.28, sw:.008+Math.random()*.02,
      rot:Math.random()*6.28, vr:(Math.random()-.5)*.03, c:COLORS[Math.random()*COLORS.length|0],
      a:.35+Math.random()*.5 };
  }
  function reset(){ resize(); leaves = Array.from({length:26},()=>spawn(Math.random()*H)); }
  function drawLeaf(l){
    ctx.save(); ctx.translate(l.x,l.y); ctx.rotate(l.rot);
    ctx.globalAlpha = l.a; ctx.fillStyle = l.c;
    ctx.beginPath(); ctx.moveTo(0,-l.s);
    ctx.quadraticCurveTo(l.s*.8,-l.s*.1,0,l.s);
    ctx.quadraticCurveTo(-l.s*.8,-l.s*.1,0,-l.s);
    ctx.fill();
    ctx.globalAlpha = l.a*.7; ctx.strokeStyle = "#2e5d23"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0,-l.s*.85); ctx.lineTo(0,l.s*.85); ctx.stroke();
    ctx.restore(); ctx.globalAlpha = 1;
  }
  function loop(){
    requestAnimationFrame(loop);
    if (paused || document.body.classList.contains("bg-paused") || !heroVisible) return;
    ctx.clearRect(0,0,W,H);
    leaves.forEach((l,i)=>{
      l.sway += l.sw; l.y += l.vy; l.x += Math.sin(l.sway)*.7; l.rot += l.vr;
      if (l.y > H + 30) leaves[i] = spawn();
      if (l.x < -30) l.x = W + 20; if (l.x > W + 30) l.x = -20;
      drawLeaf(l);
    });
  }
  reset(); addEventListener("resize", reset);
  new IntersectionObserver(es=>es.forEach(e=>heroVisible = e.isIntersecting),{threshold:.02}).observe(hero);
  if (!reduced) loop();
  const tg = $("#bgToggle");
  if (tg) tg.addEventListener("click", ()=>{
    const on = document.body.classList.toggle("bg-paused");
    tg.textContent = on ? "▶ Play background" : "⏸ Pause background";
    tg.setAttribute("aria-pressed", on);
    if (on) ctx.clearRect(0,0,W,H);
  });
})();

/* ============================= INIT ============================= */
renderProducts(false); renderCart(); showReview(0); restartRev();

/* GSAP scroll animations (graceful fallback) */
if (window.gsap && window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray(".reveal").forEach(el=>{
    gsap.fromTo(el, {y:44, opacity:0}, {y:0, opacity:1, duration:1, ease:"power3.out",
      scrollTrigger:{trigger:el, start:"top 88%", once:true}});
  });
  gsap.fromTo("#productGrid .product", {y:50, opacity:0}, {y:0, opacity:1, duration:.8, stagger:.09, ease:"power3.out",
    scrollTrigger:{trigger:"#productGrid", start:"top 85%", once:true}});
  gsap.to("#processProgress", {width:"100%", ease:"none",
    scrollTrigger:{trigger:".process-track", start:"top 70%", end:"bottom 40%", scrub:.4}});
  gsap.to(".hero-stage", {y:60, ease:"none", scrollTrigger:{trigger:".hero", start:"top top", end:"bottom top", scrub:1}});
  gsap.to(".hero-bg", {yPercent:12, scale:1.06, ease:"none", scrollTrigger:{trigger:".hero", start:"top top", end:"bottom top", scrub:1}});
  /* floating leaves drift on scroll */
  gsap.utils.toArray(".leaf").forEach((l,i)=>{
    gsap.to(l, {y:120, rotation:40*i, ease:"none", scrollTrigger:{trigger:".ritual", start:"top bottom", end:"bottom top", scrub:1.2}});
  });
} else {
  document.querySelectorAll(".reveal").forEach(el=>el.style.opacity=1);
}

/* ============================= THREE.JS 3D ============================= */
(async function init3D(){
  let THREE;
  try { THREE = await import("three"); }
  catch(e){ console.warn("Three.js unavailable, 2D experience continues.", e); return; }

  function woodTexture(base="#a8743c"){
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const x = c.getContext("2d");
    x.fillStyle = base; x.fillRect(0,0,512,512);
    for (let i=0;i<70;i++){
      x.strokeStyle = `rgba(${60+Math.random()*40|0},${34+Math.random()*22|0},10,${.12+Math.random()*.3})`;
      x.lineWidth = .8 + Math.random()*2.6; x.beginPath();
      let px = Math.random()*512; x.moveTo(px,0);
      for (let y=0;y<=512;y+=32) x.lineTo(px + Math.sin(y*.03+i)*7 + (Math.random()*4-2), y);
      x.stroke();
    }
    for (let i=0;i<26;i++){ /* light streaks */
      x.strokeStyle = `rgba(230,180,105,${.08+Math.random()*.14})`; x.lineWidth = 2+Math.random()*4;
      x.beginPath(); let px = Math.random()*512; x.moveTo(px,0);
      for (let y=0;y<=512;y+=32) x.lineTo(px + Math.sin(y*.02+i)*9, y); x.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function spoonMaterials(){
    const tex = woodTexture();
    const main = new THREE.MeshPhysicalMaterial({ map:tex, roughness:.55, metalness:.02, clearcoat:.35, clearcoatRoughness:.6 });
    const inner = new THREE.MeshPhysicalMaterial({ map:tex, color:0x9a6a35, roughness:.7, metalness:0 });
    return { main, inner };
  }
  function createSpoon(mats){
    const g = new THREE.Group();
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(1,48,32), mats.main);
    bowl.scale.set(.72,1.02,.32); bowl.position.y = -.95;
    const hollow = new THREE.Mesh(new THREE.SphereGeometry(1,48,32), mats.inner);
    hollow.scale.set(.57,.86,.2); hollow.position.set(0,-.95,.13);
    const handle = new THREE.Mesh(new THREE.CapsuleGeometry(.21,2.1,8,20), mats.main);
    handle.scale.set(1.15,1,.42); handle.position.y = .95;
    const neck = new THREE.Mesh(new THREE.SphereGeometry(.3,24,16), mats.main);
    neck.scale.set(1,1.5,.5); neck.position.y = -.05;
    g.add(bowl, hollow, handle, neck);
    g.traverse(m=>{ if(m.isMesh){ m.castShadow = true; } });
    return g;
  }
  function leafMesh(THREE){
    const s = new THREE.Shape();
    s.moveTo(0,-.5); s.quadraticCurveTo(.34,-.1,0,.55); s.quadraticCurveTo(-.34,-.1,0,-.5);
    return new THREE.Mesh(new THREE.ShapeGeometry(s,10),
      new THREE.MeshStandardMaterial({ color:0x6fae4a, roughness:.8, side:THREE.DoubleSide }));
  }
  function makeScene(canvas, { leaves = 0 } = {}){
    const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, .1, 100); camera.position.set(0,.4,9);
    scene.add(new THREE.AmbientLight(0xfff2dd, 1.1));
    const key = new THREE.DirectionalLight(0xffe9c4, 2.4); key.position.set(4,6,6); scene.add(key);
    const rim = new THREE.PointLight(0x9fd06a, 18, 30); rim.position.set(-5,-2,3); scene.add(rim);
    const fill = new THREE.PointLight(0xffc98a, 10, 25); fill.position.set(0,-4,5); scene.add(fill);
    const leafGroup = new THREE.Group(); const leafArr = [];
    for (let i=0;i<leaves;i++){
      const l = leafMesh(THREE);
      l.position.set((Math.random()-.5)*11,(Math.random()-.5)*8,(Math.random()-.5)*4-1);
      l.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
      l.scale.setScalar(.32+Math.random()*.45);
      l.userData = { vy:.008+Math.random()*.014, vr:(Math.random()-.5)*.05, sway:Math.random()*6.28 };
      leafGroup.add(l); leafArr.push(l);
    }
    scene.add(leafGroup);
    function resize(){
      const w = canvas.clientWidth||600, h = canvas.clientHeight||500;
      renderer.setSize(w,h,false); camera.aspect = w/h; camera.updateProjectionMatrix();
    }
    resize(); addEventListener("resize", resize);
    return { renderer, scene, camera, leafArr };
  }
  const visible = new Set();
  const vio = new IntersectionObserver(es=>es.forEach(e=> e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)), {threshold:.05});
  vio.observe($("#heroStage")); vio.observe($("#expStage"));

  /* ---- HERO scene ---- */
  try {
    const H = makeScene($("#heroCanvas"), { leaves:34 });
    const mats = spoonMaterials();
    const main = createSpoon(mats); main.scale.setScalar(.92); main.rotation.z = -.32; H.scene.add(main);
    const left = createSpoon(spoonMaterials()); left.scale.setScalar(.62);
    left.position.set(-3.1,-.6,-1.6); left.rotation.set(.2,-.5,.55); H.scene.add(left);
    const right = createSpoon(spoonMaterials()); right.scale.setScalar(.5);
    right.position.set(3.2,.9,-1.8); right.rotation.set(-.15,.6,-.5); H.scene.add(right);
    let mx = 0, my = 0, tx = 0, ty = 0;
    $("#heroStage").addEventListener("pointermove", e=>{
      const r = e.currentTarget.getBoundingClientRect();
      tx = ((e.clientX-r.left)/r.width - .5)*2; ty = ((e.clientY-r.top)/r.height - .5)*2;
    });
    (function heroLoop(t){
      requestAnimationFrame(heroLoop);
      if (!visible.has($("#heroStage"))) return;
      const time = t*.001;
      mx += (tx-mx)*.045; my += (ty-my)*.045;
      main.rotation.y = Math.sin(time*.45)*.55 + mx*.85;
      main.rotation.x = Math.sin(time*.3)*.12 + my*.4;
      main.position.y = Math.sin(time*1.1)*.22;
      main.position.x = mx*.35;
      left.position.y = -.6 + Math.sin(time*1.3+2)*.25; left.rotation.y = -.5 + Math.sin(time*.5)*.4;
      right.position.y = .9 + Math.sin(time*1.15+4)*.22; right.rotation.y = .6 + Math.cos(time*.45)*.4;
      H.leafArr.forEach(l=>{
        l.position.y -= l.userData.vy; l.rotation.z += l.userData.vr; l.rotation.x += l.userData.vr*.7;
        l.position.x += Math.sin(time*1.4 + l.userData.sway)*.006;
        if (l.position.y < -4.4) l.position.y = 4.4;
      });
      H.renderer.render(H.scene, H.camera);
    })(0);
  } catch(e){ console.warn("Hero 3D failed", e); }

  /* ---- VIEWER scene ---- */
  try {
    const V = makeScene($("#viewerCanvas"), { leaves:16 });
    const mats = spoonMaterials();
    const spoon = createSpoon(mats); spoon.scale.setScalar(.98); spoon.rotation.z = .28; V.scene.add(spoon);
    let dragging = false, px = 0, py = 0, rotY = -.5, rotX = .08, tRotY = -.5, tRotX = .08, autoSpin = true;
    const cv = $("#viewerCanvas");
    cv.addEventListener("pointerdown", e=>{ dragging = true; px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", e=>{
      if (!dragging) return;
      tRotY += (e.clientX-px)*.012; tRotX = Math.max(-1.1, Math.min(1.1, tRotX + (e.clientY-py)*.008));
      px = e.clientX; py = e.clientY;
    });
    ["pointerup","pointercancel"].forEach(ev=>cv.addEventListener(ev, ()=>dragging=false));
    cv.addEventListener("wheel", e=>{ e.preventDefault(); V.camera.position.z = Math.max(5.5, Math.min(12, V.camera.position.z + Math.sign(e.deltaY)*.7)); }, {passive:false});
    const FINISHES = {
      natural:  { label:"Natural finish", price:35, main:0xffffff, inner:0x9a6a35 },
      honey:    { label:"Honey polish",   price:42, main:0xc98a4a, inner:0x8a5a28 },
      charcoal: { label:"Deep neem",      price:49, main:0x7a5c40, inner:0x54381f },
    };
    document.querySelectorAll(".finish").forEach(b=>b.addEventListener("click", ()=>{
      document.querySelectorAll(".finish").forEach(x=>x.classList.remove("active"));
      b.classList.add("active");
      const f = FINISHES[b.dataset.finish];
      mats.main.color.setHex(f.main); mats.inner.color.setHex(f.inner);
      $("#expFinishName").textContent = `${f.label} · 24 cm`;
      $("#expPrice").textContent = inr(f.price);
      if (window.gsap) gsap.fromTo(spoon.scale, {x:.98,y:.98,z:.98}, {x:1.07,y:1.07,z:1.07,duration:.16,yoyo:true,repeat:1,ease:"power2.out"});
      toast(`✨ Finish: ${f.label} — ${inr(f.price)}`);
    }));
    $("#spinToggle").addEventListener("click", e=>{
      autoSpin = !autoSpin;
      e.currentTarget.textContent = autoSpin ? "⏸ Pause rotation" : "▶ Resume rotation";
    });
    $("#expAdd").addEventListener("click", ()=>{
      const active = document.querySelector(".finish.active");
      addToCart(1, FINISHES[active.dataset.finish].label);
    });
    (function viewerLoop(t){
      requestAnimationFrame(viewerLoop);
      if (!visible.has($("#expStage"))) return;
      const time = t*.001;
      if (autoSpin && !dragging) tRotY += .009;
      rotY += (tRotY-rotY)*.09; rotX += (tRotX-rotX)*.09;
      spoon.rotation.y = rotY; spoon.rotation.x = rotX;
      spoon.position.y = Math.sin(time*1.2)*.12;
      V.leafArr.forEach(l=>{
        l.position.y -= l.userData.vy*.7; l.rotation.z += l.userData.vr;
        if (l.position.y < -4.4) l.position.y = 4.4;
      });
      V.renderer.render(V.scene, V.camera);
    })(0);
  } catch(e){ console.warn("Viewer 3D failed", e); }
})();
