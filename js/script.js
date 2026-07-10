(function () {
  "use strict";
  const $ = (s, c) => (c || document).querySelector(s), $$ = (s, c) => (c || document).querySelectorAll(s);
  const nav = $(".site-nav"), navToggle = $(".nav-toggle"), navLinks = $(".nav-links"), backTop = $(".back-top");
  const page = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach(a => a.getAttribute("href") === page && a.classList.add("active"));
  addEventListener("scroll", () => { nav?.classList.toggle("scrolled", scrollY > 12); backTop?.classList.toggle("show", scrollY > 500); });
  navToggle?.addEventListener("click", () => { navLinks.classList.toggle("open"); navToggle.classList.toggle("active"); });
  navLinks && $$("a", navLinks).forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
  backTop?.addEventListener("click", () => scrollTo(0, 0));

  let toastTimer;
  function showToast(msg) {
    let el = $(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.innerHTML = "<span></span>"; document.body.appendChild(el); }
    $("span", el).textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }
  window.EDD_showToast = showToast;

  const KEY = "edd_cart_v1";
  const getCart = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const total = c => c.reduce((s, i) => s + i.price * i.qty, 0);
  const row = (i, q) => `<div class="cart-item" data-id="${i.id}"><div class="ci-info"><b>${i.name}</b><span>Rs. ${i.price.toFixed(2)}${q ? " × " + i.qty : " each"}</span></div><div class="ci-qty"><button class="ci-dec">−</button><span>${i.qty}</span><button class="ci-inc">+</button></div><button class="ci-remove">&times;</button></div>`;

  function saveCart(c) { localStorage.setItem(KEY, JSON.stringify(c)); renderAll(); }
  function changeQty(id, d) { const c = getCart(), i = c.find(x => x.id === id); if (i) { i.qty += d; saveCart(c.filter(x => x.qty > 0)); } }
  function removeItem(id) { saveCart(getCart().filter(i => i.id !== id)); showToast("Item removed from cart"); }
  function addItem(item) {
    const c = getCart(), e = c.find(i => i.id === item.id);
    e ? e.qty++ : c.push({ ...item, qty: 1 });
    saveCart(c);
    showToast(item.name + " added to your cart");
  }

  function renderAll() {
    const cart = getCart(), n = cart.reduce((s, i) => s + i.qty, 0);
    $$(".cart-count").forEach(el => { el.textContent = n; el.style.display = n > 0 ? "flex" : "none"; });
    const drawer = $(".cart-items");
    if (drawer) {
      drawer.innerHTML = cart.length ? cart.map(i => row(i, false)).join("") : '<div class="cart-empty">Your cart is empty.</div>';
      $(".cart-total-amt") && ($(".cart-total-amt").textContent = "Rs. " + total(cart).toFixed(2));
    }
    const summary = $(".order-summary-list");
    if (summary) {
      const fee = cart.length ? 250 : 0, sub = total(cart);
      summary.innerHTML = cart.length ? cart.map(i => row(i, true)).join("") : '<p class="form-note">No items yet — visit <a href="medicines.html">Medicines</a> to add some.</p>';
      $(".order-total-amt") && ($(".order-total-amt").textContent = "Rs. " + (sub + fee).toFixed(2));
      $(".order-subtotal-amt") && ($(".order-subtotal-amt").textContent = "Rs. " + sub.toFixed(2));
      $(".order-fee-amt") && ($(".order-fee-amt").textContent = "Rs. " + fee.toFixed(2));
    }
  }

  document.addEventListener("click", e => {
    const item = e.target.closest(".cart-item");
    if (!item) return;
    const id = item.dataset.id;
    if (e.target.classList.contains("ci-inc")) changeQty(id, 1);
    if (e.target.classList.contains("ci-dec")) changeQty(id, -1);
    if (e.target.classList.contains("ci-remove")) removeItem(id);
  });
  $$("[data-add-to-cart]").forEach(btn => btn.addEventListener("click", () =>
    addItem({ id: btn.dataset.id, name: btn.dataset.name, price: parseFloat(btn.dataset.price) })));

  const cartBtn = $(".cart-btn"), drawer = $(".cart-drawer"), drawerBg = $(".cart-overlay"), cartClose = $(".cart-close");
  const closeDrawer = () => { drawer?.classList.remove("open"); drawerBg?.classList.remove("open"); };
  cartBtn?.addEventListener("click", () => { drawer?.classList.add("open"); drawerBg?.classList.add("open"); });
  cartClose?.addEventListener("click", closeDrawer);
  drawerBg?.addEventListener("click", closeDrawer);
  $("[data-go-checkout]")?.addEventListener("click", () => location.href = "order.html");

  const chips = $$(".filter-chip"), cards = $$(".med-card");
  chips.forEach(chip => chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    cards.forEach(card => card.style.display = (f === "all" || card.dataset.category === f) ? "" : "none");
  }));

  function validate(form) {
    let ok = true;
    $$("[required]", form).forEach(field => {
      const wrap = field.closest(".field");
      let v = field.value.trim() !== "";
      if (field.type === "email" && v) v = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      if (field.type === "tel" && v) v = /^[0-9+\-\s]{7,15}$/.test(field.value.trim());
      wrap?.classList.toggle("invalid", !v);
      if (!v) ok = false;
    });
    return ok;
  }
  $$("form[data-validate]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    const success = form.parentElement.querySelector(".form-success"), clearsCart = form.dataset.clearCart === "true";
    if (!validate(form)) return success?.classList.remove("show");
    success?.classList.add("show");
    showToast(clearsCart ? "Order placed! We'll call to confirm." : "Message sent — we'll get back to you soon.");
    if (clearsCart) { localStorage.removeItem(KEY); renderAll(); }
    form.reset();
    $$(".field", form).forEach(f => f.classList.remove("invalid"));
  }));

  renderAll();
})();
