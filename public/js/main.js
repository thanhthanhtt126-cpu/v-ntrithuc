(function () {
  'use strict';

  const PRODUCTS = window.__PRODUCTS__ || [];
  const SITE = window.__SITE_CONFIG__ || {};
  const CART_KEY = 'vtt_cart';

  const productMap = new Map(PRODUCTS.map((p) => [p.id, p]));

  function formatVnd(n) {
    return n.toLocaleString('vi-VN') + 'đ';
  }

  // ------------------------------------------------------------------
  // Toast
  // ------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 4000);
  }

  // ------------------------------------------------------------------
  // Cart state (localStorage: { [productId]: qty })
  // ------------------------------------------------------------------
  function readCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || {};
    } catch {
      return {};
    }
  }
  function writeCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  let cart = readCart();

  function cartLineItems() {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const product = productMap.get(id);
        if (!product) return null;
        return { product, qty };
      })
      .filter(Boolean);
  }

  function cartTotal() {
    return cartLineItems().reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  }

  function cartCount() {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  }

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    writeCart(cart);
    renderCart();
    showToast('Đã thêm vào giỏ hàng');
  }

  function setQty(id, qty) {
    if (qty <= 0) {
      delete cart[id];
    } else {
      cart[id] = Math.min(20, qty);
    }
    writeCart(cart);
    renderCart();
  }

  function removeFromCart(id) {
    delete cart[id];
    writeCart(cart);
    renderCart();
  }

  function clearCart() {
    cart = {};
    writeCart(cart);
    renderCart();
  }

  // ------------------------------------------------------------------
  // Cart drawer render
  // ------------------------------------------------------------------
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  function renderCart() {
    const items = cartLineItems();

    if (items.length === 0) {
      cartItemsEl.innerHTML =
        '<div class="cart-empty" id="cartEmpty">' +
        '<p>Giỏ hàng trống</p><p>Chọn vài bộ tài liệu bé nhé!</p></div>';
    } else {
      cartItemsEl.innerHTML = items
        .map(({ product, qty }) => {
          return (
            '<div class="cart-item" data-id="' +
            product.id +
            '">' +
            '<div class="cart-item__media"><img src="' +
            product.image +
            '" alt="" width="64" height="64" /></div>' +
            '<div class="cart-item__body">' +
            '<span class="cart-item__name">' +
            escapeHtml(product.name) +
            '</span>' +
            '<span>' +
            formatVnd(product.price) +
            '</span>' +
            '<div class="cart-item__qty-row">' +
            '<button class="qty-btn" data-qty-down aria-label="Giảm số lượng">−</button>' +
            '<span aria-live="polite">' +
            qty +
            '</span>' +
            '<button class="qty-btn" data-qty-up aria-label="Tăng số lượng">+</button>' +
            '<button class="cart-item__remove" data-remove>Xóa</button>' +
            '</div></div></div>'
          );
        })
        .join('');
    }

    const count = cartCount();
    if (count > 0) {
      cartCountEl.hidden = false;
      cartCountEl.textContent = String(count);
    } else {
      cartCountEl.hidden = true;
    }

    cartTotalEl.textContent = formatVnd(cartTotal());
    checkoutBtn.disabled = items.length === 0;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  cartItemsEl.addEventListener('click', (e) => {
    const itemEl = e.target.closest('.cart-item');
    if (!itemEl) return;
    const id = itemEl.dataset.id;
    if (e.target.closest('[data-qty-up]')) setQty(id, (cart[id] || 0) + 1);
    else if (e.target.closest('[data-qty-down]')) setQty(id, (cart[id] || 0) - 1);
    else if (e.target.closest('[data-remove]')) removeFromCart(id);
  });

  // ------------------------------------------------------------------
  // Add-to-cart buttons on product grid
  // ------------------------------------------------------------------
  document.getElementById('productGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (!btn) return;
    addToCart(btn.dataset.id);
  });

  // ------------------------------------------------------------------
  // Filter tabs
  // ------------------------------------------------------------------
  const filterTabs = document.getElementById('filterTabs');
  const productCards = Array.from(document.querySelectorAll('.product-card'));

  filterTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-tab');
    if (!btn) return;
    filterTabs.querySelectorAll('.filter-tab').forEach((t) => t.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    const category = btn.dataset.category;
    productCards.forEach((card) => {
      const show = category === 'all' || card.dataset.category === category;
      card.style.display = show ? '' : 'none';
    });
  });

  // ------------------------------------------------------------------
  // Cart drawer open/close
  // ------------------------------------------------------------------
  const overlay = document.getElementById('overlay');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartToggle = document.getElementById('cartToggle');
  const cartClose = document.getElementById('cartClose');

  function openCartDrawer() {
    cartDrawer.classList.add('is-open');
    overlay.classList.add('is-open');
    cartDrawer.focus();
  }
  function closeCartDrawer() {
    cartDrawer.classList.remove('is-open');
    if (!checkoutModal.classList.contains('is-open')) overlay.classList.remove('is-open');
  }

  cartToggle.addEventListener('click', openCartDrawer);
  cartClose.addEventListener('click', closeCartDrawer);
  overlay.addEventListener('click', () => {
    closeCartDrawer();
    closeCheckoutModal();
  });

  // ------------------------------------------------------------------
  // Mobile nav toggle
  // ------------------------------------------------------------------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('mainNavLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // ------------------------------------------------------------------
  // Checkout modal
  // ------------------------------------------------------------------
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutScrim = document.getElementById('checkoutScrim');
  const checkoutClose = document.getElementById('checkoutClose');
  const checkoutSummary = document.getElementById('checkoutSummary');
  const nameInput = document.getElementById('customerName');
  const phoneInput = document.getElementById('customerPhone');
  const noteInput = document.getElementById('customerNote');
  const nameError = document.getElementById('nameError');
  const phoneError = document.getElementById('phoneError');

  const tabZalo = document.getElementById('tabZalo');
  const tabBank = document.getElementById('tabBank');
  const panelZalo = document.getElementById('panelZalo');
  const panelBank = document.getElementById('panelBank');
  const submitZaloBtn = document.getElementById('submitZalo');
  const submitBankBtn = document.getElementById('submitBank');
  const qrImage = document.getElementById('qrImage');
  const bankInfo = document.getElementById('bankInfo');

  let cachedOrder = null; // order created for the current modal session

  function renderSummary() {
    const items = cartLineItems();
    const rows = items
      .map(
        ({ product, qty }) =>
          '<div class="order-summary__row"><span>' +
          escapeHtml(product.name) +
          ' × ' +
          qty +
          '</span><span>' +
          formatVnd(product.price * qty) +
          '</span></div>'
      )
      .join('');
    checkoutSummary.innerHTML =
      rows + '<div class="order-summary__row"><strong>Tổng cộng</strong><strong>' + formatVnd(cartTotal()) + '</strong></div>';
  }

  function openCheckoutModal() {
    if (cartCount() === 0) return;
    cachedOrder = null;
    renderSummary();
    switchTab('zalo');
    checkoutModal.classList.add('is-open');
    overlay.classList.add('is-open');
    nameInput.focus();
  }

  function closeCheckoutModal() {
    checkoutModal.classList.remove('is-open');
    if (!cartDrawer.classList.contains('is-open')) overlay.classList.remove('is-open');
  }

  checkoutBtn.addEventListener('click', openCheckoutModal);
  checkoutClose.addEventListener('click', closeCheckoutModal);
  checkoutScrim.addEventListener('click', closeCheckoutModal);

  function switchTab(tab) {
    const isZalo = tab === 'zalo';
    tabZalo.setAttribute('aria-selected', String(isZalo));
    tabBank.setAttribute('aria-selected', String(!isZalo));
    panelZalo.classList.toggle('is-active', isZalo);
    panelZalo.hidden = !isZalo;
    panelBank.classList.toggle('is-active', !isZalo);
    panelBank.hidden = isZalo;

    if (!isZalo) requestBankQr();
  }

  tabZalo.addEventListener('click', () => switchTab('zalo'));
  tabBank.addEventListener('click', () => switchTab('bank'));

  function validateForm() {
    let valid = true;
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name) {
      nameError.hidden = false;
      valid = false;
    } else {
      nameError.hidden = true;
    }

    if (!/^0\d{8,10}$/.test(phone)) {
      phoneError.hidden = false;
      valid = false;
    } else {
      phoneError.hidden = true;
    }

    if (!valid) {
      (nameError.hidden ? phoneInput : nameInput).focus();
    }

    return valid;
  }

  async function ensureOrder(channel) {
    if (cachedOrder) return cachedOrder;
    if (!validateForm()) return null;

    const items = cartLineItems().map(({ product, qty }) => ({ id: product.id, qty }));

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          note: noteInput.value.trim(),
          items,
          channel,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Có lỗi xảy ra, vui lòng thử lại.');
        return null;
      }
      cachedOrder = data;
      return data;
    } catch {
      showToast('Không thể kết nối máy chủ. Vui lòng thử lại.');
      return null;
    }
  }

  async function requestBankQr() {
    qrImage.removeAttribute('src');
    bankInfo.innerHTML = '<div>Vui lòng nhập họ tên và số điện thoại ở trên để tạo mã QR.</div>';
    const data = await ensureOrder('bank');
    if (!data) return;
    qrImage.src = data.qrUrl;
    bankInfo.innerHTML =
      '<div><strong>' +
      escapeHtml(data.bank.accountName) +
      '</strong></div>' +
      '<div>' +
      escapeHtml(data.bank.accountNo) +
      '</div>' +
      '<div>' +
      escapeHtml(data.bank.bankLabel) +
      '</div>' +
      '<div>Nội dung CK: ' +
      escapeHtml(data.order.orderCode) +
      '</div>';
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      /* clipboard not available */
    }
    document.body.removeChild(ta);
  }

  function buildOrderMessage(data) {
    const lines = data.order.items.map((it) => '- ' + it.name + ' x' + it.qty + ': ' + formatVnd(it.lineTotal));
    return (
      'Đơn hàng ' +
      data.order.orderCode +
      ' - ' +
      data.order.customerName +
      ' (' +
      data.order.phone +
      ')\n' +
      lines.join('\n') +
      '\nTổng cộng: ' +
      formatVnd(data.order.total)
    );
  }

  async function submitAndOpenZalo(channel) {
    const data = await ensureOrder(channel);
    if (!data) return;
    copyText(buildOrderMessage(data));
    window.open('https://zalo.me/' + SITE.zaloIntlPhone, '_blank', 'noopener');
    showToast('Đã tạo đơn ' + data.order.orderCode + ' — nội dung đã copy, dán vào Zalo nhé!');
    clearCart();
    closeCheckoutModal();
  }

  submitZaloBtn.addEventListener('click', () => submitAndOpenZalo('zalo'));
  submitBankBtn.addEventListener('click', () => submitAndOpenZalo('bank'));

  // ------------------------------------------------------------------
  // Escape key closes drawer / modal
  // ------------------------------------------------------------------
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (checkoutModal.classList.contains('is-open')) closeCheckoutModal();
    else if (cartDrawer.classList.contains('is-open')) closeCartDrawer();
  });

  renderCart();
})();
