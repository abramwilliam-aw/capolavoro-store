/* ==========================================================================
   CAPOLAVORO Storefront — Spreadsheet-Driven CMS + Fallback Data
   ========================================================================== */

const DEFAULT_BRAND = {
  brand_name: 'CAPOLAVORO',
  tagline: 'NO FRAME NO LIMITS',
  top_bar_text: 'FREE EXPRESS SHIPPING ON ORDERS OVER LE 2,500 • NEW DROP LIVE NOW',
  logo_url: 'logo.png',
  hero_image_url: 'assets/hero-banner.jpg',
  hero_badge: 'NEW SEASON DROP 2026',
  hero_title_line1: 'ELEVATE YOUR',
  hero_title_line2: 'PERFORMANCE',
  hero_subtitle: 'Heavyweight streetwear & technical athletic wear engineered with zero compromises.',
  hero_button_text: 'SHOP NOW',
  accent_color: '#00f0ff',
  currency: 'LE',
  email: 'CAPOLAVORO@GMAIL.COM',
  phone: '+20 100 000 0000',
  facebook: 'WWW.FACEBOOK.COM/CAPOLAVORO',
  instagram: 'WWW.INSTAGRAM.COM/CAPOLAVORO',
  tiktok: 'WWW.TIKTOK.COM/@CAPOLAVORO',
  copyright: '© 2026 CAPOLAVORO. ALL RIGHTS RESERVED.'
};

