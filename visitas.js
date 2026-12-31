/* Contador de visitas de lagunaswim.net. Solo suma números por día: no guarda nombres, correos, IP ni ubicación, y no usa cookies.
   Datos: visitas/<aaaa-mm-dd>/{vistas, personas, p_<página>, m_<marca>}. Se ven en visitas.html (solo la cuenta del coach). */
(function () {
  var BASE = 'https://laguna-swim-chrono-default-rtdb.firebaseio.com/visitas/';
  function dia() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Monterrey', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  function clave(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function activo() { return /^(www\.)?lagunaswim\.net$/.test(location.hostname) && !navigator.webdriver && ls('ls_no_contar') !== '1'; }
  function sumar(claves) {
    if (!activo()) return;
    var b = {}; claves.forEach(function (c) { b[c] = { '.sv': { increment: 1 } }; });
    try { fetch(BASE + dia() + '.json?print=silent', { method: 'PATCH', body: JSON.stringify(b), keepalive: true }).catch(function () {}); } catch (e) {}
  }
  window.LSVisitas = {
    clave: clave,
    // Partidas de los juegos: se guardan como página (p_...) para no contarlas como toques a marcas
    suma: function (nombre) { var c = clave(nombre); if (c) sumar(['p_' + c]); },
    marca: function (nombre) { var c = clave(nombre); if (c) sumar(['m_' + c]); }
  };
  var pag = clave(location.pathname.replace(/\.html$/, '').replace(/^\/|\/$/g, '')) || 'inicio';
  if (pag === 'index') pag = 'inicio';
  var claves = ['vistas', 'p_' + pag];
  if (activo() && ls('ls_visita') !== dia()) { ls('ls_visita', dia()); claves.push('personas'); }
  sumar(claves);
})();
