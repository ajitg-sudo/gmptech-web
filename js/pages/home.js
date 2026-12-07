/* Homepage */
(function (G) {
  var I = G.icon, esc = G.esc;

  G.newsCard = function (n, big) {
    return '<a class="ncard' + (big ? ' big' : '') + '" href="#/news/' + n.id + '" data-reveal><span class="ncard-img">' + G.img(n.img, n.title) + '</span><span class="ncard-b"><span class="mono">' + esc(n.cat) + ' · <time datetime="' + n.date + '">' + G.fmtDate(n.date) + '</time>' + (n.sample ? ' · Sample copy' : '') + '</span><h3 class="h4">' + esc(n.title) + '</h3><span class="more">Read story ' + I('arrow') + '</span></span></a>';
  };
  G.eventRow = function (e) {
    return '<article class="erow" data-reveal><div class="erow-d"><b>' + esc(e.month) + '</b><span>' + esc(e.day) + '</span></div><div class="erow-m"><h3 class="h4">' + esc(e.title) + '</h3><p>' + esc(e.text) + '</p><p class="mono">' + I('pin') + esc(e.loc) + ' · ' + esc(e.type) + '</p></div>' + (e.demo ? '<span class="tag tag-demo">Demo listing</span>' : '') + '</article>';
  };
  G.leaderCard = function (l, i) {
    var initials = 'GMP';
    var photo = l.photo ? '<img src="' + esc(l.photo) + '" alt="Portrait of ' + esc(l.name) + '" loading="lazy">' :
      '<svg viewBox="0 0 200 240" class="lc-ph" aria-hidden="true"><defs><linearGradient id="lg' + i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".22"/><stop offset="1" stop-color="currentColor" stop-opacity=".04"/></linearGradient></defs><rect width="200" height="240" fill="url(#lg' + i + ')"/><circle cx="100" cy="92" r="40" fill="currentColor" opacity=".22"/><path d="M24 240c4-56 36-84 76-84s72 28 76 84z" fill="currentColor" opacity=".22"/><text x="100" y="104" text-anchor="middle" font-family="inherit" font-size="30" font-weight="700" fill="currentColor" opacity=".75">' + initials + '</text></svg>';
    var li = l.linkedin ? '<a class="li-btn" href="' + esc(l.linkedin) + '" target="_blank" rel="noopener" aria-label="' + esc(l.name) + ' on LinkedIn">' + I('in') + '</a>' :
      '<span class="li-btn disabled" role="img" aria-label="LinkedIn profile link pending verification" title="LinkedIn link will be added once verified">' + I('in') + '</span>';
    return '<article class="lcard" data-reveal data-delay="' + (i * 80) + '"><div class="lc-photo">' + photo + li + (l.name.indexOf('to be confirmed') > -1 ? '<span class="tag tag-demo">Profile pending</span>' : '') + '</div><h3 class="h4">' + esc(l.name) + '</h3><p class="lc-role mono">' + esc(l.role) + '</p><p>' + esc(l.bio) + '</p></article>';
  };

  var STRENGTHS = [
    ['One team, concept to commissioning', 'In-house design, execution and validation teams under one roof give clients a single point of accountability.'],
    ['Manufactured, not outsourced', 'Four production units with CAD/CAM, CNC machines, PUF/PIR panel machines and a robotic powder-coating plant.'],
    ['Certified fire protection', 'Fire-rated doorsets with up to 2 hours of resistance, certified or tested by CBRI, Warringtonfire (UK), UL (USA) and CE.'],
    ['Built to global standards', 'GMP/FDA, ISO 14644, EU GMP and WHO, with facilities built to meet USFDA, TGA, WHO and UK MHRA qualifying standards.'],
    ['Own installation force', 'An in-house installation team of 500+ people, backed by 22 sales offices across India.'],
    ['Exported worldwide', 'About 30% of turnover comes from exports, with 140+ international projects reported by 2020.']
  ];

  G.pages.home = function () {
    var proj = G.projects.filter(function (p) { return p.cat === 'turnkey'; }).slice(0, 4);
    var html =
      /* HERO */
      '<section class="hero on-dark"><canvas data-airflow aria-hidden="true"></canvas><div class="hero-grid" aria-hidden="true"></div>' +
      '<div class="wrap hero-in"><p class="eyebrow" data-reveal><span class="idx">EST. 2005</span>India\'s largest manufacturer of cleanroom partitions, doors &amp; equipment</p>' +
      '<h1 class="display h-split" data-reveal="words">Engineering the world\'s most controlled environments.</h1>' +
      '<div class="hero-row"><p class="lead" data-reveal data-delay="200">Data, discipline and design: GMP delivers cleanrooms from concept to commissioning, with in-house design, manufacturing, execution and validation for pharma, healthcare, electronics and semiconductor facilities.</p>' +
      '<div class="hero-cta" data-reveal data-delay="320">' + G.btn('#/projects', 'Explore projects', 'btn-lime btn-mag') + G.btn('#/contact', 'Talk to our engineers', 'btn-ghost btn-mag') + '</div></div></div>' +
      '<figure class="hero-media imgwrap" data-reveal="img"><span class="px" data-parallax="0.06">' + G.img('factory', 'GMP manufacturing facility', { eager: true }) + '</span><figcaption class="mono">GMP manufacturing · Baddi, Bhiwandi, Fatehgarh Sahib</figcaption></figure>' +
      '<div class="hero-foot wrap"><ul class="hero-facts mono"><li>ISO 14644</li><li>GMP / FDA</li><li>EU GMP</li><li>WHO</li><li>ISO 9001:2015</li></ul><a class="scrollcue" href="#intro" onclick="event.preventDefault();document.getElementById(\'intro\').scrollIntoView({behavior:\'smooth\'})">Scroll ' + I('arrow') + '</a></div></section>' +

      /* CLIENT MARQUEE */
      '<section class="marq" aria-label="Clients"><p class="mono marq-l">Trusted by pharma leaders</p><div class="marq-t" aria-hidden="true"><div class="marq-r">' + G.clients.concat(G.clients).map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('<i>✦</i>') + '</div></div><ul class="sr-only">' + G.clients.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></section>' +

      /* INTRO */
      '<section class="sec intro" id="intro"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">01</span>Who we are</p>' +
      '<p class="statement" data-reveal="words">GMP Technical Solutions turns regulated, particle-sensitive spaces into precisely engineered environments: panels, doors, equipment, air, power and proof.</p>' +
      '<div class="intro-grid"><div data-reveal><p>Headquartered in Mumbai and established in 2005, GMP is a Shinryo Group company that manufactures cleanroom panels, doors, cleanroom equipment and fire-rated doors, and delivers turnkey cleanroom projects across pharmaceuticals, biotech, semiconductors, medical devices, aerospace, food processing and solar.</p>' +
      '<p>Its stated strengths are in-house manufacturing and in-house design, execution and validation teams, which is why clients can work with one accountable partner from concept to commissioning.</p>' + G.btn('#/about', 'About GMP', 'btn-line') + '</div>' +
      G.fig('plant', 'Inside a GMP manufacturing unit', 'ratio-45', { cap: 'Manufacturing unit' }) + '</div></div></section>' +

      /* STATS */
      '<section class="stats on-dark"><div class="wrap"><ul class="stat-grid">' + G.stats.map(function (s, i) {
        return '<li data-reveal data-delay="' + i * 70 + '"><b class="stat-n" data-count="' + s.n + '"' + (s.fmt ? ' data-fmt="' + s.fmt + '"' : '') + (s.suffix ? ' data-suffix="' + s.suffix + '"' : '') + (s.plain ? ' data-plain' : '') + '>0</b><span>' + esc(s.label) + '</span></li>';
      }).join('') + '</ul></div></section>' +

      /* PRODUCTS */
      '<section class="sec"><div class="wrap">' + G.head('02', 'Products & solutions', 'Five product families, <em>one</em> controlled environment.', 'Everything that encloses, equips and furnishes a cleanroom is manufactured in-house, then installed by GMP\'s own teams.') +
      '<div class="acc" role="list">' + G.products.map(function (p, i) {
        return '<a class="acc-i" role="listitem" href="#/products/' + p.id + '" data-reveal data-delay="' + i * 60 + '"><span class="acc-bg">' + G.img(p.img, p.name) + '</span><span class="acc-n mono">0' + (i + 1) + '</span><span class="acc-t"><b>' + esc(p.name) + '</b><small>' + esc(p.short) + '</small></span><span class="acc-go">' + I('ne') + '</span></a>';
      }).join('') + '</div></div></section>' +

      /* INDUSTRIES */
      '<section class="sec ind on-dark"><div class="wrap">' + G.head('03', 'Industries served', 'Where purity is a <em>specification</em>.', 'From sterile pharmaceutical suites to semiconductor fabs, GMP environments protect products, people and processes.') +
      '<div class="ind-wrap"><ul class="ind-list">' + G.industries.map(function (n, i) { return '<li><a href="#/industries/' + n.id + '" data-kind="' + n.kind + '" data-idx="' + i + '"><i class="mono">' + G.pad(i + 1) + '</i><span>' + esc(n.name) + '</span>' + I('ne') + '</a></li>'; }).join('') + '</ul>' +
      '<div class="ind-prev" aria-hidden="true">' + G.industries.map(function (n, i) { return '<div class="ind-art' + (i === 0 ? ' on' : '') + '" data-i="' + i + '">' + G.pattern(n.kind) + '<p class="mono">' + esc(n.name) + '</p></div>'; }).join('') + '</div></div></div></section>' +

      /* MANUFACTURING */
      '<section class="sec mfg"><div class="wrap mfg-grid"><div class="mfg-l"><div class="sticky">' + G.head('04', 'Manufacturing capabilities', 'Four plants. <em>Eight hundred thousand</em> square feet.', 'GMP operates manufacturing facilities in Baddi (Himachal Pradesh), Fatehgarh Sahib (Punjab) and Bhiwandi (Maharashtra), plus a GRP facility in Gurgaon, with in-house CAD/CAM, CNC machines and PUF/PIR panel machines.') +
      '<ul class="mfg-nums"><li><b>3M</b><span>sq. ft. of panels per year</span></li><li><b>96,000</b><span>doors per year</span></li><li><b>1,800</b><span>sq. m of partitions per day</span></li></ul>' + G.btn('#/facilities', 'Explore the facilities', 'btn-line') + '</div></div>' +
      '<div class="mfg-r">' + G.fig('factory', 'GMP factory exterior', 'ratio-45', { cap: 'Manufacturing infrastructure' }) + G.fig('industry', 'GMP industry installation', 'ratio-45', { cap: 'Panels and doors, built in-house' }) + G.fig('h2017', 'GEMA automated powder-coating plant', 'ratio-45', { cap: '2017 – GEMA (Switzerland) automated powder-coating plant' }) + '</div></div></section>' +

      /* AUTOMATED LINE – pinned horizontal scroll */
      '<section class="hs on-dark" aria-label="Automated production line"><div class="hs-stick"><div class="wrap hs-head"><p class="eyebrow"><span class="idx">05</span>Automated production line</p><h2 class="h2 h-split" data-reveal="words">From CAD file to coated panel, without leaving the factory.</h2></div>' +
      '<div class="hs-view"><div class="hs-track">' + G.process.map(function (s, i) {
        return '<article class="hs-card"><span class="hs-n">0' + (i + 1) + '</span><div class="hs-img">' + G.img(s[2], s[0]) + '</div><h3 class="h3">' + s[0] + '</h3><p>' + esc(s[1]) + '</p></article>';
      }).join('') + '</div></div><div class="hs-bar" aria-hidden="true"><i></i></div></div></section>' +

      /* TURNKEY */
      '<section class="sec"><div class="wrap">' + G.head('06', 'Featured turnkey installations', 'Delivered <em>start to finish</em>.', 'Partitions, ceilings, doors, HVAC, electrical, BMS, utilities, flooring and validation, delivered through one single-window team.') +
      '<div class="mosaic">' + proj.map(function (p, i) { return G.fig(p.img, p.title, 'mz mz' + i, { lb: 'home-tk', cap: p.title }); }).join('') + '</div><div class="center-btn">' + G.btn('#/projects', 'View all projects', 'btn-line') + '</div></div></section>' +

      /* CLEANROOM EQUIPMENT */
      '<section class="sec ceq"><div class="wrap">' + G.head('07', 'Cleanroom equipment', 'Equipment tested before it <em>leaves</em> the factory.', 'Pass boxes, laminar air flow workstations, garment cabinets, bio safety cabinets and air showers: metal finishing and assembly are done in-house.') + '</div>' +
      '<div class="rail" tabindex="0" aria-label="Cleanroom equipment carousel"><div class="rail-in">' + G.products[2].items.map(function (it, i) {
        return '<a class="rcard" href="#/cleanroom/' + it.id + '"><span class="rcard-img">' + G.img(it.img, it.name) + '</span><span class="mono">0' + (i + 1) + '</span><b>' + esc(it.name) + '</b></a>';
      }).join('') + '</div></div><div class="wrap center-btn">' + G.btn('#/cleanroom', 'See the equipment showcase', 'btn-line') + '</div></section>' +

      /* STRENGTHS */
      '<section class="sec str"><div class="wrap">' + G.head('08', 'Why GMP', 'Seven reasons the <em>room</em> works.', '') + '<ol class="str-list">' + STRENGTHS.map(function (s, i) {
        return '<li data-reveal><span class="str-n mono">0' + (i + 1) + '</span><h3 class="h3">' + s[0] + '</h3><p>' + s[1] + '</p></li>';
      }).join('') + '<li data-reveal><span class="str-n mono">07</span><h3 class="h3">Backed by Shinryo</h3><p>Shinryo Corporation acquired a majority stake in October 2024, adding group strength in building services and HVAC.</p></li></ol></div></section>' +

      /* INDIA */
      '<section class="sec india-prev on-dark"><div class="wrap ip-grid"><div>' + G.head('09', 'India connectivity', 'Four factories. <em>Every</em> state within reach.', 'GMP\'s production units in Himachal Pradesh, Punjab, Maharashtra and Haryana are supported by branch offices from Kolkata to Bangalore and QA Tech validation offices across the country.') +
      '<ul class="ip-facts"><li><b>4</b><span>factories</span></li><li><b>9</b><span>GMP branch offices</span></li><li><b>10</b><span>QA Tech offices</span></li></ul>' + G.btn('#/india-network', 'Open the interactive map', 'btn-lime') + '</div>' +
      '<div class="ip-map" data-reveal>' + (G.mapSvg ? G.mapSvg({ mini: true }) : '') + '</div></div></section>' +

      /* LEADERSHIP */
      '<section class="sec"><div class="wrap">' + G.head('10', 'Leadership', 'The people <em>behind</em> the room.', 'GMP is a Shinryo Group company. Director profiles and verified LinkedIn links appear here as they are confirmed.') +
      '<div class="lgrid">' + G.leadership.map(G.leaderCard).join('') + '</div><div class="center-btn">' + G.btn('#/about/leadership', 'Meet the team', 'btn-line') + '</div></div></section>' +

      /* NEWS + EVENTS */
      '<section class="sec ne"><div class="wrap ne-grid"><div class="ne-news"><header class="shead"><p class="eyebrow"><span class="idx">11</span>Corporate news</p><h2 class="h2 h-split" data-reveal="words">Latest from GMP.</h2></header><div class="ngrid">' + G.news.slice(0, 3).map(function (n, i) { return G.newsCard(n, i === 0); }).join('') + '</div>' + G.btn('#/news', 'All news', 'btn-line') + '</div>' +
      '<div class="ne-ev"><header class="shead"><p class="eyebrow"><span class="idx">12</span>Upcoming events</p><h2 class="h2 h-split" data-reveal="words">Meet us in person.</h2></header>' + G.events.slice(0, 3).map(G.eventRow).join('') + G.btn('#/events', 'All events', 'btn-line') + '</div></div></section>';

    return {
      title: 'Home', desc: 'GMP Technical Solutions manufactures cleanroom partitions, metal and fire-rated doors, cleanroom equipment and lab furniture, and delivers turnkey cleanroom projects across India and worldwide.', html: html,
      init: function (root) {
        var links = root.querySelectorAll('.ind-list a'), arts = root.querySelectorAll('.ind-art');
        function pick(i) { arts.forEach(function (a) { a.classList.toggle('on', +a.getAttribute('data-i') === i); }); links.forEach(function (l) { l.classList.toggle('on', +l.getAttribute('data-idx') === i); }); }
        links.forEach(function (l) { var i = +l.getAttribute('data-idx'); l.addEventListener('mouseenter', function () { pick(i); }); l.addEventListener('focus', function () { pick(i); }); });
        pick(0);
        if (G.mapInit) G.mapInit(root.querySelector('.ip-map'), { mini: true });
      }
    };
  };
})(window.GMP);
