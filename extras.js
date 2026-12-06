(function () {
  // Pantalla de carga
  var l = document.getElementById('x-loader');
  function off() { if (l) { l.classList.add('off'); setTimeout(function () { l.remove(); l = null; }, 600); } }
  window.addEventListener('load', function () { setTimeout(off, 300); });
  setTimeout(off, 2500);

  // Aparición al hacer scroll
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.x-card,.x-tl li,.x-faq details,.resena,.confianza-item').forEach(function (el) {
    el.classList.add('x-rv');
    io.observe(el);
  });
})();
