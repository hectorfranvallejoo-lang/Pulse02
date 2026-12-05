import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.0/+esm';

const SUPABASE_URL = 'https://uyhuazrbxzfuzqpgrfci.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_QHqva0xMdo-MFrWjfnsMZg_P2JeVx6u';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.querySelector('.newsletter-form');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const input = form.querySelector('input[type="email"]');
    const boton = form.querySelector('button');
    const email = input.value.trim().toLowerCase();

    boton.disabled = true;

    const { error } = await supabase.from('newsletter').insert({ email });

    boton.disabled = false;

    if (!error) {
      form.reset();
      aviso('¡Listo! Ya formas parte de PULSE');
    } else if (error.code === '23505') {
      aviso('Este correo ya está apuntado');
    } else {
      console.error(error);
      aviso('No se ha podido guardar. Inténtalo de nuevo');
    }
  });
}