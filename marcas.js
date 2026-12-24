/* Marcas patrocinadoras en los diplomas de la Ruta del Nazas.
   Para agregar una marca: sube su logo a img/ (PNG con fondo transparente) y agrega un renglón a LISTA (máximo 5).
     { nombre: 'Nombre de la marca', logo: 'img/marca.png', desde: '2027-01', hasta: '2027-12' }
   - logo es opcional: sin él se escribe el nombre. Debe estar en img/, no en otro sitio (si no, el diploma no se puede guardar).
   - Solo sale en los diplomas de los meses entre desde y hasta. Con LISTA vacía los diplomas quedan igual que siempre. */
(function () {
  var LISTA = [];
  var MAX = 5;

  function cargar(src) {
    return new Promise(function (res) {
      if (!src || /^(https?:)?\/\//i.test(src)) return res(null);
      var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src;
    });
  }
  window.LSMarcas = {
    lista: LISTA,
    // Marcas vigentes en el mes (aaaa-mm), con su logo ya cargado
    para: async function (ym) {
      var v = this.lista.filter(function (m) { return m && m.nombre && m.desde <= ym && ym <= m.hasta; }).slice(0, MAX);
      var imgs = await Promise.all(v.map(function (m) { return cargar(m.logo); }));
      return v.map(function (m, i) { return { nombre: m.nombre, img: imgs[i] }; });
    },
    // Franja centrada en cx, de "ancho" px, con el letrero en y
    dibujar: function (x, marcas, cx, y, ancho, op) {
      if (!marcas.length) return;
      var gap = 20, alto = op.alto, w = Math.min(op.maxCelda, (ancho - gap * (marcas.length - 1)) / marcas.length);
      var x0 = cx - (w * marcas.length + gap * (marcas.length - 1)) / 2, y0 = y + 18;
      x.save();
      x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.fillStyle = op.tinta; x.font = '700 ' + op.letrero + 'px "Barlow Condensed", sans-serif';
      x.fillText('CON EL APOYO DE', cx, y);
      marcas.forEach(function (m, i) {
        var cxi = x0 + i * (w + gap);
        x.beginPath(); x.roundRect ? x.roundRect(cxi, y0, w, alto, 14) : x.rect(cxi, y0, w, alto);
        x.fillStyle = '#ffffff'; x.fill(); x.lineWidth = 2; x.strokeStyle = op.borde; x.stroke();
        var iw = w - 28, ih = alto - 20;
        if (m.img && m.img.width) {
          var k = Math.min(iw / m.img.width, ih / m.img.height), dw = m.img.width * k, dh = m.img.height * k;
          x.drawImage(m.img, cxi + (w - dw) / 2, y0 + (alto - dh) / 2, dw, dh);
        } else {
          var t = 38; x.fillStyle = '#0b2236'; x.textBaseline = 'middle';
          do { x.font = '800 ' + t + 'px "Barlow Condensed", sans-serif'; t -= 2; } while (x.measureText(m.nombre).width > iw && t > 14);
          x.fillText(m.nombre, cxi + w / 2, y0 + alto / 2 + 2, iw); x.textBaseline = 'alphabetic';
        }
      });
      x.restore();
    }
  };
})();
