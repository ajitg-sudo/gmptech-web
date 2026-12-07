/* Light / dark theme */
(function (G) {
  var root = document.documentElement, key = 'gmp-theme';
  function get() { var s = null; try { s = localStorage.getItem(key); } catch (e) {} if (s) return s; return (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'; }
  function set(t, save) {
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'dark' ? '#0a0f0d' : '#f2f0e8');
    var b = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < b.length; i++) { b[i].setAttribute('aria-checked', String(t === 'dark')); }
    if (save) { try { localStorage.setItem(key, t); } catch (e) {} }
  }
  G.theme = { get: function () { return root.getAttribute('data-theme'); }, set: set, toggle: function () { set(G.theme.get() === 'dark' ? 'light' : 'dark', true); } };
  set(get(), false);
})(window.GMP);
