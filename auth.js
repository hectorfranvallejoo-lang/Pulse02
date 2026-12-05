// PULSE · Registro e inicio de sesión (usa el cliente de supabase.js)
import { supabase } from './supabase.js';

const form = document.querySelector('.auth-form');
const err = document.getElementById('auth-error');
const ok = document.getElementById('auth-ok');

const textos = {
  'Invalid login credentials': 'Correo o contraseña incorrectos.',
  'User already registered': 'Ya existe una cuenta con ese correo.',
  'Email not confirmed': 'Confirma tu correo antes de entrar (revisa tu bandeja).'
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  err.hidden = true; ok.hidden = true;

  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  const btn = form.querySelector('button');
  const registro = form.dataset.modo === 'registro';

  if (password.length < 8) {
    err.textContent = 'La contraseña debe tener al menos 8 caracteres.';
    err.hidden = false;
    return;
  }

  btn.disabled = true;
  const { data, error } = registro
    ? await supabase.auth.signUp({ email, password })
    : await supabase.auth.signInWithPassword({ email, password });
  btn.disabled = false;

  if (error || (registro && data.user && data.user.identities?.length === 0)) {
    err.textContent = (error && (textos[error.message] || error.message)) ||
      (registro && !error ? textos['User already registered'] : 'No se ha podido completar. Inténtalo de nuevo.');
    err.hidden = false;
    return;
  }

  if (registro) {
    form.reset();
    ok.textContent = 'Cuenta creada. Revisa tu correo para confirmarla.';
    ok.hidden = false;
  } else {
    location.href = 'index.html';
  }
});
