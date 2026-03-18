/**
 * Panda Theme — main.js
 * Vanilla JS only. Does NOT override system jQuery/select2/bundle behavior.
 */
(function () {
  'use strict';

  /* ── Sidebar mobile ── */
  window.openSidebar = window.openSidebar || function () {
    var s = document.getElementById('pd-sidebar');
    var o = document.getElementById('pd-overlay');
    if (s) s.classList.add('open');
    if (o) o.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };
  window.closeSidebar = window.closeSidebar || function () {
    var s = document.getElementById('pd-sidebar');
    var o = document.getElementById('pd-overlay');
    if (s) s.classList.remove('open');
    if (o) o.classList.add('hidden');
    document.body.style.overflow = '';
  };

  /* ── Close Panda dropdowns on outside click ──
     NOTE: Only close our OWN dropdowns (pd-*), NOT system dropdowns   */
  document.addEventListener('click', function (e) {
    ['pd-curr-menu', 'pd-lang-menu', 'pd-guest-lang', 'pd-cat-menu', 'pd-svc-curr', 'pd-type-menu'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.classList.contains('hidden')) return;
      if (!el.parentElement.contains(e.target)) {
        el.classList.add('hidden');
      }
    });
  });

  /* ── Currency switcher (sidebar) ──
     System also handles #currencies-item via jQuery.
     We use a different selector (sidebar only) to avoid double-firing.  */
  document.querySelectorAll('#pd-curr-menu a[data-rate-key]').forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      var key = this.getAttribute('data-rate-key');
      if (key) {
        document.cookie = 'currency=' + key + '; path=/; max-age=31536000; SameSite=Lax';
        window.location.reload();
      }
    });
  });

  /* ── Copy to clipboard helper ── */
  window.pdCopy = function (text, btn) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () {
        if (btn) { var orig = btn.textContent; btn.textContent = '✓'; setTimeout(function () { btn.textContent = orig; }, 1500); }
      });
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
  };

  /* ── Auto-dismiss our own pd-alert (not system alerts) ── */
  document.querySelectorAll('.pd-alert:not(.js-order-alert)').forEach(function (el) {
    if (el.closest('#notify-wrapper')) return;
    setTimeout(function () {
      el.style.transition = 'opacity .4s';
      el.style.opacity = '0';
      setTimeout(function () { if (el.parentElement) el.remove(); }, 400);
    }, 6000);
  });

  /* ── Confirm dangerous actions ── */
  document.querySelectorAll('[data-confirm]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (!confirm(this.getAttribute('data-confirm') || 'Are you sure?')) e.preventDefault();
    });
  });

})();
