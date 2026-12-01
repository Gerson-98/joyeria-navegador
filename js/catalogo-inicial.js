/**
 * catalogo-inicial.js — Demostración de joyería.
 * Carga un catálogo de 30 piezas con foto real y ficha técnica, 14 días de
 * ventas de ejemplo, la caja de hoy abierta y algunos apartados con abonos.
 *
 * VERSION_DEMO: al subir este número, los datos de demostración anteriores
 * se reemplazan una sola vez por los nuevos (productos, ventas, cajas,
 * movimientos y apartados). Usuarios, clientes, bancos y ajustes se conservan.
 */

const VERSION_DEMO = 3;

// pop = qué tan seguido sale en las ventas de ejemplo.
const CATALOGO_INICIAL = [
  // Anillos
  { codigo: 'AN-101', nombre: 'Solitario Aurora', categoria: 'Anillos', precio: 8900, costo: 6100, foto: 'solitario-oro-amarillo', material: 'Oro amarillo', quilates: '18k', pesoGramos: 3.2, piedra: 'Diamante talla esmeralda 0.50 ct', descripcion: 'Anillo de compromiso con montura de cuatro garras y pavé en los hombros.', pop: 4 },
  { codigo: 'AN-102', nombre: 'Solitario seis garras', categoria: 'Anillos', precio: 12500, costo: 8600, foto: 'solitario-seis-garras', material: 'Oro blanco', quilates: '18k', pesoGramos: 3.0, piedra: 'Diamante brillante 0.75 ct', descripcion: 'El clásico de compromiso: seis garras que levantan la piedra para que capte toda la luz.', pop: 3 },
  { codigo: 'AN-103', nombre: 'Anillo halo vintage', categoria: 'Anillos', precio: 9800, costo: 6700, foto: 'anillo-halo-plata', material: 'Oro blanco y oro rosa', quilates: '14k', pesoGramos: 4.1, piedra: 'Diamante central 0.40 ct con halo', descripcion: 'Brazo partido con pavé y halo de diamantes alrededor de la piedra central.', pop: 2 },
  { codigo: 'AN-104', nombre: 'Anillo gota de diamantes', categoria: 'Anillos', precio: 7400, costo: 5000, foto: 'anillo-pera-diamantes', material: 'Oro blanco', quilates: '14k', pesoGramos: 2.8, piedra: 'Diamantes talla pera y brillante', descripcion: 'Silueta de gota con doble halo y brazo con detalle festoneado.', pop: 2 },
  { codigo: 'AN-105', nombre: 'Anillo zafiro rosa', categoria: 'Anillos', precio: 6900, costo: 4600, foto: 'anillo-zafiro-rosa', material: 'Oro rosa', quilates: '14k', pesoGramos: 3.4, piedra: 'Zafiro rosa 1.2 ct y diamantes', descripcion: 'Zafiro rosa talla cojín rodeado de un halo de diamantes.', pop: 2 },
  { codigo: 'AN-106', nombre: 'Anillo cóctel champán', categoria: 'Anillos', precio: 4800, costo: 3100, foto: 'anillo-coctel-champan', material: 'Oro rosa', quilates: '14k', pesoGramos: 5.6, piedra: 'Morganitas talla pera', descripcion: 'Racimo de piedras color champán para una ocasión especial.', pop: 2 },
  { codigo: 'AN-107', nombre: 'Anillo oro rosa ilusión', categoria: 'Anillos', precio: 3600, costo: 2300, foto: 'anillo-oro-rosa-diamante', material: 'Oro rosa', quilates: '14k', pesoGramos: 2.6, piedra: 'Diamante 0.10 ct en montura ilusión', descripcion: 'Doble aro con montura que hace ver el diamante más grande.', pop: 3 },
  { codigo: 'AN-108', nombre: 'Trío de anillos apilables', categoria: 'Anillos', precio: 5200, costo: 3500, foto: 'anillos-apilables-oro', material: 'Oro amarillo y oro blanco', quilates: '14k', pesoGramos: 6.0, piedra: 'Diamantes en pavé', descripcion: 'Tres anillos tejidos con motivos de círculo, corazón y barra.', pop: 2 },
  { codigo: 'AN-109', nombre: 'Argollas de matrimonio clásicas (par)', categoria: 'Argollas', precio: 6400, costo: 4500, foto: 'argollas-oro-amarillo', material: 'Oro amarillo', quilates: '14k', pesoGramos: 9.5, piedra: 'Sin piedra', descripcion: 'Par de argollas media caña, acabado pulido espejo. Grabado interior incluido.', pop: 4 },
  { codigo: 'AN-110', nombre: 'Argollas martilladas (par)', categoria: 'Argollas', precio: 1450, costo: 820, foto: 'argollas-plata-martillada', material: 'Plata', quilates: '.925', pesoGramos: 12.0, piedra: 'Sin piedra', descripcion: 'Par de argollas planas con textura martillada a mano.', pop: 3 },

  // Collares y dijes
  { codigo: 'CO-201', nombre: 'Cadena con dije de corona', categoria: 'Collares', precio: 7600, costo: 5300, foto: 'dije-corona-oro', material: 'Oro amarillo', quilates: '18k', pesoGramos: 8.4, piedra: 'Rubíes y circonias', descripcion: 'Cadena torzal de 50 cm con dije de corona en relieve.', pop: 2 },
  { codigo: 'CO-202', nombre: 'Cadena barbada', categoria: 'Collares', precio: 9200, costo: 6600, foto: 'cadena-barbada-oro', material: 'Oro rosa', quilates: '14k', pesoGramos: 11.5, piedra: 'Sin piedra', descripcion: 'Eslabón barbado de 55 cm con broche de langosta reforzado.', pop: 3 },
  { codigo: 'CO-203', nombre: 'Collar círculo de la vida', categoria: 'Collares', precio: 2650, costo: 1650, foto: 'collar-circulo-oro', material: 'Oro amarillo', quilates: '10k', pesoGramos: 2.4, piedra: 'Sin piedra', descripcion: 'Cadena doble con aro central, delicado para uso diario.', pop: 4 },
  { codigo: 'CO-204', nombre: 'Collar de perlas cultivadas', categoria: 'Collares', precio: 3900, costo: 2400, foto: 'collar-perlas', material: 'Perlas y cierre de plata', quilates: '.925', pesoGramos: 32.0, piedra: 'Perlas cultivadas de 7 mm', descripcion: 'Hilo de perlas blancas con brillo intenso, anudado a mano.', pop: 3 },
  { codigo: 'CO-205', nombre: 'Colgante topacio azul', categoria: 'Collares', precio: 4300, costo: 2800, foto: 'colgante-topacio-azul', material: 'Oro rosa', quilates: '14k', pesoGramos: 4.2, piedra: 'Topacio azul londres 3 ct', descripcion: 'Piedra octagonal con bisel y cadena rolo de 45 cm.', pop: 2 },
  { codigo: 'CO-206', nombre: 'Colgante cojín de diamantes', categoria: 'Collares', precio: 11800, costo: 8200, foto: 'colgante-cojin-diamantes', material: 'Oro blanco', quilates: '18k', pesoGramos: 5.1, piedra: 'Diamante 0.60 ct con halo', descripcion: 'Colgante con halo y bail con pavé, en cadena veneciana.', pop: 1 },
  { codigo: 'CO-207', nombre: 'Dije perla barroca', categoria: 'Collares', precio: 1650, costo: 980, foto: 'dije-perla', material: 'Plata con baño de oro', quilates: '.925', pesoGramos: 3.8, piedra: 'Perla de agua dulce', descripcion: 'Perla abrazada por una espiral con circonias.', pop: 3 },
  { codigo: 'CO-208', nombre: 'Collar punto de luz', categoria: 'Collares', precio: 3200, costo: 2050, foto: 'collar-punto-de-luz', material: 'Oro amarillo', quilates: '14k', pesoGramos: 1.6, piedra: 'Diamante 0.15 ct', descripcion: 'Un solo diamante en bisel sobre cadena fina de 42 cm.', pop: 4 },

  // Aretes
  { codigo: 'AR-301', nombre: 'Aretes argolla trenzada', categoria: 'Aretes', precio: 2400, costo: 1500, foto: 'aretes-argolla-trenzada', material: 'Oro amarillo', quilates: '14k', pesoGramos: 3.0, piedra: 'Sin piedra', descripcion: 'Argollas pequeñas de hilo torcido, cierre a presión.', pop: 4 },
  { codigo: 'AR-302', nombre: 'Aretes zafiro gala', categoria: 'Aretes', precio: 3800, costo: 2400, foto: 'aretes-zafiro-plata', material: 'Plata rodinada', quilates: '.925', pesoGramos: 9.2, piedra: 'Zafiro sintético y circonias', descripcion: 'Aretes largos de noche con gota azul y baguettes.', pop: 2 },
  { codigo: 'AR-303', nombre: 'Aretes laurel', categoria: 'Aretes', precio: 1850, costo: 1100, foto: 'aretes-laurel-plata', material: 'Plata rodinada', quilates: '.925', pesoGramos: 6.4, piedra: 'Circonias marquesa', descripcion: 'Corona de laurel en circonias, brillo de alta joyería.', pop: 3 },
  { codigo: 'AR-304', nombre: 'Broqueles de diamante', categoria: 'Aretes', precio: 5600, costo: 3800, foto: 'broqueles-diamante-oro', material: 'Oro amarillo', quilates: '14k', pesoGramos: 1.8, piedra: 'Diamantes 0.30 ct total', descripcion: 'Broqueles en bisel, cierre de rosca para mayor seguridad.', pop: 3 },
  { codigo: 'AR-305', nombre: 'Argollas tres oros', categoria: 'Aretes', precio: 3100, costo: 2000, foto: 'argollas-tres-oros', material: 'Oro amarillo, blanco y rosa', quilates: '10k', pesoGramos: 4.6, piedra: 'Sin piedra', descripcion: 'Tres aros entrelazados, un clásico que combina con todo.', pop: 3 },

  // Pulseras
  { codigo: 'PU-401', nombre: 'Pulsera eslabón rolo', categoria: 'Pulseras', precio: 6800, costo: 4800, foto: 'pulsera-cadena-oro', material: 'Oro amarillo', quilates: '14k', pesoGramos: 9.8, piedra: 'Sin piedra', descripcion: 'Eslabón rolo grueso de 19 cm con broche de caja.', pop: 3 },
  { codigo: 'PU-402', nombre: 'Esclava con placa grabable', categoria: 'Pulseras', precio: 1950, costo: 1200, foto: 'esclava-placa-oro', material: 'Oro amarillo', quilates: '10k', pesoGramos: 2.2, piedra: 'Sin piedra', descripcion: 'Placa lisa para grabar nombre o fecha. Ideal para bautizo o XV años.', pop: 4 },
  { codigo: 'PU-403', nombre: 'Juego de brazaletes', categoria: 'Pulseras', precio: 7900, costo: 5500, foto: 'pulseras-oro-juego', material: 'Oro amarillo', quilates: '18k', pesoGramos: 14.0, piedra: 'Sin piedra', descripcion: 'Tres brazaletes rígidos: liso, con clavo y con detalle tallado.', pop: 2 },
  { codigo: 'PU-404', nombre: 'Brazalete serpiente', categoria: 'Pulseras', precio: 2900, costo: 1800, foto: 'brazalete-serpiente-plata', material: 'Plata rodinada', quilates: '.925', pesoGramos: 24.0, piedra: 'Circonias en pavé', descripcion: 'Brazalete flexible de escamas que se enrolla en la muñeca.', pop: 2 },
  { codigo: 'PU-405', nombre: 'Pulsera dijes turquesa', categoria: 'Pulseras', precio: 850, costo: 460, foto: 'pulsera-plata-turquesa', material: 'Plata', quilates: '.925', pesoGramos: 4.5, piedra: 'Turquesas', descripcion: 'Cadena forzada con dijes de turquesa, cierre ajustable.', pop: 4 },

  // Relojes
  { codigo: 'RE-501', nombre: 'Reloj dorado caballero', categoria: 'Relojes', precio: 3450, costo: 2300, foto: 'reloj-dorado-caballero', material: 'Acero con baño de oro', quilates: 'Chapa 18k', pesoGramos: 120, piedra: 'Cristal de zafiro', descripcion: 'Maquinaria de cuarzo, esfera minimalista y resistencia al agua de 50 m.', pop: 2 },
  { codigo: 'RE-502', nombre: 'Reloj dorado dama', categoria: 'Relojes', precio: 2750, costo: 1800, foto: 'reloj-dorado-dama', material: 'Acero con baño de oro', quilates: 'Chapa 18k', pesoGramos: 58, piedra: 'Cristal mineral', descripcion: 'Caja rectangular con esfera nacarada y pulso de eslabones.', pop: 3 },
];

