/* Products overview, category and detail views */
(function (G) {
  var I = G.icon, esc = G.esc;

  function catNav(active) {
    return '<nav class="catnav" aria-label="Product categories"><div class="wrap"><a href="#/products" class="' + (!active ? 'on' : '') + '">All products</a>' + G.products.map(function (p) { return '<a href="#/products/' + p.id + '" class="' + (active === p.id ? 'on' : '') + '">' + esc(p.name) + '</a>'; }).join('') + '</div></nav>';
  }
  function itemCard(cat, it, i) {
    return '<a class="pcard" href="#/products/' + cat.id + '/' + it.id + '" data-reveal data-delay="' + (i % 3) * 80 + '"><span class="pcard-img">' + G.img(it.img, it.name) + '<span class="pcard-go">' + I('ne') + '</span></span><span class="pcard-b"><b>' + esc(it.name) + '</b><span>' + esc(it.desc.length > 120 ? it.desc.slice(0, 117) + '…' : it.desc) + '</span></span></a>';
  }
  function catSection(c, n) {
    return '<section class="sec pcat" id="sec-' + c.id + '"><div class="wrap"><div class="pcat-h"><div><p class="eyebrow" data-reveal><span class="idx">0' + (n + 1) + '</span>Product family</p><h2 class="h2 h-split" data-reveal="words">' + esc(c.name) + '</h2></div><p class="lead" data-reveal>' + esc(c.lead) + '</p></div><div class="pgrid">' + c.items.map(function (it, i) { return itemCard(c, it, i); }).join('') + '</div></div></section>';
  }

  G.pages.products = function (args) {
    var cat = G.get(G.products, args[0]), item = cat && G.get(cat.items, args[1]);
    if (args[0] && !cat) return G.pages.notfound();
    if (item) {
      var rel = cat.items.filter(function (x) { return x.id !== item.id; }).slice(0, 3);
      if (rel.length < 3) G.products.forEach(function (c) { if (c !== cat) c.items.slice(0, 1).forEach(function (x) { if (rel.length < 3) rel.push(Object.assign({ _cat: c }, x)); }); });
      var html = '<section class="phero detail on-dark"><div class="wrap"><p class="crumb mono"><a href="#/products">Products</a> / <a href="#/products/' + cat.id + '">' + esc(cat.name) + '</a></p><h1 class="display h-split" data-reveal="words">' + esc(item.name) + '</h1></div></section>' +
        '<section class="sec"><div class="wrap detail-grid">' + G.fig(item.img, item.name, 'ratio-43 big', { lb: 'prod', cap: item.name }) +
        '<div class="detail-b"><p class="lead" data-reveal>' + esc(item.desc) + '</p>' + (item.points && item.points.length ? '<h2 class="h4 sub">Key features</h2><ul class="check" data-reveal>' + item.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '') +
        (item.tags && item.tags.length ? '<h2 class="h4 sub">Published models &amp; options</h2><ul class="tags" data-reveal>' + item.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        '<p class="note">Specifications shown are those published on gmptech.net. Contact GMP for full technical datasheets.</p><div class="btn-row">' + G.btn('#/contact?topic=' + encodeURIComponent(item.name), 'Enquire about this product', 'btn-lime') + G.btn('#/products/' + cat.id, 'Back to ' + esc(cat.name), 'btn-line') + '</div></div></div></section>' +
        '<section class="sec alt"><div class="wrap">' + G.head('→', 'Related products', 'You may also <em>need</em>.', '') + '<div class="pgrid">' + rel.map(function (x, i) { return itemCard(x._cat || cat, x, i); }).join('') + '</div></div></section>';
      return { title: item.name + ' – ' + cat.name, desc: item.desc, html: html };
    }
    var list = cat ? [cat] : G.products;
    var html2 = '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">PRODUCTS</span>' + (cat ? 'Product family' : 'Complete range') + '</p><h1 class="display h-split" data-reveal="words">' + (cat ? esc(cat.name) : 'Everything that makes a controlled environment.') + '</h1><p class="lead" data-reveal>' + (cat ? esc(cat.lead) : 'Modular partitions, metal and fire-rated doorsets, cleanroom equipment, office partitions and lab furniture, all manufactured by GMP in its own plants.') + '</p></div></section>' +
      catNav(cat && cat.id) + list.map(function (c) { return catSection(c, G.products.indexOf(c)); }).join('') +
      '<section class="sec cta-band on-dark"><div class="wrap"><h2 class="h2 h-split" data-reveal="words">Need a specification, drawing or quotation?</h2>' + G.btn('#/contact', 'Send an enquiry', 'btn-lime btn-mag') + '</div></section>';
    return { title: cat ? cat.name : 'Products', desc: cat ? cat.lead : 'GMP product range: modular cleanroom partitions, metal and fire-rated doorsets, cleanroom equipment, office partitions and lab furniture.', html: html2 };
  };
})(window.GMP);
