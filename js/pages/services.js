/* Services + Industries */
(function (G) {
  var I = G.icon, esc = G.esc;

  G.pages.services = function (args) {
    var html = '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">SERVICES</span>Turnkey, end to end</p><h1 class="display h-split" data-reveal="words">Seven disciplines. One accountable team.</h1><p class="lead" data-reveal>From laminar-flow benches to full turnkey cleanroom systems, aligned with GMP/FDA, ISO 14644, EU GMP and WHO standards.</p></div></section>' +
      '<section class="sec svc-intro"><div class="wrap two"><div><p class="statement sm" data-reveal="words">A cleanroom is only as good as the weakest discipline. GMP designs, builds and proves all of them together.</p></div><div class="svc-diag" data-reveal>' + G.diagram('flow') + '</div></div></section>' +
      '<div class="svc-layout"><nav class="svc-nav" aria-label="Services"><ol>' + G.services.map(function (s, i) { return '<li><a href="#/services/' + s.id + '"><i class="mono">0' + (i + 1) + '</i>' + esc(s.name) + '</a></li>'; }).join('') + '</ol></nav><div class="svc-list">' +
      G.services.map(function (s, i) {
        return '<section class="svc" id="sec-' + s.id + '"><div class="svc-n mono" data-reveal>0' + (i + 1) + ' / 0' + G.services.length + '</div><h2 class="h2 h-split" data-reveal="words">' + esc(s.name) + '</h2><p class="lead" data-reveal>' + esc(s.lead) + '</p>' +
          '<div class="svc-vis" data-reveal>' + (s.img ? G.fig(s.img, s.name + ' photograph', 'ratio-43', { lb: 'svc', cap: s.name }) : '') + '<div class="svc-dg">' + G.diagram(s.kind) + '</div></div>' +
          '<div class="svc-t"><p data-reveal>' + esc(s.body) + '</p><p class="role" data-reveal>' + esc(s.role) + '</p>' + G.btn('#/contact?topic=' + encodeURIComponent(s.name), 'Enquire about ' + esc(s.name.toLowerCase()), 'btn-line') + '</div></section>';
      }).join('') + '</div></div>';
    return { title: 'Services', desc: 'GMP turnkey services: HVAC, electrical, building management system, utilities and piping, flooring, and qualification and validation.', html: html, scrollTo: args[0] };
  };

  G.pages.industries = function (args) {
    var html = '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">INDUSTRIES</span>Where GMP works</p><h1 class="display h-split" data-reveal="words">Thirteen sectors. One standard of clean.</h1><p class="lead" data-reveal>Pharmaceutical and API plants, biotech and hospitals, food and beverage lines, and the fast-growing worlds of electronics, solar and semiconductors.</p></div></section>' +
      '<nav class="catnav"><div class="wrap">' + G.industries.map(function (n) { return '<a href="#/industries/' + n.id + '">' + esc(n.name) + '</a>'; }).join('') + '</div></nav>' +
      G.industries.map(function (n, i) {
        return '<section class="sec ind-sec ' + (i % 2 ? 'alt' : '') + '" id="sec-' + n.id + '"><div class="wrap ind-grid ' + (i % 2 ? 'rev' : '') + '"><div class="ind-art-l" data-reveal="img">' + G.pattern(n.kind) + '<span class="ind-big mono">' + G.pad(i + 1) + '</span></div><div><p class="eyebrow" data-reveal><span class="idx">' + G.pad(i + 1) + '</span>Industry</p><h2 class="h2 h-split" data-reveal="words">' + esc(n.name) + '</h2><p class="lead" data-reveal>' + esc(n.text) + '</p><p data-reveal><b class="how">What GMP provides:</b> ' + esc(n.how) + '</p><div class="btn-row">' + G.btn('#/products', 'Related products', 'btn-line btn-sm') + G.btn('#/contact?topic=' + encodeURIComponent(n.name + ' project'), 'Discuss a ' + esc(n.name) + ' project', 'btn-lime btn-sm') + '</div></div></div></section>';
      }).join('');
    return { title: 'Industries', desc: 'Industries served by GMP: pharmaceutical, API, biotech, medical devices, hospitals, food, beverages, automotive, aerospace, solar, electronics, chips and commercial.', html: html, scrollTo: args[0] };
  };
})(window.GMP);