const CatalogoInicial = {
  async asegurar() {
    try {
      const ajustes = (await DB.obtenerPorId(DB.STORES.AJUSTES, 1)) || { id: 1 };
      if (ajustes.versionDemo === VERSION_DEMO) return;

      // Reemplazo único de los datos de demostración anteriores.
      await DB.reemplazarTodo({
        [DB.STORES.PRODUCTOS]: [],
        [DB.STORES.VENTAS]: [],
        [DB.STORES.DETALLE_VENTA]: [],
        [DB.STORES.CAJAS]: [],
        [DB.STORES.GASTOS]: [],
        [DB.STORES.APARTADOS]: [],
      });

      const ruta = location.pathname.includes('/pages/') ? '../img/joyas/' : './img/joyas/';
      const productos = [];
      for (const item of CATALOGO_INICIAL) {
        const producto = {
          nombre: item.nombre,
          codigo: item.codigo,
          categoria: item.categoria,
          precio: item.precio,
          costo: item.costo,
          material: item.material,
          quilates: item.quilates,
          pesoGramos: item.pesoGramos,
          piedra: item.piedra,
          descripcion: item.descripcion,
          tipoVenta: 'unidad',
          activo: true,
          creadoEn: Date.now(),
        };
        try {
          const resp = await fetch(`${ruta}${item.foto}.webp`);
          if (resp.ok) producto.imagenBlob = await resp.blob();
        } catch (err) {
          // Sin foto: el producto se crea igual.
        }
        producto.id = await DB.agregar(DB.STORES.PRODUCTOS, producto);
        productos.push({ ...producto, pop: item.pop });
      }

      await this.cargarVentasDemo(productos);

      // La marca se guarda al final: si algo falla se reintenta en la próxima apertura.
      const ajustesFinal = (await DB.obtenerPorId(DB.STORES.AJUSTES, 1)) || { id: 1 };
      ajustesFinal.versionDemo = VERSION_DEMO;
      ajustesFinal.catalogoInicialCargado = true;
      await DB.actualizar(DB.STORES.AJUSTES, ajustesFinal);
    } catch (err) {
      console.error('No se pudo cargar la demostración', err);
    }
  },

  // 14 días de ventas con la caja cerrada de cada día, más la caja de hoy
  // abierta (con dos ventas de la mañana) para poder vender al instante.
  async cargarVentasDemo(productos) {
    const usuarios = await DB.obtenerTodos(DB.STORES.USUARIOS);
    const admin = usuarios.find((u) => u.usuario === 'demo') || usuarios[0];
    if (!admin) return;

    let semilla = 20261130;
    const azar = () => { semilla = (semilla * 1664525 + 1013904223) % 4294967296; return semilla / 4294967296; };
    const bolsa = [];
    productos.forEach((p) => { for (let i = 0; i < p.pop; i++) bolsa.push(p); });
    const metodos = ['efectivo', 'efectivo', 'tarjeta', 'deposito', 'tarjeta'];
    let recibo = 1;
    const ahora = Date.now();

    for (let dia = 14; dia >= 0; dia--) {
      const base = new Date();
      base.setDate(base.getDate() - dia);
      base.setHours(9, 0, 0, 0);
      const esHoy = dia === 0;
      const ventasDia = esHoy ? 2 : 2 + Math.floor(azar() * 4); // 2 a 5 ventas
      const cajaId = await DB.agregar(DB.STORES.CAJAS, esHoy
        ? { usuarioId: admin.id, fechaApertura: Math.min(base.getTime(), ahora - 60000), montoInicial: 500, cerrada: false }
        : {
          usuarioId: admin.id,
          fechaApertura: base.getTime(),
          montoInicial: 500,
          fechaCierre: base.getTime() + 9 * 3600 * 1000,
          montoContado: 500,
          diferencia: 0,
          cerrada: true,
        });
      let efectivoDia = 0;
      for (let v = 0; v < ventasDia; v++) {
        let fecha = base.getTime() + (1 + v * 2 + Math.floor(azar() * 2)) * 3600 * 1000;
        if (esHoy) {
          // Ventas de hoy siempre en el pasado, aunque se abra temprano.
          fecha = Math.min(base.getTime() + (v + 1) * 40 * 60000, ahora - (ventasDia - v) * 60000);
        }
        const lineas = [];
        const n = azar() < 0.25 ? 2 : 1;
        for (let k = 0; k < n; k++) {
          const p = bolsa[Math.floor(azar() * bolsa.length)];
          if (!lineas.find((l) => l.p.id === p.id)) lineas.push({ p, cantidad: 1 });
        }
        const total = lineas.reduce((a, l) => a + l.p.precio * l.cantidad, 0);
        const ganancia = lineas.reduce((a, l) => a + (l.p.precio - l.p.costo) * l.cantidad, 0);
        const metodo = metodos[Math.floor(azar() * metodos.length)];
        if (metodo === 'efectivo') efectivoDia += total;
        const ventaId = await DB.agregar(DB.STORES.VENTAS, {
          numeroRecibo: recibo++,
          fecha,
          usuarioId: admin.id,
          metodoPago: metodo,
          total,
          ganancia,
          cajaId,
          ...(metodo === 'tarjeta' || metodo === 'deposito' ? { bancoId: null, bancoNombre: '' } : {}),
          esDomicilio: false,
          esPedidosYa: false,
          tipoEntrega: 'local',
          costoEnvio: 0,
          clienteId: null,
          clienteNombre: '',
          clienteTelefono: '',
          clienteDireccion: '',
          telefonoAlterno: '',
          notasEntrega: '',
        });
        for (const l of lineas) {
          await DB.agregar(DB.STORES.DETALLE_VENTA, {
            ventaId,
            productoId: l.p.id,
            nombreProducto: l.p.nombre,
            precioUnitario: l.p.precio,
            costoUnitario: l.p.costo,
            cantidad: l.cantidad,
            esPeso: false,
            extra: 0,
            nota: '',
            subtotal: l.p.precio * l.cantidad,
            ganancia: (l.p.precio - l.p.costo) * l.cantidad,
          });
        }
      }
      if (!esHoy) {
        // El conteo de cierre cuadra con lo vendido en efectivo.
        const caja = await DB.obtenerPorId(DB.STORES.CAJAS, cajaId);
        caja.montoContado = 500 + efectivoDia;
        await DB.actualizar(DB.STORES.CAJAS, caja);
      }
    }

    await this.cargarApartadosDemo(productos, admin);
  },

  async cargarApartadosDemo(productos, admin) {
    const porCodigo = (c) => productos.find((p) => p.codigo === c);
    const dia = 24 * 3600 * 1000;
    const hoy = Date.now();
    const ejemplos = [
      { codigo: 'AN-102', cliente: 'María José Castillo', tel: '5521-4870', hace: 20, abonos: [[20, 2500, 'efectivo'], [10, 2000, 'tarjeta'], [3, 1500, 'efectivo']] },
      { codigo: 'AN-109', cliente: 'Luis Fernando Pérez', tel: '4410-2236', hace: 12, abonos: [[12, 1500, 'efectivo'], [5, 1000, 'deposito']] },
      { codigo: 'CO-206', cliente: 'Andrea Morales', tel: '3018-7754', hace: 6, abonos: [[6, 3000, 'tarjeta'], [0, 1000, 'tarjeta']] },
    ];
    let numero = 1;
    for (const e of ejemplos) {
      const p = porCodigo(e.codigo);
      if (!p) continue;
      await DB.agregar(DB.STORES.APARTADOS, {
        numero: numero++,
        productoId: p.id,
        nombreProducto: p.nombre,
        precio: p.precio,
        costo: p.costo,
        clienteNombre: e.cliente,
        clienteTelefono: e.tel,
        fecha: hoy - e.hace * dia,
        fechaLimite: hoy - e.hace * dia + 60 * dia,
        abonos: e.abonos.map(([hace, monto, metodo]) => ({ fecha: hoy - hace * dia, monto, metodo, usuarioId: admin.id })),
        estado: 'activo',
      });
    }
  },
};

window.CatalogoInicial = CatalogoInicial;
