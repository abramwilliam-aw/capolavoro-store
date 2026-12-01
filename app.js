const PRODUCTS = {
  latest: [
    {
      id: 'capo-black-hoodie',
      name: 'Capo Heavyweight Hoodie',
      collection: 'latest',
      isNew: true,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/hoodie-black.jpg',
      colors: ['#111111', '#e5e7eb', '#3b82f6', '#10b981', '#ef4444'],
      filter: 'none'
    },
    {
      id: 'capo-cream-hoodie',
      name: 'Capo Essential Cream Hoodie',
      collection: 'latest',
      isNew: true,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/hoodie-white.jpg',
      colors: ['#f5f5f4', '#111111', '#eab308', '#3b82f6', '#ef4444'],
      filter: 'none'
    },
    {
      id: 'capo-obsidian-hoodie',
      name: 'Capo Obsidian Zip Hoodie',
      collection: 'latest',
      isNew: true,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/hoodie-black.jpg',
      colors: ['#374151', '#111111', '#00f0ff', '#10b981', '#ef4444'],
      filter: 'contrast(1.08) hue-rotate(175deg) saturate(0.85)'
    }
  ],
  men: [
    {
      id: 'men-knit-polo',
      name: 'Capo Tailored Knit Polo',
      collection: 'men',
      isNew: true,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/men-street.jpg',
      colors: ['#1e3a8a', '#111111', '#eab308', '#10b981', '#ef4444'],
      filter: 'none'
    },
    {
      id: 'men-urban-overshirt',
      name: 'Capo Urban Street Set',
      collection: 'men',
      isNew: false,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/hoodie-black.jpg',
      colors: ['#111111', '#60a5fa', '#eab308', '#10b981', '#ef4444'],
      filter: 'brightness(1.04) contrast(1.05)'
    },
    {
      id: 'men-essential-tee',
      name: 'Capo Core Street Tee',
      collection: 'men',
      isNew: false,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/men-street.jpg',
      colors: ['#f3f4f6', '#111111', '#3b82f6', '#10b981', '#ef4444'],
      filter: 'grayscale(0.35) contrast(1.1)'
    }
  ],
  women: [
    {
      id: 'women-oversized-shirt',
      name: 'Capo Relaxed Poplin Shirt',
      collection: 'women',
      isNew: false,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/women-street.jpg',
      colors: ['#ffffff', '#111111', '#eab308', '#3b82f6', '#ef4444'],
      filter: 'none'
    },
    {
      id: 'women-cream-hoodie',
      name: 'Capo Cloud Fleece Hoodie',
      collection: 'women',
      isNew: false,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/hoodie-white.jpg',
      colors: ['#f5f5f4', '#111111', '#00f0ff', '#10b981', '#ef4444'],
      filter: 'brightness(1.02)'
    },
    {
      id: 'women-street-capsule',
      name: 'Capo Minimalist Set',
      collection: 'women',
      isNew: true,
      oldPrice: 2200,
      price: 1700,
      image: 'assets/women-street.jpg',
      colors: ['#e5e7eb', '#111111', '#eab308', '#3b82f6', '#ef4444'],
      filter: 'contrast(1.06) saturate(1.1)'
    }
  ],
  socks: [
    {
      id: 'socks-white-crew',
      name: 'Capo Pro Crew Socks — White',
      collection: 'socks',
      isNew: true,
      oldPrice: 450,
      price: 320,
      image: 'assets/socks-pack.jpg',
      colors: ['#ffffff', '#9ca3af', '#111111', '#00f0ff'],
      filter: 'none'
    },
    {
      id: 'socks-heather-crew',
      name: 'Capo Pro Crew Socks — Grey',
      collection: 'socks',
      isNew: false,
      oldPrice: 450,
      price: 320,
      image: 'assets/socks-pack.jpg',
      colors: ['#9ca3af', '#ffffff', '#111111', '#3b82f6'],
      filter: 'brightness(0.88) contrast(1.12)'
    },
    {
      id: 'socks-obsidian-crew',
      name: 'Capo Pro Crew Socks — 3 Pack',
      collection: 'socks',
      isNew: false,
      oldPrice: 950,
      price: 750,
      image: 'assets/socks-pack.jpg',
      colors: ['#111111', '#ffffff', '#9ca3af', '#00f0ff'],
      filter: 'contrast(1.2) saturate(0.9)'
    }
  ]
};

