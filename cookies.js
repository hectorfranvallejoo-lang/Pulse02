/* PULSE · Gestor de consentimiento de cookies
   Uso: <script src="cookies.js"></script> al final de cada página.
   Scripts no técnicos (se cargan solo con consentimiento):
   <script type="text/plain" data-cookie-category="analytics" src="..."></script>
   <script type="text/plain" data-cookie-category="marketing">código inline</script>
   Enlace para reabrir: <a href="#" data-cookie-settings>Configurar cookies</a> */
(function () {
  var KEY = 'pulse_consent', MESES = 12, VERSION = 1;

  function leer() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (!c || c.v !== VERSION || Date.now() > c.exp) return null;
      return c;
    } catch (e) { return null; }
  }
  function guardar(analytics, marketing) {
    var c = { v: VERSION, analytics: !!analytics, marketing: !!marketing,
              date: new Date().toISOString(),
              exp: Date.now() + MESES * 30 * 24 * 3600 * 1000 };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    activar(c); cerrar();
  }
  function activar(c) {
    document.querySelectorAll('script[type="text/plain"][data-cookie-category]').forEach(function (s) {
      if (s.dataset.activo || !c[s.dataset.cookieCategory]) return;
      var n = document.createElement('script');
      Array.prototype.forEach.call(s.attributes, function (a) {
        if (a.name !== 'type' && a.name !== 'data-cookie-category') n.setAttribute(a.name, a.value);
      });
      n.text = s.text; s.dataset.activo = '1'; s.parentNode.insertBefore(n, s.nextSibling);
    });
  }

  var css = '#pc-box{position:fixed;left:16px;right:16px;bottom:16px;max-width:520px;background:#141416;color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:20px;z-index:9999;font:14px/1.5 Inter,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.5)}'
    + '#pc-box h2{margin:0 0 6px;font-size:16px;text-align:left;letter-spacing:0}#pc-box p{margin:0 0 12px;max-width:none;text-align:left;color:#d4d4d8;font-size:14px}#pc-box a{color:#fff;text-decoration:underline}'
    + '#pc-box .pc-row{display:flex;gap:8px;flex-wrap:wrap}'
    + '#pc-box button{flex:1 1 120px;padding:11px 14px;font:inherit;font-weight:600;cursor:pointer;background:transparent;color:#fff;border:1px solid #fff;border-radius:999px}'
    + '#pc-box button:hover{background:#fff;color:#0b0b0c}'
    + '#pc-box label{display:flex;gap:8px;align-items:flex-start;margin:0 0 10px;color:#d4d4d8}#pc-box input{margin-top:3px;accent-color:#fff}';

  function cerrar() { var b = document.getElementById('pc-box'); if (b) b.remove(); }

  function mostrar(config) {
    cerrar();
    var prev = leer() || {};
    var b = document.createElement('div');
    b.id = 'pc-box'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-labelledby', 'pc-t');
    if (!config) {
      b.innerHTML = '<h2 id="pc-t">Cookies en PULSE</h2>'
        + '<p>Usamos cookies técnicas para que la web funcione. Con tu permiso, usaremos también cookies de analítica y publicidad. Más información en la <a href="cookies.html">política de cookies</a>.</p>'
        + '<div class="pc-row"><button id="pc-ok">Aceptar todas</button><button id="pc-no">Rechazar</button><button id="pc-cfg">Configurar</button></div>';
    } else {
      b.innerHTML = '<h2 id="pc-t">Configurar cookies</h2>'
        + '<label><input type="checkbox" checked disabled> Técnicas: necesarias para que la web funcione.</label>'
        + '<label><input type="checkbox" id="pc-an"' + (prev.analytics ? ' checked' : '') + '> Analítica: nos ayuda a medir el uso de la web.</label>'
        + '<label><input type="checkbox" id="pc-mk"' + (prev.marketing ? ' checked' : '') + '> Publicidad: medir y optimizar campañas.</label>'
        + '<div class="pc-row"><button id="pc-sv">Guardar selección</button><button id="pc-ok">Aceptar todas</button><button id="pc-no">Rechazar</button></div>';
    }
    document.body.appendChild(b);
    var q = function (id) { return document.getElementById(id); };
    q('pc-ok').onclick = function () { guardar(true, true); };
    q('pc-no').onclick = function () { guardar(false, false); };
    if (q('pc-cfg')) q('pc-cfg').onclick = function () { mostrar(true); };
    if (q('pc-sv')) q('pc-sv').onclick = function () { guardar(q('pc-an').checked, q('pc-mk').checked); };
    (q('pc-ok') || b).focus();
  }

  function init() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var c = leer(); if (c) activar(c); else mostrar(false);
    document.addEventListener('click', function (e) {
      var l = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (l) { e.preventDefault(); mostrar(true); }
    });
  }
  window.pulseCookies = { open: function () { mostrar(true); }, get: leer };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