const DEFAULT_PARTITIONS = [
  { id: 'latest', title: 'Our latest products', type: 'products', order: 1, visible: true, show_view_all: true },
  { id: 'men', title: 'MEN Collection', type: 'products', order: 2, visible: true, show_view_all: true },
  { id: 'women', title: 'WOMEN Collection', type: 'products', order: 3, visible: true, show_view_all: true },
  { id: 'socks', title: 'SOCKS Collection', type: 'products', order: 4, visible: true, show_view_all: true },
  { id: 'sport', title: 'SPORT Collection', type: 'subcollections', order: 5, visible: true, show_view_all: false }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'capo-black-hoodie',
    partition_id: 'latest',
    name: 'Capo Heavyweight Hoodie',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/hoodie-black.jpg',
    colors: ['#111111', '#e5e7eb', '#3b82f6', '#10b981', '#ef4444'],
    is_new: true,
    visible: true,
    description: 'Heavyweight 460GSM organic cotton blend with signature Capolavoro tailored fit.'
  },
  {
    id: 'capo-cream-hoodie',
    partition_id: 'latest',
    name: 'Capo Essential Cream Hoodie',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/hoodie-white.jpg',
    colors: ['#f5f5f4', '#111111', '#eab308', '#3b82f6', '#ef4444'],
    is_new: true,
    visible: true,
    description: 'Soft brushed fleece oversized hoodie in off-white cream.'
  },
  {
    id: 'capo-obsidian-hoodie',
    partition_id: 'latest',
    name: 'Capo Obsidian Zip Hoodie',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/hoodie-black.jpg',
    colors: ['#374151', '#111111', '#00f0ff', '#10b981', '#ef4444'],
    is_new: true,
    visible: true,
    description: 'Sleek dark obsidian hoodie built for street and training.'
  },
  {
    id: 'men-knit-polo',
    partition_id: 'men',
    name: 'Capo Tailored Knit Polo',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/men-street.jpg',
    colors: ['#1e3a8a', '#111111', '#eab308', '#10b981', '#ef4444'],
    is_new: true,
    visible: true,
    description: 'Structured knit polo for sharp everyday streetwear.'
  },
  {
    id: 'men-urban-overshirt',
    partition_id: 'men',
    name: 'Capo Urban Street Set',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/hoodie-black.jpg',
    colors: ['#111111', '#60a5fa', '#eab308', '#10b981', '#ef4444'],
    is_new: false,
    visible: true,
    description: 'Relaxed urban silhouette with reinforced seams.'
  },
  {
    id: 'men-essential-tee',
    partition_id: 'men',
    name: 'Capo Core Street Tee',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/men-street.jpg',
    colors: ['#f3f4f6', '#111111', '#3b82f6', '#10b981', '#ef4444'],
    is_new: false,
    visible: true,
    description: 'Breathable heavyweight jersey tee.'
  },
  {
    id: 'women-oversized-shirt',
    partition_id: 'women',
    name: 'Capo Relaxed Poplin Shirt',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/women-street.jpg',
    colors: ['#ffffff', '#111111', '#eab308', '#3b82f6', '#ef4444'],
    is_new: false,
    visible: true,
    description: 'Crisp oversized streetwear button-up shirt.'
  },
  {
    id: 'women-cream-hoodie',
    partition_id: 'women',
    name: 'Capo Cloud Fleece Hoodie',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/hoodie-white.jpg',
    colors: ['#f5f5f4', '#111111', '#00f0ff', '#10b981', '#ef4444'],
    is_new: false,
    visible: true,
    description: 'Ultra-soft heavyweight fleece with dropped shoulders.'
  },
  {
    id: 'women-street-capsule',
    partition_id: 'women',
    name: 'Capo Minimalist Set',
    old_price: 2200,
    price: 1700,
    image_url: 'assets/women-street.jpg',
    colors: ['#e5e7eb', '#111111', '#eab308', '#3b82f6', '#ef4444'],
    is_new: true,
    visible: true,
    description: 'Minimalist capsule look engineered for all-day comfort.'
  },
  {
    id: 'socks-white-crew',
    partition_id: 'socks',
    name: 'Capo Pro Crew Socks — White',
    old_price: 450,
    price: 320,
    image_url: 'assets/socks-pack.jpg',
    colors: ['#ffffff', '#9ca3af', '#111111', '#00f0ff'],
    is_new: true,
    visible: true,
    description: 'Cushioned athletic crew socks with arch support.'
  },
  {
    id: 'socks-heather-crew',
    partition_id: 'socks',
    name: 'Capo Pro Crew Socks — Grey',
    old_price: 450,
    price: 320,
    image_url: 'assets/socks-pack.jpg',
    colors: ['#9ca3af', '#ffffff', '#111111', '#3b82f6'],
    is_new: false,
    visible: true,
    description: 'Ribbed heather grey performance crew socks.'
  },
  {
    id: 'socks-obsidian-crew',
    partition_id: 'socks',
    name: 'Capo Pro Crew Socks — 3 Pack',
    old_price: 950,
    price: 750,
    image_url: 'assets/socks-pack.jpg',
    colors: ['#111111', '#ffffff', '#9ca3af', '#00f0ff'],
    is_new: false,
    visible: true,
    description: 'Three-pack of Capolavoro signature crew socks.'
  },
  {
    id: 'sport-women',
    partition_id: 'sport',
    name: 'WOMEN SPORT Collection',
    old_price: 0,
    price: 0,
    image_url: 'assets/hoodie-white.jpg',
    colors: [],
    is_new: false,
    visible: true,
    description: 'Performance activewear engineered for women.'
  },
  {
    id: 'sport-men',
    partition_id: 'sport',
    name: 'MEN SPORT Collection',
    old_price: 0,
    price: 0,
    image_url: 'assets/hoodie-black.jpg',
    colors: [],
    is_new: false,
    visible: true,
    description: 'High-output training essentials for men.'
  },
  {
    id: 'sport-compression',
    partition_id: 'sport',
    name: 'COMPRESSION Collection',
    old_price: 0,
    price: 0,
    image_url: 'assets/men-street.jpg',
    colors: [],
    is_new: false,
    visible: true,
    description: 'Second-skin compression gear for peak recovery.'
  }
];

let state = {
  brand: { ...DEFAULT_BRAND },
  partitions: [...DEFAULT_PARTITIONS],
  products: [...DEFAULT_PRODUCTS],
  cart: []
};

/* ---------- Utilities ---------- */

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.toLowerCase().trim());
  return rows.slice(1).filter((r) => r.some((v) => v !== '')).map((r) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = r[idx] !== undefined ? r[idx] : '';
    });
    return obj;
  });
}

function normalizeImageUrl(url) {
  if (!url) return 'assets/hoodie-black.jpg';
  const trimmed = url.trim();
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  }
  const openMatch = trimmed.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (openMatch) {
    return `https://lh3.googleusercontent.com/d/${openMatch[1]}`;
  }
  return trimmed;
}

function toBool(val, fallback = true) {
  if (val === undefined || val === '') return fallback;
  return String(val).trim().toLowerCase() === 'true' || String(val).trim() === '1' || String(val).trim().toLowerCase() === 'yes';
}

function formatPrice(amount) {
  const num = Number(amount) || 0;
  const currency = state.brand.currency || 'LE';
  return `${currency} ${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ---------- Google Sheets Fetcher ---------- */

async function fetchSheetTab(sheetId, tabName) {
  const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status} for tab ${tabName}`);
  const csvText = await res.text();
  return parseCSV(csvText);
}

