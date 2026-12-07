// Laguna Swim · animaciones de la pantalla de Inicio. Sin dependencias.
(function(){
  var raiz = document.querySelector('.ls-inicio');
  if(!raiz) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Numeros que cuentan hacia arriba (30+, 60+, 4)
  function contar(el){
    var meta = +el.getAttribute('data-cuenta'), suf = el.getAttribute('data-suf') || '';
    if(quieto){ el.textContent = meta + suf; return; }
    var t0 = null, dur = 1400;
    function paso(t){
      if(!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(meta * e) + (k === 1 ? suf : '');
      if(k < 1) requestAnimationFrame(paso);
    }
    el.textContent = '0';
    requestAnimationFrame(paso);
  }

  // Revelado escalonado: cada seccion y las piezas dentro de ella
  raiz.classList.add('ls-js');
  var piezas = [];
  [].forEach.call(raiz.querySelectorAll('.ls-c'), function(sec){
    sec.classList.add('ls-rev'); piezas.push(sec);
    [].forEach.call(sec.querySelectorAll('.ls-sede, .ls-cifras > div, .ls-lista > li, .ls-evento, .ls-foto-marco, .ls-par figure, .ls-res'), function(el, i){
      el.classList.add('ls-rev'); el.style.setProperty('--i', (i % 6) + 1); piezas.push(el);
    });
  });
  var cuentas = [].slice.call(raiz.querySelectorAll('[data-cuenta]'));

  if('IntersectionObserver' in window && !quieto){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        e.target.classList.add('ls-ya');
        if(e.target.hasAttribute('data-cuenta')) contar(e.target);
        io.unobserve(e.target);
      });
    }, {rootMargin:'0px 0px -10% 0px', threshold:.08});
    piezas.forEach(function(el){ io.observe(el); });
    cuentas.forEach(function(el){ io.observe(el); });
  } else {
    piezas.forEach(function(el){ el.classList.add('ls-ya'); });
  }

  // Accesos y enlaces internos (#horarios, #coach...): desplazamiento suave sin cambiar la dirección
  raiz.addEventListener('click', function(ev){
    var a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if(!a) return;
    var destino = document.getElementById(a.getAttribute('href').slice(1));
    if(!destino) return;
    ev.preventDefault();
    destino.scrollIntoView({behavior: quieto ? 'auto' : 'smooth', block:'start'});
  });

  // Las cifras de la semana laten cuando llegan datos nuevos de Firebase
  if('MutationObserver' in window){
    ['home-stat-sesiones','home-stat-personas','home-stat-metros'].forEach(function(id){
      var el = document.getElementById(id);
      if(!el) return;
      new MutationObserver(function(){
        el.classList.remove('ls-late'); void el.offsetWidth; el.classList.add('ls-late');
      }).observe(el, {childList:true, characterData:true, subtree:true});
    });
  }

  // Boton fijo "Inscríbete ahora": aparece al salir de la portada
  var flota = document.getElementById('ls-flota'), hero = raiz.querySelector('.ls-hero');
  if(flota && hero && 'IntersectionObserver' in window){
    new IntersectionObserver(function(es){
      var visible = !es[0].isIntersecting && es[0].boundingClientRect.top < 0;
      flota.classList.toggle('on', visible);
      flota.setAttribute('aria-hidden', visible ? 'false' : 'true');
      flota.tabIndex = visible ? 0 : -1;
    }, {threshold:0}).observe(hero);
  }

  // Barra de patrocinadores: se esconde al bajar por Inicio y vuelve al subir o al llegar arriba/abajo
  var ultimoY = window.scrollY || 0, tabInicio = document.getElementById('tab-timer'), pendBarra = false;
  window.addEventListener('scroll', function(){
    if(pendBarra) return; pendBarra = true;
    requestAnimationFrame(function(){
      pendBarra = false;
      var y = window.scrollY || 0, enInicio = tabInicio && tabInicio.classList.contains('active');
      var alFinal = y + window.innerHeight >= document.documentElement.scrollHeight - 40;
      var ocultar = enInicio && y > 160 && y > ultimoY + 4 && !alFinal;
      if(ocultar) document.body.classList.add('ls-barras-ocultas');
      else if(!enInicio || y < ultimoY - 4 || y <= 160 || alFinal) document.body.classList.remove('ls-barras-ocultas');
      ultimoY = y;
    });
  }, {passive:true});

})();
