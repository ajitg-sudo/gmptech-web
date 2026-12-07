/* About GMP + Quality & FAQ */
(function (G) {
  var I = G.icon, esc = G.esc;

  G.pages.about = function (args) {
    var html =
      '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">ABOUT</span>GMP Technical Solutions</p><h1 class="display h-split" data-reveal="words">Two decades of building rooms that must never fail.</h1><p class="lead" data-reveal>India\'s largest manufacturer of cleanroom partitions, doors, cleanroom equipment and fire-rated doors, and a turnkey cleanroom contractor since 2005.</p></div></section>' +

      '<section class="sec" id="sec-overview"><div class="wrap two"><div>' + G.head('01', 'Company overview', 'One partner from <em>concept</em> to commissioning.', '') +
      '<p data-reveal>GMP Technical Solutions Pvt. Ltd. is headquartered in Mumbai and undertakes turnkey cleanroom projects across pharmaceuticals, biotech, semiconductors, medical devices, aerospace, food processing, solar and other industries.</p>' +
      '<p data-reveal>With in-house manufacturing and in-house design, execution and validation teams, GMP supplies modular cleanroom partitions, metal and fire-rated doorsets, cleanroom equipment, office partitions and lab furniture, then installs, commissions and qualifies them.</p>' +
      '<p data-reveal>Shinryo Corporation acquired a majority stake in GMP in October 2024.</p></div>' + G.fig('factory', 'GMP company profile photograph', 'ratio-45', { cap: 'GMP manufacturing' }) + '</div></section>' +

      '<section class="sec stats on-dark"><div class="wrap"><ul class="stat-grid">' + G.stats.map(function (s, i) {
        return '<li data-reveal data-delay="' + i * 70 + '"><b class="stat-n" data-count="' + s.n + '"' + (s.fmt ? ' data-fmt="' + s.fmt + '"' : '') + (s.suffix ? ' data-suffix="' + s.suffix + '"' : '') + (s.plain ? ' data-plain' : '') + '>0</b><span>' + esc(s.label) + '</span></li>';
      }).join('') + '</ul></div></section>' +

      '<section class="sec" id="sec-journey"><div class="wrap">' + G.head('02', 'Company journey', 'Milestones that built the <em>business</em>.', 'Sourced from the company history published on gmptech.net.') +
      '<ol class="tl">' + G.milestones.map(function (m, i) {
        return '<li class="tl-i ' + (i % 2 ? 'r' : '') + '"><div class="tl-y" data-reveal><b>' + m.y + '</b></div><div class="tl-c" data-reveal><h3 class="h3">' + esc(m.t) + '</h3><p>' + esc(m.d) + '</p><span class="tl-img">' + G.img(m.img, m.t + ' (' + m.y + ')') + '</span></div></li>';
      }).join('') + '</ol></div></section>' +

      '<section class="sec vm"><div class="wrap vm-grid"><article class="vm-c spot" data-reveal><span class="vm-bg">' + G.img('vision', 'Vision') + '</span><p class="eyebrow"><span class="idx">03</span>Vision</p><h3 class="h2">Create a freshening world.</h3><p>GMP shares the vision of its parent, Shinryo Group: leadership in building services and HVAC, global expansion and sustainability, under the motto "Create a Freshening World". Locally, GMP sees India\'s cleanroom market growing across pharmaceuticals and microelectronics segments such as semiconductors, solar and lithium-ion battery plants.</p></article>' +
      '<article class="vm-c spot" data-reveal data-delay="120"><span class="vm-bg">' + G.img('mission', 'Mission') + '</span><p class="eyebrow"><span class="idx">04</span>Mission</p><h3 class="h2">World-class projects, delivered by skilled professionals.</h3><p>To focus on delivering great value to our customers by delivering world class projects through its highly skilled professionals.</p></article></div></section>' +

      '<section class="sec"><div class="wrap">' + G.head('05', 'Core values', 'What we hold <em>constant</em>.', 'Drawn from GMP\'s published quality policy.') + '<div class="vgrid">' + G.values.map(function (v, i) { return '<article class="vcard" data-reveal data-delay="' + i * 80 + '"><span class="mono">0' + (i + 1) + '</span><h3 class="h3">' + v[0] + '</h3><p>' + v[1] + '</p></article>'; }).join('') + '</div></div></section>' +

      '<section class="sec alt"><div class="wrap two"><div>' + G.head('06', 'Manufacturing expertise', 'Engineering that starts at the <em>machine</em>.', '') +
      '<p data-reveal>GMP\'s four manufacturing facilities in Baddi, Fatehgarh Sahib and Bhiwandi, plus a GRP facility in Gurgaon, host in-house CAD/CAM, CNC machines, PUF/PIR panel machines and an automated robotic powder-coating plant from GEMA, Switzerland that handles panels up to 8 metres long.</p>' + G.btn('#/facilities', 'Manufacturing facilities', 'btn-line') + '</div>' +
      '<ul class="check" data-reveal><li>Approx. 8,00,000 sq. ft. of manufacturing area</li><li>Capacity of 3 million sq. ft. of panels and 96,000 doors per year</li><li>OEM for TATA Steel doors and windows (TATA Pravesh brand)</li><li>In-house installation team of 500+ people</li><li>22 sales offices across India and 20+ international representatives</li></ul></div></section>' +

      '<section class="sec" id="sec-certifications"><div class="wrap">' + G.head('07', 'Certifications & achievements', 'Verified credentials.', 'Only credentials published on GMP\'s website are listed here.') + '<div class="cgrid">' +
      [['ISO 9001:2015', 'Quality management certification listed for GMP Technical Solutions.'], ['Fire-door testing', 'Fire-rated doorsets certified or tested by CBRI (Roorkee), Warringtonfire (UK), UL (USA) and CE; BS 476 Part 20 & 22 and IS 3614 (Part 2).'], ['Manufacturing standards', 'BS, EN and ASTM, with tests covering fire resistance, sound insulation, impact, paint adhesion, chemical resistance and thermal conductivity.'], ['Lab furniture standards', 'ASHRAE-110 and SEFA 8; fume hoods tested per EN 14175.']].map(function (c, i) { return '<article class="ccard" data-reveal data-delay="' + i * 80 + '"><span class="seal">' + I('check') + '</span><h3 class="h4">' + c[0] + '</h3><p>' + c[1] + '</p></article>'; }).join('') +
      '</div><p class="note" data-reveal>Further awards and certifications are listed under “Awards &amp; Certifications” on the official website and can be added here once confirmed.</p></div></section>' +

      '<section class="sec lead-sec" id="sec-leadership"><div class="wrap">' + G.head('08', 'Leadership', 'The people <em>steering</em> GMP.', 'GMP\'s website does not publish director names or LinkedIn profiles, so these cards are ready-made profile slots. Add verified details in <code>js/data/site.js</code> and the LinkedIn buttons activate automatically.') +
      '<div class="lgrid">' + G.leadership.map(G.leaderCard).join('') + '</div></div></section>';
    return { title: 'About GMP', desc: 'The story of GMP Technical Solutions: milestones since 2005, vision, mission, values, leadership, certifications and manufacturing expertise.', html: html, scrollTo: args[0] };
  };

  G.pages.quality = function () {
    var html = '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">QUALITY</span>Policy, standards &amp; FAQ</p><h1 class="display h-split" data-reveal="words">Quality first. Customer first.</h1><p class="lead" data-reveal>Since its founding GMP has followed a customer-first and quality-first philosophy, recognised by national and international organisations.</p></div></section>' +
      '<section class="sec"><div class="wrap">' + G.head('01', 'Quality policy', 'Three commitments.', '') + '<div class="vgrid three">' +
      [['Product standards', 'Products that excel in performance, features, reliability, conformance, durability, serviceability and aesthetics.'], ['Customer & quality focus', 'A "customer first" and "quality first" philosophy, earning recognition from national and international organisations.'], ['Continuous improvement', 'TQM, problem solving and kaizen through creative innovation, embedded across the organisation.']].map(function (c, i) { return '<article class="vcard" data-reveal data-delay="' + i * 80 + '"><span class="mono">0' + (i + 1) + '</span><h3 class="h3">' + c[0] + '</h3><p>' + c[1] + '</p></article>'; }).join('') + '</div>' +
      '<ul class="polinks" data-reveal>' + G.site.policies.map(function (p) { return '<li><a href="' + p[1] + '" target="_blank" rel="noopener">' + I('pdf') + p[0] + I('ne') + '</a></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec alt"><div class="wrap two"><div>' + G.head('02', 'Capacity & compliance', 'Numbers <em>behind</em> the promise.', '') + '</div><ul class="check" data-reveal><li>About 1,800 sq. m of partitions per day in a 10-hour shift</li><li>About 250 double doors or 75 single doors per 10-hour shift</li><li>Facilities built to USFDA, TGA, WHO and UK MHRA qualifying standards</li><li>ISO 9001:2015</li></ul></div></section>' +
      '<section class="sec"><div class="wrap faq-wrap">' + G.head('03', 'FAQ', 'Questions, <em>answered</em>.', 'From the FAQ published on gmptech.net.') + '<div class="faq">' + G.faq.map(function (f) { return '<details data-reveal><summary><span>' + esc(f[0]) + '</span>' + I('plus') + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div></div></section>';
    return { title: 'Quality & FAQ', desc: 'GMP quality policy, capacity, compliance standards and frequently asked questions about cleanroom partitions, doors and ceilings.', html: html };
  };

  G.pages.notfound = function () {
    return { title: 'Page not found', desc: 'Page not found', html: '<section class="phero on-dark"><div class="wrap"><p class="eyebrow"><span class="idx">404</span>Page not found</p><h1 class="display h-split" data-reveal="words">This room is not on the floor plan.</h1><p class="lead">The page you requested does not exist. Use the navigation or return home.</p>' + G.btn('#/', 'Back to home', 'btn-lime') + '</div></section>' };
  };
})(window.GMP);
