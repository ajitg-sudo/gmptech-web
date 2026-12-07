/* Projects gallery (filters, lightbox, detail) + Cleanroom equipment showcase */
(function (G) {
  var I = G.icon, esc = G.esc;

  function card(p, i) {
    var cat = G.projectCats.filter(function (c) { return c[0] === p.cat; })[0][1];
    return '<article class="jcard" data-id="' + p.id + '" style="--d:' + (i % 6) * 50 + 'ms"><a class="jcard-link" href="#/projects/' + p.id + '" aria-label="' + esc(p.title) + ' – view project"><span class="jcard-img">' + G.img(p.img, p.title) + '</span><span class="jcard-b"><span class="mono">' + esc(cat) + '</span><b>' + esc(p.title) + '</b></span></a>' +
      '<button class="jcard-zoom" data-lightbox="proj-grid" data-src="' + esc(G.imgUrl(p.img)) + '" data-cap="' + esc(p.title) + '" aria-label="Enlarge photo: ' + esc(p.title) + '">' + I('plus') + '</button></article>';
  }

  G.pages.projects = function (args) {
    var pr = G.get(G.projects, args[0]);
    if (args[0] && !pr) return G.pages.notfound();
    if (pr) {
      var more = G.projects.filter(function (x) { return x.cat === pr.cat && x.id !== pr.id; }).slice(0, 3);
      var catName = G.projectCats.filter(function (c) { return c[0] === pr.cat; })[0][1];
      var html = '<section class="phero detail on-dark"><div class="wrap"><p class="crumb mono"><a href="#/projects">Projects</a> / ' + esc(catName) + '</p><h1 class="display h-split" data-reveal="words">' + esc(pr.title) + '</h1><p class="lead" data-reveal>' + esc(pr.desc) + '</p><ul class="tags" data-reveal>' + pr.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div></section>' +
        '<section class="sec"><div class="wrap"><div class="pgal">' + pr.gallery.map(function (k, i) { return G.fig(k, pr.title + ' – photo ' + (i + 1), 'ratio-43 pg' + i, { lb: 'proj', cap: pr.title + ' (' + (i + 1) + '/' + pr.gallery.length + ')' }); }).join('') + '</div>' +
        '<p class="note">Project name, client and location can be added to this record in js/data/catalog.js once confirmed by GMP.</p><div class="btn-row">' + G.btn('#/contact?topic=' + encodeURIComponent(pr.title), 'Discuss a similar project', 'btn-lime') + G.btn('#/projects', 'All projects', 'btn-line') + '</div></div></section>' +
        (more.length ? '<section class="sec alt"><div class="wrap">' + G.head('→', 'More in this category', 'Related <em>projects</em>.', '') + '<div class="jgrid static">' + more.map(card).join('') + '</div></div></section>' : '');
      return { title: pr.title, desc: pr.desc, html: html };
    }
    var html2 = '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">PROJECTS</span>Installations gallery</p><h1 class="display h-split" data-reveal="words">Rooms we have built.</h1><p class="lead" data-reveal>Turnkey installations, partitions, doors, lab furniture and cleanroom equipment from GMP\'s project gallery. Filter by category and open any photograph.</p></div></section>' +
      '<section class="sec"><div class="wrap"><div class="filters" role="group" aria-label="Filter projects">' + G.projectCats.map(function (c, i) {
        var n = c[0] === 'all' ? G.projects.length : G.projects.filter(function (p) { return p.cat === c[0]; }).length;
        return '<button class="fbtn' + (i === 0 ? ' on' : '') + '" data-cat="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + c[1] + '<sup>' + n + '</sup></button>';
      }).join('') + '</div><p class="sr-only" aria-live="polite" id="fcount"></p><div class="jgrid" id="jgrid">' + G.projects.map(card).join('') + '</div></div></section>' +
      '<section class="sec alt tk-band"><div class="wrap two"><div>' + G.head('→', 'Turnkey installation showcase', 'One window. <em>Every</em> discipline.', 'Turnkey projects combine partitions, wall claddings, ceilings, fire-rated doors, HVAC, electrical, lighting, flooring, IT and networking, building automation, plumbing, fire alarm and suppression, and video surveillance.') + G.btn('#/services', 'Explore services', 'btn-line') + '</div>' + G.fig('turnkey', 'Turnkey cleanroom installation', 'ratio-43', { lb: 'tkb', cap: 'Turnkey cleanroom installation' }) + '</div></section>';
    return {
      title: 'Projects & Installations', desc: 'Browse GMP\'s project gallery of turnkey cleanroom installations, modular partitions, metal and fire-rated doors, lab furniture and cleanroom equipment.', html: html2,
      init: function (root) {
        var grid = root.querySelector('#jgrid'), btns = root.querySelectorAll('.fbtn'), cnt = root.querySelector('#fcount');
        btns.forEach(function (b) {
          b.addEventListener('click', function () {
            var c = b.getAttribute('data-cat'); btns.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
            var list = G.projects.filter(function (p) { return c === 'all' || p.cat === c; });
            grid.classList.add('swap');
            setTimeout(function () { grid.innerHTML = list.map(card).join(''); G.bionic.apply(grid); grid.classList.remove('swap'); cnt.textContent = list.length + ' projects shown'; }, G.reduceMotion ? 0 : 220);
          });
        });
      }
    };
  };

  /* ---------- Cleanroom equipment ---------- */
  G.pages.cleanroom = function (args) {
    var items = G.products[2].items, first = G.get(items, args[0]) || items[0];
    function stage(it) {
      return '<div class="stage-img">' + G.img(it.img, it.name) + '</div><h3 class="h2">' + esc(it.name) + '</h3><p class="lead">' + esc(it.desc) + '</p><ul class="check">' + it.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><ul class="tags">' + it.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul><div class="btn-row">' + G.btn('#/contact?topic=' + encodeURIComponent(it.name), 'Enquire', 'btn-lime btn-sm') + G.btn('#/products/cleanroom-equipment/' + it.id, 'Product page', 'btn-line btn-sm') + '</div>';
    }
    var html = '<section class="phero on-dark"><div class="phero-bg" aria-hidden="true">' + G.img('equipment', '', { eager: true }) + '</div><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">CLEANROOM</span>Equipment showcase</p><h1 class="display h-split" data-reveal="words">ISO Class 5 air, delivered to the point of work.</h1><p class="lead" data-reveal>Factory-tested pass boxes, laminar air flow workstations, garment cabinets, bio safety cabinets and air showers, finished and assembled in-house by GMP.</p></div></section>' +
      '<section class="sec"><div class="wrap">' + G.head('01', 'Explore the range', 'Nine instruments of <em>control</em>.', 'Select a product to see its description and the model codes published by GMP.') +
      '<div class="explorer"><ul class="ex-list" role="tablist" aria-label="Cleanroom equipment">' + items.map(function (it, i) { return '<li><button role="tab" class="ex-b' + (it === first ? ' on' : '') + '" data-id="' + it.id + '" aria-selected="' + (it === first) + '"><i class="mono">0' + (i + 1) + '</i>' + esc(it.name) + '</button></li>'; }).join('') + '</ul><div class="stage" role="tabpanel" aria-live="polite">' + stage(first) + '</div></div></div></section>' +
      '<section class="sec alt"><div class="wrap">' + G.head('02', 'Cleanroom photography', 'In the <em>field</em>.', 'Photographs from the GMP cleanroom equipment gallery. Replace or add higher-resolution images in js/data/site.js.') + '<div class="arch">' +
      [['g8', 'Cleanroom equipment'], ['g9', 'Cleanroom installation'], ['g10', 'Cleanroom process suite'], ['equipment', 'Equipment range']].map(function (a) { return G.fig(a[0], a[1], 'ratio-43', { lb: 'cr', cap: a[1] }); }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap two"><div>' + G.head('03', 'Standards & classification', 'Designed around <em>ISO 14644</em>.', 'GMP aligns cleanroom solutions to GMP/FDA, ISO 14644, EU GMP and WHO. Laminar flow workstations and dynamic pass boxes provide ISO Class 5 air, and QA Tech can perform particle and classification measurements.') + G.btn('#/services/validation', 'Qualification & validation', 'btn-line') + '</div>' + '<div class="svc-dg big">' + G.diagram('air') + '</div></div></section>';
    return {
      title: 'Cleanroom Equipment', desc: 'Cleanroom equipment by GMP: static and dynamic pass boxes, vertical, horizontal and reverse laminar air flow, mobile trolley, garment cabinet, bio safety cabinet and air shower.', html: html,
      init: function (root) {
        var st = root.querySelector('.stage');
        root.querySelectorAll('.ex-b').forEach(function (b) { b.addEventListener('click', function () {
          root.querySelectorAll('.ex-b').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); });
          st.classList.add('swap'); setTimeout(function () { st.innerHTML = stage(G.get(items, b.getAttribute('data-id'))); G.bionic.apply(st); st.classList.remove('swap'); }, G.reduceMotion ? 0 : 200);
          if (innerWidth < 900) st.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }); });
      }
    };
  };
})(window.GMP);
