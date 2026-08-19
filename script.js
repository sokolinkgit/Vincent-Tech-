/* ==========================================================================
   VINCENT TECH — script.js
   Vanilla JS: product catalog, search/filter/sort, cart (localStorage),
   product details modal, toasts, animations.
   ========================================================================== */

'use strict';

/* ------------------------------------------------------------------ */
/*  PRODUCT DATA — prices in Kenyan Shillings (KSh)                    */
/* ------------------------------------------------------------------ */

const PRODUCTS = [
  {
    id: 1,
    name: 'AuraBook Pro 14',
    brand: 'Aura',
    category: 'Laptops',
    price: 129999,
    oldPrice: 149999,
    rating: 4.8,
    reviews: 214,
    stock: 'In stock',
    low: false,
    badge: 'HOT',
    image: 'assets/product-laptop.jpg',
    tagline: 'Power meets portability — perfect for work, school and creators.',
    specs: ['Intel Core i7-1355U (10 cores)', '16GB DDR5 RAM', '512GB NVMe SSD', '14" 2.8K OLED · 120Hz', 'Backlit keyboard · Fingerprint unlock', 'Windows 11 Pro · 8hrs battery'],
  },
  {
    id: 2,
    name: 'NexaPhone X5 Pro',
    brand: 'Nexa',
    category: 'Phones',
    price: 89999,
    oldPrice: null,
    rating: 4.9,
    reviews: 328,
    stock: 'In stock',
    low: false,
    badge: 'NEW',
    image: 'assets/product-phone.jpg',
    tagline: 'Flagship camera and display, without the flagship drama.',
    specs: ['6.7" AMOLED · 120Hz', '108MP + 50MP dual camera', '256GB storage · 8GB RAM', '5000mAh · 67W fast charge', '5G · Dual SIM', 'Android 15 · 2 yrs updates'],
  },
  {
    id: 3,
    name: 'PulseBuds Air 3',
    brand: 'Pulse',
    category: 'Audio',
    price: 9999,
    oldPrice: 13499,
    rating: 4.6,
    reviews: 512,
    stock: 'In stock',
    low: false,
    badge: 'SALE',
    image: 'assets/product-earbuds.jpg',
    tagline: 'Crystal-clear sound with active noise cancellation.',
    specs: ['Active Noise Cancellation', '30hr total battery (with case)', 'Bluetooth 5.3 · Low latency', 'IPX5 water resistant', 'Touch controls · Voice assistant', 'USB-C fast charge'],
  },
  {
    id: 4,
    name: 'TitanWatch Ultra',
    brand: 'Titan',
    category: 'Wearables',
    price: 24999,
    oldPrice: null,
    rating: 4.7,
    reviews: 189,
    stock: 'Only 3 left',
    low: true,
    badge: null,
    image: 'assets/product-watch.jpg',
    tagline: 'Track everything. Charge once every two weeks.',
    specs: ['1.43" AMOLED always-on display', 'GPS + GLONASS', 'Heart rate, SpO2 & sleep tracking', '5ATM water resistance', '14-day battery life', '150+ sport modes'],
  },
  {
    id: 5,
    name: 'SonicMax Studio ANC',
    brand: 'SonicMax',
    category: 'Audio',
    price: 18499,
    oldPrice: null,
    rating: 4.5,
    reviews: 276,
    stock: 'In stock',
    low: false,
    badge: null,
    image: 'assets/product-headphones.jpg',
    tagline: 'Studio-grade over-ear headphones with immersive ANC.',
    specs: ['Hybrid Active Noise Cancellation', '45hr playback time', 'LDAC hi-res audio', 'Plush memory-foam ear cups', 'Multipoint connection', 'Foldable · Travel case included'],
  },
  {
    id: 6,
    name: 'VisionEdge 27" QHD',
    brand: 'VisionEdge',
    category: 'Displays',
    price: 42999,
    oldPrice: 49999,
    rating: 4.7,
    reviews: 98,
    stock: 'In stock',
    low: false,
    badge: 'SALE',
    image: 'assets/product-monitor.jpg',
    tagline: 'Buttery-smooth 144Hz QHD panel for work and play.',
    specs: ['27" QHD (2560×1440) IPS', '144Hz · 1ms response', 'HDR10 · 95% DCI-P3', 'USB-C with 65W power delivery', 'Height-adjustable stand', '3-yr panel warranty'],
  },
  {
    id: 7,
    name: 'GameBox S Console',
    brand: 'GameBox',
    category: 'Gaming',
    price: 74999,
    oldPrice: 84999,
    rating: 4.8,
    reviews: 143,
    stock: 'In stock',
    low: false,
    badge: 'HOT',
    image: 'assets/product-console.jpg',
    tagline: 'Next-gen gaming in 4K — with two controllers in the box.',
    specs: ['1TB NVMe SSD', '4K @ 120fps output', '2 wireless controllers included', 'Ray tracing support', 'Wi-Fi 6 · Bluetooth 5.2', '12-month game pass trial'],
  },
  {
    id: 8,
    name: 'MechKey K87 RGB',
    brand: 'MechKey',
    category: 'Accessories',
    price: 8499,
    oldPrice: null,
    rating: 4.4,
    reviews: 367,
    stock: 'In stock',
    low: false,
    badge: 'BEST VALUE',
    image: 'assets/product-keyboard.jpg',
    tagline: 'Hot-swappable mechanical keyboard with vivid RGB.',
    specs: ['87-key TKL layout', 'Hot-swappable switches', 'Full RGB backlighting', 'PBT double-shot keycaps', 'Wired + Bluetooth 5.0', 'Mac & Windows compatible'],
  },
];

