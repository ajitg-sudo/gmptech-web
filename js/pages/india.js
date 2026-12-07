/* Interactive India connectivity map (schematic state geometry generated for this site – boundaries are illustrative) */
(function (G) {
  var I = G.icon, esc = G.esc, M = G.indiaMap;
  var META = {
    jk: ['Srinagar / Jammu', 'North'], ld: ['Leh', 'North'], hp: ['Shimla', 'North'], pb: ['Chandigarh', 'North'], hr: ['Chandigarh', 'North'], uk: ['Dehradun', 'North'], rj: ['Jaipur', 'North-West'], up: ['Lucknow', 'North'],
    gj: ['Gandhinagar', 'West'], mp: ['Bhopal', 'Central'], cg: ['Raipur', 'Central'], br: ['Patna', 'East'], jh: ['Ranchi', 'East'], wb: ['Kolkata', 'East'], sk: ['Gangtok', 'North-East'], as: ['Dispur', 'North-East'],
    ar: ['Itanagar', 'North-East'], nl: ['Kohima', 'North-East'], mn: ['Imphal', 'North-East'], mz: ['Aizawl', 'North-East'], tr: ['Agartala', 'North-East'], ml: ['Shillong', 'North-East'], od: ['Bhubaneswar', 'East'],
    mh: ['Mumbai', 'West'], tg: ['Hyderabad', 'South'], ap: ['Amaravati', 'South'], ka: ['Bengaluru', 'South'], ga: ['Panaji', 'West'], kl: ['Thiruvananthapuram', 'South'], tn: ['Chennai', 'South']
  };
  function P(lon, lat) { return [(lon - M.lon0) * M.k * M.c, (M.lat0 - lat) * M.k]; }
  function toLL(x, y) { return [x / (M.k * M.c) + M.lon0, M.lat0 - y / M.k]; }
  function km(a, b) { var R = 6371, r = Math.PI / 180, dLa = (b[1] - a[1]) * r, dLo = (b[0] - a[0]) * r, x = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2); return 2 * R * Math.asin(Math.sqrt(x)); }

  var stateInfo = {};
  M.states.forEach(function (s) {
    var ll = toLL(s.cx, s.cy), near = null, d = 1e9;
    G.units.forEach(function (u) { var k = km(ll, [u.lon, u.lat]); if (k < d) { d = k; near = u; } });
    var units = G.units.filter(function (u) { return u.state === s.id; }), offs = G.offices.filter(function (o) { return o.state === s.id; }), qa = G.qatech.filter(function (o) { return o.state === s.id; });
    var level = units.length ? 'Factory' : offs.length ? 'Branch office' : qa.length ? 'QA Tech office' : 'Served from ' + near.name.replace(/^Unit \d( & \d)? – /, '').replace('GRP Facility – ', '');
    stateInfo[s.id] = { s: s, ll: ll, near: near, dist: Math.round(d / 10) * 10, units: units, offs: offs, qa: qa, level: level, cap: META[s.id][0], region: META[s.id][1], has: !!(units.length || offs.length || qa.length) };
  });
  G.stateInfo = stateInfo;

  G.mapSvg = function (o) {
    o = o || {};
    var st = M.states.map(function (s) {
      var inf = stateInfo[s.id], cls = 'st' + (inf.units.length ? ' st-f' : inf.offs.length || inf.qa.length ? ' st-o' : '');
      return '<path class="' + cls + '" data-id="' + s.id + '" d="' + s.d + '"' + (o.mini ? '' : ' tabindex="0" role="button" aria-label="' + esc(s.name) + ' – ' + esc(inf.level) + '"') + '/>';
    }).join('');
    function mk(list, cls, shape) { return list.map(function (u) { var p = P(u.lon, u.lat); return '<g class="mk ' + cls + '" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')"><title>' + esc(u.name || u.city) + '</title>' + shape + '</g>'; }).join(''); }
    var q = mk(G.qatech, 'mk-q', '<rect x="-3" y="-3" width="6" height="6" transform="rotate(45)"/>');
    var of = mk(G.offices, 'mk-o', '<circle r="4.5"/>');
    var fa = mk(G.units, 'mk-f', '<circle class="pulse" r="7"/><circle r="5.5"/>');
    return '<svg class="imap' + (o.mini ? ' mini' : '') + '" viewBox="0 0 ' + M.w + ' ' + M.h + '" role="group" aria-label="Schematic map of India showing GMP factories and offices"><g class="states">' + st + '</g><g class="arcs"></g><g class="layer layer-q">' + q + '</g><g class="layer layer-o">' + of + '</g><g class="layer layer-f">' + fa + '</g></svg>';
  };

  function arcs(svg, id, strong) {
    var g = svg.querySelector('.arcs'), inf = stateInfo[id], c = [inf.s.cx, inf.s.cy], h = '';
    G.units.forEach(function (u) {
      var p = P(u.lon, u.lat), mx = (p[0] + c[0]) / 2, my = (p[1] + c[1]) / 2 - Math.hypot(p[0] - c[0], p[1] - c[1]) * 0.22, near = u === inf.near;
      h += '<path class="arc' + (near ? ' near' : '') + '" d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' Q' + mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + c[0] + ',' + c[1] + '"/>';
    });
    h += '<circle class="dest" cx="' + c[0] + '" cy="' + c[1] + '" r="6"/>';
    g.innerHTML = h;
  }

  G.mapInit = function (root, o) {
    o = o || {}; var svg = root.querySelector('svg.imap'); if (!svg) return;
    if (o.mini) {
      var ids = ['up', 'rj', 'gj', 'ka', 'tn', 'wb', 'od', 'as', 'tg', 'mp'], i = 0, timer;
      function step() { var id = ids[i++ % ids.length]; svg.querySelectorAll('.st.hot').forEach(function (e) { e.classList.remove('hot'); }); var el = svg.querySelector('.st[data-id="' + id + '"]'); el.classList.add('hot'); arcs(svg, id); }
      step(); if (!G.reduceMotion) { timer = setInterval(step, 2600); G.ui.addCleanup(function () { clearInterval(timer); }); }
      return;
    }
    var panel = root.querySelector('.ipanel'), tip = root.querySelector('.itip'), sel = null;
    function select(id, focus) {
      sel = id; var inf = stateInfo[id], s = inf.s;
      svg.querySelectorAll('.st').forEach(function (e) { e.classList.toggle('sel', e.getAttribute('data-id') === id); });
      root.querySelectorAll('.chip-st').forEach(function (e) { e.setAttribute('aria-pressed', String(e.getAttribute('data-id') === id)); });
      arcs(svg, id);
      var list = '';
      inf.units.forEach(function (u) { list += '<li><span class="dot f"></span><div><b>' + esc(u.name) + '</b><p class="no-bionic">' + esc(u.addr) + '</p><small>' + esc(u.role) + '</small></div></li>'; });
      inf.offs.forEach(function (u) { list += '<li><span class="dot o"></span><div><b>' + esc(u.city) + ' office</b><p class="no-bionic">' + esc(u.addr) + '</p></div></li>'; });
      inf.qa.forEach(function (u) { list += '<li><span class="dot q"></span><div><b>QA Tech · ' + esc(u.city) + '</b><p class="no-bionic">' + esc(u.addr) + '</p><small><a href="mailto:' + u.email + '">' + u.email + '</a></small></div></li>'; });
      panel.innerHTML = '<p class="mono ip-region">' + esc(inf.region) + ' India · Capital: ' + esc(inf.cap) + '</p><h3 class="h2 ip-name">' + esc(s.name) + '</h3><p class="ip-level ' + (inf.has ? 'has' : '') + '"><i></i>' + esc(inf.level) + '</p>' +
        '<dl class="ip-dl"><div><dt>Nearest factory</dt><dd>' + esc(inf.near.name) + '</dd></div><div><dt>Straight-line distance</dt><dd>' + (inf.units.length ? 'In-state' : '≈ ' + inf.dist + ' km') + '</dd></div><div><dt>Local presence</dt><dd>' + (inf.units.length + inf.offs.length + inf.qa.length) + ' site' + ((inf.units.length + inf.offs.length + inf.qa.length) === 1 ? '' : 's') + '</dd></div></dl>' +
        (list ? '<ul class="ip-sites">' + list + '</ul>' : '<p class="ip-none">No GMP site is listed in this state. Enquiries are handled by the nearest factory and sales offices.</p>') +
        '<p class="ip-note">Illustrative schematic. Distances are straight-line estimates from the state\'s centre, not logistics routes or delivery commitments.</p>' + G.btn('#/contact', 'Enquire about ' + esc(s.name), 'btn-lime btn-sm');
      G.bionic.apply(panel);
      panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
      if (focus) panel.focus({ preventScroll: true });
    }
    svg.addEventListener('click', function (e) { var p = e.target.closest('.st'); if (p) select(p.getAttribute('data-id')); });
    svg.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('st')) { e.preventDefault(); select(e.target.getAttribute('data-id')); } });
    svg.addEventListener('pointermove', function (e) {
      var p = e.target.closest('.st'); if (!p) { tip.hidden = true; return; }
      var r = root.querySelector('.imap-box').getBoundingClientRect(); tip.hidden = false; tip.textContent = stateInfo[p.getAttribute('data-id')].s.name; tip.style.left = (e.clientX - r.left) + 'px'; tip.style.top = (e.clientY - r.top) + 'px';
    });
    svg.addEventListener('pointerleave', function () { tip.hidden = true; });
    root.querySelectorAll('.chip-st').forEach(function (c) { c.addEventListener('click', function () { select(c.getAttribute('data-id'), false); }); });
    root.querySelectorAll('[data-layer]').forEach(function (c) { c.addEventListener('change', function () { svg.classList.toggle('hide-' + c.getAttribute('data-layer'), !c.checked); }); });
    select('mh');
  };

  G.pages.india = function () {
    var chips = M.states.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).map(function (s) { return '<button class="chip-st' + (stateInfo[s.id].has ? ' has' : '') + '" data-id="' + s.id + '" aria-pressed="false">' + esc(s.name) + '</button>'; }).join('');
    var html = '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">NETWORK</span>India connectivity</p><h1 class="display h-split" data-reveal="words">Four factories. A nation of cleanrooms.</h1><p class="lead" data-reveal>Select a state to see GMP\'s nearest factory, local offices and QA Tech validation presence. Source: addresses published on gmptech.net.</p></div></section>' +
      '<section class="sec"><div class="wrap imap-grid" id="india-map"><div class="imap-box" data-reveal>' + G.mapSvg() + '<div class="itip" hidden></div>' +
      '<div class="ilegend"><label><input type="checkbox" data-layer="f" checked><span class="dot f"></span>Factories (4)</label><label><input type="checkbox" data-layer="o" checked><span class="dot o"></span>Branch offices (9)</label><label><input type="checkbox" data-layer="q" checked><span class="dot q"></span>QA Tech offices (10)</label></div></div>' +
      '<aside class="ipanel" tabindex="-1" aria-live="polite" aria-label="State information"></aside></div>' +
      '<div class="wrap"><h2 class="h3 chips-h">Or choose a state or union territory</h2><div class="chips">' + chips + '</div></div></section>' +
      '<section class="sec alt"><div class="wrap">' + G.head('01', 'Manufacturing units', 'Where the product is <em>made</em>.', 'Verified from GMP\'s contact page.') + '<div class="ugrid">' + G.units.map(function (u, i) {
        return '<article class="ucard" data-reveal data-delay="' + i * 80 + '"><span class="mono">' + G.pad(i + 1) + ' · ' + esc(stateInfo[u.state].s.name) + '</span><h3 class="h3">' + esc(u.name) + '</h3><p class="no-bionic">' + esc(u.addr) + '</p><p>' + esc(u.role) + '</p>' + (u.phone ? '<p class="mono">' + I('phone') + u.phone + '</p>' : '') + (u.since ? '<span class="tag">Since ' + u.since + '</span>' : '') + '</article>';
      }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap two"><div>' + G.head('02', 'GMP branch offices', 'Sales &amp; project <em>teams</em>.', '') + '<ul class="dir">' + G.offices.map(function (o) { return '<li><b>' + esc(o.city) + '</b><span class="no-bionic">' + esc(o.addr) + '</span></li>'; }).join('') + '</ul></div><div>' + G.head('03', 'QA Tech', 'Qualification &amp; validation <em>offices</em>.', 'QA Tech is GMP\'s validation division, started in 2005.') + '<ul class="dir">' + G.qatech.map(function (o) { return '<li><b>' + esc(o.city) + '</b><span class="no-bionic">' + esc(o.addr) + '</span><a href="mailto:' + o.email + '">' + o.email + '</a></li>'; }).join('') + '</ul></div></div></section>';
    return { title: 'India Network', desc: 'Interactive map of GMP\'s four factories, nine branch offices and QA Tech validation offices across India, with state-by-state connectivity.', html: html, init: function (root) { G.mapInit(root.querySelector('#india-map')); } };
  };
})(window.GMP);
