/* Analytics consent: Google Tag Manager is loaded only after the visitor accepts. Choice is kept in localStorage (dk-consent). */
(function () {
  var GTM = 'GTM-KBFNDJVP', KEY = 'dk-consent';
  function load() {
    if (window.__gtmLoaded) return; window.__gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
  }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ } }
  function lang() {
    try { var s = localStorage.getItem('dk-lang'); if (s === 'en' || s === 'el') return s; } catch (e) { /* ignore */ }
    return (navigator.language || '').toLowerCase().indexOf('el') === 0 ? 'el' : 'en';
  }
  var T = {
    en: { t: 'We use Google Tag Manager for anonymous visit statistics, only if you agree.', a: 'Accept', d: 'Decline', m: 'Privacy' },
    el: { t: 'Χρησιμοποιούμε Google Tag Manager για ανώνυμα στατιστικά επισκέψεων, μόνο αν συμφωνείτε.', a: 'Αποδοχή', d: 'Απόρριψη', m: 'Απόρρητο' }
  };
  var v = get();
  if (v === 'yes') { load(); return; }
  if (v === 'no') return;
  function show() {
    var l = T[lang()], b = document.createElement('div');
    b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookies');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;z-index:9999;background:#151a22;color:#efeae0;border:1px solid rgba(239,234,224,.24);border-radius:10px;padding:14px 16px;font:14px/1.45 system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center';
    var p = document.createElement('span'); p.style.flex = '1 1 260px'; p.textContent = l.t + ' ';
    var a = document.createElement('a'); a.href = 'privacy.html'; a.textContent = l.m; a.style.color = '#5fd0c0'; p.appendChild(a);
    function btn(label, primary, val) {
      var x = document.createElement('button'); x.type = 'button'; x.textContent = label;
      x.style.cssText = 'cursor:pointer;border-radius:8px;padding:8px 14px;font:inherit;border:1px solid ' + (primary ? '#ff6b3d' : 'rgba(239,234,224,.3)') + ';background:' + (primary ? '#ff6b3d' : 'transparent') + ';color:' + (primary ? '#0c0f14' : '#efeae0');
      x.addEventListener('click', function () { set(val); b.remove(); if (val === 'yes') load(); });
      return x;
    }
    b.appendChild(p); b.appendChild(btn(l.d, false, 'no')); b.appendChild(btn(l.a, true, 'yes'));
    document.body.appendChild(b);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
