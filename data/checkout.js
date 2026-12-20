// Opciones del checkout del carrito

export const metodosPago = [
  { id: 'transferencia', titulo: 'Transferencia Bancaria', texto: 'Acreditación en el día', icono: 'account_balance' },
  { id: 'tarjeta', titulo: 'Tarjeta', texto: 'Débito o crédito', icono: 'credit_card' },
  { id: 'efectivo', titulo: 'Efectivo al recibir', texto: 'Abonás contra entrega al repartidor', icono: 'local_shipping' },
]

// Cómo se muestra cada método guardado en un pedido. Con tarjeta se guarda el tipo (débito o crédito).
const nombresMetodoPago = {
  transferencia: 'Transferencia Bancaria',
  debito: 'Tarjeta de Débito',
  credito: 'Tarjeta de Crédito',
  efectivo: 'Efectivo al recibir',
}

export const nombreMetodoPago = (id) => nombresMetodoPago[id] || id || '—'