async function loadFromGoogleSheets() {
  const params = new URLSearchParams(window.location.search);
  const cfg = window.CAPO_SHEET_CONFIG || {};
  const sheetId = (params.get('sheet') || cfg.GOOGLE_SHEET_ID || '').trim();
  if (!sheetId) return false;

  const tabs = cfg.TABS || { BRAND: 'Brand', PARTITIONS: 'Partitions', PRODUCTS: 'Products' };

  try {
    const [brandRows, partitionRows, productRows] = await Promise.all([
      fetchSheetTab(sheetId, tabs.BRAND),
      fetchSheetTab(sheetId, tabs.PARTITIONS),
      fetchSheetTab(sheetId, tabs.PRODUCTS)
    ]);

    if (brandRows.length > 0) {
      const brandObj = { ...DEFAULT_BRAND };
      brandRows.forEach((r) => {
        if (r.key) brandObj[r.key.toLowerCase().trim()] = r.value ?? '';
      });
      state.brand = brandObj;
    }

    if (partitionRows.length > 0) {
      state.partitions = partitionRows
        .map((p, idx) => ({
          id: (p.id || `section-${idx}`).trim(),
          title: p.title || 'Collection',
          type: (p.type || 'products').toLowerCase().trim(),
          order: Number(p.order) || idx + 1,
          visible: toBool(p.visible, true),
          show_view_all: toBool(p.show_view_all, true)
        }))
        .sort((a, b) => a.order - b.order);
    }

    if (productRows.length > 0) {
      state.products = productRows.map((p, idx) => ({
        id: (p.id || `prod-${idx}`).trim(),
        partition_id: (p.partition_id || 'latest').trim(),
        name: p.name || 'Untitled Item',
        old_price: Number(p.old_price) || 0,
        price: Number(p.price) || 0,
        image_url: normalizeImageUrl(p.image_url),
        colors: (p.colors || '')
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean),
        is_new: toBool(p.is_new, false),
        visible: toBool(p.visible, true),
        description: p.description || 'Crafted for street & performance.'
      }));
    }

    return true;
  } catch (err) {
    console.warn('Google Sheets load failed, using fallback data:', err);
    return false;
  }
}

/* ---------- Rendering ---------- */

function applyBrand() {
  const b = state.brand;
  document.title = `${b.brand_name} — ${b.tagline}`;

  if (b.accent_color) {
    document.documentElement.style.setProperty('--cyan', b.accent_color);
  }

  const topBar = document.getElementById('topBarText');
  if (topBar && b.top_bar_text) {
    topBar.innerHTML = `<span>${b.top_bar_text}</span>`;
  }

  const logoSrc = normalizeImageUrl(b.logo_url);
  const brandLogoImg = document.getElementById('brandLogoImg');
  const footerLogoImg = document.getElementById('footerLogoImg');
  if (brandLogoImg) {
    brandLogoImg.src = logoSrc;
    brandLogoImg.alt = `${b.brand_name} Logo`;
  }
  if (footerLogoImg) footerLogoImg.src = logoSrc;

  const heroImg = document.getElementById('heroImg');
  if (heroImg && b.hero_image_url) heroImg.src = normalizeImageUrl(b.hero_image_url);

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  };

  setText('heroBadge', b.hero_badge);
  setText('heroTitle1', b.hero_title_line1);
  setText('heroTitle2', b.hero_title_line2);
  setText('heroSubtitle', b.hero_subtitle);
  setText('heroBtnText', b.hero_button_text);
  setText('footerTagline', b.tagline);
  setText('footerCopyright', b.copyright);
  setText('footerWatermarkC', (b.brand_name || 'C').charAt(0).toUpperCase());

  // Marquee moving line
  const marqueeTrack = document.getElementById('marqueeTrack');
  if (marqueeTrack) {
    const items = Array(6)
      .fill(`<span>${b.tagline}</span><span class="marquee-sep">✦</span>`)
      .join('');
    marqueeTrack.innerHTML = `
      <div class="marquee-content">${items}</div>
      <div class="marquee-content" aria-hidden="true">${items}</div>
    `;
  }

  // Contact links
  const emailEl = document.getElementById('contactEmail');
  if (emailEl && b.email) {
    emailEl.textContent = b.email;
    emailEl.href = `mailto:${b.email}`;
  }
  const phoneEl = document.getElementById('contactPhone');
  if (phoneEl && b.phone) {
    phoneEl.textContent = b.phone;
    phoneEl.href = `tel:${b.phone.replace(/\s+/g, '')}`;
  }
  const setSocial = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) {
      el.textContent = val;
      el.href = val.startsWith('http') ? val : `https://${val.toLowerCase()}`;
    }
  };
  setSocial('contactFacebook', b.facebook);
  setSocial('contactInstagram', b.instagram);
  setSocial('contactTiktok', b.tiktok);
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card reveal';
  const colors = product.colors.length ? product.colors : ['#111111', '#ffffff'];

  card.innerHTML = `
    <div class="card-frame">
      ${product.is_new ? '<span class="badge-new">NEW</span>' : ''}
      <img src="${product.image_url}" alt="${product.name}" class="card-img" loading="lazy" />
      <div class="card-actions-bar">
        <button class="btn-buy">BUY</button>
        <button class="btn-add">ADD TO CART</button>
      </div>
    </div>
    <div class="swatch-row">
      ${colors
        .map(
          (hex, idx) =>
            `<button class="swatch ${idx === 0 ? 'active' : ''}" style="background:${hex}" data-color="${hex}" aria-label="Color ${hex}"></button>`
        )
        .join('')}
    </div>
    <h3 class="product-name">${product.name}</h3>
    <div class="price-row">
      ${product.old_price > product.price ? `<span class="price-old">${formatPrice(product.old_price)}</span>` : ''}
      <span class="price-current">${formatPrice(product.price)}</span>
    </div>
  `;

  const swatches = card.querySelectorAll('.swatch');
  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
    });
  });

  card.querySelector('.btn-add').addEventListener('click', () => {
    const activeSwatch = card.querySelector('.swatch.active');
    addToCart(product, activeSwatch ? activeSwatch.dataset.color : colors[0]);
  });

  card.querySelector('.btn-buy').addEventListener('click', () => {
    const activeSwatch = card.querySelector('.swatch.active');
    addToCart(product, activeSwatch ? activeSwatch.dataset.color : colors[0]);
    openCart();
  });

  card.querySelector('.card-img').addEventListener('click', () => openQuickView(product));

  return card;
}

