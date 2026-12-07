/* Shared helpers: icons, images, formatting */
window.GMP = window.GMP || {};
(function (G) {
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  G.esc = esc;

  var P = {
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    up: '<path d="M12 20V4m-6 6 6-6 6 6"/>',
    ne: '<path d="M7 17 17 7M8 7h9v9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
    note: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    aa: '<path d="m3 18 5-13 5 13M5 13h6m4 5 3.5-9 3.5 9m-5.5-3h4"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1Z"/>',
    yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3Z"/>',
    pdf: '<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4"/>',
    drag: '<path d="M8 6h.01M8 12h.01M8 18h.01M16 6h.01M16 12h.01M16 18h.01"/>'
  };
  G.icon = function (n, cls) {
    if (n === 'in') return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-.95 1.84-1.95 3.8-1.95 4.06 0 4.8 2.57 4.8 5.9V21h-4v-5.05c0-1.2-.02-2.75-1.78-2.75-1.78 0-2.05 1.3-2.05 2.66V21h-4V9.75Z"/></svg>';
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || '') + '</svg>';
  };

  /* Fallback when a remote photograph fails to load: an intentional blueprint tile, never a broken-image icon. */
  G.fallbackSrc = function (label) {
    var t = esc((label || 'GMP').slice(0, 42));
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#c9f23a" stroke-opacity=".12"/></pattern><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14231d"/><stop offset="1" stop-color="#0a110e"/></linearGradient></defs><rect width="800" height="600" fill="url(#b)"/><rect width="800" height="600" fill="url(#g)"/><g stroke="#c9f23a" stroke-opacity=".55" fill="none" stroke-width="2"><path d="M60 60h40M60 60v40M740 60h-40M740 60v40M60 540h40M60 540v-40M740 540h-40M740 540v-40"/><rect x="250" y="170" width="300" height="230" rx="4" stroke-opacity=".35"/><path d="M350 170v230M450 170v230" stroke-opacity=".25"/></g><text x="60" y="548" font-family="ui-monospace,monospace" font-size="18" fill="#c9f23a" fill-opacity=".75" letter-spacing="3">' + t.toUpperCase() + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  G.imgFail = function (el) {
    el.onerror = null; el.classList.add('is-fallback');
    el.src = G.fallbackSrc(el.getAttribute('alt'));
    el.removeAttribute('srcset');
  };
  /* <img> markup. ratio via CSS on wrapper. */
  G.img = function (key, alt, opt) {
    opt = opt || {};
    return '<img src="' + esc(G.imgUrl(key)) + '" alt="' + esc(alt || '') + '" ' + (opt.eager ? 'fetchpriority="high"' : 'loading="lazy"') +
      ' decoding="async" referrerpolicy="no-referrer" onerror="GMP.imgFail(this)"' + (opt.cls ? ' class="' + opt.cls + '"' : '') + '>';
  };
  /* wrapped figure with reveal animation */
  G.fig = function (key, alt, cls, opt) {
    opt = opt || {};
    return '<figure class="imgwrap ' + (cls || '') + '" data-reveal="img"' + (opt.lb ? ' data-lightbox="' + opt.lb + '" data-src="' + esc(G.imgUrl(key)) + '" data-cap="' + esc(opt.cap || alt) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt) + '"' : '') + '>' +
      G.img(key, alt, opt) + (opt.cap && !opt.lb ? '<figcaption>' + esc(opt.cap) + '</figcaption>' : '') + '</figure>';
  };

  G.fmtNum = function (n, fmt) {
    if (fmt === 'in') return n.toLocaleString('en-IN');
    return n.toLocaleString('en-US');
  };
  G.fmtDate = function (iso) {
    var d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  };
  G.pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* Common building blocks */
  G.head = function (num, label, title, lead, opt) {
    opt = opt || {};
    return '<header class="shead' + (opt.center ? ' center' : '') + '"><p class="eyebrow" data-reveal><span class="idx">' + num + '</span>' + esc(label) + '</p>' +
      '<h2 class="h2 h-split" data-reveal="words">' + title + '</h2>' + (lead ? '<p class="lead" data-reveal>' + lead + '</p>' : '') + '</header>';
  };
  G.btn = function (href, label, cls, attrs) {
    return '<a class="btn ' + (cls || '') + '" href="' + href + '" ' + (attrs || '') + '><span>' + label + '</span>' + G.icon('arrow') + '</a>';
  };
  G.get = function (list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; };
})(window.GMP);
