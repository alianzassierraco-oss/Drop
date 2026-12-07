/* Maison Or — interacciones ligeras, sin dependencias */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = (window.SN && window.SN.routes && window.SN.routes.root) || '/';
  if (root.slice(-1) !== '/') root += '/';

  /* ---------- Animaciones al desplazarse ---------- */
  function initReveal(scope) {
    var els = $$('[data-reveal]:not(.is-in)', scope);
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || (window.SN && window.SN.animations === false)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Barra de anuncios rotativa ---------- */
  function initAnnouncement() {
    $$('[data-announcement]').forEach(function (bar) {
      var items = $$('.announcement__item', bar);
      if (items.length < 2) return;
      var i = 0;
      var speed = parseInt(bar.getAttribute('data-speed'), 10) || 4500;
      var timer = setInterval(next, speed);
      bar.addEventListener('mouseenter', function () { clearInterval(timer); });
      bar.addEventListener('mouseleave', function () { timer = setInterval(next, speed); });
      function next() {
        var cur = items[i];
        cur.classList.remove('is-active');
        cur.classList.add('is-leaving');
        setTimeout(function () { cur.classList.remove('is-leaving'); }, 650);
        i = (i + 1) % items.length;
        items[i].classList.add('is-active');
      }
    });
  }

  /* ---------- Header ---------- */
  function initHeader() {
    var header = $('.header');
    if (header) {
      var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 10); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    var nav = $('[data-mobile-nav]');
    $$('[data-open-nav]').forEach(function (b) { b.addEventListener('click', function () { openLayer(nav, b); }); });
    $$('[data-close-nav]').forEach(function (b) { b.addEventListener('click', function () { closeLayer(nav); }); });

    var search = $('[data-search-bar]');
    $$('[data-toggle-search]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!search) return;
        var open = search.classList.toggle('is-open');
        b.setAttribute('aria-expanded', open);
        if (open) setTimeout(function () { var i = $('input', search); if (i) i.focus(); }, 200);
      });
    });
  }

  var lastFocus = null;
  function openLayer(el, trigger) {
    if (!el) return;
    lastFocus = trigger || document.activeElement;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    var f = $('button, a, input', el);
    if (f) setTimeout(function () { f.focus(); }, 50);
  }
  function closeLayer(el) {
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    $$('.drawer.is-open, .mobile-nav.is-open').forEach(closeLayer);
  });

  /* ---------- Toast ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 2600);
  }

  /* ---------- Carrito (AJAX + Section Rendering API) ---------- */
  var drawer = function () { return $('[data-cart-drawer]'); };

  function renderDrawer(html) {
    var d = drawer();
    if (!d || !html) return;
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var fresh = doc.querySelector('[data-cart-drawer-inner]');
    var cur = $('[data-cart-drawer-inner]', d);
    if (fresh && cur) cur.innerHTML = fresh.innerHTML;
    var count = fresh ? fresh.getAttribute('data-count') : null;
    if (count !== null) {
      $$('[data-cart-count]').forEach(function (c) { c.textContent = count; c.setAttribute('data-count', count); });
    }
  }

  function refreshDrawer() {
    return fetch(root + '?sections=cart-drawer', { credentials: 'same-origin' })
      .then(function (r) { return r.json(); })
      .then(function (data) { renderDrawer(data['cart-drawer']); });
  }

  function addToCart(form, btn) {
    var fd = new FormData(form);
    fd.append('sections', 'cart-drawer');
    fd.append('sections_url', window.location.pathname);
    if (btn) btn.classList.add('is-loading');
    return fetch(root + 'cart/add.js', {
      method: 'POST',
      body: fd,
      headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
      credentials: 'same-origin'
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, json: j }; }); })
      .then(function (res) {
        if (!res.ok || res.json.status) {
          toast(res.json.description || res.json.message || window.SN.strings.error);
          return;
        }
        if (res.json.sections && res.json.sections['cart-drawer']) {
          renderDrawer(res.json.sections['cart-drawer']);
        } else {
          return refreshDrawer();
        }
      })
      .then(function () { if (drawer() && !drawer().hasAttribute('data-disabled')) openLayer(drawer(), btn); })
      .catch(function () { toast(window.SN.strings.error); })
      .then(function () { if (btn) btn.classList.remove('is-loading'); });
  }

  function changeLine(line, qty) {
    var d = drawer();
    if (d) d.classList.add('is-loading');
    return fetch(root + 'cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ line: line, quantity: qty, sections: 'cart-drawer', sections_url: window.location.pathname }),
      credentials: 'same-origin'
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.sections) renderDrawer(j.sections['cart-drawer']);
        if (document.body.classList.contains('template-cart')) window.location.reload();
      })
      .catch(function () { toast(window.SN.strings.error); })
      .then(function () { if (d) d.classList.remove('is-loading'); });
  }

  function initCart() {
    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form.matches || !form.matches('form[data-ajax-cart]')) return;
      if (!drawer()) return;
      e.preventDefault();
      addToCart(form, form.querySelector('[type=submit]'));
    });

    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-open-cart], [data-close-cart], [data-qty-btn], [data-remove-line]') : null;
      if (!t) return;
      if (t.hasAttribute('data-open-cart') && drawer()) { e.preventDefault(); openLayer(drawer(), t); }
      if (t.hasAttribute('data-close-cart')) { e.preventDefault(); closeLayer(drawer()); }
      if (t.hasAttribute('data-qty-btn')) {
        var wrap = t.closest('.qty');
        var input = $('input', wrap);
        var v = (parseInt(input.value, 10) || 0) + (t.getAttribute('data-qty-btn') === 'plus' ? 1 : -1);
        var min = parseInt(input.getAttribute('min'), 10);
        if (isNaN(min)) min = 0;
        input.value = Math.max(min, v);
        if (input.hasAttribute('data-line')) changeLine(parseInt(input.getAttribute('data-line'), 10), parseInt(input.value, 10));
      }
      if (t.hasAttribute('data-remove-line')) {
        e.preventDefault();
        changeLine(parseInt(t.getAttribute('data-remove-line'), 10), 0);
      }
    });

    document.addEventListener('change', function (e) {
      var input = e.target;
      if (input.matches && input.matches('.qty input[data-line]')) {
        changeLine(parseInt(input.getAttribute('data-line'), 10), parseInt(input.value, 10) || 0);
      }
    });
  }

  /* ---------- Filtros del catálogo ---------- */
  function initFilters() {
    $$('[data-filter-group]').forEach(function (group) {
      var section = group.closest('[data-catalog]');
      var cards = $$('[data-filter-tags]', section);
      $$('[data-filter]', group).forEach(function (chip) {
        chip.addEventListener('click', function () {
          var val = chip.getAttribute('data-filter');
          $$('[data-filter]', group).forEach(function (c) {
            c.classList.toggle('is-active', c === chip);
            c.setAttribute('aria-pressed', c === chip);
          });
          cards.forEach(function (card, idx) {
            var tags = '|' + card.getAttribute('data-filter-tags') + '|';
            var show = val === '*' || tags.indexOf('|' + val + '|') > -1;
            card.classList.toggle('is-hidden', !show);
            if (show) {
              card.classList.remove('is-in');
              card.style.setProperty('--d', (idx % 4) * 0.06 + 's');
              requestAnimationFrame(function () { requestAnimationFrame(function () { card.classList.add('is-in'); }); });
            }
          });
        });
      });
    });
  }

  /* ---------- Página de producto ---------- */
  function initProduct() {
    $$('[data-product]').forEach(function (wrap) {
      var json = $('[data-product-json]', wrap);
      if (!json) return;
      var product = JSON.parse(json.textContent);
      var form = $('form[data-product-form]', wrap);
      var idInput = form ? $('input[name=id]', form) : null;
      var priceBox = $('[data-price]', wrap);
      var atc = $('[data-atc]', wrap);
      var waLink = $('[data-wa-product]', wrap);
      var money = wrap.getAttribute('data-money-format') || '${{amount}}';

      function selected() {
        return $$('[data-option-index]', wrap).map(function (fs) {
          var c = $('input:checked', fs);
          return c ? c.value : null;
        });
      }

      function onChange() {
        var opts = selected();
        var v = product.variants.filter(function (variant) {
          return variant.options.every(function (o, i) { return o === opts[i]; });
        })[0];
        $$('[data-option-index]', wrap).forEach(function (fs, i) {
          var lab = $('legend span', fs);
          if (lab) lab.textContent = opts[i] || '';
        });
        if (!v) {
          if (atc) { atc.disabled = true; $('.btn__label', atc).textContent = atc.getAttribute('data-unavailable'); }
          return;
        }
        if (idInput) idInput.value = v.id;
        if (atc) {
          atc.disabled = !v.available;
          $('.btn__label', atc).textContent = v.available ? atc.getAttribute('data-label') : window.SN.strings.soldOut;
        }
        if (priceBox) priceBox.innerHTML = priceHTML(v, money, priceBox.getAttribute('data-save-label'));
        $$('[data-sticky-price]').forEach(function (s) { s.innerHTML = priceHTML(v, money); });
        if (v.featured_media) showMedia(wrap, v.featured_media.id);
        if (waLink) {
          var base = waLink.getAttribute('data-base');
          var txt = waLink.getAttribute('data-text') + (product.variants.length > 1 ? ' (' + v.title + ')' : '');
          waLink.href = base + encodeURIComponent(txt);
        }
        if (window.history.replaceState) {
          var url = new URL(window.location.href);
          url.searchParams.set('variant', v.id);
          window.history.replaceState({}, '', url.toString());
        }
      }
      $$('[data-option-index] input', wrap).forEach(function (i) { i.addEventListener('change', onChange); });

      // Galería
      $$('[data-thumb]', wrap).forEach(function (t) {
        t.addEventListener('click', function () { showMedia(wrap, t.getAttribute('data-thumb')); });
      });
      var main = $('[data-main-img]', wrap);
      if (main && window.matchMedia('(hover: hover)').matches) {
        main.addEventListener('mousemove', function (e) {
          var r = main.getBoundingClientRect();
          main.style.setProperty('--zx', ((e.clientX - r.left) / r.width) * 100 + '%');
          main.style.setProperty('--zy', ((e.clientY - r.top) / r.height) * 100 + '%');
        });
        main.addEventListener('mouseenter', function () { main.classList.add('is-zoom'); });
        main.addEventListener('mouseleave', function () { main.classList.remove('is-zoom'); });
      }

      // Barra fija en móvil
      var sticky = $('[data-sticky-atc]');
      if (sticky && atc && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (en) {
          var e = en[0];
          sticky.classList.toggle('is-visible', !e.isIntersecting && e.boundingClientRect.top < 0);
        }).observe(atc);
        var sb = $('[data-sticky-submit]', sticky);
        if (sb) sb.addEventListener('click', function () { atc.click(); });
      }
    });
  }

  function showMedia(wrap, id) {
    var src = $('[data-media-id="' + id + '"]', wrap);
    var main = $('[data-main-img] img', wrap);
    if (!src || !main) return;
    main.src = src.getAttribute('data-full');
    main.removeAttribute('srcset');
    $$('[data-thumb]', wrap).forEach(function (t) { t.classList.toggle('is-active', t.getAttribute('data-thumb') == id); });
  }

  function formatMoney(cents, format) {
    var value = (cents / 100).toFixed(2);
    var parts = value.split('.');
    var withSep = function (n, sep) { return n.replace(/\B(?=(\d{3})+(?!\d))/g, sep); };
    return format.replace(/\{\{\s*(\w+)\s*\}\}/, function (_, k) {
      switch (k) {
        case 'amount_no_decimals': return withSep(parts[0], ',');
        case 'amount_with_comma_separator': return withSep(parts[0], '.') + ',' + parts[1];
        case 'amount_no_decimals_with_comma_separator': return withSep(parts[0], '.');
        case 'amount_with_apostrophe_separator': return withSep(parts[0], "'") + '.' + parts[1];
        case 'amount_no_decimals_with_space_separator': return withSep(parts[0], ' ');
        case 'amount_with_space_separator': return withSep(parts[0], ' ') + ',' + parts[1];
        default: return withSep(parts[0], ',') + '.' + parts[1];
      }
    });
  }

  function priceHTML(v, money, saveLabel) {
    var sale = v.compare_at_price && v.compare_at_price > v.price;
    var html = '<span class="price__current">' + formatMoney(v.price, money) + '</span>';
    if (sale) {
      html += '<s class="price__compare">' + formatMoney(v.compare_at_price, money) + '</s>';
      if (saveLabel) {
        var pct = Math.round((v.compare_at_price - v.price) * 100 / v.compare_at_price);
        html += '<span class="price__save">-' + pct + '%</span>';
      }
    }
    return '<div class="price' + (sale ? ' price--sale' : '') + (saveLabel ? ' price--lg' : '') + '">' + html + '</div>';
  }

  /* ---------- Inicio ---------- */
  function init() {
    initReveal();
    initAnnouncement();
    initHeader();
    initCart();
    initFilters();
    initProduct();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Editor de temas de Shopify
  document.addEventListener('shopify:section:load', function (e) {
    initReveal(e.target);
    initAnnouncement();
    initFilters();
    initProduct();
  });
})();
