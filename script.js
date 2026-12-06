"use strict";
/* ===== 1. DUKAN KI JANKARI ===== */
const STORE = {
  name: "Ardh Sainik Canteen",
  nameHi: "अर्ध सैनिक कैंटीन",
  addressEn: "Mahuatika Block Road Chauraha",
  addressHi: "महुआटिका ब्लॉक रोड चौराहा",
  phone: "916268225755",          // 91 ke saath, bina + aur space ke
  open: "07:00",                  // khulne ka time (24 ghanta)
  close: "21:00", 
      discount: 20,   // kitne % off (band karna ho to 0 likho)
  pin: "8102026",    // owner button ka PIN               // band hone ka time
  map: "https://www.google.com/maps/search/?api=1&query=Ardh+Sainik+Canteen+Mahuatika+Block+Road+Chauraha"
};

/* ===== 2. SAMAN KI LIST =====
   unit "kg": price = 1 kg ka daam, stock aur step gram me (250 = 250g)
   unit "pc": price = 1 piece ka daam, stock gino me */
const CATS = {
  all:   { en: "All",             hi: "सब" },
  grain: { en: "Rice, Atta, Dal", hi: "चावल, आटा, दाल" },
  oil:   { en: "Oil & Masala",    hi: "तेल और मसाले" },
  snack: { en: "Snacks & Tea",    hi: "बिस्कुट, चाय" },
  home:  { en: "Household",       hi: "घरेलू सामान" }
};

const PRODUCTS = [
  { id: 1,  e: "🍚", off: 10, en: "Rice", hi: "चावल", cat: "grain", unit: "kg", price: 55, stock: 50000, step: 250, low: 5000 },
  { id: 2,  e: "🌾", off: 10, en: "Wheat Atta", hi: "गेहूं का आटा", cat: "grain", unit: "kg", price: 40, stock: 40000, step: 250, low: 5000 },
  { id: 3,  e: "🫘", en: "Arhar Dal", hi: "अरहर दाल", cat: "grain", unit: "kg", price: 150, stock: 20000, step: 250, low: 3000 },
  { id: 4,  e: "🍬", en: "Sugar", hi: "चीनी", cat: "grain", unit: "kg", price: 45, stock: 30000, step: 250, low: 5000 },
  { id: 5,  e: "🧂", en: "Salt (1 kg)", hi: "नमक (1 किलो)", cat: "grain", unit: "pc", price: 25, stock: 60, step: 1, low: 10 },
  { id: 6,  e: "🛢️", off: 20, en: "Mustard Oil (1 L)", hi: "सरसों तेल (1 लीटर)", cat: "oil", unit: "pc", price: 160, stock: 30, step: 1, low: 5 },
  { id: 7,  e: "🌶️", en: "Red Chilli Powder", hi: "लाल मिर्च पाउडर", cat: "oil", unit: "kg", price: 400, stock: 3000, step: 250, low: 1000 },
  { id: 8,  e: "🟡", en: "Turmeric Powder", hi: "हल्दी पाउडर", cat: "oil", unit: "kg", price: 300, stock: 4000, step: 250, low: 1000 },
  { id: 9,  e: "🍪", off: 20, en: "Biscuit Packet", hi: "बिस्कुट पैकेट", cat: "snack", unit: "pc", price: 10, stock: 100, step: 1, low: 20 },
  { id: 10, e: "🍜", en: "Instant Noodles", hi: "नूडल्स", cat: "snack", unit: "pc", price: 14, stock: 80, step: 1, low: 15 },
  { id: 11, e: "🍵", en: "Tea Leaves", hi: "चायपत्ती", cat: "snack", unit: "kg", price: 420, stock: 5000, step: 250, low: 1000 },
  { id: 12, e: "🧼", en: "Bathing Soap", hi: "नहाने का साबुन", cat: "home", unit: "pc", price: 30, stock: 50, step: 1, low: 10 },
  { id: 13, e: "🧴", en: "Detergent Powder (1 kg)", hi: "सर्फ (1 किलो)", cat: "home", unit: "pc", price: 110, stock: 0, step: 1, low: 5 },
  { id: 14, e: "🥔", en: "Potato", hi: "आलू", cat: "grain", unit: "kg", price: 30, stock: 20000, step: 250, low: 3000 }
];
const TXT = {
  en: {
    tagline: "Your own canteen, groceries delivered to your door", eta: "15 min delivery",
    cart: "Cart", call: "Call us", map: "Find shop",
    search: "Search: rice, dal, oil...", add: "Add", pc: "pc", kg: "kg", g: "g", low: "Only a few left", out: "Out of stock",
    total: "Total", send: "Order on WhatsApp", name: "Your name", addr: "Full address with landmark",
    cod: "Cash on delivery", upi: "UPI on delivery", open: "Open now", closed: "Closed now", phone: "Phone",
    timing: "Open daily", foot: "Your order is confirmed on WhatsApp. Thank you!", empty: "Your cart is empty. Add items to order.",
    none: "No items found. Try another word.", stockMax: "Only this much is in stock.", needName: "Please enter your name.",
    needAddr: "Please enter your address.", needItems: "Add at least one item first.",
    micErr: "Voice search did not work. Please type."
  },
  hi: {
    tagline: "आपकी अपनी कैंटीन, सामान सीधे घर तक", eta: "15 मिनट में डिलीवरी",
    cart: "कार्ट", call: "फ़ोन करें", map: "दुकान का रास्ता",
    search: "खोजें: चावल, दाल, तेल...", add: "जोड़ें", pc: "नग", kg: "किलो", g: "ग्राम", low: "थोड़ा ही बचा है", out: "स्टॉक खत्म",
    total: "कुल", send: "व्हाट्सऐप पर ऑर्डर करें", name: "आपका नाम", addr: "पूरा पता (पास की पहचान के साथ)",
    cod: "घर पर नकद भुगतान", upi: "घर पर UPI भुगतान", open: "अभी खुला है", closed: "अभी बंद है", phone: "फ़ोन",
    timing: "रोज़ खुला", foot: "आपके ऑर्डर की पुष्टि व्हाट्सऐप पर होगी। धन्यवाद!", empty: "कार्ट खाली है। सामान जोड़ें।",
    none: "कोई सामान नहीं मिला। दूसरा नाम लिखें।", stockMax: "इतना ही स्टॉक में है।", needName: "कृपया अपना नाम लिखें।",
    needAddr: "कृपया अपना पता लिखें।", needItems: "पहले कोई सामान जोड़ें।",
    micErr: "आवाज़ से खोज नहीं हुई। कृपया लिखकर खोजें।"
  }
};

