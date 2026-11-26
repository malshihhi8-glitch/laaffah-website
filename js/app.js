/* =========================================================
   منطق الموقع: الهيدر، السلة، صفحات الأصناف، إرسال الطلب
   النصوص كلها من i18n.js عبر t("المفتاح")، وبيانات الأصناف عبر L(obj)
   ========================================================= */

const $ = (s) => document.querySelector(s);
const fmt = (n) => n + " " + t("currency");
const page = document.body.dataset.page;          // home / menu / product / cart / contact
const itemById = (id) => ITEMS.find((i) => i.id === id);
const catById = (id) => CATEGORIES.find((c) => c.id === id);
const sizesOf = (it) => catById(it.cat).sizes;                    // أحجام الصنف حسب قسمه
const sizeOf = (it, id) => sizesOf(it).find((s) => s.id === id);
const minPriceOf = (it) => Math.min(...sizesOf(it).map((s) => s.p));
const itemsIn = (catId) => ITEMS.filter((i) => i.cat === catId);
const phoneText = "+" + WHATSAPP.slice(0, 3) + " " + WHATSAPP.slice(3);

/* ---------- السلة (تنحفظ في المتصفح بين الصفحات) ---------- */
const CART_KEY = "laffa-cart";
let cart = {};
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { cart = {}; }
function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  updateCount();
}
function cartLines() {
  return Object.entries(cart)
    .map(([key, n]) => {
      const [itemId, sizeId] = key.split("|");
      const it = itemById(itemId), sz = it && sizeOf(it, sizeId);
      return it && sz ? { key, n, it, sz, sum: n * sz.p } : null;
    })
    .filter(Boolean);
}
const cartCount = () => cartLines().reduce((a, l) => a + l.n, 0);
const cartTotal = () => cartLines().reduce((a, l) => a + l.sum, 0);
function updateCount() {
  const el = $("#cartCount");
  if (el) el.textContent = cartCount();
}

/* ---------- الهيدر والفوتر (مشتركة لكل الصفحات) ---------- */
function renderLayout() {
  const links = [
    ["home", "index.html", t("nav_home")],
    ["menu", "menu.html", t("nav_menu")],
    ["contact", "contact.html", t("nav_contact")]
  ];
  $("#header").innerHTML = `
    <div class="in">
      <a class="logo" href="index.html">${L(BRAND)}</a>
      <nav class="nav">${links
        .map(([id, href, label]) => `<a href="${href}"${(page === id || (id === "menu" && page === "product")) ? ' aria-current="page"' : ""}>${label}</a>`)
        .join("")}</nav>
      <button class="lang-btn" type="button" id="langBtn">${t("lang_btn")}</button>
      <a class="cart-link" href="cart.html">${t("nav_cart")} <span class="count" id="cartCount">0</span></a>
    </div>`;
  $("#langBtn").onclick = () => setLang(LANG === "ar" ? "en" : "ar");

  $("#footer").innerHTML = `
    <span class="logo">${L(BRAND)}</span>
    <div>${t("footer_line")}</div>
    <div dir="ltr">${phoneText}</div>`;
  updateCount();
}

/* ---------- تنبيه صغير ---------- */
let toastTimer;
function toast(html) {
  let el = $("#toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; document.body.appendChild(el); }
  el.innerHTML = html; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), 2400);
}

/* ---------- حلقة الأصناف (الرئيسية + "نكهات ثانية") ---------- */
function ringHTML(list) {
  return list.map((it) => `<a href="${it.id}.html"><img src="${it.img}" alt="${L(it.name)}"><span>${L(it.name)}</span></a>`).join("");
}

/* ---------- الصفحات ---------- */
function initHome() {
  $("#brandName").textContent = L(BRAND);
  $("#cats").innerHTML = CATEGORIES.map((c) => `
    <section class="cat">
      <h2 class="cat-title">${L(c.name)}</h2>
      <div class="ring${c.id === "mini" ? " small" : ""}">${ringHTML(itemsIn(c.id))}</div>
      <div class="sizes">${c.sizes.map((s) => `<span>${L(s)} · <b class="price">${fmt(s.p)}</b></span>`).join("")}</div>
    </section>`).join("");
}

function initMenu() {
  $("#menu").innerHTML = CATEGORIES.map((c) => `
    <h2 class="cat-title">${L(c.name)}</h2>
    <div class="menu${c.id === "mini" ? " small" : ""}">${itemsIn(c.id).map((it) => `
      <a class="card" href="${it.id}.html">
        <img src="${it.img}" alt="${L(it.name)}">
        <h3>${L(it.name)}</h3>
        <p class="short">${L(it.short)}</p>
        <div class="from">${t("from")} <span class="price">${fmt(minPriceOf(it))}</span></div>
      </a>`).join("")}
    </div>`).join("");
}