function renderStorefront() {
  const main = document.getElementById('storeMain');
  const dropdown = document.getElementById('navDropdownMenu');
  const mobileNav = document.getElementById('mobileNav');

  main.innerHTML = '';
  dropdown.innerHTML = '';
  mobileNav.innerHTML = '<a href="#hero" class="mobile-nav-link">HOME</a>';

  const visiblePartitions = state.partitions.filter((p) => p.visible);

  visiblePartitions.forEach((part) => {
    // Nav links
    const ddLink = document.createElement('a');
    ddLink.href = `#${part.id}`;
    ddLink.textContent = part.title;
    dropdown.appendChild(ddLink);

    const mobLink = document.createElement('a');
    mobLink.href = `#${part.id}`;
    mobLink.className = 'mobile-nav-link';
    mobLink.textContent = part.title.toUpperCase();
    mobLink.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNav.appendChild(mobLink);

    // Section
    const section = document.createElement('section');
    section.className = `collection-section ${part.type === 'subcollections' ? 'sport-section' : ''}`;
    section.id = part.id;

    const items = state.products.filter((prod) => prod.visible && prod.partition_id === part.id);

    section.innerHTML = `
      <div class="section-header reveal">
        <h2 class="section-title">${part.title}</h2>
        <div class="moving-divider"><span></span></div>
      </div>
      <div class="${part.type === 'subcollections' ? 'sport-grid' : 'product-grid'}"></div>
      ${
        part.show_view_all
          ? `<div class="section-footer reveal"><button class="view-all-btn">VIEW ALL</button></div>`
          : ''
      }
    `;

    const grid = section.querySelector('.product-grid, .sport-grid');

    if (part.type === 'subcollections') {
      items.forEach((sub) => {
        const el = document.createElement('div');
        el.className = 'sport-card reveal';
        el.innerHTML = `
          <h3 class="sport-card-label">${sub.name}</h3>
          <div class="card-frame">
            <img src="${sub.image_url}" alt="${sub.name}" class="card-img" loading="lazy" />
          </div>
          <button class="view-all-btn">VIEW ALL</button>
        `;
        el.querySelector('.view-all-btn').addEventListener('click', () => {
          openCollectionModal('latest', sub.name);
        });
        grid.appendChild(el);
      });
    } else {
      items.forEach((prod) => grid.appendChild(createProductCard(prod)));
    }

    const viewAllBtn = section.querySelector('.section-footer .view-all-btn');
    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', () => openCollectionModal(part.id, part.title));
    }

    main.appendChild(section);
  });

  const mobContact = document.createElement('a');
  mobContact.href = '#contact';
  mobContact.className = 'mobile-nav-link';
  mobContact.textContent = 'CONTACT';
  mobContact.addEventListener('click', () => mobileNav.classList.remove('open'));
  mobileNav.appendChild(mobContact);
}

