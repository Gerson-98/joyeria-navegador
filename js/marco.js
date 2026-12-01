/**
 * marco.js — Encabezado común: pestaña activa y cambio de perfil.
 * Se carga después de auth.js y antes del script de cada pantalla.
 *
 * El botón #boton-salir de cada pantalla ya no cierra sesión (la demostración
 * abre sin usuario ni contraseña): abre la lista de perfiles para cambiar
 * de quién queda como responsable de ventas y caja.
 */
(function () {
  const pagina = document.body.dataset.pagina;
  if (pagina) {
    const tab = document.querySelector(`.lujo-tabs a[data-tab="${pagina}"]`);
    if (tab) {
      tab.classList.add('activo');
      tab.setAttribute('aria-current', 'page');
    }
  }

  const sesion = Auth.obtenerSesion();
  const iniciales = (nombre) => (nombre || '?')
    .split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  const avatar = document.getElementById('perfil-iniciales');
  if (avatar && sesion) avatar.textContent = iniciales(sesion.nombre);
  function escapar(t) {
    const d = document.createElement('div');
    d.textContent = t == null ? '' : String(t);
    return d.innerHTML;
  }

  async function abrirPerfiles() {
    const usuarios = (await DB.obtenerTodos(DB.STORES.USUARIOS)).filter((u) => u.activo !== false);
    const actual = Auth.obtenerSesion();
    const etiquetaRol = (r) => (r === 'administrador' || r === 'dueña' ? 'Acceso completo' : r === 'vendedor' ? 'Vendedor' : 'Cajero');

    const fondo = document.createElement('div');
    fondo.className = 'fondo-modal perfil-fondo';
    fondo.innerHTML = `
      <div class="tarjeta-modal perfil-tarjeta" role="dialog" aria-modal="true" aria-labelledby="perfil-titulo">
        <button type="button" class="boton-cerrar-modal-x" aria-label="Cerrar">✕</button>
        <p class="perfil-sobre">Responsable del turno</p>
        <h3 id="perfil-titulo">Cambiar perfil</h3>
        <div class="perfil-lista">
          ${usuarios.map((u) => `
            <button type="button" class="perfil-opcion${actual && actual.id === u.id ? ' activo' : ''}" data-id="${u.id}">
              <span class="perfil-opcion__avatar">${escapar(iniciales(u.nombre))}</span>
              <span class="perfil-opcion__texto">
                <strong>${escapar(u.nombre)}</strong>
                <small>${etiquetaRol(u.rol)}</small>
              </span>
              ${actual && actual.id === u.id ? '<span class="perfil-opcion__marca">Activo</span>' : ''}
            </button>`).join('')}
        </div>
        <p class="perfil-nota">Las ventas, cajas y abonos quedan a nombre del perfil activo. Los perfiles se administran en Usuarios.</p>
      </div>`;
    const cerrar = () => fondo.remove();
    fondo.addEventListener('click', (e) => { if (e.target === fondo) cerrar(); });
    fondo.querySelector('.boton-cerrar-modal-x').addEventListener('click', cerrar);
    fondo.querySelectorAll('.perfil-opcion').forEach((b) => {
      b.addEventListener('click', () => {
        const u = usuarios.find((x) => x.id === Number(b.dataset.id));
        if (!u) return;
        Auth.iniciarComo(u);
        // Un cajero no puede quedarse en una pantalla de administrador.
        const soloAdmin = ['reportes', 'respaldo', 'usuarios'].includes(pagina);
        if (soloAdmin && !Auth.esAdministrador(Auth.obtenerSesion())) {
          window.location.href = 'venta.html';
        } else {
          window.location.reload();
        }
      });
    });
    document.body.appendChild(fondo);
  }

  const botonPerfil = document.getElementById('boton-salir');
  if (botonPerfil) {
    // Se registra en fase de captura para que corra antes que el manejador
    // antiguo de cada pantalla (que cerraba sesión) y lo detenga.
    botonPerfil.addEventListener('click', (e) => {
      e.stopImmediatePropagation();
      e.preventDefault();
      abrirPerfiles();
    }, true);
  }
})();
