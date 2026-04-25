'use strict';
 
/* ═══════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════ */
const PRODUCTS = [
  { id:1,  name:"iPhone 15 Pro",       price:999,  oldPrice:1199, rating:4.5, category:"Electronics", img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=400&fit=crop&q=80",  desc:"Titanium build, A17 Pro chip, pro camera system." },
  { id:2,  name:"Gaming Laptop",        price:1200, oldPrice:1500, rating:5.0, category:"Electronics", img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=400&fit=crop&q=80",  desc:"RTX 4080, 32 GB RAM, 1 TB NVMe SSD." },
  { id:3,  name:"Running Shoes",        price:150,  oldPrice:200,  rating:4.0, category:"Shoes",       img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=400&fit=crop&q=80",  desc:"Lightweight mesh upper with responsive foam sole." },
  { id:4,  name:"Analog Watch",         price:300,  oldPrice:450,  rating:4.0, category:"Watches",    img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=400&fit=crop&q=80",  desc:"Swiss movement, sapphire crystal, stainless steel." },
  { id:5,  name:"Wireless Headphones",  price:200,  oldPrice:280,  rating:5.0, category:"Audio",      img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop&q=80",  desc:"ANC, 30-hour battery, Hi-Res audio certified." },
  { id:6,  name:"Digital Camera",       price:800,  oldPrice:1000, rating:4.0, category:"Electronics", img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=400&fit=crop&q=80",  desc:"26 MP APS-C sensor, 4K video, in-body stabilization." },
  { id:7,  name:"Leather Jacket",       price:180,  oldPrice:250,  rating:5.0, category:"Fashion",    img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=400&fit=crop&q=80",  desc:"Full-grain leather, biker silhouette, antique hardware." },
  { id:8,  name:"Smart Speaker",        price:120,  oldPrice:180,  rating:4.0, category:"Audio",      img:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500&h=400&fit=crop&q=80",  desc:"360° sound, multi-room audio, voice assistant built-in." },
  { id:9,  name:"Coffee Maker",         price:250,  oldPrice:350,  rating:4.0, category:"Home",       img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=400&fit=crop&q=80",  desc:"12-cup capacity, programmable brew, thermal carafe." },
  { id:10, name:"Smart Watch",          price:350,  oldPrice:500,  rating:5.0, category:"Watches",    img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=400&fit=crop&q=80",  desc:"AMOLED display, GPS, heart rate, 7-day battery life." },
  { id:11, name:"Hoodie",               price:60,   oldPrice:90,   rating:4.0, category:"Fashion",    img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=400&fit=crop&q=80",  desc:"400 GSM heavyweight cotton, relaxed fit, stonewashed." },
  { id:12, name:"Desk Lamp",            price:45,   oldPrice:70,   rating:4.0, category:"Home",       img:"https://images.unsplash.com/photo-1507473885765-e6f057f7cd5b?w=500&h=400&fit=crop&q=80",  desc:"Adjustable color temperature, wireless charging base." },
];
 
const CATEGORIES = [
  { name:"All",         icon:"fa-th-large" },
  { name:"Electronics", icon:"fa-microchip" },
  { name:"Fashion",     icon:"fa-tshirt" },
  { name:"Shoes",       icon:"fa-shoe-prints" },
  { name:"Watches",     icon:"fa-clock" },
  { name:"Audio",       icon:"fa-headphones" },
  { name:"Home",        icon:"fa-home" },
];
 
/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let cart = JSON.parse(localStorage.getItem('bb_cart') || '[]');
let currentCategory = 'All';
let currentSort = 'default';
let searchQuery = '';
 
/* ═══════════════════════════════════════════════════
   LOADER
═══════════════════════════════════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2200);
});
 
/* ═══════════════════════════════════════════════════
   CURSOR — MAGNETIC + PARTICLE TRAIL
═══════════════════════════════════════════════════ */
(function initCursor() {
  const dot   = document.getElementById('cursor-dot');
  const ring  = document.getElementById('cursor-ring');
  const label = document.getElementById('cursor-label');
 
  if (!dot || !ring) return;
 
  // Create particle canvas
  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
 
  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
 
  // Particle pool
  const particles = [];
  const MAX_PARTICLES = 60;
 
  class Particle {
    constructor(x, y) {
      this.x  = x;
      this.y  = y;
      this.vx = (Math.random() - 0.5) * 1.2;
      this.vy = (Math.random() - 0.5) * 1.2;
      this.life = 1;
      this.decay = 0.03 + Math.random() * 0.04;
      this.size  = 2 + Math.random() * 4;
      this.hue   = 40 + Math.random() * 20; // gold range
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.96;
      this.vy *= 0.96;
      this.life -= this.decay;
      this.size *= 0.97;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.life * 0.6;
      ctx.fillStyle = `hsl(${this.hue}, 80%, 60%)`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = `hsl(${this.hue}, 80%, 60%)`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
 
  let mouseX = window.innerWidth  / 2;
  let mouseY = window.innerHeight / 2;
  let ringX  = mouseX;
  let ringY  = mouseY;
  let frameCount = 0;
 
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
 
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
    label.style.left = mouseX + 'px';
    label.style.top  = (mouseY + 28) + 'px';
 
    // Spawn particles every 2 frames
    if (frameCount % 2 === 0 && particles.length < MAX_PARTICLES) {
      particles.push(new Particle(mouseX, mouseY));
    }
  });
 
  document.addEventListener('mousedown', () => ring.classList.add('clicked'));
  document.addEventListener('mouseup',   () => ring.classList.remove('clicked'));
 
  // Attach cursor interactions to data-cursor elements
  function bindCursorTargets() {
    document.querySelectorAll('[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        const txt = el.dataset.cursor;
        if (txt) {
          label.textContent = txt;
          label.classList.add('visible');
        }
        ring.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        label.classList.remove('visible');
        ring.classList.remove('hovered');
      });
    });
 
    // Text inputs
    document.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('text-hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('text-hover'));
    });
  }
 
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frameCount++;
 
    // Smooth ring lag
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
 
    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw();
      if (p.life <= 0 || p.size < 0.3) {
        particles.splice(i, 1);
      }
    }
 
    requestAnimationFrame(animate);
  }
 
  animate();
  bindCursorTargets();
 
  // Re-bind after dynamic render
  window._rebindCursor = bindCursorTargets;
})();
 
/* ═══════════════════════════════════════════════════
   HEADER SCROLL EFFECT
═══════════════════════════════════════════════════ */
(function initHeader() {
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();
 
/* ═══════════════════════════════════════════════════
   MOBILE MENU
═══════════════════════════════════════════════════ */
(function initMobileMenu() {
  const btn  = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  const mobileSearch = document.getElementById('mobileSearch');
  if (!btn || !menu) return;
 
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('active', open);
  });
 
  if (mobileSearch) {
    mobileSearch.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }
})();
 
/* ═══════════════════════════════════════════════════
   HERO SLIDER
═══════════════════════════════════════════════════ */
(function initHeroSlider() {
  const slides   = document.querySelectorAll('.hero-slide');
  const dotsWrap = document.getElementById('heroDots');
  const prevBtn  = document.getElementById('heroPrev');
  const nextBtn  = document.getElementById('heroNext');
  if (!slides.length) return;
 
  let current = 0;
  let timer;
 
  // Build dots
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'hero-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(d);
  });
 
  function goTo(idx) {
    slides[current].classList.remove('active');
    dotsWrap.children[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.children[current].classList.add('active');
    resetTimer();
  }
 
  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5500);
  }
 
  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
 
  // Touch / swipe
  let touchX = 0;
  const heroEl = document.querySelector('.hero');
  heroEl.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive:true });
  heroEl.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
  }, { passive:true });
 
  resetTimer();
})();
 
