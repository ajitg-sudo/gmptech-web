/* Hash router with panel-wipe page transitions, per-route metadata and section scrolling */
(function (G) {
  G.pages = G.pages || {};
  var app, lastBase = null, busy = false, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ROUTES = [
    [/^\/?$/, 'home'], [/^\/about(?:\/([\w-]+))?$/, 'about'], [/^\/products(?:\/([\w-]+))?(?:\/([\w-]+))?$/, 'products'],
    [/^\/services(?:\/([\w-]+))?$/, 'services'], [/^\/industries(?:\/([\w-]+))?$/, 'industries'], [/^\/facilities$/, 'facilities'],
    [/^\/projects(?:\/([\w-]+))?$/, 'projects'], [/^\/cleanroom(?:\/([\w-]+))?$/, 'cleanroom'], [/^\/india-network(?:\/([\w-]+))?$/, 'india'],
    [/^\/news(?:\/([\w-]+))?$/, 'news'], [/^\/events$/, 'events'], [/^\/quality$/, 'quality'], [/^\/contact$/, 'contact']
  ];

  function parse() {
    var h = location.hash.replace(/^#/, '') || '/'; var path = h.split('?')[0]; if (path.length > 1) path = path.replace(/\/$/, '');
    for (var i = 0; i < ROUTES.length; i++) { var m = path.match(ROUTES[i][0]); if (m) return { name: ROUTES[i][1], args: m.slice(1), path: path }; }
    return { name: 'notfound', args: [], path: path };
  }
  function setMeta(t, d, path) {
    var full = t === 'Home' ? 'GMP Technical Solutions | Cleanroom partitions, doors, equipment & turnkey projects' : t + ' | GMP Technical Solutions';
    document.title = full;
    var set = function (sel, attr, v) { var el = document.querySelector(sel); if (el) el.setAttribute(attr, v); };
    set('meta[name="description"]', 'content', d); set('meta[property="og:title"]', 'content', full); set('meta[property="og:description"]', 'content', d);
    var live = document.getElementById('live-route'); if (live) live.textContent = 'Navigated to ' + t;
  }

  function render(r, keepScroll) {
    var page = G.pages[r.name] || G.pages.notfound;
    var out = page.apply ? page(r.args, r) : page;
    G.ui.unmount();
    app.innerHTML = out.html;
    setMeta(out.title, out.desc, r.path);
    G.setActiveNav(r.path);
    G.ui.mount(app);
    if (out.init) out.init(app, r.args);
    var sec = out.scrollTo;
    if (sec) { var el = document.getElementById('sec-' + sec) || document.getElementById(sec); if (el) { setTimeout(function () { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }, 120); return; } }
    if (!keepScroll) window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  function go(first) {
    var r = parse(), base = r.name + '|' + (r.name === 'projects' || r.name === 'news' || r.name === 'products' || r.name === 'cleanroom' || r.name === 'india' ? r.args.join('/') : '');
    var sameBase = lastBase === base;
    if (G.closeMenu) G.closeMenu();
    if (first || reduce) { lastBase = base; render(r); return; }
    // same page, different section anchor → just scroll
    if (lastBase && lastBase.split('|')[0] === r.name && ['about', 'services', 'industries', 'news', 'events'].indexOf(r.name) > -1) {
      lastBase = base; var sec = r.args[0] || (r.name === 'events' ? 'events' : null); var el = sec && (document.getElementById('sec-' + sec)); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    }
    if (busy) return; busy = true; lastBase = base;
    var w = document.getElementById('wipe'); w.classList.remove('leave'); w.classList.add('cover');
    setTimeout(function () {
      render(r);
      w.classList.remove('cover'); w.classList.add('leave');
      setTimeout(function () { w.classList.remove('leave'); busy = false; }, 650);
    }, 620);
  }

  G.router = {
    start: function () { app = document.getElementById('app'); addEventListener('hashchange', function () { go(false); }); go(true); },
    reload: function () { render(parse(), true); }
  };
})(window.GMP);