const CATEGORIES = ['All', 'Laptops', 'Phones', 'Audio', 'Wearables', 'Displays', 'Gaming', 'Accessories'];

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const formatKsh = (n) => 'KSh ' + n.toLocaleString('en-KE');
const discountPct = (p) => p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
const starsHtml = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

function stockInfo(p) {
  if (p.low) return { cls: 'low', text: '⚠ ' + p.stock };
  if (p.stock === 'Out of stock') return { cls: 'out', text: '✕ Out of stock' };
  return { cls: '', text: p.stock };
}

/* ------------------------------------------------------------------ */
/*  STATE                                                              */
/* ------------------------------------------------------------------ */

let activeCategory = 'All';
let cart = loadCart();

function loadCart() {
  try { return JSON.parse(localStorage.getItem('vincentCart')) || {}; }
  catch { return {}; }
}
function saveCart() { localStorage.setItem('vincentCart', JSON.stringify(cart)); }
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(cart).reduce((sum, [id, qty]) => {
  const p = PRODUCTS.find((x) => x.id === +id);
  return p ? sum + p.price * qty : sum;
}, 0);

/* ------------------------------------------------------------------ */
/*  RENDER: FILTER PILLS                                               */
/* ------------------------------------------------------------------ */

const filterPills = $('#filterPills');

function renderPills() {
  filterPills.innerHTML = CATEGORIES.map((c) =>
    `<button class="pill${c === activeCategory ? ' active' : ''}" data-cat="${c}">${c}</button>`
  ).join('');
}

/* ------------------------------------------------------------------ */
/*  RENDER: PRODUCT GRID                                               */
/* ------------------------------------------------------------------ */

const grid = $('#productGrid');
const emptyState = $('#emptyState');
const resultCount = $('#resultCount');

function getVisibleProducts() {
  const q = $('#searchInput').value.trim().toLowerCase();
  const sort = $('#sortSelect').value;

  let list = PRODUCTS.filter((p) => {
    const catOk = activeCategory === 'All' || p.category === activeCategory;
    const qOk = !q || [p.name, p.brand, p.category, ...p.specs].join(' ').toLowerCase().includes(q);
    return catOk && qOk;
  });

  switch (sort) {
    case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
    case 'name':       list.sort((a, b) => a.name.localeCompare(b.name)); break;
    default:           list.sort((a, b) => a.id - b.id);
  }
  return list;
}