const SPORT_SUBCOLLECTIONS = [
  {
    id: 'sport-women',
    label: 'WOMEN SPORT Collection',
    image: 'assets/hoodie-white.jpg',
    filter: 'saturate(0.92) contrast(1.05)'
  },
  {
    id: 'sport-men',
    label: 'MEN SPORT Collection',
    image: 'assets/hoodie-black.jpg',
    filter: 'contrast(1.08)'
  },
  {
    id: 'sport-compression',
    label: 'COMPRESSION Collection',
    image: 'assets/men-street.jpg',
    filter: 'grayscale(0.4) contrast(1.18)'
  }
];

let cart = [];

function formatLE(amount) {
  return `LE ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card reveal';
  card.innerHTML = `
    <div class="card-frame">
      ${product.isNew ? '<span class="badge-new">NEW</span>' : ''}
      <img src="${product.image}" alt="${product.name}" class="card-img" style="filter:${product.filter}" loading="lazy" />
      <div class="card-actions-bar">
        <button class="btn-buy" data-id="${product.id}">BUY</button>
        <button class="btn-add" data-id="${product.id}">ADD TO CART</button>
      </div>
    </div>
    <div class="swatch-row">
      ${product.colors
        .map(
          (hex, idx) =>
            `<button class="swatch ${idx === 0 ? 'active' : ''}" style="background:${hex}" data-color="${hex}" aria-label="Color ${hex}"></button>`
        )
        .join('')}
    </div>
    <h3 class="product-name">${product.name}</h3>
    <div class="price-row">
      <span class="price-old">${formatLE(product.oldPrice)}</span>
      <span class="price-current">${formatLE(product.price)}</span>
    </div>
  `;

  // Swatch interaction
  const swatches = card.querySelectorAll('.swatch');
  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
    });
  });

  // Add to cart & Buy
  card.querySelector('.btn-add').addEventListener('click', () => {
    const activeSwatch = card.querySelector('.swatch.active');
    addToCart(product, activeSwatch ? activeSwatch.dataset.color : product.colors[0]);
  });

  card.querySelector('.btn-buy').addEventListener('click', () => {
    const activeSwatch = card.querySelector('.swatch.active');
    addToCart(product, activeSwatch ? activeSwatch.dataset.color : product.colors[0]);
    openCart();
  });

  // Quick view on image click
  card.querySelector('.card-img').addEventListener('click', () => openQuickView(product));

  return card;
}

function renderGrids() {
  Object.keys(PRODUCTS).forEach((key) => {
    const grid = document.getElementById(`grid-${key}`);
    if (!grid) return;
    grid.innerHTML = '';
    PRODUCTS[key].forEach((product) => {
      grid.appendChild(createProductCard(product));
    });
  });

  const sportGrid = document.getElementById('grid-sport');
  if (sportGrid) {
    sportGrid.innerHTML = '';
    SPORT_SUBCOLLECTIONS.forEach((sub) => {
      const el = document.createElement('div');
      el.className = 'sport-card reveal';
      el.innerHTML = `
        <h3 class="sport-card-label">${sub.label}</h3>
        <div class="card-frame">
          <img src="${sub.image}" alt="${sub.label}" class="card-img" style="filter:${sub.filter}" loading="lazy" />
        </div>
        <button class="view-all-btn" data-sport="${sub.id}">VIEW ALL</button>
      `;
      el.querySelector('.view-all-btn').addEventListener('click', () => {
        openCollectionModal('latest', sub.label);
      });
      sportGrid.appendChild(el);
    });
  }
}

function addToCart(product, color) {
  const existing = cart.find((item) => item.id === product.id && item.color === color);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, color, size: 'L', qty: 1 });
  }
  updateCartUI();
  showToast(`Added "${product.name}" to your bag`);
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('drawerCount').textContent = totalQty;
  document.getElementById('cartSubtotal').textContent = formatLE(subtotal);

  const container = document.getElementById('cartItems');
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty">Your bag is currently empty.</div>';
    return;
  }

  container.innerHTML = '';
  cart.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" style="filter:${item.filter}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-meta">Size: ${item.size} &bull; ${formatLE(item.price)}</div>
        <div class="qty-controls">
          <button class="qty-dec" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button class="qty-inc" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="remove-item">Remove</button>
    `;
    row.querySelector('.qty-dec').addEventListener('click', () => {
      if (item.qty > 1) item.qty -= 1;
      else cart.splice(index, 1);
      updateCartUI();
    });
    row.querySelector('.qty-inc').addEventListener('click', () => {
      item.qty += 1;
      updateCartUI();
    });
    row.querySelector('.remove-item').addEventListener('click', () => {
      cart.splice(index, 1);
      updateCartUI();
    });
    container.appendChild(row);
  });
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartBackdrop').classList.add('open');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartBackdrop').classList.remove('open');
}

