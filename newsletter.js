/* PULSE · Newsletter con consentimiento (Supabase). Requiere haber ejecutado supabase-newsletter.sql */
(function () {
  var SUPABASE_URL = 'https://oevbdcfpmzueagmdaaub.supabase.co';   // Project Settings > API
  var SUPABASE_ANON_KEY = 'sb_publishable__FEfyBsEH3g309m1CNHMeQ_fY0DIbGV';   // clave pública (publishable), nunca la secreta
  var form = document.getElementById('newsletter-form');
  if (!form) return;
  var sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
  var msg = document.getElementById('nl-msg');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var email = document.getElementById('nl-email').value.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = 'Escribe un email válido.'; return; }
    if (!document.getElementById('nl-consent').checked) { msg.textContent = 'Marca la casilla para poder apuntarte.'; return; }
    if (!sb) { msg.textContent = 'No hemos podido conectar. Inténtalo de nuevo más tarde.'; return; }
    var r = await sb.from('newsletter_subscribers').insert({
      email: email, consent: true, source: 'web-home',
      consent_text: document.getElementById('nl-consent-text').textContent.trim()
    });
    if (r.error && r.error.code === '23505') msg.textContent = 'Ese email ya está apuntado.';
    else if (r.error) msg.textContent = 'No hemos podido guardarlo. Inténtalo de nuevo.';
    else { msg.textContent = 'Listo. Te escribiremos pronto.'; form.reset(); }
  });
})();