function renderProducts() {
  const list = getVisibleProducts();
  resultCount.textContent = list.length + (list.length === 1 ? ' product' : ' products');

  if (!list.length) {
    grid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  grid.innerHTML = list.map((p) => {
    const badge = p.badge
      ? `<span class="badge ${p.badge === 'NEW' ? 'new' : p.badge === 'SALE' ? 'sale' : 'hot'}">${p.badge}</span>`
      : '';
    const discount = p.oldPrice ? `<span class="discount">-${discountPct(p)}%</span>` : '';
    const old = p.oldPrice ? `<span class="old-price">${formatKsh(p.oldPrice)}</span>` : '';
    const st = stockInfo(p);

    return `
    <article class="product-card reveal visible" data-id="${p.id}">
      <div class="product-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="product-badges">${badge}</div>
        <button class="quick-view-btn" data-view="${p.id}">👁 Quick view</button>
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-specs">${p.specs[0]} · ${p.specs[1]}</p>
        <div class="product-rating"><span class="stars">${starsHtml(p.rating)}</span> ${p.rating.toFixed(1)} (${p.reviews})</div>
        <div class="price-row">
          <span class="price">${formatKsh(p.price)}</span>${old}${discount}
        </div>
        <div class="stock-line"><span class="stock-dot ${st.cls}"></span>${st.text}</div>
        <button class="add-btn" data-add="${p.id}" ${p.stock === 'Out of stock' ? 'disabled' : ''}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
          Add to Cart
        </button>
      </div>
    </article>`;
  }).join('');
}

/* ------------------------------------------------------------------ */
/*  RENDER: CART                                                       */
/* ------------------------------------------------------------------ */

const cartDrawer = $('#cartDrawer');
const cartItemsEl = $('#cartItems');
const cartEmptyEl = $('#cartEmpty');
const cartFootEl = $('#cartFoot');

const DELIVERY_FEE = 250;
const FREE_DELIVERY_MIN = 50000;

function renderCart() {
  const count = cartCount();
  $('#cartCount').textContent = count;
  $('#cartHeadCount').textContent = `(${count})`;

  const entries = Object.entries(cart);
  cartEmptyEl.style.display = entries.length ? 'none' : 'flex';
  cartFootEl.hidden = !entries.length;

  cartItemsEl.innerHTML = entries.map(([id, qty]) => {
    const p = PRODUCTS.find((x) => x.id === +id);
    if (!p) return '';
    return `
    <div class="cart-item" data-cart-id="${id}">
      <img src="${p.image}" alt="${p.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">${formatKsh(p.price)}</div>
        <div class="cart-item-actions">
          <button class="qty-btn" data-dec="${id}">−</button>
          <span class="qty-val">${qty}</span>
          <button class="qty-btn" data-inc="${id}">+</button>
          <button class="remove-btn" data-remove="${id}">Remove</button>
        </div>
      </div>
    </div>`;
  }).join('');

  const total = cartTotal();
  const delivery = entries.length && total < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;
  $('#cartSubtotal').textContent = formatKsh(total);
  $('#cartDelivery').textContent = delivery ? formatKsh(delivery) : 'FREE';
  $('#cartTotal').textContent = formatKsh(total + delivery);
  $('#freeDeliveryNote').style.display =
    entries.length && total < FREE_DELIVERY_MIN ? 'block' : 'none';
}

function addToCart(id, qty = 1) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p || p.stock === 'Out of stock') return;
  cart[id] = (cart[id] || 0) + qty;
  saveCart();
  renderCart();
  toast(`🛒 ${p.name} added to cart`);
}

function setQty(id, qty) {
  if (qty <= 0) delete cart[id];
  else cart[id] = qty;
  saveCart();
  renderCart();
}

/* ------------------------------------------------------------------ */
/*  RENDER: PRODUCT MODAL                                              */
/* ------------------------------------------------------------------ */

const modal = $('#productModal');
const modalBody = $('#modalBody');

function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const discount = p.oldPrice ? `<span class="discount">Save ${formatKsh(p.oldPrice - p.price)} (-${discountPct(p)}%)</span>` : '';
  const old = p.oldPrice ? `<span class="old-price">${formatKsh(p.oldPrice)}</span>` : '';
  const st = stockInfo(p);

  modalBody.innerHTML = `
    <div class="modal-media">
      <img src="${p.image}" alt="${p.name}">
    </div>
    <div class="modal-info">
      <span class="modal-cat">${p.brand} · ${p.category}</span>
      <h3>${p.name}</h3>
      <p class="modal-tagline">${p.tagline}</p>
      <div class="product-rating"><span class="stars">${starsHtml(p.rating)}</span> ${p.rating.toFixed(1)} · ${p.reviews} reviews</div>
      <ul class="modal-specs">${p.specs.map((s) => `<li>${s}</li>`).join('')}</ul>
      <div class="modal-price-row">
        <span class="modal-price">${formatKsh(p.price)}</span>${old}${discount}
      </div>
      <div class="modal-meta">
        <span class="meta-chip"><b>Stock:</b> ${p.stock}</span>
        <span class="meta-chip"><b>Warranty:</b> 2 years</span>
        <span class="meta-chip"><b>Delivery:</b> 24–48h</span>
        <span class="meta-chip"><b>Payment:</b> M-Pesa · Card · COD</span>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" data-add="${p.id}" ${p.stock === 'Out of stock' ? 'disabled' : ''}>Add to Cart</button>
        <button class="btn btn-ghost" data-close-modal>Keep browsing</button>
      </div>
    </div>`;

  modal.hidden = false;
  $('#modalOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.hidden = true;
  $('#modalOverlay').hidden = true;
  document.body.style.overflow = '';
}

