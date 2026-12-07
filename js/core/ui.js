/* Page behaviours: scroll reveals, counters, parallax, pinned horizontal scroll, airflow canvas */
(function (G) {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cleanups = [];
  G.reduceMotion = reduce;

  function reveal(root) {
    var els = root.querySelectorAll('[data-reveal]');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { var d = e.getAttribute('data-delay'); if (d) e.style.transitionDelay = d + 'ms'; io.observe(e); });
    /* Safety net for any browser where the observer misses an element that is already on screen */
    var safety = setTimeout(function () {
      els.forEach(function (e) {
        if (e.classList.contains('in')) return;
        var r = e.getBoundingClientRect();
        if (r.height > 0 && r.top < innerHeight && r.bottom > 0) { e.classList.add('in'); io.unobserve(e); }
      });
    }, 1200);
    cleanups.push(function () { clearTimeout(safety); io.disconnect(); });
  }

  function counters(root) {
    var els = root.querySelectorAll('[data-count]'); if (!els.length) return;
    function fin(el) { el.textContent = (el.getAttribute('data-prefix') || '') + G.fmtNum(+el.getAttribute('data-count'), el.getAttribute('data-fmt')) + (el.getAttribute('data-suffix') || ''); }
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(fin); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return; io.unobserve(x.target);
        var el = x.target, to = +el.getAttribute('data-count'), plain = el.hasAttribute('data-plain'), t0 = performance.now(), dur = 1800;
        (function tick(t) { var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); var v = plain ? Math.round(to - (1 - e) * 40) : Math.round(to * e);
          el.textContent = (el.getAttribute('data-prefix') || '') + G.fmtNum(v, el.getAttribute('data-fmt')) + (p >= 1 ? (el.getAttribute('data-suffix') || '') : ''); if (p < 1) requestAnimationFrame(tick); else fin(el); })(t0);
      });
    }, { threshold: 0.4 });
    els.forEach(function (e) { io.observe(e); }); cleanups.push(function () { io.disconnect(); });
  }

  /* Scroll-linked effects share one rAF loop */
  function scrollFx(root) {
    var par = [].slice.call(root.querySelectorAll('[data-parallax]')), hs = [].slice.call(root.querySelectorAll('.hs'));
    if (!par.length && !hs.length) return;
    var ticking = false;
    function run() {
      var vh = innerHeight;
      par.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
        var sp = parseFloat(el.getAttribute('data-parallax')) || 0.1, c = (r.top + r.height / 2 - vh / 2);
        el.style.transform = 'translate3d(0,' + (-c * sp).toFixed(1) + 'px,0) scale(1.12)';
      });
      hs.forEach(function (sec) {
        var track = sec.querySelector('.hs-track'), r = sec.getBoundingClientRect(), total = sec.offsetHeight - vh;
        if (r.bottom < 0 || r.top > vh) return;
        var p = Math.max(0, Math.min(1, -r.top / total)), max = track.scrollWidth - track.parentElement.clientWidth;
        track.style.transform = 'translate3d(' + (-max * p).toFixed(1) + 'px,0,0)';
        var bar = sec.querySelector('.hs-bar i'); if (bar) bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      });
      ticking = false;
    }
    function on() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); run();
    cleanups.push(function () { removeEventListener('scroll', on); removeEventListener('resize', on); });
  }

  /* Laminar-airflow particle field */
  function airflow(root) {
    var cv = root.querySelector('canvas[data-airflow]'); if (!cv) return;
    var cx = cv.getContext('2d'), W, H, dpr = Math.min(devicePixelRatio || 1, 2), P = [], mx = -999, my = -999, raf, vis = true;
    function size() { var r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(160, W / 9)); P = []; for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, v: 0.5 + Math.random() * 1.6, l: 14 + Math.random() * 60, a: 0.12 + Math.random() * 0.5 }); }
    function frame() {
      cx.clearRect(0, 0, W, H);
      cx.lineCap = 'round';
      for (var i = 0; i < P.length; i++) {
        var p = P[i], dx = p.x - mx, dy = p.y - my, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) { p.x += (dx / d) * (120 - d) * 0.03; }
        if (!reduce) p.y += p.v; if (p.y - p.l > H) { p.y = -10; p.x = Math.random() * W; }
        var g = cx.createLinearGradient(0, p.y - p.l, 0, p.y); g.addColorStop(0, 'rgba(201,242,58,0)'); g.addColorStop(1, 'rgba(201,242,58,' + p.a + ')');
        cx.strokeStyle = g; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(p.x, p.y - p.l); cx.lineTo(p.x, p.y); cx.stroke();
      }
      if (vis && !reduce) raf = requestAnimationFrame(frame);
    }
    size(); frame();
    var io = new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } });
    io.observe(cv);
    function mv(e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }
    cv.parentElement.addEventListener('pointermove', mv); addEventListener('resize', size);
    cleanups.push(function () { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', size); vis = false; });
  }

  function misc(root) {
    root.querySelectorAll('.btn-mag').forEach(function (b) {
      if (reduce) return;
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
    root.querySelectorAll('.spot').forEach(function (s) {
      s.addEventListener('pointermove', function (e) { var r = s.getBoundingClientRect(); s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });
  }

  G.ui = {
    mount: function (root) {
      G.ui.unmount();
      G.bionic.apply(root);
      reveal(root); counters(root); scrollFx(root); airflow(root); misc(root);
    },
    unmount: function () { cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = []; },
    addCleanup: function (f) { cleanups.push(f); }
  };
})(window.GMP);