/* ═══════════════════════════════════════════════════
   FILTERS
═══════════════════════════════════════════════════ */
function initFilters() {
  const container = document.getElementById('filtersContainer');
  container.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (cat.name === currentCategory ? ' active' : '');
    btn.innerHTML = `<i class="fas ${cat.icon}"></i><span>${cat.name}</span>`;
    btn.addEventListener('click', () => {
      currentCategory = cat.name;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts();
    });
    container.appendChild(btn);
  });
}
 
/* ═══════════════════════════════════════════════════
   PRODUCT RENDERING
═══════════════════════════════════════════════════ */
function getFiltered() {
  let list = [...PRODUCTS];
  if (currentCategory !== 'All') list = list.filter(p => p.category === currentCategory);
  if (searchQuery) list = list.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  switch (currentSort) {
    case 'price-asc':  list.sort((a,b) => a.price - b.price); break;
    case 'price-desc': list.sort((a,b) => b.price - a.price); break;
    case 'name-asc':   list.sort((a,b) => a.name.localeCompare(b.name)); break;
    case 'rating':     list.sort((a,b) => b.rating - a.rating); break;
  }
  return list;
}
 
function renderStars(r) {
  let html = '';
  const full = Math.floor(r);
  const half = r % 1 >= 0.5;
  for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
  if (half) html += '<i class="fas fa-star-half-alt"></i>';
  for (let i = 0; i < (5 - full - (half ? 1 : 0)); i++) html += '<i class="far fa-star"></i>';
  return html;
}
 
