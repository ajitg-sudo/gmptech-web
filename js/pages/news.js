/* News & Events, news detail, Contact */
(function (G) {
  var I = G.icon, esc = G.esc;

  G.pages.news = function (args) {
    var n = G.get(G.news, args[0]);
    if (args[0] && !n) return G.pages.notfound();
    if (n) {
      var rel = G.news.filter(function (x) { return x.id !== n.id; }).slice(0, 2);
      var html = '<section class="phero detail on-dark"><div class="wrap"><p class="crumb mono"><a href="#/news">News</a> / ' + esc(n.cat) + '</p><h1 class="display h-split" data-reveal="words">' + esc(n.title) + '</h1><p class="mono"><time datetime="' + n.date + '">' + G.fmtDate(n.date) + '</time>' + (n.sample ? ' · Sample copy for demonstration' : '') + '</p></div></section>' +
        '<article class="sec"><div class="wrap narrow">' + G.fig(n.img, n.title, 'ratio-43', { lb: 'news', cap: n.title }) + '<div class="prose">' + n.body.map(function (p, i) { return '<p' + (i === 0 ? ' class="lead"' : '') + ' data-reveal>' + esc(p) + '</p>'; }).join('') + '</div>' + G.btn('#/news', 'Back to news', 'btn-line') + '</div></article>' +
        '<section class="sec alt"><div class="wrap">' + G.head('→', 'More stories', 'Keep <em>reading</em>.', '') + '<div class="ngrid two">' + rel.map(function (x) { return G.newsCard(x); }).join('') + '</div></div></section>';
      return { title: n.title, desc: n.excerpt, html: html };
    }
    var html2 = '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">NEWS</span>News &amp; events</p><h1 class="display h-split" data-reveal="words">What\'s happening at GMP.</h1><p class="lead" data-reveal>Corporate news and upcoming exhibitions. GMP\'s website does not currently publish press releases or a verified events calendar, so stories marked “Sample copy” and events marked “Demo listing” are placeholders for the client to replace.</p></div></section>' +
      '<section class="sec" id="sec-news"><div class="wrap">' + G.head('01', 'Corporate news', 'Latest <em>stories</em>.', '') + '<div class="ngrid">' + G.news.map(function (x, i) { return G.newsCard(x, i === 0); }).join('') + '</div></div></section>' +
      '<section class="sec alt" id="sec-events"><div class="wrap">' + G.head('02', 'Upcoming events', 'Meet GMP <em>in person</em>.', 'Demonstration listings: older events from the current website have intentionally not been carried forward. Replace these with confirmed exhibitions and dates.') + '<div class="elist">' + G.events.map(G.eventRow).join('') + '</div></div></section>' +
      '<section class="sec" id="sec-past"><div class="wrap">' + G.head('03', 'Past exhibitions', 'From the <em>show floor</em>.', 'Exhibition photographs published on gmptech.net (2020–2021).') + '<div class="arch">' + G.pastEvents.map(function (a) { return G.fig(a[0], a[1], 'ratio-43', { lb: 'past', cap: a[1] }); }).join('') + '</div></div></section>';
    return { title: 'News & Events', desc: 'Corporate news and upcoming exhibitions and industry events from GMP Technical Solutions.', html: html2, scrollTo: null };
  };
  G.pages.events = function () {
    var p = G.pages.news([]); p.title = 'Upcoming Events'; p.scrollTo = 'events'; return p;
  };

  /* ---------- Contact ---------- */
  G.pages.contact = function () {
    var topics = ['General enquiry', 'Turnkey cleanroom project'].concat(G.products.map(function (p) { return p.name; })).concat(G.services.map(function (s) { return s.name; }));
    var q = (location.hash.split('?')[1] || '').match(/topic=([^&]+)/), pre = q ? decodeURIComponent(q[1]) : '';
    if (pre && topics.indexOf(pre) < 0) topics.push(pre);
    var s = G.site;
    var html = '<section class="phero on-dark"><div class="wrap"><p class="eyebrow" data-reveal><span class="idx">CONTACT</span>Let\'s talk</p><h1 class="display h-split" data-reveal="words">Tell us about your controlled environment.</h1><p class="lead" data-reveal>Send an enquiry or call the Mumbai head office. For plants and branch offices see the directory below.</p></div></section>' +
      '<section class="sec"><div class="wrap contact-grid"><div class="c-info"><h2 class="h3">Head office</h2><address class="no-bionic"><p>' + esc(s.hq) + '</p></address><ul class="c-list no-bionic"><li>' + I('phone') + '<a href="tel:+912249716529">022-49716529</a></li><li>' + I('mail') + '<a href="mailto:enquiry@gmptech.net">enquiry@gmptech.net</a></li><li>' + I('mail') + '<a href="mailto:mkt@gmptech.net">mkt@gmptech.net</a></li></ul>' +
      '<div class="c-map"><iframe title="Map: GMP Technical Solutions head office, Ghatkopar, Mumbai" src="' + s.mapEmbed + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><a class="btn btn-line btn-sm" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('GMP Technical Solutions, Swastik Disa Business Park, Ghatkopar West, Mumbai 400086') + '" target="_blank" rel="noopener"><span>Open in Google Maps</span>' + I('ne') + '</a></div></div>' +
      '<form class="form" id="enq" novalidate><h2 class="h3">Send an enquiry</h2><p class="note">This is a demonstration form. Nothing is sent to GMP; on submit you can open a pre-filled email instead.</p>' +
      '<div class="f-row"><div class="fld"><label for="f-name">Full name <abbr title="required">*</abbr></label><input id="f-name" name="name" autocomplete="name" required minlength="2"><p class="err" id="e-name" role="alert"></p></div><div class="fld"><label for="f-co">Company</label><input id="f-co" name="company" autocomplete="organization"></div></div>' +
      '<div class="f-row"><div class="fld"><label for="f-mail">Email <abbr title="required">*</abbr></label><input id="f-mail" name="email" type="email" autocomplete="email" required><p class="err" id="e-mail" role="alert"></p></div><div class="fld"><label for="f-tel">Phone</label><input id="f-tel" name="phone" type="tel" autocomplete="tel" inputmode="tel"><p class="err" id="e-tel" role="alert"></p></div></div>' +
      '<div class="fld"><label for="f-topic">I am interested in</label><select id="f-topic" name="topic">' + topics.map(function (t) { return '<option' + (t === pre ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="f-msg">Project details <abbr title="required">*</abbr></label><textarea id="f-msg" name="message" rows="5" required minlength="10"></textarea><p class="err" id="e-msg" role="alert"></p></div>' +
      '<div class="fld chk"><input id="f-ok" type="checkbox" required><label for="f-ok">I understand this is a demo form and my details are not stored. <abbr title="required">*</abbr></label><p class="err" id="e-ok" role="alert"></p></div>' +
      '<button class="btn btn-lime" type="submit"><span>Submit enquiry</span>' + I('arrow') + '</button></form></div></section>' +
      '<section class="sec alt"><div class="wrap">' + G.head('→', 'Offices & plants', 'Find the <em>nearest</em> GMP site.', '') + '<div class="tabs" role="tablist"><button role="tab" class="tab on" data-tab="units" aria-selected="true">Manufacturing units</button><button role="tab" class="tab" data-tab="offices" aria-selected="false">Branch offices</button><button role="tab" class="tab" data-tab="qa" aria-selected="false">QA Tech</button></div>' +
      '<div class="tabp" data-p="units"><ul class="dir big">' + G.units.map(function (u) { return '<li><b>' + esc(u.name) + '</b><span class="no-bionic">' + esc(u.addr) + '</span>' + (u.phone ? '<a href="tel:' + u.phone.replace(/[^\d+]/g, '') + '">' + u.phone + '</a>' : '') + '</li>'; }).join('') + '</ul></div>' +
      '<div class="tabp" data-p="offices" hidden><ul class="dir big">' + G.offices.map(function (u) { return '<li><b>' + esc(u.city) + '</b><span class="no-bionic">' + esc(u.addr) + '</span>' + (u.phone ? '<a href="tel:' + u.phone.replace(/[^\d+]/g, '') + '">' + u.phone + '</a>' : '') + '</li>'; }).join('') + '</ul></div>' +
      '<div class="tabp" data-p="qa" hidden><ul class="dir big">' + G.qatech.map(function (u) { return '<li><b>QA Tech · ' + esc(u.city) + '</b><span class="no-bionic">' + esc(u.addr) + '</span><a href="mailto:' + u.email + '">' + u.email + '</a></li>'; }).join('') + '</ul></div></div></section>';
    return {
      title: 'Contact', desc: 'Contact GMP Technical Solutions: head office in Ghatkopar, Mumbai, manufacturing units, branch offices, QA Tech offices and an enquiry form.', html: html,
      init: function (root) {
        var f = root.querySelector('#enq');
        var rules = { 'f-name': ['e-name', function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name.'; }], 'f-mail': ['e-mail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'; }], 'f-tel': ['e-tel', function (v) { return !v.trim() || /^[+\d][\d\s()\-]{6,17}$/.test(v.trim()) ? '' : 'Phone numbers may contain digits, spaces, + and -.'; }], 'f-msg': ['e-msg', function (v) { return v.trim().length >= 10 ? '' : 'Please add a few details (at least 10 characters).'; }] };
        function check(id) { var el = f.querySelector('#' + id), r = rules[id], m = r[1](el.value); f.querySelector('#' + r[0]).textContent = m; el.setAttribute('aria-invalid', String(!!m)); el.setAttribute('aria-describedby', r[0]); return !m; }
        Object.keys(rules).forEach(function (id) { var el = f.querySelector('#' + id); el.addEventListener('blur', function () { check(id); }); el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(id); }); });
        f.addEventListener('submit', function (e) {
          e.preventDefault(); var ok = true, first = null;
          Object.keys(rules).forEach(function (id) { if (!check(id) && !first) { first = f.querySelector('#' + id); ok = false; } });
          var cb = f.querySelector('#f-ok'); f.querySelector('#e-ok').textContent = cb.checked ? '' : 'Please tick to continue.'; if (!cb.checked) { ok = false; first = first || cb; }
          if (!ok) { first.focus(); return; }
          var d = { n: f.name.value, c: f.company.value, e: f.email.value, p: f.phone.value, t: f.topic.value, m: f.message.value };
          var body = 'Name: ' + d.n + '\nCompany: ' + d.c + '\nEmail: ' + d.e + '\nPhone: ' + d.p + '\n\n' + d.m;
          f.innerHTML = '<div class="sent" role="status"><span class="seal big">' + I('check') + '</span><h2 class="h3">Thank you, ' + esc(d.n.split(' ')[0]) + '. Demo submission complete.</h2><p>This is a demonstration form: your enquiry about <b>' + esc(d.t) + '</b> was <u>not</u> sent to GMP and nothing was stored. To contact GMP, open the pre-filled email below.</p><div class="btn-row"><a class="btn btn-lime" href="mailto:enquiry@gmptech.net?subject=' + encodeURIComponent('Website enquiry: ' + d.t) + '&body=' + encodeURIComponent(body) + '"><span>Open in email app</span>' + I('arrow') + '</a><a class="btn btn-line" href="#/contact" onclick="GMP.router.reload();return false;"><span>New enquiry</span></a></div></div>';
          G.bionic.apply(f); f.querySelector('.sent').focus && f.querySelector('.sent').setAttribute('tabindex', '-1'); f.querySelector('.sent').focus();
        });
        root.querySelectorAll('.tab').forEach(function (t) { t.addEventListener('click', function () {
          root.querySelectorAll('.tab').forEach(function (x) { var on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', String(on)); });
          root.querySelectorAll('.tabp').forEach(function (p) { p.hidden = p.getAttribute('data-p') !== t.getAttribute('data-tab'); });
        }); });
      }
    };
  };
})(window.GMP);
