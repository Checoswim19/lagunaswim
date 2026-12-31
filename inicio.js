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

  // Pantallas dentro de Inicio (Resultados, Eventos, Retos): cada ícono abre la suya.
  // La dirección cambia a #resultados, #eventos o #retos para que el botón "atrás" del celular regrese.
  var VISTAS = ['inicio','resultados','eventos','retos'];
  window.lsVista = function(nombre, sinHistorial){
    if(VISTAS.indexOf(nombre) < 0) nombre = 'inicio';
    if(raiz.getAttribute('data-vista-activa') !== nombre){
      raiz.setAttribute('data-vista-activa', nombre);
      if(!sinHistorial){
        try { history.pushState({lsVista:nombre}, '', nombre === 'inicio' ? location.pathname + location.search : '#' + nombre); } catch(e){}
      }
    }
    window.scrollTo(0, 0);
  };
  window.addEventListener('popstate', function(){
    var h = (location.hash || '').slice(1);
    lsVista(VISTAS.indexOf(h) > 0 ? h : 'inicio', true);
  });
  (function(){ var h = (location.hash || '').slice(1); if(VISTAS.indexOf(h) > 0) lsVista(h, true); })();
  // Al volver a la pestaña de Inicio (logo, "← Inicio" de otras pantallas) se muestra la portada
  if(typeof window.showTab === 'function'){
    var showTabOriginal = window.showTab;
    window.showTab = function(t){
      if((t || '').replace(/^tab-/, '') === 'timer') lsVista('inicio', raiz.getAttribute('data-vista-activa') === 'inicio');
      return showTabOriginal.apply(this, arguments);
    };
  }

  // Enlaces internos (#horarios, #eventos, #aniversario...): abren la pantalla que los contiene y bajan hasta ahí
  raiz.addEventListener('click', function(ev){
    var a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if(!a) return;
    var destino = document.getElementById(a.getAttribute('href').slice(1));
    if(!destino) return;
    ev.preventDefault();
    var grupo = destino.closest('[data-vista]');
    var vista = grupo ? grupo.getAttribute('data-vista') : 'inicio';
    var cambia = raiz.getAttribute('data-vista-activa') !== vista;
    if(cambia) lsVista(vista);
    var primero = grupo ? raiz.querySelector('[data-vista="' + vista + '"]') : null;
    if(!cambia || !grupo || grupo !== primero){
      destino.scrollIntoView({behavior: (quieto || cambia) ? 'auto' : 'smooth', block:'start'});
    }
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

  // Reto del mes en Aguas Abiertas 3D. Un renglon por mes, igual que RETOS en aguas-abiertas.html
  (function(){
    var RETOS = {'2027-01': {nombre: 'Reto de Enero', nivel: 3, dist: 1500}};
    var sec = document.getElementById('reto-juego'); if(!sec) return;
    var h = new Date(Date.now() - 6 * 3600e3), a = h.getUTCFullYear(), m = h.getUTCMonth(), sig = new Date(Date.UTC(a, m + 1, 1));
    var ya = RETOS[h.toISOString().slice(0, 7)], R = ya || RETOS[sig.toISOString().slice(0, 7)]; if(!R) return;
    var dias = Math.ceil((sig - h) / 864e5), txt = document.getElementById('reto-juego-txt');
    document.getElementById('ls-t-retojuego').textContent = R.nombre + ': ' + R.dist + ' m en Aguas Abiertas 3D';
    var base = '¿Quién es el más rápido? Papás, mamás e hijos pueden entrar. ';
    var plazo = ya ? (dias <= 1 ? 'Hoy es el último día.' : 'Quedan ' + dias + ' días.') : (dias <= 1 ? 'Empieza mañana.' : 'Empieza en ' + dias + ' días: ve practicando.');
    txt.textContent = base + plazo; sec.hidden = false;
    if(!ya || !window.fetch) return;
    fetch('https://laguna-swim-chrono-default-rtdb.firebaseio.com/races_leaderboard.json?orderBy="timestamp"&startAt=' + Date.UTC(a, m, 1, 6)).then(function(r){ return r.json(); }).then(function(d){
      var g = null; Object.keys(d || {}).forEach(function(k){ var v = d[k]; if(v && v.swimStyle === 'aguas-n' + R.nivel && v.time >= 50 && v.nickname && (!g || v.time < g.time)) g = v; });
      if(!g) return; var s = Math.floor(g.time / 100 * R.dist), nom = String(g.nickname).toUpperCase().replace(/[^A-ZÁÉÍÓÚÑ0-9 _-]/g, '').slice(0, 14);
      txt.textContent = 'Va ganando ' + nom + ' con ' + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) + '. ' + plazo + ' ¿Quién le gana?';
    }).catch(function(){});
  })();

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