function initProduct() {
  const it = itemById(document.body.dataset.item);
  if (!it) return;
  document.title = `${L(it.name)} · ${L(BRAND)}`;
  let size = sizesOf(it)[0].id, qty = 1;

  $("#product").innerHTML = `
    <div class="pic"><img src="${it.img}" alt="${L(it.name)}"></div>
    <div>
      <h1>${L(it.name)}</h1>
      <p class="desc">${L(it.desc)}</p>
      <div class="label">${t("choose_size")}</div>
      <div class="picker" id="picker"></div>
      <div class="buy">
        <div class="qty"><button type="button" id="plus" aria-label="${t("plus")}">+</button><span id="qty">1</span><button type="button" id="minus" aria-label="${t("minus")}">−</button></div>
        <button class="btn" type="button" id="add"></button>
      </div>
    </div>`;

  function draw() {
    $("#picker").innerHTML = sizesOf(it).map((s) => `<button type="button" data-size="${s.id}" aria-pressed="${s.id === size}"><span>${L(s)}</span><span class="price">${fmt(s.p)}</span></button>`).join("");
    $("#qty").textContent = qty;
    $("#add").textContent = `${t("add")} · ${fmt(sizeOf(it, size).p * qty)}`;
  }
  $("#picker").addEventListener("click", (e) => {
    const b = e.target.closest("[data-size]");
    if (b) { size = b.dataset.size; draw(); }
  });
  $("#plus").onclick = () => { qty++; draw(); };
  $("#minus").onclick = () => { if (qty > 1) qty--; draw(); };
  $("#add").onclick = () => {
    const key = it.id + "|" + size;
    cart[key] = (cart[key] || 0) + qty;
    saveCart();
    qty = 1; draw();
    toast(`${t("added")} <a href="cart.html">${t("view_order")}</a>`);
  };
  draw();
  $("#others").innerHTML = ringHTML(itemsIn(it.cat).filter((x) => x.id !== it.id));
}

// نص رسالة الواتساب — اسم الصنف يطلع بالإنجليزي والعربي عشان يكون واضح لك
function orderText() {
  const lines = cartLines();
  let msg = `${t("msg_head")} ${L(BRAND)} 🍰\n\n` +
    lines.map((l) => `• ${l.it.name.en} (${l.it.name.ar}) — ${L(l.sz)} × ${l.n} = ${fmt(l.sum)}`).join("\n") +
    `\n\n${t("total")}: ${fmt(cartTotal())}`;
  const name = $("#cname").value.trim(), when = $("#cdate").value.trim(), note = $("#cnote").value.trim();
  if (name) msg += `\n${t("name")}: ${name}`;
  if (when) msg += `\n${t("when")}: ${when}`;
  if (note) msg += `\n${t("note")}: ${note}`;
  return msg;
}

function initCart() {
  function draw() {
    const lines = cartLines();
    $("#lines").innerHTML = lines.length
      ? lines.map((l) => `
        <div class="line">
          <a href="${l.it.id}.html"><img src="${l.it.img}" alt=""></a>
          <div class="info"><b>${L(l.it.name)}</b><small>${L(l.sz)} · ${fmt(l.sz.p)}</small></div>
          <div class="qty"><button type="button" data-k="${l.key}" data-d="1" aria-label="${t("plus")}">+</button><span>${l.n}</span><button type="button" data-k="${l.key}" data-d="-1" aria-label="${t("minus")}">−</button></div>
          <div class="price">${fmt(l.sum)}</div>
        </div>`).join("")
      : `<div class="empty">${t("cart_empty")}<br><br><a class="btn" href="menu.html">${t("browse")}</a></div>`;
    $("#total").textContent = fmt(cartTotal());
    $("#orderArea").hidden = lines.length === 0;
    refreshWa();
  }
  function refreshWa() { $("#wa").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderText())}`; }

  $("#lines").addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]");
    if (!b) return;
    cart[b.dataset.k] += Number(b.dataset.d);
    if (cart[b.dataset.k] <= 0) delete cart[b.dataset.k];
    saveCart(); draw();
  });
  ["#cname", "#cdate", "#cnote"].forEach((s) => $(s).addEventListener("input", refreshWa));
  $("#orderForm").addEventListener("submit", (e) => e.preventDefault());
  $("#copy").onclick = () => {
    navigator.clipboard.writeText(orderText()).then(() => toast(t("copied_order"))).catch(() => toast(t("copy_fail")));
  };
  $("#clear").onclick = () => { cart = {}; saveCart(); draw(); };
  draw();
}

function initContact() {
  $("#num").textContent = phoneText;
  $("#waChat").href = `https://wa.me/${WHATSAPP}`;
  $("#copyNum").onclick = () => {
    navigator.clipboard.writeText("+" + WHATSAPP).then(() => toast(t("copied_num"))).catch(() => toast(t("copy_fail")));
  };
}

/* ---------- تشغيل ---------- */
applyStaticText();
renderLayout();
({ home: initHome, menu: initMenu, product: initProduct, cart: initCart, contact: initContact })[page]?.();
