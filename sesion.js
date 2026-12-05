// PULSE · Muestra en el menú si has iniciado sesión
import { supabase } from './supabase.js';

const cart = document.querySelector('.navbar .cart');

if (cart) {
  const acciones = document.createElement('div');
  acciones.className = 'nav-acciones';
  const cuenta = document.createElement('div');
  cuenta.className = 'cuenta';
  cart.replaceWith(acciones);
  acciones.append(cuenta, cart);

  const pintar = (session) => {
    cuenta.textContent = '';
    if (session) {
      const email = document.createElement('span');
      email.className = 'cuenta-email';
      email.textContent = session.user.email;
      const salir = document.createElement('a');
      salir.href = '#';
      salir.textContent = 'Salir';
      salir.addEventListener('click', async (e) => {
        e.preventDefault();
        await supabase.auth.signOut();
      });
      cuenta.append(email, salir);
    } else {
      const entrar = document.createElement('a');
      entrar.href = 'login.html';
      entrar.textContent = 'Entrar';
      cuenta.append(entrar);
    }
  };

  supabase.auth.getSession().then(({ data }) => pintar(data.session));
  supabase.auth.onAuthStateChange((_evento, session) => pintar(session));
}
