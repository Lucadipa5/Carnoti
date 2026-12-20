import { formatearPrecio } from '../../utils/formato'

// Un producto comprado dentro del pedido. La última línea no lleva separador abajo.
const LineaPedido = ({ item, ultima }) => {
  return (
    <div className={`flex items-center justify-between gap-space-md ${ultima ? '' : 'pb-space-md border-b border-surface-variant/60'}`}>
      <div className="flex items-center gap-space-md min-w-0">
        <img src={item.imagen} alt={item.nombre} className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover shrink-0 bg-surface-container border border-surface-variant" />
        <div className="flex flex-col min-w-0">
          <h3 className="font-title-md text-body-lg sm:text-title-md text-on-surface truncate">{item.nombre}</h3>
          <div className="flex flex-wrap items-center gap-2 mt-0.5">
            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">{item.vendedor}</span>
            {item.detalle && <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">{item.detalle}</span>}
          </div>
          <span className="font-body-md text-body-md text-on-surface-variant mt-1">
            {item.cantidad} {item.cantidad === 1 ? 'unidad' : 'unidades'} × {formatearPrecio(item.precio)}
          </span>
        </div>
      </div>
      <span className="font-price-display text-[18px] sm:text-price-display text-on-surface shrink-0">{formatearPrecio(item.precio * item.cantidad)}</span>
    </div>
  )
}

export default LineaPedido
