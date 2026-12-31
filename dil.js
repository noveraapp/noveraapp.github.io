// Dil seçimi: önce hatırlanan, yoksa telefonun dili. Bütün sayfalar aynı anahtarı kullanır.
(function () {
  var k = 'novera-lang', d = document, h = d.documentElement, l = null;
  try { l = localStorage.getItem(k); } catch (e) {}
  if (l !== 'tr' && l !== 'en') l = /^tr/i.test(navigator.language || 'tr') ? 'tr' : 'en';
  h.lang = l;
  function set(x, kaydet) {
    h.lang = x;
    if (h.dataset[x]) d.title = h.dataset[x];
    if (kaydet) try { localStorage.setItem(k, x); } catch (e) {}
    d.querySelectorAll('.dil button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === x)); });
  }
  d.addEventListener('DOMContentLoaded', function () {
    set(l);
    d.querySelectorAll('.dil button').forEach(function (b) { b.addEventListener('click', function () { set(b.value, true); }); });
  });
})();
