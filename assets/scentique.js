/* ============================================================
   SCENTIQUE THEME — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  // ── CART ──
  const CartDrawer = {
    init() {
      this.drawer = document.getElementById('cart-drawer');
      this.overlay = document.getElementById('cart-overlay');
      this.itemsContainer = document.getElementById('cart-items');
      this.countBadges = document.querySelectorAll('.js-cart-count');
      this.subtotalEl = document.getElementById('cart-subtotal');

      document.querySelectorAll('.js-open-cart').forEach(btn =>
        btn.addEventListener('click', () => this.open())
      );
      if (this.overlay) this.overlay.addEventListener('click', () => this.close());
      const closeBtn = document.getElementById('cart-close');
      if (closeBtn) closeBtn.addEventListener('click', () => this.close());
    },

    open() {
      this.drawer && this.drawer.classList.add('is-open');
      this.overlay && this.overlay.classList.add('is-open');
      this.refresh();
    },

    close() {
      this.drawer && this.drawer.classList.remove('is-open');
      this.overlay && this.overlay.classList.remove('is-open');
    },

    refresh() {
      fetch('/cart.js')
        .then(r => r.json())
        .then(cart => {
          this.updateCount(cart.item_count);
          this.renderItems(cart);
        })
        .catch(console.error);
    },

    updateCount(count) {
      this.countBadges.forEach(el => { el.textContent = count; });
    },

    renderItems(cart) {
      if (!this.itemsContainer) return;
      if (cart.item_count === 0) {
        this.itemsContainer.innerHTML = '<p class="cart-drawer__empty">Your cart is empty</p>';
        if (this.subtotalEl) this.subtotalEl.textContent = Shopify.formatMoney(0);
        return;
      }
      this.itemsContainer.innerHTML = cart.items.map(item => `
        <div class="cart-item" data-key="${item.key}">
          <img class="cart-item__img" src="${item.image}" alt="${item.product_title}" loading="lazy">
          <div class="cart-item__info">
            <div class="cart-item__brand">${item.vendor}</div>
            <div class="cart-item__name">${item.product_title}</div>
            <div class="cart-item__price">${Shopify.formatMoney(item.final_line_price)} &times; ${item.quantity}</div>
          </div>
          <button class="cart-item__remove js-remove-item" data-key="${item.key}" aria-label="Remove">&#x2715;</button>
        </div>
      `).join('');

      if (this.subtotalEl) this.subtotalEl.textContent = Shopify.formatMoney(cart.total_price);

      document.querySelectorAll('.js-remove-item').forEach(btn =>
        btn.addEventListener('click', e => this.removeItem(e.target.dataset.key))
      );
    },

    removeItem(key) {
      fetch('/cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: key, quantity: 0 })
      })
        .then(r => r.json())
        .then(cart => {
          this.updateCount(cart.item_count);
          this.renderItems(cart);
        })
        .catch(console.error);
    }
  };

  // ── ADD TO CART ──
  function initAddToCart() {
    document.querySelectorAll('.js-atc').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const variantId = this.dataset.variantId;
        if (!variantId) return;
        const qty = parseInt(document.querySelector('.js-qty-input')?.value || '1', 10);
        fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: variantId, quantity: qty })
        })
          .then(r => r.json())
          .then(item => {
            CartDrawer.refresh();
            CartDrawer.open();
            showToast(item.product_title + ' added to cart');
          })
          .catch(console.error);
      });
    });
  }

  // ── QUANTITY ──
  function initQty() {
    const input = document.querySelector('.js-qty-input');
    if (!input) return;
    document.querySelectorAll('.js-qty-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const delta = parseInt(this.dataset.delta, 10);
        const val = Math.max(1, parseInt(input.value, 10) + delta);
        input.value = val;
      });
    });
  }

  // ── TOAST ──
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }
  window.showToast = showToast;

  // ── WISHLIST (local) ──
  function initWishlist() {
    let wishlist = JSON.parse(localStorage.getItem('scentique_wishlist') || '[]');
    document.querySelectorAll('.js-wishlist').forEach(btn => {
      const id = btn.dataset.productId;
      if (wishlist.includes(id)) btn.classList.add('is-active');
      btn.addEventListener('click', function () {
        if (wishlist.includes(id)) {
          wishlist = wishlist.filter(x => x !== id);
          this.classList.remove('is-active');
        } else {
          wishlist.push(id);
          this.classList.add('is-active');
          showToast('Added to wishlist');
        }
        localStorage.setItem('scentique_wishlist', JSON.stringify(wishlist));
      });
    });
  }

  // ── INIT ──
  document.addEventListener('DOMContentLoaded', () => {
    CartDrawer.init();
    CartDrawer.refresh();
    initAddToCart();
    initQty();
    initWishlist();
  });
})();
