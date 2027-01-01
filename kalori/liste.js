// Yemek listesinde arama (büyük/küçük harf ve Türkçe harf farkı gözetmez)
(function () {
  var d = document, kutu = d.getElementById('ara'), yok = d.getElementById('yok'), grup = [].slice.call(d.querySelectorAll('.grup'));
  function sade(s) { return s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/â/g, 'a').trim(); }
  kutu.addEventListener('input', function () {
    var q = sade(kutu.value), var_ = 0;
    grup.forEach(function (g) {
      var acik = 0;
      [].forEach.call(g.querySelectorAll('a'), function (a) { var u = sade(a.dataset.ad).indexOf(q) > -1; a.hidden = !u; if (u) acik++; });
      g.hidden = !acik; var_ += acik;
    });
    yok.hidden = var_ > 0;
  });
})();
