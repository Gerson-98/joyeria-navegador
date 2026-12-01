/**
 * apartados.js — Piezas apartadas con abonos (pages/apartados.html).
 *
 * Un apartado reserva una pieza para un cliente que la paga en abonos.
 * Los abonos en efectivo entran a la caja abierta como "ingreso" (así el
 * cuadre del turno los incluye); con tarjeta o depósito solo quedan
 * anotados en el apartado. Al completar el pago, la pieza se entrega.
 */

document.addEventListener('DOMContentLoaded', async () => {
  const sesion = Auth.requerirSesion('../index.html');
  if (!sesion) return;

  document.getElementById('nombre-usuario-activo').textContent = sesion.nombre;
  Auth.aplicarPermisosNav(sesion);

  await CatalogoInicial.asegurar();

  const listaEl = document.getElementById('apartados-lista');
  const vacioEl = document.getElementById('apartados-vacio');
  const DIA = 24 * 3600 * 1000;

  let productos = [];
  let apartados = [];
  let filtro = 'activo';
  let urlsActivas = [];

  const formatearMoneda = (m) =>
    'Q ' + (m || 0).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const redondear2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const abonado = (a) => redondear2((a.abonos || []).reduce((s, b) => s + (b.monto || 0), 0));
  const saldo = (a) => Math.max(0, redondear2(a.precio - abonado(a)));
  const fecha = (t) => new Date(t).toLocaleDateString('es-GT', { day: 'numeric', month: 'short', year: 'numeric' });
  const etiquetaMetodo = (m) => ({ efectivo: 'Efectivo', tarjeta: 'Tarjeta', deposito: 'Depósito' }[m] || m);

  function escaparHtml(t) {
    const d = document.createElement('div');
    d.textContent = t == null ? '' : String(t);
    return d.innerHTML;
  }

  function urlFoto(productoId) {
    const p = productos.find((x) => x.id === productoId);
    if (!p || !p.imagenBlob) return '../icons/logo.svg';
    const url = URL.createObjectURL(p.imagenBlob);
    urlsActivas.push(url);
    return url;
  }

  async function cajaAbierta() {
    const cajas = await DB.obtenerTodos(DB.STORES.CAJAS);
    const abiertas = cajas.filter((c) => !c.cerrada).sort((a, b) => b.fechaApertura - a.fechaApertura);
    return abiertas[0] || null;
  }

  // El efectivo de un abono entra a la caja del turno como ingreso.
  async function registrarEnCaja(apartado, monto, metodo) {
    if (metodo !== 'efectivo') return;
    const caja = await cajaAbierta();
    if (!caja) throw new Error('La caja está cerrada. Ábrela en la pestaña Caja para recibir efectivo, o registra el abono con tarjeta o depósito.');
    await DB.agregar(DB.STORES.GASTOS, {
      fecha: Date.now(),
      usuarioId: sesion.id,
      cajaId: caja.id,
      descripcion: `Abono apartado A-${String(apartado.numero).padStart(3, '0')} · ${apartado.nombreProducto} · ${apartado.clienteNombre}`,
      monto,
      tipo: 'ingreso',
    });
  }

  async function cargar() {
    productos = (await DB.obtenerTodos(DB.STORES.PRODUCTOS)).filter((p) => p.activo !== false);
    apartados = await DB.obtenerTodos(DB.STORES.APARTADOS);
    apartados.sort((a, b) => b.fecha - a.fecha);
    renderizar();
  }

  function renderizar() {
    urlsActivas.forEach((u) => URL.revokeObjectURL(u));
    urlsActivas = [];

    const activos = apartados.filter((a) => a.estado === 'activo');
    document.getElementById('resumen-activos').textContent = activos.length;
    document.getElementById('resumen-saldo').textContent = formatearMoneda(activos.reduce((s, a) => s + saldo(a), 0));
    const inicioMes = new Date();
    inicioMes.setDate(1);
    inicioMes.setHours(0, 0, 0, 0);
    const delMes = apartados.flatMap((a) => a.abonos || []).filter((b) => b.fecha >= inicioMes.getTime());
    document.getElementById('resumen-mes').textContent = formatearMoneda(delMes.reduce((s, b) => s + b.monto, 0));

    const visibles = filtro === 'todos' ? apartados : apartados.filter((a) => a.estado === filtro);
    listaEl.innerHTML = '';
    vacioEl.classList.toggle('oculto', visibles.length > 0);

    visibles.forEach((a) => {
      const pagado = abonado(a);
      const pct = Math.min(100, Math.round((pagado / a.precio) * 100));
      const vencido = a.estado === 'activo' && a.fechaLimite && a.fechaLimite < Date.now();
      const tarjeta = document.createElement('button');
      tarjeta.type = 'button';
      tarjeta.className = 'apartado' + (a.estado !== 'activo' ? ' apartado--entregado' : '');
      tarjeta.innerHTML = `
        <img class="apartado__foto" src="${urlFoto(a.productoId)}" alt="" />
        <span class="apartado__info">
          <span class="apartado__numero">A-${String(a.numero).padStart(3, '0')} · ${
            a.estado === 'activo'
              ? (vencido ? '<span class="etiqueta-estado etiqueta-estado--cancelado">Plazo vencido</span>' : `vence ${fecha(a.fechaLimite)}`)
              : `<span class="etiqueta-estado etiqueta-estado--${a.estado}">${a.estado === 'entregado' ? 'Entregado' : 'Cancelado'}</span>`
          }</span>
          <span class="apartado__pieza">${escaparHtml(a.nombreProducto)}</span>
          <span class="apartado__cliente">${escaparHtml(a.clienteNombre)}${a.clienteTelefono ? ' · ' + escaparHtml(a.clienteTelefono) : ''}</span>
          <span class="apartado__barra"><span style="width:${pct}%"></span></span>
          <span class="apartado__montos"><span>Abonado <strong>${formatearMoneda(pagado)}</strong></span><span>Saldo <strong>${formatearMoneda(saldo(a))}</strong></span></span>
        </span>`;
      tarjeta.addEventListener('click', () => abrirDetalle(a.id));
      listaEl.appendChild(tarjeta);
    });
  }

  document.querySelectorAll('#apartados-filtros .pestana-periodo').forEach((b) => {
    b.addEventListener('click', () => {
      filtro = b.dataset.filtro;
      document.querySelectorAll('#apartados-filtros .pestana-periodo').forEach((x) => x.classList.toggle('activo', x === b));
      renderizar();
    });
  });

  function enlazarMetodos(contenedorId) {
    const chips = Array.from(document.querySelectorAll(`#${contenedorId} .chip-pago`));
    chips.forEach((c) => c.addEventListener('click', () => chips.forEach((x) => x.classList.toggle('activo', x === c))));
    return () => (chips.find((c) => c.classList.contains('activo')) || chips[0]).dataset.metodo;
  }
  const metodoNuevo = enlazarMetodos('nuevo-metodos');
  const metodoAbono = enlazarMetodos('abono-metodos');

  function mostrarError(id, msg) {
    const el = document.getElementById(id);
    el.textContent = msg;
    el.classList.toggle('visible', !!msg);
  }

  // ---------- Nuevo apartado ----------
  const fondoNuevo = document.getElementById('fondo-nuevo');
  const selectorEl = document.getElementById('selector-pieza');
  const buscarPiezaEl = document.getElementById('buscar-pieza');
  const engancheEl = document.getElementById('nuevo-enganche');
  let piezaElegida = null;

  function normalizar(t) {
    return (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function renderizarSelector() {
    const q = normalizar(buscarPiezaEl.value.trim());
    const ocupadas = new Set(apartados.filter((a) => a.estado === 'activo').map((a) => a.productoId));
    const lista = productos.filter((p) => !q || normalizar([p.nombre, p.codigo, p.material].join(' ')).includes(q));
    selectorEl.innerHTML = '';
    lista.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = piezaElegida && piezaElegida.id === p.id ? 'activo' : '';
      b.innerHTML = `<img src="${urlFoto(p.id)}" alt="" /><span>${escaparHtml(p.nombre)}</span><strong style="color:var(--oro-claro);font-weight:500">${formatearMoneda(p.precio)}</strong>${ocupadas.has(p.id) ? '<small style="color:var(--marfil-suave)">Ya apartada</small>' : ''}`;
      b.addEventListener('click', () => elegirPieza(p));
      selectorEl.appendChild(b);
    });
  }

  function elegirPieza(p) {
    piezaElegida = p;
    const sugerido = Math.ceil((p.precio * 0.2) / 50) * 50;
    document.getElementById('nuevo-sugerido').textContent = `Sugerido: 20 % = ${formatearMoneda(sugerido)}`;
    if (!engancheEl.value) engancheEl.value = sugerido;
    selectorEl.querySelectorAll('button').forEach((b, i) => b.classList.toggle('activo', b.querySelector('span').textContent === p.nombre));
  }

  function abrirNuevo(productoId) {
    piezaElegida = null;
    buscarPiezaEl.value = '';
    engancheEl.value = '';
    document.getElementById('nuevo-cliente').value = '';
    document.getElementById('nuevo-telefono').value = '';
    document.getElementById('nuevo-sugerido').textContent = '';
    mostrarError('error-nuevo', '');
    renderizarSelector();
    const p = productoId && productos.find((x) => x.id === productoId);
    if (p) {
      buscarPiezaEl.value = p.nombre;
      renderizarSelector();
      elegirPieza(p);
    }
    fondoNuevo.classList.remove('oculto');
  }
  const cerrarNuevo = () => fondoNuevo.classList.add('oculto');

  buscarPiezaEl.addEventListener('input', renderizarSelector);
  document.getElementById('boton-nuevo-apartado').addEventListener('click', () => abrirNuevo());
  document.getElementById('cerrar-nuevo').addEventListener('click', cerrarNuevo);
  document.getElementById('cancelar-nuevo').addEventListener('click', cerrarNuevo);
  fondoNuevo.addEventListener('click', (e) => { if (e.target === fondoNuevo) cerrarNuevo(); });

  document.getElementById('guardar-nuevo').addEventListener('click', async (e) => {
    const boton = e.currentTarget;
    mostrarError('error-nuevo', '');
    const cliente = document.getElementById('nuevo-cliente').value.trim();
    const telefono = document.getElementById('nuevo-telefono').value.trim();
    const enganche = parseFloat(engancheEl.value);
    if (!piezaElegida) return mostrarError('error-nuevo', 'Elige la pieza que se va a apartar.');
    if (apartados.some((a) => a.estado === 'activo' && a.productoId === piezaElegida.id)) {
      return mostrarError('error-nuevo', 'Esa pieza ya tiene un apartado activo.');
    }
    if (!cliente) return mostrarError('error-nuevo', 'Escribe el nombre del cliente.');
    if (isNaN(enganche) || enganche <= 0) return mostrarError('error-nuevo', 'Escribe el monto del primer abono.');
    if (enganche > piezaElegida.precio) return mostrarError('error-nuevo', 'El abono no puede ser mayor que el precio de la pieza.');

    boton.disabled = true;
    try {
      const numero = apartados.reduce((m, a) => Math.max(m, a.numero || 0), 0) + 1;
      const ahora = Date.now();
      const metodo = metodoNuevo();
      const nuevo = {
        numero,
        productoId: piezaElegida.id,
        nombreProducto: piezaElegida.nombre,
        precio: piezaElegida.precio,
        costo: piezaElegida.costo || 0,
        clienteNombre: cliente,
        clienteTelefono: telefono,
        fecha: ahora,
        fechaLimite: ahora + Number(document.getElementById('nuevo-plazo').value) * DIA,
        abonos: [{ fecha: ahora, monto: redondear2(enganche), metodo, usuarioId: sesion.id }],
        estado: 'activo',
      };
      await registrarEnCaja(nuevo, redondear2(enganche), metodo);
      nuevo.id = await DB.agregar(DB.STORES.APARTADOS, nuevo);
      cerrarNuevo();
      filtro = 'activo';
      document.querySelectorAll('#apartados-filtros .pestana-periodo').forEach((x) => x.classList.toggle('activo', x.dataset.filtro === 'activo'));
      await cargar();
      abrirDetalle(nuevo.id);
    } catch (err) {
      mostrarError('error-nuevo', err.message || 'No se pudo guardar el apartado.');
    } finally {
      boton.disabled = false;
    }
  });

  // ---------- Detalle y abonos ----------
  const fondoDetalle = document.getElementById('fondo-detalle');
  const abonoMontoEl = document.getElementById('abono-monto');
  let detalleId = null;

  function abrirDetalle(id) {
    const a = apartados.find((x) => x.id === id);
    if (!a) return;
    detalleId = id;
    const pagado = abonado(a);
    const pendiente = saldo(a);
    document.getElementById('detalle-foto').src = urlFoto(a.productoId);
    document.getElementById('detalle-numero').textContent = `Apartado A-${String(a.numero).padStart(3, '0')} · ${fecha(a.fecha)}`;
    document.getElementById('detalle-pieza').textContent = a.nombreProducto;
    document.getElementById('detalle-cliente').textContent = a.clienteNombre + (a.clienteTelefono ? ` · ${a.clienteTelefono}` : '');
    document.getElementById('detalle-barra').style.width = `${Math.min(100, Math.round((pagado / a.precio) * 100))}%`;
    document.getElementById('detalle-precio').textContent = formatearMoneda(a.precio);
    document.getElementById('detalle-abonado').textContent = formatearMoneda(pagado);
    document.getElementById('detalle-saldo').textContent = formatearMoneda(pendiente);
    document.getElementById('detalle-limite').textContent = a.estado === 'activo'
      ? `Fecha límite para liquidar: ${fecha(a.fechaLimite)}`
      : a.estado === 'entregado' ? `Entregado el ${fecha(a.fechaEntrega || a.fecha)}` : 'Apartado cancelado';
    document.getElementById('detalle-abonos').innerHTML = (a.abonos || [])
      .map((b) => `<li><span>${fecha(b.fecha)} · ${etiquetaMetodo(b.metodo)}</span><span>${formatearMoneda(b.monto)}</span></li>`)
      .join('');

    const activo = a.estado === 'activo';
    document.getElementById('detalle-zona-abono').classList.toggle('oculto', !activo || pendiente <= 0);
    document.getElementById('detalle-acciones').classList.toggle('oculto', !activo);
    const botonAbono = document.getElementById('registrar-abono');
    botonAbono.textContent = pendiente <= 0 ? 'Entregar pieza' : 'Registrar abono';
    abonoMontoEl.value = '';
    const rapidos = document.getElementById('abono-rapidos');
    const opciones = [...new Set([500, 1000, pendiente].filter((m) => m > 0 && m <= pendiente))];
    rapidos.innerHTML = opciones
      .map((m) => `<button type="button" class="chip-billete" data-monto="${m}">${m === pendiente ? 'Liquidar ' : ''}${formatearMoneda(m)}</button>`)
      .join('');
    rapidos.querySelectorAll('.chip-billete').forEach((b) => b.addEventListener('click', () => { abonoMontoEl.value = b.dataset.monto; }));
    mostrarError('error-detalle', '');
    fondoDetalle.classList.remove('oculto');
  }
  const cerrarDetalle = () => { fondoDetalle.classList.add('oculto'); detalleId = null; };
  document.getElementById('cerrar-detalle').addEventListener('click', cerrarDetalle);
  fondoDetalle.addEventListener('click', (e) => { if (e.target === fondoDetalle) cerrarDetalle(); });

  document.getElementById('registrar-abono').addEventListener('click', async (e) => {
    const boton = e.currentTarget;
    const a = apartados.find((x) => x.id === detalleId);
    if (!a) return;
    mostrarError('error-detalle', '');
    const pendiente = saldo(a);

    boton.disabled = true;
    try {
      if (pendiente <= 0) {
        a.estado = 'entregado';
        a.fechaEntrega = Date.now();
        await DB.actualizar(DB.STORES.APARTADOS, a);
        await cargar();
        abrirDetalle(a.id);
        return;
      }
      const monto = redondear2(parseFloat(abonoMontoEl.value));
      if (isNaN(monto) || monto <= 0) throw new Error('Escribe el monto del abono.');
      if (monto > pendiente + 0.005) throw new Error(`El abono es mayor que el saldo (${formatearMoneda(pendiente)}).`);
      const metodo = metodoAbono();
      await registrarEnCaja(a, monto, metodo);
      a.abonos = [...(a.abonos || []), { fecha: Date.now(), monto, metodo, usuarioId: sesion.id }];
      await DB.actualizar(DB.STORES.APARTADOS, a);
      await cargar();
      abrirDetalle(a.id);
    } catch (err) {
      mostrarError('error-detalle', err.message || 'No se pudo registrar el abono.');
    } finally {
      boton.disabled = false;
    }
  });

  document.getElementById('cancelar-apartado').addEventListener('click', async () => {
    const a = apartados.find((x) => x.id === detalleId);
    if (!a) return;
    if (!window.confirm(`¿Cancelar el apartado de "${a.nombreProducto}"? La pieza vuelve a quedar libre. Los abonos ya recibidos siguen registrados.`)) return;
    a.estado = 'cancelado';
    await DB.actualizar(DB.STORES.APARTADOS, a);
    await cargar();
    cerrarDetalle();
  });

  await cargar();

  // Desde la ficha de la vitrina: apartados.html?pieza=<id>
  const piezaParam = Number(new URLSearchParams(location.search).get('pieza'));
  if (piezaParam) {
    const yaActivo = apartados.find((a) => a.estado === 'activo' && a.productoId === piezaParam);
    if (yaActivo) abrirDetalle(yaActivo.id);
    else abrirNuevo(piezaParam);
    history.replaceState(null, '', 'apartados.html');
  }
});