function renderProducts() {
  const grid     = document.getElementById('productsGrid');
  const noRes    = document.getElementById('noResults');
  const countEl  = document.getElementById('resultsCount');
  const filtered = getFiltered();
 
  countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
 
  if (!filtered.length) {
    grid.innerHTML = '';
    noRes.style.display = 'block';
    return;
  }
  noRes.style.display = 'none';
 
  grid.innerHTML = filtered.map((p, i) => {
    const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
    const badge    = discount ? `<div class="card-badge">-${discount}%</div>` : '';
    const oldHtml  = p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : '';
    return `
      <div class="card" style="transition-delay:${i * 40}ms" data-id="${p.id}">
        <div class="card-img-wrap">
          ${badge}
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <button class="card-wishlist" aria-label="Wishlist" title="Save to wishlist">
            <i class="fas fa-heart"></i>
          </button>
          <button class="card-quick-add" onclick="addToCart(${p.id})" data-cursor="Add">
            <i class="fas fa-plus"></i> Quick Add
          </button>
        </div>
        <div class="card-body">
          <div class="card-category">${p.category}</div>
          <div class="card-title">${p.name}</div>
          <div class="card-stars">
            ${renderStars(p.rating)}
            <span class="count">(${Math.floor(p.rating * 23 + 10)})</span>
          </div>
          <p class="card-desc">${p.desc}</p>
          <div class="card-footer">
            <div class="card-price">
              <span class="price-current">$${p.price}</span>
              ${oldHtml}
            </div>
            <button class="btn-add-cart" onclick="addToCart(${p.id})" data-cursor="Add to Bag">
              <i class="fas fa-shopping-bag"></i> Add
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
 
  // Scroll-triggered reveal
  requestAnimationFrame(observeCards);
 
  // 3D tilt on cards
  initTilt();
 
  // Re-bind cursor
  if (window._rebindCursor) window._rebindCursor();
}
 
/* ═══════════════════════════════════════════════════
   SCROLL OBSERVE — card reveal
═══════════════════════════════════════════════════ */
function observeCards() {
  const cards = document.querySelectorAll('.card:not(.visible)');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(c => observer.observe(c));
}
 
/* general fade-in-up observer */
(function initFadeObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
})();
 
/* ═══════════════════════════════════════════════════
   3D TILT
═══════════════════════════════════════════════════ */
function initTilt() {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `
        perspective(800px)
        rotateY(${x * 8}deg)
        rotateX(${-y * 8}deg)
        translateZ(8px)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
 
/* ═══════════════════════════════════════════════════
   STATS COUNTER ANIMATION
═══════════════════════════════════════════════════ */
(function initCounters() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const els = entry.target.querySelectorAll('.stat-number');
        els.forEach(el => {
          const target = +el.dataset.target;
          const duration = 2000;
          const step = 16;
          const increment = target / (duration / step);
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + increment, target);
            el.textContent = Math.floor(current).toLocaleString();
            if (current >= target) clearInterval(timer);
          }, step);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
 
  const banner = document.querySelector('.stats-banner');
  if (banner) observer.observe(banner);
})();
 
/* ═══════════════════════════════════════════════════
   SEARCH + SORT
═══════════════════════════════════════════════════ */
document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderProducts();
});
 
