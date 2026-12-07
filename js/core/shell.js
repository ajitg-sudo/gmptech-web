/* App shell: header, mega menus, mobile menu, footer, controls, lightbox, back-to-top */
(function (G) {
  var I = G.icon, esc = G.esc;

  var NAV = [
    { label: 'Company', href: '#/about', kids: [['About GMP', '#/about', 'Story, vision, values, milestones'], ['Leadership', '#/about/leadership', 'The people steering GMP'], ['Manufacturing Facilities', '#/facilities', 'Four units, one automated line'], ['India Network', '#/india-network', 'Factory connectivity by state'], ['Quality & FAQ', '#/quality', 'Policy, standards, answers']] },
    { label: 'Products', href: '#/products', mega: 'products' },
    { label: 'Services', href: '#/services', mega: 'services' },
    { label: 'Industries', href: '#/industries' },
    { label: 'Projects', href: '#/projects', kids: [['Projects & Installations', '#/projects', 'Filterable photo gallery'], ['Cleanroom Equipment', '#/cleanroom', 'Pass boxes, LAF, cabinets, showers']] },
    { label: 'News & Events', href: '#/news', kids: [['Corporate News', '#/news', 'Latest from GMP'], ['Upcoming Events', '#/events', 'Exhibitions & conferences']] }
  ];
  G.NAV = NAV;

  function brand(cls) {
    return '<a class="brand ' + (cls || '') + '" href="#/" aria-label="GMP Technical Solutions – home"><svg viewBox="0 0 44 44" class="brand-mark" aria-hidden="true"><rect x="1" y="1" width="42" height="42" rx="8" fill="var(--lime)"/><path d="M12 12h6v20h-6zM21 12h6v20h-6zM30 12h2v20h-2z" fill="#0b1210"/><path d="M10 22h24" stroke="#0b1210" stroke-width="2"/></svg><span class="brand-txt"><b>GMP</b><small>Technical Solutions</small></span></a>';
  }

  function mega(kind) {
    if (kind === 'products') {
      return '<div class="mega"><div class="mega-in mega-products">' + G.products.map(function (p, n) {
        return '<a class="mp" href="#/products/' + p.id + '"><span class="mp-img">' + G.img(p.img, p.name) + '</span><span class="mp-t"><i>0' + (n + 1) + '</i>' + esc(p.name) + '</span><small>' + esc(p.short) + '</small></a>';
      }).join('') + '</div></div>';
    }
    return '<div class="mega"><div class="mega-in mega-services">' + G.services.map(function (s, n) {
      return '<a class="ms" href="#/services/' + s.id + '"><i>0' + (n + 1) + '</i><span>' + esc(s.name) + '</span><small>' + esc(s.lead) + '</small></a>';
    }).join('') + '</div></div>';
  }

  function controls() {
    return '<div class="ctrl">' +
      '<button class="cbtn bionic-btn" data-bionic-toggle aria-pressed="true" title="Bionic Reading: bold word starts guide the eye" aria-label="Toggle Bionic Reading"><span class="aa"><b>Bio</b>nic</span></button>' +
      '<button class="theme-sw" data-theme-toggle role="switch" aria-checked="false" aria-label="Dark mode"><span class="sw-ic sw-sun">' + I('sun') + '</span><span class="sw-ic sw-moon">' + I('moon') + '</span><span class="sw-knob"></span></button>' +
      '<div class="mwrap"><button class="cbtn mbtn" data-music aria-pressed="false" aria-label="Toggle background music"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="m-state">Sound off</span></button>' +
      '<label class="vol"><span class="sr-only">Music volume</span><input type="range" min="0" max="1" step="0.05" value="' + G.music.getVolume() + '" data-volume aria-label="Music volume"></label></div>' +
      '</div>';
  }

  function header() {
    var nav = NAV.map(function (n) {
      var sub = n.mega ? mega(n.mega) : (n.kids ? '<div class="drop">' + n.kids.map(function (k) { return '<a href="' + k[1] + '"><b>' + k[0] + '</b><small>' + k[2] + '</small></a>'; }).join('') + '</div>' : '');
      return '<li class="nav-i' + (sub ? ' has-sub' : '') + (n.kids && !n.mega ? ' has-drop' : '') + '" data-route="' + n.href + '"><a class="nav-a" href="' + n.href + '"' + (sub ? ' aria-haspopup="true" aria-expanded="false"' : '') + '>' + n.label + (sub ? I('chev') : '') + '</a>' + sub + '</li>';
    }).join('');
    return '<header class="hdr" id="hdr"><div class="hdr-in">' + brand() + '<nav class="nav" aria-label="Primary"><ul>' + nav + '</ul></nav>' + controls() +
      '<a class="btn btn-sm hdr-cta" href="#/contact"><span>Enquire</span>' + I('arrow') + '</a>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mmenu"><i></i><i></i></button></div></header>' +
      '<div class="mmenu" id="mmenu" aria-hidden="true"><div class="mm-in"><ul class="mm-list">' + NAV.map(function (n, i) {
        var kids = n.mega === 'products' ? G.products.map(function (p) { return ['#/products/' + p.id, p.name]; }) : n.mega === 'services' ? G.services.map(function (s) { return ['#/services/' + s.id, s.name]; }) : (n.kids || []).map(function (k) { return [k[1], k[0]]; });
        return '<li><div class="mm-row"><a class="mm-a" href="' + n.href + '"><i>0' + (i + 1) + '</i>' + n.label + '</a>' + (kids.length ? '<button class="mm-tg" aria-label="Expand ' + n.label + '" aria-expanded="false">' + I('plus') + '</button>' : '') + '</div>' +
          (kids.length ? '<ul class="mm-sub">' + kids.map(function (k) { return '<li><a href="' + k[0] + '">' + k[1] + '</a></li>'; }).join('') + '</ul>' : '') + '</li>';
      }).join('') + '<li><div class="mm-row"><a class="mm-a" href="#/contact"><i>07</i>Contact</a></div></li></ul><div class="mm-foot">' + controls() + '<p class="mm-addr">enquiry@gmptech.net</p></div></div></div>';
  }

  function footer() {
    var s = G.site;
    return '<footer class="ftr on-dark"><div class="wrap"><div class="ftr-top"><div class="ftr-cta"><p class="eyebrow"><span class="idx">→</span>Start a project</p><h2 class="h2">Let\'s build your next controlled environment.</h2>' + G.btn('#/contact', 'Send an enquiry', 'btn-lime') + '</div>' +
      '<div class="ftr-cols">' +
      '<div><h3 class="ftr-h">Company</h3><ul><li><a href="#/about">About GMP</a></li><li><a href="#/about/leadership">Leadership</a></li><li><a href="#/facilities">Manufacturing</a></li><li><a href="#/india-network">India Network</a></li><li><a href="#/quality">Quality &amp; FAQ</a></li><li><a href="#/news">News &amp; Events</a></li></ul></div>' +
      '<div><h3 class="ftr-h">Products</h3><ul>' + G.products.map(function (p) { return '<li><a href="#/products/' + p.id + '">' + esc(p.name) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h3 class="ftr-h">Services</h3><ul>' + G.services.map(function (p) { return '<li><a href="#/services/' + p.id + '">' + esc(p.name) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h3 class="ftr-h">Explore</h3><ul><li><a href="#/industries">Industries</a></li><li><a href="#/projects">Projects</a></li><li><a href="#/cleanroom">Cleanroom Equipment</a></li><li><a href="' + s.careers + '" target="_blank" rel="noopener">Careers ' + I('ne') + '</a></li><li><a href="#/contact">Contact</a></li></ul></div>' +
      '</div></div>' +
      '<div class="ftr-mid"><address><h3 class="ftr-h">Head office</h3><p class="no-bionic">' + esc(s.hq) + '</p><p class="no-bionic"><a href="mailto:enquiry@gmptech.net">enquiry@gmptech.net</a> · <a href="mailto:mkt@gmptech.net">mkt@gmptech.net</a> · <a href="tel:+912249716529">022-49716529</a></p></address>' +
      '<div class="ftr-soc"><a href="' + s.social.facebook + '" target="_blank" rel="noopener" aria-label="GMP on Facebook">' + I('fb') + '</a><a href="' + s.social.youtube + '" target="_blank" rel="noopener" aria-label="GMP on YouTube">' + I('yt') + '</a></div>' +
      '<div class="ftr-pol"><h3 class="ftr-h">Policies</h3><ul>' + s.policies.map(function (p) { return '<li><a href="' + p[1] + '" target="_blank" rel="noopener">' + I('pdf') + p[0] + '</a></li>'; }).join('') + '</ul></div></div>' +
      '<div class="ftr-word" aria-hidden="true">GMP</div>' +
      '<div class="ftr-bot"><p class="mono">© 2026 GMP Technical Solutions Pvt. Ltd. · A Shinryo Group company · Website redesign concept for client review</p><button class="totop-inline" data-totop>Back to top ' + I('up') + '</button></div></div></footer>';
  }

  function build() {
    document.getElementById('shell-head').innerHTML = header();
    document.getElementById('shell-foot').innerHTML = footer();
    var wipe = document.getElementById('wipe'); wipe.innerHTML = '<i></i><i></i><i></i><i></i><i></i><i></i>';

    // header behaviour
    var hdr = document.getElementById('hdr'), last = 0, ticking = false;
    var prog = document.getElementById('totop');
    function onScroll() {
      var y = window.scrollY, dh = document.documentElement.scrollHeight - innerHeight;
      hdr.classList.toggle('scrolled', y > 30);
      hdr.classList.toggle('hide', y > last && y > 400 && !document.body.classList.contains('menu-open'));
      last = y;
      prog.classList.toggle('show', y > 700);
      prog.style.setProperty('--p', dh > 0 ? (y / dh).toFixed(3) : 0);
      ticking = false;
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    // dropdown a11y
    document.querySelectorAll('.has-sub').forEach(function (li) {
      var a = li.querySelector('.nav-a');
      function open(v) { li.classList.toggle('open', v); a.setAttribute('aria-expanded', String(v)); }
      li.addEventListener('mouseenter', function () { open(true); });
      li.addEventListener('mouseleave', function () { open(false); });
      li.addEventListener('focusin', function () { open(true); });
      li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) open(false); });
      li.addEventListener('keydown', function (e) { if (e.key === 'Escape') { open(false); a.focus(); } });
      li.addEventListener('click', function (e) { if (e.target.closest('.mega a,.drop a')) open(false); });
    });

    // mobile menu
    var burger = document.getElementById('burger'), mm = document.getElementById('mmenu');
    function menu(v) {
      document.body.classList.toggle('menu-open', v); burger.setAttribute('aria-expanded', String(v)); mm.setAttribute('aria-hidden', String(!v));
      burger.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
      if (v) mm.removeAttribute('inert'); else mm.setAttribute('inert', '');
    }
    mm.setAttribute('inert', '');
    burger.addEventListener('click', function () { menu(!document.body.classList.contains('menu-open')); });
    mm.addEventListener('click', function (e) {
      var tg = e.target.closest('.mm-tg');
      if (tg) { var sub = tg.closest('li'); var ex = sub.classList.toggle('open'); tg.setAttribute('aria-expanded', String(ex)); return; }
      if (e.target.closest('a')) menu(false);
    });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
    G.closeMenu = function () { menu(false); };

    // controls (delegated – header + mobile copy)
    document.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-theme-toggle]'))) G.theme.toggle();
      else if ((t = e.target.closest('[data-bionic-toggle]'))) G.bionic.set(!G.bionic.get());
      else if ((t = e.target.closest('[data-music]'))) G.music.toggle();
      else if ((t = e.target.closest('[data-totop]')) || (t = e.target.closest('#totop'))) window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    document.addEventListener('input', function (e) {
      if (e.target.matches('[data-volume]')) { G.music.volume(parseFloat(e.target.value)); document.querySelectorAll('[data-volume]').forEach(function (r) { r.value = e.target.value; }); }
    });
    G.theme.set(G.theme.get(), false); G.bionic.set(G.bionic.get());
  }

  /* Active nav state */
  G.setActiveNav = function (path) {
    var M = { '#/about': ['/about', '/facilities', '/india-network', '/quality'], '#/products': ['/products'], '#/services': ['/services'], '#/industries': ['/industries'], '#/projects': ['/projects', '/cleanroom'], '#/news': ['/news', '/events'] };
    document.querySelectorAll('.nav-i').forEach(function (li) {
      var list = M[li.getAttribute('data-route')] || [], hit = list.some(function (p) { return path === p || path.indexOf(p + '/') === 0; });
      li.classList.toggle('active', hit);
      var a = li.querySelector('.nav-a'); if (hit) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  };

  /* Lightbox */
  var lb, items = [], cur = 0, lastFocus;
  function lbBuild() {
    lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer'); lb.hidden = true;
    lb.innerHTML = '<button class="lb-x" aria-label="Close viewer">' + I('close') + '</button><button class="lb-n lb-prev" aria-label="Previous photo">' + I('left') + '</button><figure class="lb-fig"><img alt=""><figcaption></figcaption></figure><button class="lb-n lb-next" aria-label="Next photo">' + I('right') + '</button><p class="lb-count mono"></p>';
    document.body.appendChild(lb);
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.lb-x')) lbClose(); else if (e.target.closest('.lb-prev')) lbGo(-1); else if (e.target.closest('.lb-next')) lbGo(1); });
    var sx = 0; lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lbGo(dx < 0 ? 1 : -1); });
    addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowRight') lbGo(1); if (e.key === 'ArrowLeft') lbGo(-1); });
  }
  function lbShow() {
    var it = items[cur], img = lb.querySelector('img'); img.classList.remove('is-fallback');
    img.onerror = function () { G.imgFail(img); }; img.src = it.src; img.alt = it.cap || '';
    lb.querySelector('figcaption').textContent = it.cap || '';
    lb.querySelector('.lb-count').textContent = G.pad(cur + 1) + ' / ' + G.pad(items.length);
    lb.classList.toggle('single', items.length < 2);
  }
  function lbGo(d) { cur = (cur + d + items.length) % items.length; lbShow(); }
  function lbClose() { lb.hidden = true; document.body.classList.remove('lb-open'); if (lastFocus) lastFocus.focus(); }
  G.openLightbox = function (list, i, from) {
    if (!lb) lbBuild(); items = list; cur = i; lastFocus = from || document.activeElement; lbShow(); lb.hidden = false; document.body.classList.add('lb-open'); lb.querySelector('.lb-x').focus();
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-lightbox]'); if (!el) return;
    var grp = el.getAttribute('data-lightbox'), all = [].slice.call(document.querySelectorAll('[data-lightbox="' + grp + '"]'));
    G.openLightbox(all.map(function (n) { return { src: n.getAttribute('data-src'), cap: n.getAttribute('data-cap') }; }), all.indexOf(el), el);
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-lightbox]')) { e.preventDefault(); e.target.click(); } });

  G.buildShell = build;
})(window.GMP);
