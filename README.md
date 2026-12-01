# Joyería — demo de ventas, caja y apartados

App web instalable (PWA) para mostrar a joyerías. Funciona sin internet y guarda
los datos en el propio dispositivo (IndexedDB). Pensada para tablet
(1280×800 horizontal y 800×1280 vertical).

## Abre directo, sin contraseña
La demostración entra directo a la **Vitrina** con acceso completo. Para cambiar
de responsable, toca el nombre arriba a la derecha (**Cambiar perfil**). Los
perfiles se administran en **Usuarios**.

## Qué trae
- Estilo de lujo: fondo ónix con detalles dorados y pestañas superiores
  (Vitrina, Apartados, Caja, Inventario, Reportes, Respaldo, Usuarios).
- **Vitrina** con 30 piezas con foto real (anillos, argollas, collares, aretes,
  pulseras y relojes). Al tocar una pieza se abre su **ficha**: material,
  quilataje, peso en gramos, piedra, código y descripción.
- Venta con ticket, pago en efectivo/tarjeta/depósito, vuelto y recibo.
- **Apartados con abonos**: reservar una pieza con un primer abono, registrar
  abonos, liquidar y entregar. Los abonos en efectivo entran a la caja abierta
  como ingreso, así el cuadre los incluye.
- Caja abierta hoy con dos ventas de la mañana, 14 días de ventas de ejemplo
  para los reportes y 3 apartados en curso.

Precios, costos y fichas son inventados. Créditos de las fotos en
[creditos.html](creditos.html).

## Datos de demostración
`VERSION_DEMO` en `js/catalogo-inicial.js` controla la carga: al subirla, la
siguiente apertura reemplaza productos, ventas, cajas, movimientos y apartados
por los de ejemplo (usuarios, clientes y bancos se conservan). Al publicar
cambios, subir también `CACHE_NAME` en `sw.js` y `VERSION_SW` en
`js/registrar-sw.js`.

## Desarrollo
```bash
python -m http.server 3021
```