/* ===== 4. DATA ===== */
const $ = s => document.querySelector(s);
function load(k, d) { try { const v = localStorage.getItem("kirana_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function save(k, v) { try { localStorage.setItem("kirana_" + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }

let lang = load("lang", "hi") === "en" ? "en" : "hi";
let cat = "all", query = "", cart = load("cart", {});
const t = k => TXT[lang][k];
const find = id => PRODUCTS.find(p => p.id === Number(id));
const pname = p => (lang === "hi" ? p.hi : p.en);
function thumb(p) {
  return p.img
    ? `<img class="pimg" src="${p.img}" alt="${pname(p)}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${p.e}'))">`
    : `<div class="em" aria-hidden="true">${p.e}</div>`;
}
load("custom", []).forEach(p => PRODUCTS.push(p)); // owner ke jode hue saman
// purane/kharab cart ko saaf karo
Object.keys(cart).forEach(id => {
  const p = find(id);
  if (!p || !(cart[id] > 0) || p.stock <= 0) delete cart[id];
  else cart[id] = Math.min(cart[id], p.stock);
});

function fq(p, q, l = lang) {
  const T = TXT[l];
  if (p.unit !== "kg") return q + " " + T.pc;
  return q >= 1000 ? q / 1000 + " " + T.kg : q + " " + T.g;
}
function sale(p) { return Math.round(p.price * (100 - (p.off || 0)) / 100); }
function lineTotal(p, q) { return p.unit === "kg" ? Math.round(sale(p) * q / 1000) : sale(p) * q; }
function cartTotal() { return Object.keys(cart).reduce((s, id) => s + lineTotal(find(id), cart[id]), 0); }

/* ===== 5. SCREEN ===== */
function isOpen() {
  const n = new Date(), m = n.getHours() * 60 + n.getMinutes();
  const [oh, om] = STORE.open.split(":").map(Number), [ch, cm] = STORE.close.split(":").map(Number);
  return m >= oh * 60 + om && m < ch * 60 + cm;
}

function renderStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => { el.textContent = t(el.dataset.i); });
  document.querySelectorAll("[data-ip]").forEach(el => { el.placeholder = t(el.dataset.ip); });
  $("#storeName").textContent = lang === "hi" ? STORE.nameHi : STORE.name;
  $("#lang").textContent = lang === "hi" ? "EN" : "हिं";
  const o = isOpen(), st = $("#status");
  st.textContent = "● " + (o ? t("open") : t("closed"));
  st.classList.toggle("closed", !o);
  $("#timing").textContent = t("timing") + ": " + STORE.open + " - " + STORE.close;
  $("#callLink").href = "tel:+" + STORE.phone;
  $("#mapLink").href = STORE.map;
  $("#footAddr").textContent = lang === "hi" ? STORE.addressHi : STORE.addressEn;
  $("#footPhone").textContent = t("phone") + ": " + STORE.phone.slice(2);
    $("#fName").textContent = lang === "hi" ? STORE.nameHi : STORE.name;
  $("#footTime").textContent = STORE.open + " - " + STORE.close;
  $("#footCall").href = "tel:+" + STORE.phone;
  $("#footWa").href = "https://wa.me/" + STORE.phone;
  const pay = $("#cPay").value || "cod";
  $("#cPay").innerHTML = `<option value="cod">${t("cod")}</option><option value="upi">${t("upi")}</option>`;
  $("#cPay").value = pay;
  $("#chips").innerHTML = Object.keys(CATS).map(k =>
    `<button data-act="cat" data-id="${k}" class="${k === cat ? "on" : ""}">${CATS[k][lang]}</button>`).join("");
}

function stepper(p, n) {
  return `<div class="step"><button data-act="dec" data-id="${p.id}" aria-label="-">−</button><span>${fq(p, n)}</span><button data-act="inc" data-id="${p.id}" aria-label="+">+</button></div>`;
}
function priceHtml(p, unit) {
  const d = p.off > 0;
  return (d ? `<span class="old">MRP ₹${p.price}</span>` : "MRP ") + `₹${sale(p)}<small>/${unit}</small>` +
    (d ? ` <span class="off">${p.off}% OFF</span>` : "");
}

 function renderGrid() {
  const s = query.trim().toLowerCase();
  const list = PRODUCTS.filter(p => (cat === "all" || p.cat === cat) &&
    (!s || p.en.toLowerCase().includes(s) || p.hi.includes(s)));
  $("#grid").innerHTML = list.length ? list.map(p => {
    const n = cart[p.id] || 0, out = p.stock <= 0, low = !out && p.stock <= p.low;
    const unit = p.unit === "kg" ? t("kg") : t("pc");
    return `<article class="card${out ? " out" : ""}">${thumb(p)}
      <h3>${pname(p)}</h3><p class="pr">${priceHtml(p, unit)}</p><p class="eta">⚡ ${t("eta")}</p>
      ${low ? `<p class="low">${t("low")}</p>` : ""}${out ? `<p class="low">${t("out")}</p>` :
      n ? stepper(p, n) : `<button class="add" data-act="inc" data-id="${p.id}">${t("add")}</button>`}</article>`;
  }).join("") : `<p class="empty">${t("none")}</p>`;
} 

function renderCart() {
  const ids = Object.keys(cart);
  $("#count").textContent = ids.length;
  $("#total").textContent = "₹" + cartTotal();
  $("#items").innerHTML = ids.length ? ids.map(id => {
    const p = find(id);
    return `<div class="line"><div><b>${p.e} ${pname(p)}</b><br><small>₹${lineTotal(p, cart[id])}</small></div>${stepper(p, cart[id])}</div>`;
  }).join("") : `<p class="empty">${t("empty")}</p>`;
}

function renderAll() { renderStatic(); renderTrust(); renderGrid(); renderCart(); }

/* ===== 6. KAAM ===== */
let toastTimer;
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

function change(id, dir) {
  const p = find(id); if (!p) return;
  const next = (cart[id] || 0) + dir * p.step;
  if (next <= 0) delete cart[id];
  else if (next > p.stock) { toast(t("stockMax")); return; }
  else cart[id] = next;
  save("cart", cart); renderGrid(); renderCart();
}

function sendOrder() {
  const name = $("#cName").value.trim(), addr = $("#cAddr").value.trim();
  if (!Object.keys(cart).length) return toast(t("needItems"));
  if (!name) return toast(t("needName"));
  if (!addr) return toast(t("needAddr"));
  const orderId = "ORD" + Date.now().toString().slice(-6);
  const lines = Object.keys(cart).map((id, i) => {
    const p = find(id);
    return `${i + 1}. ${p.en} - ${fq(p, cart[id], "en")} = Rs ${lineTotal(p, cart[id])}`;
  });
  const pay = $("#cPay").value === "upi" ? "UPI on delivery" : "Cash on delivery";
  const msg = [`*${STORE.name}*`, `Order: ${orderId}`, `Name: ${name}`, `Address: ${addr}`, "",
    ...lines, "", `*Total: Rs ${cartTotal()}*`, `Payment: ${pay}`].join("\n");
  window.open("https://wa.me/" + STORE.phone + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
}

function toggleCart(open) { document.body.classList.toggle("open", open); }

/* ===== 7. EVENTS ===== */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act;
  if (a === "inc") change(b.dataset.id, 1);
  else if (a === "dec") change(b.dataset.id, -1);
  else if (a === "cat") { cat = b.dataset.id; renderStatic(); renderGrid(); }
});
$("#search").addEventListener("input", e => { query = e.target.value; renderGrid(); });
$("#lang").addEventListener("click", () => { lang = lang === "hi" ? "en" : "hi"; save("lang", lang); renderAll(); });
$("#cartBtn").addEventListener("click", () => toggleCart(true));
$("#closeCart").addEventListener("click", () => toggleCart(false));
$("#overlay").addEventListener("click", () => toggleCart(false));
$("#sendOrder").addEventListener("click", sendOrder);
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleCart(false); });

