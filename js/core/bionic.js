/* Bionic Reading – bolds the leading letters of each word.
   The visual layer is aria-hidden; an identical sr-only copy keeps the original text for screen readers,
   search and copy/paste. A header toggle (default ON) lets readers switch the emphasis off. */
(function (G) {
  var BLOCK = 'p,h1,h2,h3,h4,h5,h6,li,blockquote,figcaption,dd,dt,summary,.bn,.lead,td';
  var SKIP = '.mfg-nums b,.ip-facts b,.erow-d,.stat-grid,.tl-y,script,style,textarea,input,select,button,svg,option,iframe,.no-bionic,[data-nobionic],.sr-only,.bionic,.btn,.eyebrow,.mono,time,code';

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fix(len) { return len <= 1 ? 1 : len <= 3 ? 1 : len <= 5 ? 2 : len <= 8 ? 3 : Math.ceil(len * 0.4); }

  function convert(text, startIdx) {
    var i = startIdx || 0, out = '';
    var parts = text.split(/(\s+)/);
    for (var p = 0; p < parts.length; p++) {
      var tok = parts[p];
      if (!tok) continue;
      if (/^\s+$/.test(tok)) { out += tok; continue; }
      var m = tok.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}][\s\S]*)$/u);
      if (!m) { out += esc(tok); continue; }
      var word = m[2], letters = word.replace(/[^\p{L}\p{N}]/gu, '').length;
      var n = fix(letters), cut = 0, seen = 0;
      while (cut < word.length && seen < n) { if (/[\p{L}\p{N}]/u.test(word.charAt(cut))) seen++; cut++; }
      out += '<span class="bw" style="--i:' + (i++) + '">' + esc(m[1]) + '<strong>' + esc(word.slice(0, cut)) + '</strong>' + esc(word.slice(cut)) + '</span>';
    }
    return { html: out, count: i };
  }

  function apply(root) {
    root = root || document.body;
    var blocks = root.querySelectorAll(BLOCK);
    for (var b = 0; b < blocks.length; b++) {
      var el = blocks[b];
      if (el.closest('[data-nobionic],.no-bionic,svg,button,.btn,.eyebrow,.mono,.bionic,.sr-only,.mfg-nums b,.ip-facts b,.erow-d,.stat-grid,.tl-y')) continue;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var nodes = [], n;
      while ((n = walker.nextNode())) {
        var par = n.parentNode;
        if (!/[\p{L}\p{N}]/u.test(n.nodeValue)) continue;
        if (par.closest(SKIP)) continue;
        nodes.push(n);
      }
      var idx = 0;
      for (var k = 0; k < nodes.length; k++) {
        var node = nodes[k], txt = node.nodeValue;
        var res = convert(txt, idx); idx = res.count;
        var wrap = document.createElement('span');
        wrap.className = 'bx';
        wrap.innerHTML = '<span class="bionic" aria-hidden="true">' + res.html + '</span><span class="sr-only">' + esc(txt) + '</span>';
        node.parentNode.replaceChild(wrap, node);
      }
    }
  }

  var on = true;
  try { on = localStorage.getItem('gmp-bionic') !== 'off'; } catch (e) {}
  function setOn(v) {
    on = v; document.documentElement.classList.toggle('bionic-off', !v);
    try { localStorage.setItem('gmp-bionic', v ? 'on' : 'off'); } catch (e) {}
    var btns = document.querySelectorAll('[data-bionic-toggle]');
    for (var i = 0; i < btns.length; i++) { btns[i].setAttribute('aria-pressed', String(v)); }
  }
  G.bionic = { apply: apply, convert: convert, set: setOn, get: function () { return on; } };
  document.documentElement.classList.toggle('bionic-off', !on);
})(window.GMP);