function openQuickView(product) {
  const modal = document.getElementById('quickModalBackdrop');
  const body = document.getElementById('quickModalBody');
  body.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;align-items:center;">
      <div class="card-frame" style="aspect-ratio:3/4;">
        <img src="${product.image}" alt="${product.name}" class="card-img" style="filter:${product.filter}" />
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        <span style="color:var(--cyan);font-size:11px;font-weight:700;letter-spacing:0.2em;">CAPOLAVORO OFFICIAL</span>
        <h2 style="font-family:var(--font-display);font-size:28px;letter-spacing:0.04em;">${product.name}</h2>
        <div class="price-row" style="font-size:16px;">
          <span class="price-old">${formatLE(product.oldPrice)}</span>
          <span class="price-current">${formatLE(product.price)}</span>
        </div>
        <p style="color:#9ca3af;font-size:13px;line-height:1.6;">
          Crafted from heavyweight 460GSM organic cotton blend with signature Capolavoro tailored fit. Built for street &amp; performance.
        </p>
        <div style="display:flex;gap:10px;margin-top:8px;">
          <button class="checkout-btn" id="modalAddBtn">ADD TO BAG</button>
        </div>
      </div>
    </div>
  `;
  body.querySelector('#modalAddBtn').addEventListener('click', () => {
    addToCart(product, product.colors[0]);
    modal.classList.remove('open');
    openCart();
  });
  modal.classList.add('open');
}

function openCollectionModal(collectionKey, customTitle) {
  const modal = document.getElementById('quickModalBackdrop');
  const body = document.getElementById('quickModalBody');
  const items = PRODUCTS[collectionKey] || PRODUCTS.latest;
  body.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:26px;letter-spacing:0.06em;margin-bottom:20px;color:var(--cyan);">
      ${customTitle || collectionKey.toUpperCase() + ' COLLECTION'}
    </h2>
    <div class="product-grid" id="modalGrid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:18px;"></div>
  `;
  const grid = body.querySelector('#modalGrid');
  items.forEach((p) => {
    const card = createProductCard(p);
    card.classList.add('visible');
    grid.appendChild(card);
  });
  modal.classList.add('open');
}

function initScrollEffects() {
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${pct}%`;

    if (scrollTop > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 70}ms`;
    observer.observe(el);
  });
}

function initSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  const allProducts = Object.values(PRODUCTS).flat();

  document.getElementById('searchToggle').addEventListener('click', () => {
    overlay.classList.add('open');
    input.focus();
  });

  document.getElementById('closeSearch').addEventListener('click', () => {
    overlay.classList.remove('open');
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    results.innerHTML = '';
    if (!q) return;
    const matched = allProducts.filter(
      (p) => p.name.toLowerCase().includes(q) || p.collection.toLowerCase().includes(q)
    );
    if (matched.length === 0) {
      results.innerHTML = '<p style="color:#9ca3af;grid-column:1/-1;">No matching items found.</p>';
      return;
    }
    matched.forEach((p) => {
      const card = createProductCard(p);
      card.classList.add('visible');
      results.appendChild(card);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderGrids();
  initScrollEffects();
  initSearch();

  // Cart & Modal events
  document.getElementById('cartToggle').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('cartBackdrop').addEventListener('click', closeCart);

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add an item to your bag first!');
      return;
    }
    cart = [];
    updateCartUI();
    closeCart();
    showToast('Order placed! Welcome to CAPOLAVORO.');
  });

  document.getElementById('closeQuickModal').addEventListener('click', () => {
    document.getElementById('quickModalBackdrop').classList.remove('open');
  });

  document.getElementById('quickModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'quickModalBackdrop') {
      e.currentTarget.classList.remove('open');
    }
  });

  document.querySelectorAll('.view-all-btn[data-collection]').forEach((btn) => {
    btn.addEventListener('click', () => openCollectionModal(btn.dataset.collection));
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileNav').classList.toggle('open');
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      document.getElementById('mobileNav').classList.remove('open');
    });
  });

  document.getElementById('accountBtn').addEventListener('click', () => {
    showToast('Sign-in & Member Drops coming soon!');
  });
});
