/* Manufacturing facilities */
(function (G) {
  var I = G.icon, esc = G.esc;
  G.pages.facilities = function () {
    var html =
      '<section class="phero on-dark facil-hero"><div class="phero-bg" aria-hidden="true">' + G.img('factory', '', { eager: true }) + '</div><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">FACILITIES</span>Manufacturing infrastructure</p><h1 class="display h-split" data-reveal="words">Made in four plants, finished by robots, checked by people.</h1><p class="lead" data-reveal>Roughly 8,00,000 sq. ft. of manufacturing area and about 1,500,000 sq. ft. of total infrastructure across Himachal Pradesh, Punjab, Maharashtra and Haryana.</p></div></section>' +

      '<section class="sec stats on-dark"><div class="wrap"><ul class="stat-grid four">' +
      [['800000', 'sq. ft. manufacturing area', 'in'], ['3', 'million sq. ft. panels per year', ''], ['96000', 'doors per year', 'in'], ['1800', 'sq. m of partitions per day', 'in']].map(function (s, i) { return '<li data-reveal data-delay="' + i * 70 + '"><b class="stat-n" data-count="' + s[0] + '"' + (s[2] ? ' data-fmt="' + s[2] + '"' : '') + '>0</b><span>' + s[1] + '</span></li>'; }).join('') + '</ul></div></section>' +

      '<section class="sec"><div class="wrap">' + G.head('01', 'Infrastructure', 'Four production units, <em>one</em> quality system.', 'Capacity figures and addresses are as published by GMP.') +
      '<div class="editorial">' + G.fig('plant', 'GMP manufacturing hall', 'ed1 ratio-45', { lb: 'fac', cap: 'Manufacturing hall' }) + G.fig('industry', 'GMP production floor', 'ed2 ratio-43', { lb: 'fac', cap: 'Production floor' }) + G.fig('h2016', 'Unit 3 Bhiwandi, 2016', 'ed3 ratio-43', { lb: 'fac', cap: 'Unit 3, Bhiwandi – started 2016' }) + '</div>' +
      '<div class="ugrid">' + G.units.map(function (u, i) { return '<article class="ucard" data-reveal data-delay="' + i * 80 + '"><span class="mono">' + G.pad(i + 1) + '</span><h3 class="h3">' + esc(u.name) + '</h3><p>' + esc(u.role) + '</p><p class="no-bionic">' + esc(u.addr) + '</p>' + (u.since ? '<span class="tag">Operating since ' + u.since + '</span>' : '') + '</article>'; }).join('') + '</div></div></section>' +

      '<section class="sec alt"><div class="wrap">' + G.head('02', 'Automated production line', 'A line that <em>never</em> blinks.', 'In 2017 GMP replaced the Unit 1 powder-coating plant with an automated GEMA (Switzerland) installation.') +
      '<div class="two"><div class="figs">' + G.fig('h2017', 'GEMA powder-coating plant', 'ratio-43', { lb: 'fac', cap: 'Automated powder-coating plant (2017)' }) + '</div><ul class="steps">' +
      G.process.map(function (s, i) { return '<li data-reveal><span class="mono">0' + (i + 1) + '</span><div><h3 class="h4">' + s[0] + '</h3><p>' + esc(s[1]) + '</p></div></li>'; }).join('') + '</ul></div></div></section>' +

      '<section class="sec"><div class="wrap">' + G.head('03', 'Manufacturing processes', 'Capabilities, <em>in-house</em>.', '') + '<div class="vgrid three">' +
      [['CAD/CAM design', 'Design and drawing teams work directly alongside production.'], ['CNC fabrication', 'CNC machines cut and form panels, doors and frames.'], ['PUF / PIR panel lines', 'PUF and PIR panel machines produce insulated panels; Rockwool and Papercore also available.'], ['Robotic powder coating', 'GEMA (Switzerland) automated plant handling panels up to 8 m long.'], ['Equipment assembly', 'Metal finishing and assembly of cleanroom equipment, with factory testing.'], ['Door manufacturing', 'About 250 double doors or 75 single doors per 10-hour shift; OEM for TATA Pravesh.']].map(function (c, i) { return '<article class="vcard" data-reveal data-delay="' + (i % 3) * 80 + '"><span class="mono">0' + (i + 1) + '</span><h3 class="h3">' + c[0] + '</h3><p>' + c[1] + '</p></article>'; }).join('') + '</div></div></section>' +

      '<section class="sec qual on-dark"><div class="wrap two"><div>' + G.head('04', 'Quality standards', 'Tested to <em>recognised</em> standards.', '') + '</div><ul class="check" data-reveal><li>ISO 9001:2015 quality management</li><li>BS, EN and ASTM manufacturing standards</li><li>Tests: fire resistance, sound insulation, impact resistance, paint adhesion, chemical resistance, thermal conductivity, roof load design appraisal</li><li>Fire-rated doors tested by CBRI, Warringtonfire, UL and CE</li><li>Facilities built to USFDA, TGA, WHO and UK MHRA qualifying standards</li></ul></div></section>' +

      '<section class="sec"><div class="wrap">' + G.head('05', 'From the archive', 'Two decades of <em>growth</em>.', 'Photographs from GMP\'s company history.') + '<div class="arch">' +
      [['h2005', '2005 – Foundation of Unit 1'], ['h2006', '2006 – Unit 1 production'], ['h2008', '2008 – Unit 2 and turnkey'], ['h2011', '2011 – 11 export countries'], ['h2017', '2017 – GEMA plant'], ['h2020', '2020 – 53 countries']].map(function (a) { return G.fig(a[0], a[1], 'ratio-43', { lb: 'arch', cap: a[1] }); }).join('') + '</div><div class="center-btn">' + G.btn('#/india-network', 'See the India network', 'btn-line') + '</div></div></section>';
    return { title: 'Manufacturing Facilities', desc: 'GMP manufacturing facilities: four plants, 8,00,000 sq. ft. of manufacturing area, automated robotic powder coating and in-house CAD/CAM, CNC and panel lines.', html: html };
  };
})(window.GMP);