/* ===== 8. VOICE SEARCH ===== */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const mic = $("#mic");
if (!SR) {
  mic.style.display = "none";
} else {
  mic.addEventListener("click", () => {
    const r = new SR();
    r.lang = lang === "hi" ? "hi-IN" : "en-IN";
    r.interimResults = false;
    mic.classList.add("on");
    r.onresult = e => {
      query = e.results[0][0].transcript;
      $("#search").value = query;
      renderGrid();
    };
    r.onerror = () => toast(t("micErr"));
    r.onend = () => mic.classList.remove("on");
    r.start();
  });
}
/* ===== 9. OWNER: NAYA SAMAN JODNA ===== */
const modal = $("#ownerModal");
function ownerCode() { return load("custom", []).map(p => "  " + JSON.stringify(p) + ",").join("\n"); }
function openOwner() {
  if (prompt("Owner PIN:") !== STORE.pin) return toast("PIN galat hai");
  $("#oCat").innerHTML = Object.keys(CATS).filter(k => k !== "all")
    .map(k => `<option value="${k}">${CATS[k].hi} / ${CATS[k].en}</option>`).join("");
  $("#oCode").value = ownerCode();
  modal.hidden = false;
}
function saveOwner() {
  const en = $("#oEn").value.trim(), hi = $("#oHi").value.trim() || en;
  const price = Number($("#oPrice").value), stockIn = Number($("#oStock").value);
  if (!en || !(price > 0) || $("#oStock").value === "" || !(stockIn >= 0)) return toast("Naam, MRP aur stock bharo");
  const unit = $("#oUnit").value, kg = unit === "kg";
  const item = { id: Date.now(), e: $("#oEmoji").value.trim() || "🛒", en, hi, cat: $("#oCat").value, unit, price,
    stock: kg ? Math.round(stockIn * 1000) : Math.round(stockIn), step: kg ? 250 : 1, low: kg ? 3000 : 5 };
  const img = $("#oImg").value.trim(); if (img) item.img = img;
    const off = Number($("#oOff").value); if (off > 0 && off < 100) item.off = Math.round(off);
  $("#oOff").value = "";
  const list = load("custom", []); list.push(item); save("custom", list);
  PRODUCTS.push(item);
  ["#oEn", "#oHi", "#oEmoji", "#oPrice", "#oStock", "#oImg"].forEach(s => { $(s).value = ""; });
  $("#oCode").value = ownerCode();
  renderGrid(); toast("Saman jud gaya ✅");
}
function clearOwner() {
  if (!confirm("Jode hue saare naye saman hat jayenge. Pakka?")) return;
  save("custom", []); location.reload();
}
$("#ownerBtn").addEventListener("click", openOwner);
$("#ownerClose").addEventListener("click", () => { modal.hidden = true; });
$("#oSave").addEventListener("click", saveOwner);
$("#oClear").addEventListener("click", clearOwner);
/* ===== 10. BHAROSE KI PATTI + NEECHE KA CART BAR ===== */
function renderTrust() {
  const hi = lang === "hi";
  const items = [
    ["⚡", hi ? "15 मिनट में डिलीवरी" : "15 min delivery"],
    ["✅", hi ? "असली सामान" : "Genuine products"],
    ["📞", hi ? "सीधे दुकान से बात" : "Talk to the shop"]
  ];
  $("#trust").innerHTML = items.map(i => `<div class="tr"><span>${i[0]}</span><b>${i[1]}</b></div>`).join("");
}
function updateBar() {
  const n = Object.keys(cart).length, bar = $("#cartBar");
  bar.hidden = n === 0;
  bar.textContent = (lang === "hi" ? "कार्ट देखें" : "View cart") + " · " + n + " · ₹" + cartTotal();
}
$("#cartBar").addEventListener("click", () => toggleCart(true));
new MutationObserver(updateBar).observe($("#total"), { childList: true });
updateBar();
renderAll();
setInterval(renderStatic, 60000);