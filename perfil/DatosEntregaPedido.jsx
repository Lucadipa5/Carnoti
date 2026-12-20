import Icono from '../comunes/Icono'

// Dirección de entrega y método de pago del pedido
const DatosEntregaPedido = ({ direccion, metodoPago }) => {
  return (
    <div className="px-space-md lg:px-space-lg py-space-sm border-b border-surface-variant grid grid-cols-1 md:grid-cols-2 gap-space-sm text-on-surface-variant font-body-md text-body-md">
      <div className="flex items-center gap-2">
        <Icono nombre="location_on" className="text-primary text-lg" />
        <span>Dirección: <strong className="text-on-surface font-semibold">{direccion}</strong></span>
      </div>
      <div className="flex items-center gap-2">
        <Icono nombre="account_balance" className="text-primary text-lg" />
        <span>Pago: <strong className="text-on-surface font-semibold">{metodoPago}</strong></span>
      </div>
    </div>
  )
}

export default DatosEntregaPedido