/* ---------- Cart & Modals ---------- */

function addToCart(product, color) {
  const existing = state.cart.find((item) => item.id === product.id && item.color === color);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...product, color, size: 'L', qty: 1 });
  updateCartUI();
  showToast(`Added "${product.name}" to your bag`);
}

function updateCartUI() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('drawerCount').textContent = totalQty;
  document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);

  const container = document.getElementById('cartItems');
  if (state.cart.length === 0) {
    container.innerHTML = '<div class="cart-empty">Your bag is currently empty.</div>';
    return;
  }

  container.innerHTML = '';
  state.cart.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image_url}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-meta">Size: ${item.size} &bull; ${formatPrice(item.price)}</div>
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
      else state.cart.splice(index, 1);
      updateCartUI();
    });
    row.querySelector('.qty-inc').addEventListener('click', () => {
      item.qty += 1;
      updateCartUI();
    });
    row.querySelector('.remove-item').addEventListener('click', () => {
      state.cart.splice(index, 1);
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
  const colors = product.colors.length ? product.colors : ['#111111'];
  body.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;align-items:center;">
      <div class="card-frame" style="aspect-ratio:3/4;">
        <img src="${product.image_url}" alt="${product.name}" class="card-img" />
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        <span style="color:var(--cyan);font-size:11px;font-weight:700;letter-spacing:0.2em;">${state.brand.brand_name} OFFICIAL</span>
        <h2 style="font-family:var(--font-display);font-size:28px;letter-spacing:0.04em;">${product.name}</h2>
        <div class="price-row" style="font-size:16px;">
          ${product.old_price > product.price ? `<span class="price-old">${formatPrice(product.old_price)}</span>` : ''}
          <span class="price-current">${formatPrice(product.price)}</span>
        </div>
        <p style="color:#9ca3af;font-size:13px;line-height:1.6;">${product.description}</p>
        <div style="display:flex;gap:10px;margin-top:8px;">
          <button class="checkout-btn" id="modalAddBtn">ADD TO BAG</button>
        </div>
      </div>
    </div>
  `;
  body.querySelector('#modalAddBtn').addEventListener('click', () => {
    addToCart(product, colors[0]);
    modal.classList.remove('open');
    openCart();
  });
  modal.classList.add('open');
}

function openCollectionModal(partitionId, title) {
  const modal = document.getElementById('quickModalBackdrop');
  const body = document.getElementById('quickModalBody');
  const items = state.products.filter((p) => p.visible && p.partition_id === partitionId && p.price > 0);
  const fallbackItems = items.length ? items : state.products.filter((p) => p.visible && p.price > 0);

  body.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:26px;letter-spacing:0.06em;margin-bottom:20px;color:var(--cyan);">
      ${title}
    </h2>
    <div class="product-grid" id="modalGrid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:18px;"></div>
  `;
  const grid = body.querySelector('#modalGrid');
  fallbackItems.forEach((p) => {
    const card = createProductCard(p);
    card.classList.add('visible');
    grid.appendChild(card);
  });
  modal.classList.add('open');
}

/* ---------- Scroll & Search ---------- */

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
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 65}ms`;
    observer.observe(el);
  });
}

function initSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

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
    const matched = state.products.filter(
      (p) =>
        p.visible &&
        p.price > 0 &&
        (p.name.toLowerCase().includes(q) || p.partition_id.toLowerCase().includes(q))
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

/* ---------- Init ---------- */

document.addEventListener('DOMContentLoaded', async () => {
  await loadFromGoogleSheets();
  applyBrand();
  renderStorefront();
  updateCartUI();
  initScrollEffects();
  initSearch();

  document.getElementById('cartToggle').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('cartBackdrop').addEventListener('click', closeCart);

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Add an item to your bag first!');
      return;
    }
    state.cart = [];
    updateCartUI();
    closeCart();
    showToast(`Order placed! Welcome to ${state.brand.brand_name}.`);
  });

  document.getElementById('closeQuickModal').addEventListener('click', () => {
    document.getElementById('quickModalBackdrop').classList.remove('open');
  });

  document.getElementById('quickModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'quickModalBackdrop') e.currentTarget.classList.remove('open');
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileNav').classList.toggle('open');
  });

  document.getElementById('accountBtn').addEventListener('click', () => {
    showToast('Sign-in & Member Drops coming soon!');
  });
});
