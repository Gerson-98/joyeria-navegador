/**
 * app.js — Portada (index.html).
 * La demostración abre directo, sin usuario ni contraseña: se asegura la
 * cuenta principal, se deja su sesión activa, se carga el catálogo de
 * ejemplo y se entra a la vitrina. El cambio de perfil queda en el
 * encabezado de cada pantalla.
 */

document.addEventListener('DOMContentLoaded', async () => {
  const estadoEl = document.getElementById('estado-portada');
  try {
    await Auth.asegurarSesionDemo();
    await CatalogoInicial.asegurar();
    window.location.replace('pages/venta.html');
  } catch (err) {
    console.error(err);
    estadoEl.textContent = 'No se pudo preparar la app en este navegador.';
    document.getElementById('entrar-portada').classList.remove('oculto');
  }
});
