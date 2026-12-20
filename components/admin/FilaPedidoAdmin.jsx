import Icono from '../comunes/Icono'
import BotonAdmin from './BotonAdmin'
import PildoraEstado from './PildoraEstado'
import { formatearPrecio } from '../../utils/formato'

// Un pedido en el panel. Si todavía no se entregó, se puede marcar como entregado.
const FilaPedidoAdmin = ({ pedido, onMarcarEntregado }) => {
  return (
    <li className="px-space-md py-space-sm flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
      <div className="flex flex-col min-w-0 gap-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-title-md text-body-lg text-on-surface">Pedido #{pedido.id}</span>
          <PildoraEstado
            texto={pedido.entregado ? 'Entregado' : 'Pendiente de entrega'}
            color={pedido.entregado ? 'bg-surface-container-high text-on-surface-variant' : 'bg-amber-100 text-amber-800'}
          />
        </div>
        <span className="font-body-md text-body-md text-on-surface-variant">
          {pedido.fecha} • @{pedido.comprador} • {formatearPrecio(pedido.total)} • {pedido.metodoPago}
        </span>
        <span className="font-body-md text-body-md text-on-surface-variant truncate">
          <Icono nombre="location_on" className="text-base align-middle" /> {pedido.direccion}
        </span>
        <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
          {pedido.items.map((item) => `${item.cantidad} × ${item.nombre}`).join(', ')}
        </span>
      </div>
      {!pedido.entregado && pedido.envioId && (
        <BotonAdmin onClick={onMarcarEntregado} icono="done_all" texto="Marcar entregado" color="bg-primary-container hover:bg-primary text-on-primary-container" />
      )}
    </li>
  )
}

export default FilaPedidoAdmin
