// Miktar ve yanındakiler seçildikçe toplamı günceller
(function () {
  var d = document, k = d.querySelector('.hesap'), m = 1, sayi = function (n) { return Math.round(n).toLocaleString('tr-TR'); };
  var ana = JSON.parse(k.dataset.ana), yanlar = [].slice.call(d.querySelectorAll('.yan button')), mik = [].slice.call(d.querySelectorAll('.secim button'));
  function yaz() {
    var t = ana.map(function (x) { return x * m; }), adlar = [];
    yanlar.forEach(function (b) { if (b.getAttribute('aria-pressed') === 'true') { JSON.parse(b.dataset.d).forEach(function (x, i) { t[i] += x; }); adlar.push(b.dataset.ad); } });
    d.getElementById('kcal').textContent = sayi(t[0]) + ' kcal';
    d.getElementById('mak').textContent = 'Protein ' + sayi(t[1]) + ' g, karbonhidrat ' + sayi(t[2]) + ' g, yağ ' + sayi(t[3]) + ' g';
  }
  mik.forEach(function (b) { b.addEventListener('click', function () { m = +b.value; mik.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); yaz(); }); });
  yanlar.forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); yaz(); }); });
})();