/* ------------------------------------------------------------------ */
/*  TOASTS                                                             */
/* ------------------------------------------------------------------ */

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = msg;
  $('#toasts').appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, 2600);
}

/* ------------------------------------------------------------------ */
/*  EVENTS                                                             */
/* ------------------------------------------------------------------ */

/* Event delegation: pills, grid buttons, cart, modal */
document.addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (pill) {
    activeCategory = pill.dataset.cat;
    renderPills();
    renderProducts();
    return;
  }

  const addBtn = e.target.closest('[data-add]');
  if (addBtn) { addToCart(+addBtn.dataset.add); return; }

  const viewBtn = e.target.closest('[data-view]');
  if (viewBtn) { openModal(+viewBtn.dataset.view); return; }

  const inc = e.target.closest('[data-inc]');
  if (inc) { setQty(+inc.dataset.inc, (cart[inc.dataset.inc] || 0) + 1); return; }

  const dec = e.target.closest('[data-dec]');
  if (dec) { setQty(+dec.dataset.dec, (cart[dec.dataset.dec] || 0) - 1); return; }

  const rm = e.target.closest('[data-remove]');
  if (rm) { setQty(+rm.dataset.remove, 0); return; }

  if (e.target.closest('[data-close-modal]')) closeModal();
  if (e.target.closest('#cartCloseBtn')) closeCart();
});

/* Cart open/close */
$('#cartBtn').addEventListener('click', openCart);
$('#cartOverlay').addEventListener('click', closeCart);
$('#modalOverlay').addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeCart(); closeModal(); }
});

function openCart() { cartDrawer.classList.add('open'); $('#cartOverlay').hidden = false; document.body.style.overflow = 'hidden'; }
function closeCart() { cartDrawer.classList.remove('open'); $('#cartOverlay').hidden = true; document.body.style.overflow = ''; }

/* Checkout (demo) */
$('#checkoutBtn').addEventListener('click', () => {
  const total = cartTotal() + (cartTotal() < FREE_DELIVERY_MIN && cartCount() ? DELIVERY_FEE : 0);
  toast(`💚 Lipa na M-Pesa demo — total ${formatKsh(total)}. Call +254 700 123 456 to complete your order.`);
});

/* Search + sort */
$('#searchInput').addEventListener('input', renderProducts);
$('#sortSelect').addEventListener('change', renderProducts);
$('#clearFiltersBtn').addEventListener('click', () => {
  activeCategory = 'All';
  $('#searchInput').value = '';
  $('#sortSelect').value = 'featured';
  renderPills();
  renderProducts();
});

/* Footer category links */
$$('[data-cat-link]').forEach((a) => a.addEventListener('click', () => {
  activeCategory = a.dataset.catLink;
  renderPills();
  renderProducts();
}));

/* Mobile nav */
const mainNav = $('#mainNav');
$('#menuBtn').addEventListener('click', () => mainNav.classList.add('open'));
$('#navClose').addEventListener('click', () => mainNav.classList.remove('open'));
$$('.nav-link').forEach((l) => l.addEventListener('click', () => mainNav.classList.remove('open')));

/* Back to top */
const backTop = $('#backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('show', window.scrollY > 500);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* Scroll reveal */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach((el) => io.observe(el));

/* Footer year */
$('#year').textContent = new Date().getFullYear();

/* ------------------------------------------------------------------ */
/*  INIT                                                               */
/* ------------------------------------------------------------------ */

renderPills();
renderProducts();
renderCart();
