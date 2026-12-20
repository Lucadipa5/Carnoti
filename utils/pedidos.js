import { categoriaProducto, imagenProducto, nombreVendedor } from './formato'
import { nombreMetodoPago } from '../data/checkout'

// Pasa un pedido tal como lo manda el backend (con sus líneas, factura, envío y pago adentro)
// a la forma que muestran las tarjetas. El store guarda el dato original; esto es solo presentación.
export const mapearPedido = (pedido) => {
  const items = (pedido.productosDelPedido || []).map((detalle) => ({
    productoId: detalle.producto?.id,
    nombre: detalle.producto?.nombre,
    vendedor: nombreVendedor(detalle.producto),
    detalle: categoriaProducto(detalle.producto),
    imagen: imagenProducto(detalle.producto),
    cantidad: Number(detalle.cantidad),
    precio: Number(detalle.precioUnitario),
  }))
  const pago = pedido.pagos?.[0]
  const total = pago?.monto != null
    ? Number(pago.monto)
    : items.reduce((suma, item) => suma + item.precio * item.cantidad, 0)
  // El envío queda entregado cuando el ADMIN le carga la fecha de llegada
  const entregado = Boolean(pedido.envio?.fechaLleagada)
  return {
    id: pedido.id,
    fecha: pedido.fecha ? new Date(pedido.fecha).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
    estado: entregado ? 'ENTREGADO' : pago?.estado || 'PAGADO',
    entregado,
    envioId: pedido.envio?.id,
    comprador: pedido.usuario?.nombreUsuario || '—',
    direccion: pedido.envio?.direccion || '—',
    metodoPago: nombreMetodoPago(pago?.metodoPago),
    total,
    items,
    factura: pedido.factura
      ? {
          id: pedido.factura.id,
          fecha: pedido.factura.fecha ? new Date(pedido.factura.fecha).toLocaleDateString('es-AR') : '',
          subtotal: Number(pedido.factura.subtotal),
          impuesto: Number(pedido.factura.impuesto),
        }
      : null,
  }
}
