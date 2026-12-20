import Icono from '../comunes/Icono'
import { formatearPrecio } from '../../utils/formato'

const estilosEstado = {
  PAGADO: { clase: 'bg-emerald-100 text-emerald-800', icono: 'check_circle' },
  ENTREGADO: { clase: 'bg-surface-container-high text-on-surface-variant', icono: 'done_all' },
  'EN PREPARACIÓN': { clase: 'bg-amber-100 text-amber-800', icono: 'schedule' },
}

// Número, fecha, estado y total del pedido
const CabeceraPedido = ({ pedido }) => {
  const estado = estilosEstado[pedido.estado] || estilosEstado.PAGADO

  return (
    <div className="bg-surface-container-low px-space-md lg:px-space-lg py-space-sm border-b border-surface-variant flex flex-wrap items-center justify-between gap-space-sm">
      <div className="flex items-center gap-space-sm flex-wrap">
        <span className="font-headline-sm text-headline-sm text-on-surface">Pedido #{pedido.id}</span>
        <span className="text-on-surface-variant/40">•</span>
        <span className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1">
          <Icono nombre="event" className="text-sm" /> {pedido.fecha}
        </span>
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label-sm text-label-sm ${estado.clase}`}>
          <Icono nombre={estado.icono} className="text-xs" /> {pedido.estado}
        </span>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Total</span>
        <span className="font-price-display text-price-display text-primary">{formatearPrecio(pedido.total)}</span>
      </div>
    </div>
  )
}

export default CabeceraPedido