document.getElementById('sortSelect').addEventListener('change', e => {
  currentSort = e.target.value;
  renderProducts();
});
 
/* ═══════════════════════════════════════════════════
   CART
═══════════════════════════════════════════════════ */
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`<i class="fas fa-check-circle"></i> ${product.name} added to bag`);
}
 
function updateQuantity(idx, delta) {
  const newQty = cart[idx].quantity + delta;
  if (newQty <= 0) cart.splice(idx, 1);
  else cart[idx].quantity = newQty;
  saveCart();
  updateCartUI();
}
 
function removeFromCart(idx) {
  const name = cart[idx].name;
  cart.splice(idx, 1);
  saveCart();
  updateCartUI();
  showToast(`<i class="fas fa-trash-alt"></i> ${name} removed`);
}
 
function saveCart() {
  localStorage.setItem('bb_cart', JSON.stringify(cart));
}
 
function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.quantity, 0);
  const badge = document.getElementById('cartCount');
  const countEl = document.getElementById('cartItemCount');
 
  badge.textContent = total;
  badge.classList.toggle('visible', total > 0);
  if (countEl) countEl.textContent = `${total} item${total !== 1 ? 's' : ''}`;
 
  renderCartItems();
}
 
function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer    = document.getElementById('cartFooter');
  const totalEl   = document.getElementById('cartTotal');
  const emptyEl   = document.getElementById('cartEmpty');
  if (!container) return;
 
  if (cart.length === 0) {
    emptyEl.style.display = 'flex';
    footer.style.display  = 'none';
    return;
  }
 
  emptyEl.style.display = 'none';
  footer.style.display  = 'block';
 
  let subtotal = 0;
  let html = '';
  cart.forEach((item, idx) => {
    subtotal += item.price * item.quantity;
    html += `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQuantity(${idx}, -1)">−</button>
            <span class="qty-num">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${idx}, 1)">+</button>
          </div>
        </div>
        <button class="cart-remove" onclick="removeFromCart(${idx})" title="Remove">
          <i class="fas fa-times"></i>
        </button>
      </div>
    `;
  });
 
  // Keep empty element in DOM, replace rest
  container.innerHTML = '';
  container.appendChild(emptyEl);
  container.insertAdjacentHTML('beforeend', html);
  totalEl.textContent = `$${subtotal.toFixed(2)}`;
}
 
function openCartSidebar() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('visible');
}
 
function closeCartSidebar() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('visible');
}
 
document.getElementById('cartIcon').addEventListener('click', openCartSidebar);
document.getElementById('closeCart').addEventListener('click', closeCartSidebar);
document.getElementById('cartOverlay').addEventListener('click', closeCartSidebar);
 
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!cart.length) return;
  const total = cart.reduce((s,c) => s + c.price * c.quantity, 0);
  showToast(`<i class="fas fa-gift"></i> Order placed! Total $${total.toFixed(2)} — Thank you!`);
  cart = [];
  saveCart();
  updateCartUI();
  closeCartSidebar();
});
 
/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
function showToast(html) {
  const stack = document.getElementById('toastStack');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = html;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3500);
}
 
/* ═══════════════════════════════════════════════════
   CLEAR FILTERS (called from no-results button)
═══════════════════════════════════════════════════ */
function clearFilters() {
  currentCategory = 'All';
  currentSort     = 'default';
  searchQuery     = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value  = 'default';
  initFilters();
  renderProducts();
}
 
/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
(function init() {
  initFilters();
  renderProducts();
  updateCartUI();
})();
 